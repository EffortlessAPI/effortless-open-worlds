// Owner, 2027-01-01: "The Hello world project needs to start with just Graph visualizer. And the plus should bring up a much clearer new UI/UX that makes
// picking other visualizers really easy. each one should have a large picture - logo really (maybe icon?), for that visualizer - and here again, they should be
// groupable, filtered, with a recently used section sorted by most recent use."
//
// The + after the tabs opens the view picker (app/public/view-pick.js). What a view is called, says of itself, looks like and is filed under is the catalog's
// (worlds/administration.world.json: a Visualizer's label, hasDescription, portrait and inGroup, a ViewGroup). The views used last are the whole app's, as the
// pictures used last are, in a table of the app's own database (ViewUses; app/lib/uses.mjs).
// Run: node --test testing/app/view-picker.test.mjs        (ports 45030-45032; SHOTS_DIR=<folder> keeps its pictures)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub } from '../her-app/lib.mjs';
import { hubOf } from './world.mjs';
import { openPage } from './browser.mjs';

const catalog = () => JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds/administration.world.json'), 'utf8'));
const stated = (c, property, object) => c.facts.filter(([, p, o]) => p === property && (object === undefined || o === object));
const shot = async (page, name, width, height) => { if (process.env.SHOTS_DIR) await page.shot(path.join(process.env.SHOTS_DIR, `${name}.png`), { width, height }); };
const PICK = `document.getElementById('view-pick')`;
const cards = (within = '') => `[...document.querySelectorAll('#view-pick ${within} [data-view-pick]')].filter((b) => b.checkVisibility()).map((b) => b.dataset.viewPick)`;
const recent = cards('[data-vp-of="~recent"]');
const open = async (page) => {
  await page.until(`document.querySelector('#steps .line-add')`, 'the +');
  await page.run(`document.querySelector('#steps .line-add').click()`);
  await page.until(`${PICK}?.open && document.querySelectorAll('#view-pick [data-view-pick]').length > 0`, 'the picker, with its views');
};
const press = (page, selector) => page.run(`document.querySelector(${JSON.stringify(`#view-pick ${selector}`)}).click()`);
const on = (page, id) => page.until(`document.querySelector('#steps .step.here')?.dataset.view === ${JSON.stringify(id)} && document.body.dataset.view === ${JSON.stringify(id)}`, `the view ${id}`);

test('the catalog files each visualizer in one group and draws each a picture of its own', () => {
  const c = catalog(), groups = stated(c, 'isA', 'ViewGroup').map(([s]) => s), drawings = new Map();
  assert.ok(groups.length >= 4, `the groups: ${groups}`);
  for (const [id] of stated(c, 'isA', 'Visualizer')) {
    const said = stated(c, 'inGroup').filter(([s]) => s === id).map((f) => f[2]);
    assert.equal(said.length, 1, `${id} is in one group: ${said}`);
    assert.ok(groups.includes(said[0]), `${id} is in ${said[0]}, which is a ViewGroup`);
    const svg = c.individuals.find((i) => i.id === id).portrait?.svg;
    assert.match(svg ?? '', /^<svg viewBox="0 0 64 64">.*<\/svg>$/s, `${id} is drawn`);
    assert.ok(!/<text|<image|href/.test(svg), `${id}: drawn with shapes alone, so it looks the same on each machine`);
    assert.ok(!drawings.has(svg), `${id} and ${drawings.get(svg)} are two pictures`);
    drawings.set(svg, id);
  }
  for (const g of groups) assert.ok(stated(c, 'inGroup', g).length, `${g} has a view in it`);
});

test('Hello World shows one view, the Graph; the + opens the picker; a view picked there is a tab, and is used last the next time, in another world too', { timeout: 6 * 60 * 1000 }, async () => {
  const port = 45030, app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: hubOf('from-scratch') } });
  const page = await openPage(`http://127.0.0.1:${port}/`, { timeoutMs: 40000 });
  const c = catalog(), all = stated(c, 'isA', 'Visualizer').map(([s]) => s), label = (id) => c.individuals.find((i) => i.id === id).label;
  try {
    await page.size(1200, 800);
    await on(page, 'Graph');
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#steps .line-stops .step')].map((s) => s.dataset.view)`), ['Graph'], 'one tab, the Graph');
    const plain = await app.api('GET', '/api/views');
    assert.deepEqual(plain.recent, [], 'no view has been used yet');
    assert.ok([...plain.views, ...plain.available].every((v) => !('picture' in v)), 'the answer every page asks for carries no drawing');

    await open(page);
    assert.equal(await page.run(`document.querySelectorAll('#view-pick [data-vp-of="~recent"]').length`), 0, 'nothing used, so no "Recently used"');
    await page.until(`[...document.querySelectorAll('#view-pick [data-view-pick] img')].every((i) => i.complete && i.naturalWidth > 0)`, 'the pictures');
    const shown = await page.run(`[...document.querySelectorAll('#view-pick [data-view-pick]')].map((b) => { const i = b.querySelector('img').getBoundingClientRect(); return { id: b.dataset.viewPick, name: b.querySelector('b').textContent, w: i.width, h: i.height, src: b.querySelector('img').src, here: b.dataset.vpHere !== undefined }; })`);
    assert.deepEqual(shown.map((v) => v.id).sort(), [...all].sort(), 'a card for each view of the catalog');
    for (const v of shown) {
      assert.ok(v.w >= 96 && v.h >= 96, `${v.id}: its picture is ${v.w} x ${v.h}`);
      assert.equal(v.name, label(v.id));
      assert.equal(v.here, v.id === 'Graph', `${v.id}: marked as shown here, or not`);
    }
    const drawn = await Promise.all(shown.map(async (v) => { const r = await fetch(v.src); assert.match(r.headers.get('content-type'), /^image\/svg\+xml/); return r.text(); }));
    assert.equal(new Set(drawn).size, drawn.length, 'every picture is another one');
    await shot(page, 'picker', 1200, 800);

    // it fits the window, and a narrow one has it as a sheet
    const fits = async (w, h) => {
      await page.size(w, h);
      const r = await page.run(`(() => { const r = ${PICK}.getBoundingClientRect(), g = ${PICK}.querySelector('.vp-views'); return { x: r.x, y: r.y, right: r.right, bottom: r.bottom, wide: ${PICK}.scrollWidth - ${PICK}.clientWidth, gridWide: g.scrollWidth - g.clientWidth, name: Math.max(...[...document.querySelectorAll('#view-pick [data-view-pick] b')].map((b) => b.scrollWidth - b.clientWidth)) }; })()`);
      assert.ok(r.x >= 0 && r.y >= 0 && r.right <= w && r.bottom <= h, `${w} x ${h}: ${JSON.stringify(r)}`);
      assert.ok(r.wide <= 0 && r.gridWide <= 0 && r.name <= 0, `${w} x ${h}: nothing runs out of it sideways ${JSON.stringify(r)}`);
      return r;
    };
    const wide = await fits(1200, 800);
    assert.ok(wide.x > 20 && Math.abs(wide.x - (1200 - wide.right)) < 2, 'centred');
    const sheet = await fits(390, 800);
    assert.ok(sheet.x === 0 && sheet.right === 390 && sheet.bottom === 800, `a sheet: ${JSON.stringify(sheet)}`);
    await shot(page, 'picker-narrow', 390, 800);
    await page.size(1200, 800);

    // the groups are the catalog's, and a chip filters by one
    const groups = stated(c, 'isA', 'ViewGroup').map(([s]) => s);
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#view-pick [data-vp-group]')].map((b) => [b.dataset.vpGroup, b.textContent]).filter(([g]) => g)`), groups.map((g) => [g, label(g)]));
    for (const g of groups) {
      await press(page, `[data-vp-group="${g}"]`);
      assert.deepEqual((await page.run(cards())).sort(), stated(c, 'inGroup', g).map(([s]) => s).sort(), `${label(g)}: its views and no other`);
    }
    await shot(page, 'picker-a-group', 1200, 800);
    // a search looks across them all, over names and descriptions
    await page.run(`(() => { const i = document.querySelector('#view-pick input[type="search"]'); i.focus(); return 1; })()`);
    await page.type('rail');
    assert.ok((await page.run(cards())).includes('Railway'), 'a search for "rail" finds the Railway, whatever group was picked');
    assert.ok((await page.run(cards())).length <= 4, 'and few others');
    await shot(page, 'picker-search', 1200, 800);
    await page.run(`(() => { const i = document.querySelector('#view-pick input[type="search"]'); i.value = 'zzz'; i.dispatchEvent(new Event('input', { bubbles: true })); return 1; })()`);
    assert.deepEqual(await page.run(cards()), []);
    assert.ok(await page.run(`document.querySelector('#view-pick .vp-none').checkVisibility()`), 'and says so when nothing is found');

    // Escape, Cancel and a press outside close it, and change nothing
    await page.run(`document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }))`);
    await page.until(`!${PICK}`, 'gone after Escape');
    await open(page);
    await press(page, '[data-vp-cancel]');
    await page.until(`!${PICK}`, 'gone after Cancel');
    await open(page);
    await page.click(6, 790);
    await page.until(`!${PICK}`, 'gone after a press outside it');
    assert.deepEqual((await app.api('GET', '/api/views')).views.map((v) => v.id), ['Graph']);

    // a press installs the view and goes to it
    await open(page);
    await press(page, '[data-view-pick="Railway"]');
    await on(page, 'Railway');
    assert.deepEqual((await app.api('GET', '/api/views')).views.map((v) => v.id), ['Graph', 'Railway']);
    await open(page);
    assert.deepEqual(await page.run(recent), ['Railway'], 'used last');
    assert.equal(await page.run(`document.querySelector('#view-pick section').dataset.vpOf`), '~recent', 'and that is the first section');
    await press(page, '[data-view-pick="Board"]');
    await on(page, 'Board');
    await open(page);
    assert.deepEqual(await page.run(recent), ['Board', 'Railway'], 'the one used later comes first');
    await shot(page, 'picker-recent', 1200, 800);
    await press(page, '[data-vp-group="~recent"]');
    assert.deepEqual(await page.run(cards()), ['Board', 'Railway'], 'the chip "Recently used"');
    // one the world shows already is marked, and a press goes to it: no change of the world, and a use all the same
    await press(page, '[data-vp-group=""]');
    await press(page, '[data-view-pick="Railway"][data-vp-here]');
    await on(page, 'Railway');
    const now = await app.api('GET', '/api/views');
    assert.deepEqual(now.views.map((v) => v.id), ['Graph', 'Railway', 'Board'], 'nothing installed twice');
    assert.deepEqual(now.recent, ['Railway', 'Board']);
    // a move is not a use, and a view nobody has is refused by name
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'view', id: 'Board', on: true, at: 0 }] });
    assert.deepEqual((await app.api('GET', '/api/views')).recent, ['Railway', 'Board']);
    await assert.rejects(app.api('POST', '/api/views/used', { id: 'NoSuchView' }), /NoSuchView/);
    assert.deepEqual(page.errors(), [], 'the page threw nothing');

    // The uses are the app's: an app over the same database with another world open has them.
    app.stop();
    const other = await startApp({ port: 45032, engine: 'typescript', env: { RULEBOOK_PATH: hubOf('rosas-garage'), DATABASE_URL: app.databaseUrl } });
    try {
      await page.goto('http://127.0.0.1:45032/');
      await on(page, 'Garage');
      await open(page);
      assert.deepEqual(await page.run(recent), ['Railway', 'Board'], 'in Rosa\'s Garage too');
      await shot(page, 'picker-rosa', 1200, 800);
    } finally { other.stop(); }
  } finally { await page.close(); app.stop(); }
});

