// A click picks, in every visualizer, as on the world's graph beside it (owner, 2026-12-20: "I clicked on sam, so it popped up his profile, but then as
// soon as I moved my mouse away he was no longer selected. By contrast, when I click on sam in the world graph - everything highlights sam, his
// relationships, and facts/conclusions/defined values as well. The behavior in the visualizer ... needs to integrate with the full platform. This should
// be true throughout all of the visualizers"). One implementation, app/public/street/scene/pick.js: a click picks a thing and it stays picked (it
// wears .picked, its links stay drawn), its edit pencil opens its card (the click opens none), a click on nothing lets it go, and the graph beside the
// stop picks the same one, both ways (erb-select through the stop's page).
// Run: node --test testing/app/visualizers-pick.test.mjs        (ports 44101-44110, 44187, and 43468)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function world(file) {
  const hubPath = path.join(tempDir('pick-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', file), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const centre = (sel) => `(() => { const el = document.querySelector(${JSON.stringify(sel)}); if (!el) return null; const r = el.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`;
const cardOpen = `!!document.getElementById('card-pop') && !document.getElementById('card-pop').hidden`;
const pickedHere = `[...new Set([...document.querySelectorAll('.picked')].map((el) => el.dataset.thing ?? el.dataset.step ?? el.dataset.id).filter(Boolean))]`;

// Each visualizer, its world, the thing clicked (and where on it), and its page's handle.
const CASES = [
  { name: 'Garage', file: 'rosas-garage.world.json', page: '/garage/', ready: 'window.garage?.plan() && document.querySelectorAll(".vehicle").length === 2', thing: '.person[data-thing="Sam"] .ring', id: 'Sam', api: 'garage', port: 44101 },
  { name: 'Kitchen', file: 'corner-kitchen.world.json', page: '/kitchen/', ready: 'window.kitchen?.plan() && document.querySelectorAll(".cook").length > 0', thing: '.cook', api: 'kitchen', port: 44102 },
  { name: 'Railway', file: 'valley-line.world.json', page: '/railway/', ready: 'window.railway?.plan() && document.querySelectorAll(".train").length > 0', thing: '.train .loco', api: 'railway', port: 44103, prep: 'window.railway.hold(true)' },
  { name: 'Workflow', file: 'brake-job.world.json', page: '/workflow/', ready: 'window.workflow && document.querySelectorAll(".step").length > 0', thing: '.step h3', api: 'workflow', port: 44104 },
  { name: 'Family Tree', file: 'linden-family.world.json', page: '/family-tree/', ready: 'window.familyTree?.plan?.() && document.querySelectorAll(".person").length > 0', thing: '.person .ring', api: 'familyTree', port: 44106 },
  { name: 'Family Map', file: 'linden-family.world.json', page: '/family-map/', ready: 'window.familyMap?.plan?.() && document.querySelectorAll(".person").length > 0', thing: '.person[data-thing="Hugo"] .ring', id: 'Hugo', api: 'familyMap', port: 43468 },
  { name: 'Town Hall', file: 'town-hall.world.json', page: '/town-hall/', ready: 'window.townHall?.plan?.() && document.querySelectorAll(".static-thing").length > 0', thing: '.static-thing.business', api: 'townHall', port: 44108 },
  // (the Pizzeria took a press on a pizza for a drag alone until 2027-01-01, so a click picked nothing: owner, of the Rocco film)
  { name: 'Pizzeria', file: 'pizza-bites.world.json', page: '/pizzeria/', ready: 'window.pizzeria?.plan() && document.querySelectorAll(".pizza .pie").length > 0', thing: '.pizza[data-thing="PriyasPizza"] .pie', id: 'PriyasPizza', api: 'pizzeria', port: 44187 },
  { name: 'Fair', file: 'family-fair.world.json', page: '/fair/', ready: 'window.fair?.plan() && document.querySelectorAll(".person").length > 0', thing: '.person[data-thing="Nora"] .ring', id: 'Nora', api: 'fair', port: 44105 },
];

for (const c of CASES) {
  test(`${c.name}: a click picks, and it stays picked when the pointer moves away; its pencil opens the card; a click on nothing lets go`, { timeout: 300000 }, async () => {
    const app = await startApp({ port: c.port, env: { RULEBOOK_PATH: world(c.file) } });
    const page = await openPage(`http://127.0.0.1:${c.port}${c.page}`);
    try {
      await page.size(1500, 900);
      await page.until(c.ready, `the ${c.name}`);
      if (c.prep) await page.run(c.prep);                  // (the trains stand still where they are)
      await sleep(1500);                                   // (things ease into place)
      const host = `document.querySelector(${JSON.stringify(c.thing)}).closest('[data-thing], [data-step]')`;
      const id = c.id ?? await page.run(`(() => { const h = ${host}; return h.dataset.thing ?? h.dataset.step; })()`);
      // (from here the thing is found by its id: a page may move the one pressed to the top of its layer)
      const mine = `document.querySelector('[data-thing="${id}"], [data-step="${id}"]')`;
      const at = await page.run(centre(c.thing));
      await page.click(at[0], at[1]);
      await page.until(`window.${c.api}.picked() === ${JSON.stringify(id)}`, `${id} picked`);
      await page.hover(4, 890);                            // the pointer leaves
      await sleep(600);
      assert.equal(await page.run(`window.${c.api}.picked()`), id, 'still picked with the pointer elsewhere');
      assert.deepEqual(await page.run(pickedHere), [id], 'it alone wears .picked');
      assert.equal(await page.run(cardOpen), false, 'a click picks; it opens no card');
      if (c.api !== 'workflow') assert.ok((await page.run('window.' + c.api + '.related?.() ?? []')).some((l) => l.s === id || l.o === id), 'its links stay drawn');
      // Its pencil (there, and showing, since it is picked) opens its card.
      const pen = await page.run(`(() => { const p = ${mine}.querySelector('.pencil'); if (!p) return null; const r = p.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2, getComputedStyle(p).opacity]; })()`);
      assert.ok(pen, `${id} has an edit pencil`);
      assert.equal(pen[2], '1', 'the pencil of the one picked shows');
      await page.click(pen[0], pen[1]);
      await page.until(cardOpen, 'the card, from the pencil');
      await page.run(`document.getElementById('card-pop').hidden = true`);
      // A second click on it lets it go.
      await page.click(at[0], at[1]); await page.until(`window.${c.api}.picked() !== ${JSON.stringify(id)}`, 'a second click lets it go');
      assert.deepEqual(await page.run(pickedHere), []);
      assert.deepEqual(await page.errors(), []);
    } finally { await page.close(); app.stop(); }
  });
}

test('the Garage beside the world\'s graph: Sam clicked in the Garage is picked on the graph, and somebody picked on the graph is picked in the Garage', { timeout: 300000 }, async () => {
  const port = 44107, app = await startApp({ port, env: { RULEBOOK_PATH: world('rosas-garage.world.json') } });
  const page = await openPage(`http://127.0.0.1:${port}/?stop=Garage`);
  const inFrame = (frame, js) => page.run(`(() => { const w = document.getElementById(${JSON.stringify(frame)}).contentWindow; return w.eval(${JSON.stringify(js)}); })()`);
  const at = (frame, sel) => page.run(`(() => { const f = document.getElementById(${JSON.stringify(frame)}); const el = f.contentDocument.querySelector(${JSON.stringify(sel)}); if (!el) return null; const a = f.getBoundingClientRect(), r = el.getBoundingClientRect(); return [a.x + r.x + r.width / 2, a.y + r.y + r.height / 2]; })()`);
  try {
    await page.size(1700, 1000);
    await page.until(`(() => { const w = document.getElementById('stop-editor').contentWindow; return w.garage?.plan() && w.document.querySelector('.person[data-thing="Sam"]'); })()`, 'the Garage in the left frame');
    await page.until(`!!document.getElementById('stop-world').contentDocument?.querySelector('.node[data-node="Sam"]')`, 'Sam on the graph');
    await sleep(1500);
    // Sam clicked in the Garage: picked on the graph (which lights his links and his facts there).
    const sam = await at('stop-editor', '.person[data-thing="Sam"] .ring');
    await page.click(sam[0], sam[1]);
    await page.until(`!!document.getElementById('stop-world').contentDocument.querySelector('.node.sel[data-node="Sam"]')`, 'Sam picked on the graph');
    await page.hover(sam[0] + 600, sam[1] + 200);
    await sleep(800);
    assert.equal(await inFrame('stop-editor', 'window.garage.picked()'), 'Sam', 'still picked in the Garage');
    assert.ok(await page.run(`!!document.getElementById('stop-world').contentDocument.querySelector('.node.sel[data-node="Sam"]')`), 'and on the graph');
    // Ann picked on the graph: picked in the Garage.
    const ann = await at('stop-world', '.node[data-node="Ann"]');
    await page.click(ann[0], ann[1]);
    await page.until(`document.getElementById('stop-editor').contentWindow.garage.picked() === 'Ann'`, 'Ann picked in the Garage');
    assert.deepEqual(await inFrame('stop-editor', `[...document.querySelectorAll('.picked')].map((el) => el.dataset.thing)`), ['Ann']);
  } finally { await page.close(); app.stop(); }
});

// Hover, as well as click (owner, 2026-12-22: hovering a person in a picture "should also select them on the graph ... in every picture"): the one
// the pointer is on in the picture is shown on the graph as though picked there, while the pointer stays on them; the pointer leaving brings back the one
// picked before; a hover picks nothing in the picture. One implementation, pick.js (erb-hover through the stop's page), so every picture that picks with
// it hovers with it: shown here on two of them.
for (const c of [
  { name: 'Garage', file: 'rosas-garage.world.json', stop: 'Garage', api: 'garage', ready: 'w.garage?.plan() && w.document.querySelector(\'.person[data-thing="Sam"]\')', hover: '.person[data-thing="Ann"] .ring', hoverId: 'Ann', pick: '.person[data-thing="Sam"] .ring', pickId: 'Sam', port: 44109 },
  { name: 'Fair', file: 'family-fair.world.json', stop: 'Fair', api: 'fair', ready: 'w.fair?.plan() && w.document.querySelector(\'.person[data-thing="Nora"]\')', hover: '.person[data-thing="Theo"] .ring', hoverId: 'Theo', pick: '.person[data-thing="Nora"] .ring', pickId: 'Nora', port: 44110 },
]) {
  test(`the ${c.name} beside the world's graph: the person the pointer is on is shown picked on the graph until the pointer leaves, and the pick comes back`, { timeout: 300000 }, async () => {
    const app = await startApp({ port: c.port, env: { RULEBOOK_PATH: world(c.file) } });
    const page = await openPage(`http://127.0.0.1:${c.port}/?stop=${c.stop}`);
    const at = (frame, sel) => page.run(`(() => { const f = document.getElementById(${JSON.stringify(frame)}); const el = f.contentDocument.querySelector(${JSON.stringify(sel)}); if (!el) return null; const a = f.getBoundingClientRect(), r = el.getBoundingClientRect(); return [a.x + r.x + r.width / 2, a.y + r.y + r.height / 2]; })()`);
    const selOnGraph = `[...document.getElementById('stop-world').contentDocument.querySelectorAll('.node.sel')].map((g) => g.dataset.node)`;
    try {
      await page.size(1700, 1000);
      await page.until(`(() => { const w = document.getElementById('stop-editor').contentWindow; return ${c.ready}; })()`, `the ${c.name} in the left frame`);
      await page.until(`!!document.getElementById('stop-world').contentDocument?.querySelector('.node[data-node="${c.hoverId}"]')`, `${c.hoverId} on the graph`);
      await sleep(1500);
      // A pick first: it is the one the graph goes back to.
      const p = await at('stop-editor', c.pick);
      await page.click(p[0], p[1]);
      await page.until(`${selOnGraph}.join() === ${JSON.stringify(c.pickId)}`, `${c.pickId} picked on the graph`);
      // The pointer on another person: shown picked on the graph, and not picked in the picture.
      const h = await at('stop-editor', c.hover);
      await page.hover(h[0], h[1]);
      await page.until(`${selOnGraph}.join() === ${JSON.stringify(c.hoverId)}`, `${c.hoverId}, pointed at, shown picked on the graph`);
      assert.equal(await page.run(`document.getElementById('stop-editor').contentWindow.${c.api}.picked()`), c.pickId, 'a hover picks nothing in the picture');
      // The pointer leaves: the pick is back on the graph.
      await page.hover(4, 990);
      await page.until(`${selOnGraph}.join() === ${JSON.stringify(c.pickId)}`, `${c.pickId} picked on the graph again once the pointer left`);
      assert.deepEqual(await page.errors(), []);
    } finally { await page.close(); app.stop(); }
  });
}
