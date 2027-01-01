// A world's own list of views, and every view on any world (owner, 2026-12-20: "let's change the interface to make that list of tabs extensible, and
// itself (potentially) part of the world ... click a PLUS after docs (in the current view), get a list of visualizers that have not been installed yet and
// let them be enabled"; "every visualizer can be added to any world - because it is truly an open world, from tip-to-tail").
//
// The views are the world's __meta__ row world-views (the view part of a saved world; none: the ones the catalog suggests for its type), written by the op
// { op: 'view', id, on, at? } of POST /api/world/edit. Held here: the suggestion is the type's, as the catalog says it (the picture it opensIn, then what
// it startsWith: the Graph and the Ontology; owner, 2026-12-20: "a demo can start with one world, and add the [visualizers] themselves - rather than
// having them pre-installed", and a world starts with "its domain-specific visualizer and the Graph, and the Ontology view"), the + offers what the
// type offersNext first (Docs, then Discuss), and a built-in world made for one picture names its own (that picture first) and its own picture;
// install, move and remove; the + is exactly the visualizers not installed; an
// installed view is saved with a version and back after a switch, and taken back by Undo; it goes out in the world file and comes back; the line draws one
// row of tabs with a + after the last, and the + (the view picker since 2027-01-01: view-picker.test.mjs) and the tab's menu change it; F5 at a view's address comes back to it; and every visualizer of the
// catalog opens with no error on a Town, an Administration and a Process world.
//
// Run: node --test testing/app/world-views.test.mjs   (ports 44131-44136)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows, worldFile } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { Workspace } from '../../app/lib/workspace.mjs';
import { openPage } from './browser.mjs';
import { shotsDir } from '../her-app/lib.mjs';