test('the database keeps the views used across a build\'s reset, and the rulebook file holds none', () => {
  const settings = JSON.parse(fs.readFileSync(path.join(PROJECT, 'effortless.json'), 'utf8')).ProjectSettings;
  assert.ok(settings.find((s) => s.Name === 'keepAcrossDatabaseReset').Value.split(',').includes('view_uses'));
  assert.deepEqual(JSON.parse(fs.readFileSync(committedHub(), 'utf8')).ViewUses.data, []);
});

// A member's house runs in a copy of the site with a database of its own (picture-library.test.mjs holds the same of the pictures).
test('a view used in somebody\'s own engine is used in the app: the next person\'s picker has it first', { timeout: 600000 }, async () => {
  const port = 45031, script = (name) => path.join(PROJECT, 'testing/app/copy-as-process', name);
  const app = await startApp({ engine: 'typescript', port, env: { WORLD_COPY_START: script('start-copy.mjs'), WORLD_COPY_STOP: script('stop-copy.mjs') } });
  const closing = [];
  const visitor = (origin) => {
    let cookie = null;
    return async (method, url, body) => {
      const r = await fetch(origin + url, { method, headers: { 'content-type': 'application/json', ...(cookie ? { cookie } : {}) }, body: body ? JSON.stringify(body) : undefined });
      const set = r.headers.get('set-cookie'); if (set) cookie = set.split(';')[0];
      const text = await r.text();
      if (!r.ok) throw new Error(`${method} ${url}: ${r.status} ${text.slice(0, 300)}`);
      return r.headers.get('content-type')?.includes('json') ? JSON.parse(text) : text;
    };
  };
  const opened = async (email) => {
    const at = visitor(`http://localhost:${port}`);
    await at('POST', '/api/join', { email });
    await at('POST', '/api/auth/simulated/sign-in', { email });
    const house = (await at('GET', '/api/home')).worlds[0].houses[0];
    const { copy, url } = await at('POST', '/api/houses/open', { facts: house.key }), u = new URL(url);
    closing.push(() => at('POST', `/api/copies/${copy}/close`));
    const inside = visitor(u.origin);
    await inside('GET', u.pathname + u.search);
    return { at, copy, inside };
  };
  try {
    const wendy = await opened('wendy@example.org');
    for (const id of ['Kitchen', 'Fair']) await wendy.inside('POST', '/api/views/used', { id });
    assert.deepEqual((await wendy.inside('GET', '/api/views')).recent, ['Fair', 'Kitchen']);
    for (let i = 0; i < 2; i++) await wendy.at('POST', `/api/copies/${wendy.copy}/pull`);        // (asked twice, what was used counts once)
    const donny = await opened('donny@example.org');
    assert.deepEqual((await donny.inside('GET', '/api/views')).recent, ['Fair', 'Kitchen'], 'another person\'s engine is handed what the app used last');
    assert.deepEqual((await donny.inside('GET', '/api/pictures')).recent, [], 'and a view is no picture');
    await donny.inside('POST', '/api/views/used', { id: 'Kitchen' });
    await donny.at('POST', `/api/copies/${donny.copy}/pull`);
    const { default: pg } = await import(new URL('../../app/node_modules/pg/lib/index.js', import.meta.url));
    const db = new pg.Client({ connectionString: app.databaseUrl });
    await db.connect();
    try { assert.deepEqual((await db.query('SELECT view_use_id AS id, uses::int AS uses FROM view_uses ORDER BY 1')).rows, [{ id: 'Fair', uses: 1 }, { id: 'Kitchen', uses: 2 }], 'in the site\'s own database, with how many times'); } finally { await db.end(); }
  } finally { for (const close of closing) await close().catch((e) => console.error(e.message)); app.stop(); }
});
