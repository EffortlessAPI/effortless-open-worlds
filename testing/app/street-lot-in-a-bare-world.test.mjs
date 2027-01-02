// From filming the School view in a world built by hand (2027-01-01): somebody dropped on the empty lot was given no home, refused with `Properties has no row "houseNumber"`,
// because the world had never taken in the kinds of fact a home is said with; and a home made there wore no picture, so the graph drew it as a circle with "1".
// The drop takes in what it needs first, as the + under the view does (which terms: the catalog's, the Dwelling widget's roles), then says the home; the home wears the
// picture the catalog gives the widget that draws homes, which is the one the built-in worlds' homes wear. What the world refuses is said on the page, in its words.
// Run: node --test testing/app/street-lot-in-a-bare-world.test.mjs        (ports 45062-45065; SHOTS_DIR=<folder> keeps a picture)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, PROJECT } from '../her-app/lib.mjs';
import { openPage, openListFor } from './browser.mjs';
import { worldOf, worldSays, change, hubOf, holds, are, valueOf, linksOf, onEveryEngine } from './world.mjs';
import { portraitImage } from '../../app/lib/portraits.mjs';

const bare = (port, options = {}) => startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: hubOf('from-scratch') }, ...options });
const street = (port) => openPage(`http://127.0.0.1:${port}/street/?backend=typescript`, { timeoutMs: 60000 });
// Every change the page sends from here on is kept.
const COUNT = `(() => { const real = window.fetch; window.__sent = []; window.fetch = (url, o) => { if (String(url).endsWith('/api/world/edit')) window.__sent.push(JSON.parse(o.body).ops); return real(url, o); }; return 1; })()`;
const centre = (page, sel) => page.run(`(() => { const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
const settled = () => new Promise((r) => setTimeout(r, 500));
// Somebody in the list of who nothing is known about, dropped on a part of the street.
async function dropFromList(page, who, onto) {
  const item = `[data-unknown="${who}"]`;
  await page.until(`document.querySelector('${item}') && document.querySelector('${onto}')`, `${who} in the list, and ${onto}`);
  await settled();
  await openListFor(page, item);
  await page.drag(...await centre(page, item), ...await centre(page, onto));
}
const message = `document.getElementById('message').textContent`;
const home = (t) => t.individuals.find((i) => i.id === are(t, 'House')[0]);

test('in a world with no terms at all, a drop on the lot makes a home: what it needs is taken in, then the home is said; the next drop is one change', { timeout: 300000 }, async () => {
  const app = await bare(45062, { engine: undefined });
  try {
    await change(app, { op: 'view', id: 'Street', on: true }, { op: 'join', label: 'Ben', portrait: 'Ben' }, { op: 'join', label: 'Ada', portrait: 'Ada' }, { op: 'join', label: 'Dev', portrait: 'Dev' });
    const page = await street(45062);
    try {
      await page.size(1400, 900);
      await page.until(`document.querySelector('.lot')`, 'the street');
      await page.run(COUNT);
      await dropFromList(page, 'Ben', '.lot');
      await page.until(`document.querySelector('.house text.address') || ${message}`, 'a home, or why not');
      assert.equal(await page.run(message), '', 'nothing is refused');
      let t = await worldOf(app), h = home(t);
      assert.deepEqual([h.label, valueOf(t, h.id, 'houseNumber'), valueOf(t, h.id, 'onStreet'), holds(t, 'Ben', 'hasHome', h.id)], ['101 Main St', 101, 'Main St', true]);
      const sent = await page.run('window.__sent');
      assert.deepEqual(sent.map((ops) => ops.map((o) => o.op)), [['bring'], ['home']], 'two changes: the terms, then the home');
      const bound = (await app.api('GET', '/api/visualizers/Street')).widgets.Dwelling.roles;
      assert.deepEqual([...sent[0][0].terms].sort(), [bound.home, bound.number, bound.street, bound.stated].sort(), 'the terms the catalog binds to a home, its number, its street and whose it is');
      await onEveryEngine(45062, (w, engine) => assert.deepEqual(linksOf(w, 'livesAt'), [`Ben>${h.id}`], `${engine}: Ben lives there`));
      await page.until(`window.street.plan().households.length === 1 && window.street.plan().households[0].members.includes('Ben')`, 'and the street draws him in it');

      // It wears a picture of a house: the one the homes of a built-in world wear.
      const emojiTown = JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds', 'emoji-town.world.json'), 'utf8')), theirs = emojiTown.facts.find((f) => f[1] === 'isA' && f[2] === 'House')[0];
      assert.equal(h.image, portraitImage(emojiTown.individuals.find((i) => i.id === theirs).portrait, theirs), 'the picture of a house');

      // Onto Ben's house, Ada is asked what is true; that they are married is another term this world has not taken in.
      await page.run('window.__sent.length = 0');
      await dropFromList(page, 'Ada', '.house .address');
      await page.until(`document.querySelectorAll('#link-menu:not([hidden]) [data-choice]').length === 2`, 'what is true there');
      await page.run(`(() => { document.querySelectorAll('#link-menu [data-choice]')[1].click(); return 1; })()`);
      t = await worldSays(app, (w) => holds(w, 'Ada', 'isSpouseOf', 'Ben'), 'Ada is spouse of Ben', 20000);
      assert.equal(await page.run(message), '');

      // The next home needs nothing more: one change, the next number.
      await page.until(`!document.querySelector('[data-unknown="Ada"]')`, 'Ada is known now');
      await page.run('window.__sent.length = 0');
      await dropFromList(page, 'Dev', '.lot');
      t = await worldSays(app, (w) => are(w, 'House').length === 2, 'a second home', 20000);
      assert.deepEqual(await page.run('window.__sent.map((ops) => ops.map((o) => o.op))'), [['home']]);
      assert.ok(t.individuals.some((i) => i.label === '102 Main St' && i.image === h.image), 'with the next number, and the same picture');
      assert.deepEqual((await page.errors()).filter((e) => !/favicon/.test(e)), []);
      if (process.env.SHOTS_DIR) await page.shot(path.join(process.env.SHOTS_DIR, 'street-lot-bare.png'), { width: 1400, height: 900 });
    } finally { await page.close(); }

    // and the graph draws it as that picture, not as a circle with a letter
    const graph = await openPage('http://127.0.0.1:45062/graph.html?frame=graph&backend=typescript', { timeoutMs: 60000 });
    try {
      const node = `document.querySelector('#graph [data-node="${home(await worldOf(app)).id}"]')`;
      await graph.until(node, 'the home in the graph');
      assert.ok(await graph.run(`!!${node}.querySelector('image') && getComputedStyle(${node}.querySelector('.initial')).display === 'none'`), 'its picture, and no "1"');
    } finally { await graph.close(); }
  } finally { app.stop(); }
});

test('in the world of the report, which has homes and no house numbers, somebody standing on the lot and dropped on it has a home', { timeout: 300000 }, async () => {
  const app = await bare(45063);
  try {
    await change(app, { op: 'view', id: 'Street', on: true }, { op: 'join', label: 'Ada', portrait: 'Ada' });
    await change(app, { op: 'bring', terms: ['hasHome', 'livesAt', 'keepsHouseAt', 'House', 'Person'] });
    await change(app, { op: 'state', subject: 'Ada', property: 'isA', object: 'Person' });
    const page = await street(45063);
    try {
      await page.size(1400, 900);
      await page.until(`document.querySelector('.person[data-person="Ada"]') && document.querySelector('.lot')`, 'Ada on the street');
      await settled();
      await page.run(COUNT);
      const sign = await centre(page, '.lot-board');
      await page.drag(...await centre(page, '.person[data-person="Ada"]'), sign[0] + 40, sign[1]);
      await page.until(`document.querySelector('.house text.address') || ${message}`, 'a home, or why not');
      assert.equal(await page.run(message), '');
      assert.deepEqual(await page.run('window.__sent.map((ops) => ops.map((o) => (o.terms ? [...o.terms].sort().join() : o.op)))'), [['houseNumber,onStreet'], ['home']], 'only what was lacking is taken in');
      const t = await worldOf(app);
      assert.ok(holds(t, 'Ada', 'hasHome', home(t).id));
    } finally { await page.close(); }
  } finally { app.stop(); }
});

test('a world where House is the name of a thing refuses the drop: the page says why in its words, and the world is as it was', { timeout: 300000 }, async () => {
  const app = await bare(45064);
  try {
    await change(app, { op: 'view', id: 'Street', on: true }, { op: 'join', label: 'Ada', portrait: 'Ada' }, { op: 'join', label: 'House', portrait: 'House' });
    const before = await worldOf(app), page = await street(45064);
    try {
      await page.size(1400, 900);
      await dropFromList(page, 'Ada', '.lot');
      await page.until(message, 'why not');
      assert.match(await page.run(message), /House is an individual here and a class in/);
      const after = await worldOf(app);
      for (const part of ['individuals', 'classes', 'properties', 'links']) assert.deepEqual(after[part], before[part], part);
    } finally { await page.close(); }
  } finally { app.stop(); }
});

test('a home asked of a world that has no terms for one is refused by what it lacks, in words', { timeout: 120000 }, async () => {
  const app = await bare(45065);
  try {
    await change(app, { op: 'join', label: 'Ada', portrait: 'Ada' });
    await assert.rejects(change(app, { op: 'home', of: 'Ada', street: 'Main St' }), /does not have yet: House, has house number, is on street, has home/);
    assert.deepEqual((await worldOf(app)).individuals.map((i) => i.id), ['Ada'], 'nothing is half made');
  } finally { app.stop(); }
});