const SHOTS = shotsDir('G');
const STARTS = ['Graph', 'OntologyEditor'];
const shoot = async (page, name) => { if (fs.existsSync(SHOTS)) await page.shot(path.join(SHOTS, name)); };
const ids = (body) => body.views.map((v) => v.id);
// The cards of the view picker for views the world does not show yet, and the picker with one for each of `count` (a view used lately has two: `recent` and its group's).
const OFFERED = `[...new Set([...document.querySelectorAll('#view-pick [data-view-pick]:not([data-vp-here])')].map((b) => b.dataset.viewPick))]`;
const view = (app, ...ops) => app.api('POST', '/api/world/edit', { ops: ops.map((o) => ({ op: 'view', ...o })) });
const catalog = () => JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds/administration.world.json'), 'utf8'));
const visualizerIds = () => { const c = catalog(); return c.facts.filter(([, p, o]) => p === 'isA' && o === 'Visualizer').map(([s]) => s); };
// A built-in world laid over a copy of the committed rulebook (as process-world.test.mjs lays A Brake Job).
// `unnamed` takes the world's own list of views out of its file, to test what a type suggests (the built-in worlds all name theirs).
const worldHub = (file, { unnamed = false } = {}) => {
  const hubPath = path.join(tempDir('world-views-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const text = fs.readFileSync(path.join(PROJECT, 'worlds', file), 'utf8');
  const rows = worldRows(unnamed ? JSON.stringify(Object.fromEntries(Object.entries(JSON.parse(text)).filter(([k]) => k !== 'views'))) : text, hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
};

test('a world names its views: suggested by its type, installed, moved, removed, saved, undone, carried in its file', { timeout: 4 * 60 * 1000 }, async () => {
  // (Bremen's file names seven views; here its list is taken out, to see what its type suggests)
  const app = await startApp({ port: 44131, engine: 'typescript', env: { RULEBOOK_PATH: worldHub('bremen-musician-town.world.json', { unnamed: true }) } });
  try {
    const first = await app.api('GET', '/api/views');
    assert.equal(first.type, 'Town');
    assert.equal(first.named, false, 'Bremen names no views: it is shown in the ones its type suggests');
    const suggested = ids(first);
    assert.deepEqual(suggested, ['Street', 'Validator', ...STARTS], 'a Town starts with the Street, HermiT (the second tab of every world, owner 2026-12-28), the Graph and the Ontology');
    assert.deepEqual(first.available.slice(0, 2).map((v) => v.id), ['Docs', 'Discuss'], 'the + offers Docs and Discuss first');
    for (const picture of ['Board', 'Garage', 'Fair', 'Railway', 'Kitchen', 'FamilyTree', 'TownHall', 'Workflow']) assert.ok(first.available.some((v) => v.id === picture), `${picture} is one + away`);
    // The + is exactly the catalog's visualizers the world does not show.
    assert.deepEqual(first.available.map((v) => v.id).sort(), visualizerIds().filter((id) => !suggested.includes(id)).sort());
    assert.ok(first.views.every((v) => v.canShow !== undefined && Array.isArray(v.reads)), 'each view says whether it can be shown and what it reads');
    assert.equal(first.available.find((v) => v.id === 'Excel').stop.FileKind, 'excel', 'the Excel view wears its stop: its file buttons');

    // Install the one the + offers first (Docs), at the end; then move it to the front; then take the Ontology away.
    const extra = first.available[0].id;
    await view(app, { id: extra, on: true });
    let now = await app.api('GET', '/api/views');
    assert.equal(now.named, true);
    assert.deepEqual(ids(now), [...suggested, extra], 'installed, last');
    assert.ok(!now.available.some((v) => v.id === extra), 'the + no longer offers it');
    await assert.rejects(view(app, { id: extra, on: true }), /already/, 'installed twice is refused');
    await assert.rejects(view(app, { id: 'NoSuchView', on: true }), /catalog has no visualizer NoSuchView/);
    await view(app, { id: 'Docs', on: true, at: 0 });
    await view(app, { id: 'OntologyEditor', on: false });
    now = await app.api('GET', '/api/views');
    const custom = ['Docs', 'Street', 'Validator', 'Graph'];
    assert.deepEqual(ids(now), custom, 'moved to the front, and the Ontology gone');
    assert.ok(now.available.some((v) => v.id === 'OntologyEditor'), 'the + offers the Ontology again');

    // Undo takes the last change back (the Ontology comes back), Redo makes it again.
    await app.api('POST', '/api/edits/undo', {});
    assert.ok(ids(await app.api('GET', '/api/views')).includes('OntologyEditor'), 'Undo: the Ontology is back');
    await app.api('POST', '/api/edits/redo', {});
    assert.deepEqual(ids(await app.api('GET', '/api/views')), custom, 'Redo: gone again');

    // Saved with a version, and back after a switch away and back.
    await app.api('POST', '/api/world-admin/save', { name: 'with my views' });
    const mine = (await app.api('GET', '/api/versions')).current;
    assert.ok(mine > 1, `saved as a version of its own (v${mine})`);
    await app.api('POST', '/api/versions/1/switch', {});
    assert.deepEqual(ids(await app.api('GET', '/api/views')), suggested, 'version 1: the suggested views');
    await app.api('POST', `/api/versions/${mine}/switch`, {});
    assert.deepEqual(ids(await app.api('GET', '/api/views')), custom, `version ${mine}: its own views again`);

    // A world keeps one view at least.
    for (const id of custom.slice(1)) await view(app, { id, on: false });
    assert.deepEqual(ids(await app.api('GET', '/api/views')), ['Docs']);
    await assert.rejects(view(app, { id: 'Docs', on: false }), /at least one view/);
  } finally { app.stop(); }
});

test('a world file says its views, and they come back from it', () => {
  const hubPath = path.join(tempDir('world-views-file-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const file = JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds/brake-job.world.json'), 'utf8'));
  delete file.views;
  const ws = new Workspace(hubPath);
  ws.replaceAll(worldRows({ ...file, views: ['Board', 'Docs'] }, hubPath));
  assert.equal(ws.get('__meta__', 'world-views').JsonValue, '["Board","Docs"]');
  assert.deepEqual(worldFile(ws).views, ['Board', 'Docs'], 'out again in the file, in order');
  ws.replaceAll(worldRows(file, hubPath));
  assert.equal(ws.get('__meta__', 'world-views').JsonValue, null, 'a file that names no views lays none');
  assert.equal('views' in worldFile(ws), false, 'and goes out naming none');
  assert.throws(() => worldRows({ ...file, views: ['Board', 'Board'] }, hubPath), /twice/);
});

// Every built-in world names a small collection of views, 3 to 7, so a person sees the mix-and-match at once (owner, 2026-12-21: "they don't always need
// to be exactly the same 3 or 5 ... the initial template should demonstrate a small collection"). A world made for one picture opens in it, and says its
// own picture; a town with no picture of its own opens on the Street, and a world started from scratch, which has no street, on the Graph. Every id is a visualizer of the catalog, and the lists are not all one list.
// Hello World is the exception since 2027-01-01 (owner: "The Hello world project needs to start with just Graph visualizer"): it shows the Graph alone.
const MADE_FOR = { 'hack-q': 'HelpDesk', 'rosas-garage': 'Garage', 'brake-job': 'Workflow', 'family-fair': 'Fair', 'starter-fair': 'Fair', 'valley-line': 'Railway', 'railroad-open-world': 'Railway', 'corner-kitchen': 'Kitchen',
  'linden-family': 'FamilyTree', 'town-hall': 'TownHall', administration: 'Board', 'anns-brakes': 'Garage', 'valley-line-day-one': 'Railway', 'four-generations': 'FamilyTree', 'open-crust': 'Pizzeria', 'open-crust-menu': 'Pizzeria', 'pizza-bites': 'Pizzeria', 'roccos-rope-crust': 'Pizzeria', 'from-scratch': 'Graph', 'the-ledger': 'Graph' };
const PICTURE = { 'hack-q': '🎧', 'rosas-garage': '🔧', 'brake-job': '🧭', 'family-fair': '🎡', 'starter-fair': '🎡', 'valley-line': '🚂', 'railroad-open-world': '🛤️', 'corner-kitchen': '🍳', 'linden-family': '🌳', 'town-hall': '🏛️', administration: '🗂️', 'anns-brakes': '🧾', 'valley-line-day-one': '🚂', 'four-generations': '🌳', 'open-crust': '🍕', 'open-crust-menu': '🍕', 'from-scratch': '🌍' };
const DRAWN = new Set(['pizza-bites', 'roccos-rope-crust', 'the-ledger']);
test('every built-in world names 3 to 8 views (its picture first, and the Graph; Hello World the Graph alone), and a world made for one picture says its own picture', () => {
  const hubPath = path.join(tempDir('world-views-built-in-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const known = new Set(visualizerIds()), lists = new Set();
  for (const name of fs.readdirSync(path.join(PROJECT, 'worlds')).filter((f) => f.endsWith('.world.json'))) {
    const id = name.replace('.world.json', '');
    const file = JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds', name), 'utf8'));
    if (id === 'from-scratch') assert.deepEqual(file.views, ['Graph'], 'Hello World shows the Graph alone');
    else assert.ok(file.views.length >= 3 && file.views.length <= 8, `${name} names ${file.views.length} views; a built-in world shows 3 to 8 (the HermiT validator, second, made it eight for two)`);
    assert.equal(file.views[0], MADE_FOR[id] ?? 'Street', `${name} opens in its own picture`);
    assert.ok(file.views.includes('Graph'), `${name} shows the Graph`);
    assert.equal(new Set(file.views).size, file.views.length, `${name} names no view twice`);
    for (const v of file.views) assert.ok(known.has(v), `${name}: ${v} is no visualizer of the catalog`);
    assert.equal(worldRows(file, hubPath).__meta__.find((r) => r.MetaKey === 'world-views').JsonValue, JSON.stringify(file.views), `${name}: laid as its world-views`);
    lists.add(JSON.stringify(file.views.slice(1)));
    if (DRAWN.has(id)) {
      // (a picture drawn for the world, not an emoji: Rocco's pizza with its rope crust)
      assert.match(file.picture.svg, /^<svg viewBox="0 0 64 64">/, `${name}: its own drawing`);
      assert.equal(worldFile((() => { const ws = new Workspace(hubPath); ws.replaceAll(worldRows(file, hubPath)); return ws; })()).picture.svg, file.picture.svg, `${name}: its drawing goes out in its file again`);
    } else if (MADE_FOR[id]) {
      assert.deepEqual(file.picture, { emoji: PICTURE[id] }, `${name}: its own picture`);
      assert.equal(worldFile((() => { const ws = new Workspace(hubPath); ws.replaceAll(worldRows(file, hubPath)); return ws; })()).picture.emoji, PICTURE[id], `${name}: its picture goes out in its file again`);
    } else assert.equal(file.picture, undefined, `${name} states no picture: it is shown with its type's`);
  }
  assert.ok(lists.size >= 6, 'the built-in worlds do not all show the same views: the mix is the point');
});

test('Rosa\'s Garage opens on its Garage tab, and the + lists every other visualizer, Docs and Discuss first', { timeout: 4 * 60 * 1000 }, async () => {
  const app = await startApp({ port: 44136, engine: 'typescript', env: { RULEBOOK_PATH: worldHub('rosas-garage.world.json') } });
  const page = await openPage('http://127.0.0.1:44136/', { timeoutMs: 30000 });
  try {
    await page.size(1500, 900);
    const { named, views, available } = await app.api('GET', '/api/views');
    assert.equal(named, true);
    const own = JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds/rosas-garage.world.json'), 'utf8')).views;
    assert.deepEqual(ids({ views }), own);
    assert.equal(own[0], 'Garage');
    assert.deepEqual(available.map((v) => v.id).sort(), visualizerIds().filter((id) => !own.includes(id)).sort(), 'the + is every other visualizer');
    assert.deepEqual(available.slice(0, 2).map((v) => v.id), ['Docs', 'Discuss'], 'Docs and Discuss first');
    await page.until(`document.querySelector('#steps .step.here')?.dataset.view === 'Garage'`, 'the world opens on its Garage');
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#steps .line-stops .step')].map((s) => s.dataset.view)`), own, 'its tabs');
    await page.run(`document.querySelector('#steps .line-add').click()`);
    await page.until(`${OFFERED}.length === ${available.length}`, 'the view picker');
    assert.deepEqual((await page.run(OFFERED)).sort(), available.map((v) => v.id).sort());
    for (const picture of ['Street', 'Fair', 'Railway', 'Kitchen']) assert.ok(available.some((v) => v.id === picture), `${picture} is offered`);
    await shoot(page, 'garage-views-plus.png');
    assert.deepEqual(page.errors(), [], 'the page threw nothing');
  } finally { await page.close(); app.stop(); }
});

test('the line is one row of views with a + after the last: the + installs, the tab\'s menu moves and removes, F5 keeps the view', { timeout: 4 * 60 * 1000 }, async () => {
  const app = await startApp({ port: 44132, engine: 'typescript' });
  // (the Garage installed first, for the address of before that names it)
  await view(app, { id: 'Garage', on: true });
  const page = await openPage('http://127.0.0.1:44132/?stop=Street', { timeoutMs: 30000 });
  const tabs = `[...document.querySelectorAll('#steps .line-stops .step')].map((s) => s.dataset.view)`;
  try {
    await page.size(1500, 900);
    const { views, available } = await app.api('GET', '/api/views');
    await page.until(`document.querySelectorAll('#steps .line-stops .step').length === ${views.length}`, 'the line of views');
    assert.deepEqual(await page.run(tabs), views.map((v) => v.id), 'one tab for each view, in order');
    assert.equal(await page.run(`document.querySelector('#steps .step.here').dataset.view`), 'Street');
    assert.equal(await page.run(`document.querySelector('#visualizer-tabs')`), null, 'no second row of tabs');
    assert.match(await page.run(`document.getElementById('stop-editor').getAttribute('src')`), /^\/street\//);
    assert.ok(await page.run(`(() => { const tops = [...document.querySelectorAll('#steps .line-stops .step, #steps .line-add')].map((s) => s.getBoundingClientRect().top); return Math.max(...tops) - Math.min(...tops) < 12; })()`), 'the tabs and the + are one row');
    // An address of before: the street stop and a visualizer named beside it.
    await page.run(`location.href = '/?stop=street&visualizer=Garage'`);
    await page.until(`document.querySelector('#steps .step.here')?.dataset.view === 'Garage' && location.search === '?stop=Garage'`, 'an address of before is the view it named, and the address says it');
    await page.run(`location.href = '/?stop=owl'`);
    await page.until(`document.querySelector('#steps .step.here')?.dataset.view === 'OwlAndShacl'`, 'a stop of before is the view that wears it');

    // The + lists exactly the views not installed.
    await page.run(`document.querySelector('#steps .line-add').click()`);
    await page.until(`${OFFERED}.length === ${available.length}`, 'the view picker');
    assert.deepEqual((await page.run(OFFERED)).sort(), available.map((v) => v.id).sort());
    await shoot(page, 'line-plus.png');
    const extra = available[0].id;
    await page.run(`document.querySelector('#view-pick [data-view-pick="${extra}"]').click()`);
    await page.until(`document.querySelector('#steps .step.here')?.dataset.view === ${JSON.stringify(extra)}`, 'installed, and shown');
    assert.equal((await page.run(tabs)).at(-1), extra, 'its tab is the last');
    assert.equal(await page.run(`document.querySelectorAll('#steps .line-add').length`), 1);
    // F5 at its address: the same view.
    await page.reload();
    await page.until(`document.querySelector('#steps .step.here')?.dataset.view === ${JSON.stringify(extra)}`, 'after F5, the same view');
    // The tab's menu: move it left, then remove it.
    await page.run(`document.querySelector('#steps .step.here .step-menu').click()`);
    await page.until(`document.querySelector('.line-view-menu [data-move="-1"]')`, 'the tab\'s menu');
    await shoot(page, 'line-tab-menu.png');
    await page.run(`document.querySelector('.line-view-menu [data-move="-1"]').click()`);
    await page.until(`(${tabs}).at(-2) === ${JSON.stringify(extra)}`, 'moved one to the left');
    await page.run(`document.querySelector('#steps .step.here .step-menu').click()`);
    await page.until(`document.querySelector('.line-view-menu [data-remove]')`, 'the menu again');
    await page.run(`document.querySelector('.line-view-menu [data-remove]').click()`);
    await page.until(`!(${tabs}).includes(${JSON.stringify(extra)}) && document.querySelector('#steps .step.here')`, 'removed, and on its neighbour');
    // Undo, from the header: the view comes back in the line.
    // (once the header offers it. Removing a view goes to its neighbour's page, and that page draws its line of views before its header has asked what there
    // is to undo: until then the button is disabled and says "Nothing to undo", and a click on it does nothing. The test clicked at once; here the header
    // had usually answered by then, on GitHub's runner it had not, and the tab never came back: red every night until 2026-12-25.)
    await page.until(`document.getElementById('undo') && !document.getElementById('undo').disabled`, 'the header offers Undo');
    await page.run(`document.getElementById('undo').click()`);
    await page.until(`(${tabs}).includes(${JSON.stringify(extra)})`, 'Undo: the tab is back');
    await shoot(page, 'line-after-undo.png');
    assert.deepEqual(page.errors(), [], 'the page threw nothing');
  } finally { await page.close(); app.stop(); }
});

// Every visualizer of the catalog, installed or not, on a world of each type: its page opens and throws nothing.
for (const [n, label, file] of [[3, 'a Town', null], [4, 'an Administration world', 'administration.world.json'], [5, 'a Process', 'brake-job.world.json']]) {
  test(`every visualizer of the catalog opens on ${label}`, { timeout: 15 * 60 * 1000 }, async () => {
    const port = 44130 + n;
    const app = await startApp({ port, engine: 'typescript', env: file ? { RULEBOOK_PATH: worldHub(file) } : {} });
    try {
      const { views, available } = await app.api('GET', '/api/views');
      // Install every one the + offers, so each is a view of this world.
      for (const v of available) await view(app, { id: v.id, on: true });
      const all = ids(await app.api('GET', '/api/views'));
      assert.deepEqual([...all].sort(), visualizerIds().sort(), 'every visualizer of the catalog is a view of the world');
      for (const id of all) {
        const page = await openPage(`http://127.0.0.1:${port}/?stop=${id}`, { timeoutMs: 40000 });
        try {
          await page.size(1500, 900);
          await page.until(`document.querySelector('#steps .step.here')?.dataset.view === ${JSON.stringify(id)} && document.body.dataset.view === ${JSON.stringify(id)}`, `${id}: the view is drawn`);
          const external = await page.run(`!document.getElementById('visualizer-external').hidden`);
          if (!external) await page.until(`(() => { const d = document.getElementById('stop-editor').contentDocument; return d && d.readyState === 'complete' && d.body && d.body.childElementCount > 0; })()`, `${id}: its page is loaded`);
          await new Promise((r) => setTimeout(r, 2500));
          const bad = await page.run(`document.getElementById('message').classList.contains('bad') ? document.getElementById('message').textContent : ''`);
          assert.equal(bad, '', `${id} on ${label}: no error is shown`);
          if (['Board', 'Graph', 'OwlAndShacl', 'PostgresTables', 'Excel', 'Docs', views[0].id].includes(id)) await shoot(page, `view-${file ? file.split('.')[0] : 'world'}-${id}.png`);
          assert.deepEqual(page.errors(), [], `${id} on ${label}: the page threw nothing`);
        } finally { await page.close(); }
      }
    } finally { app.stop(); }
  });
}
