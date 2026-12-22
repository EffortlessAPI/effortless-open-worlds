// The Workflow is an editor (owner, 2026-12-21: "The workflow visualizer should also support drag drop to create new edges, and/or to add new nodes. The
// whole thing should be a really nice workflow editor ... the bespoke editor is the conceptual front end for the entire ontology, tip-to-tail"). Every
// gesture on the board is one change of the world, said as the facts it is through POST /api/world/edit, and the board draws what the world then holds:
//  - a step's handle dragged onto another step states "<step> leads to <that step>", and the drop hint says that fact before the button is let go;
//  - the handle dragged onto the empty board asks a name there: a newcomer joins and "<step> leads to <name>" is stated in one change, Domain and range
//    concludes the newcomer is a step, and it stands on the board;
//  - an arrow clicked is picked, and its cross takes the stated "leads to" away.
// Each is done with the mouse in headless Chrome, on A Brake Job (worlds/brake-job.world.json).
// Run: node --test testing/app/workflow-editor.test.mjs   (port 43491)
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

const at = (sel) => `(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`;
const leads = async (app) => (await app.api('GET', '/api/world')).links.filter((l) => l.property === 'leadsTo' && l.stated).map((l) => `${l.subject}>${l.object}`).sort();

let app;
const reset = async () => {
  // (each test starts from the world as the file lays it: the changes a test made are put back with the pages' own edit)
  const now = await leads(app), want = ['CarComesIn>Inspect', 'CarComesIn>OrderPads', 'Inspect>ReplacePads', 'OrderPads>ReplacePads', 'ReplacePads>TestDrive', 'TestDrive>Invoice'];
  const ops = [...now.filter((x) => !want.includes(x)).map((x) => { const [s, o] = x.split('>'); return { op: 'unstate', subject: s, property: 'leadsTo', object: o }; }),
    ...want.filter((x) => !now.includes(x)).map((x) => { const [s, o] = x.split('>'); return { op: 'state', subject: s, property: 'leadsTo', object: o }; })];
  if (ops.length) await app.api('POST', '/api/world/edit', { ops });
};
before(async () => {
  const hubPath = path.join(tempDir('workflow-editor-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds/brake-job.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  app = await startApp({ port: 43491, env: { RULEBOOK_PATH: hubPath } });
});
after(() => app?.stop());

const open = async () => {
  const page = await openPage('http://127.0.0.1:43491/v2/workflow/', { timeoutMs: 30000 });
  await page.size(1500, 900);
  await page.until('document.querySelectorAll(".step").length >= 6', 'the steps');
  return page;
};

test('a step\'s handle dragged onto another step states that it leads to it, and the drop hint says so first', { timeout: 180000 }, async () => {
  await reset();
  const page = await open();
  try {
    assert.ok(!(await leads(app)).includes('Inspect>TestDrive'));
    const from = await page.run(at('.step[data-step="Inspect"] .handle'));
    assert.ok(from, 'every step has a handle on its right edge');
    const to = await page.run(at('.step[data-step="TestDrive"] h3'));
    await page.drag(from.x, from.y, to.x, to.y, { hold: true });
    await page.until('document.querySelector(".step[data-step=TestDrive]").classList.contains("drop-target")', 'Test drive lit as where the link will land');
    assert.equal(await page.run('document.getElementById("drop-hint").textContent'), 'Inspect leads to Test drive', 'the hint says the fact about to be stated');
    assert.equal(await page.run('document.getElementById("rubber").hidden'), false, 'the link drawn follows the pointer');
    await page.click(to.x, to.y);
    await page.until('window.workflow.arrows().some(([s, o]) => s === "Inspect" && o === "TestDrive")', 'the arrow drawn on the board');
    assert.ok((await leads(app)).includes('Inspect>TestDrive'), 'the world holds the fact');
    assert.equal(await page.run('document.getElementById("rubber").hidden'), true);
    assert.equal(await page.run('document.getElementById("drop-hint").hidden'), true);
    // a link let go on the step it began at, or on a link already said, states nothing
    const self = await page.run(at('.step[data-step="Invoice"] .handle')), inv = await page.run(at('.step[data-step="Invoice"] h3'));
    await page.drag(self.x, self.y, inv.x, inv.y);
    const twice = await page.run(at('.step[data-step="ReplacePads"] .handle')), td = await page.run(at('.step[data-step="TestDrive"] h3'));
    await page.drag(twice.x, twice.y, td.x, td.y, { hold: true });
    assert.equal(await page.run('document.getElementById("drop-hint").textContent'), 'Replace pads leads to Test drive is said already');
    await page.click(td.x, td.y);
    await new Promise((r) => setTimeout(r, 800));
    assert.deepEqual((await leads(app)).filter((x) => x.startsWith('Invoice>') || x === 'ReplacePads>TestDrive'), ['ReplacePads>TestDrive']);
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); }
});

test('the handle dragged onto the empty board names a new step there: it joins with "leads to" in one change, and the world concludes it is a step', { timeout: 180000 }, async () => {
  await reset();
  const page = await open();
  try {
    const before = (await app.api('GET', '/api/world')).individuals.length;
    const from = await page.run(at('.step[data-step="ReplacePads"] .handle'));
    // an empty place of the board: under Replace pads, which stands alone in its column
    const spot = await page.run(`(() => { const b = document.getElementById('board').getBoundingClientRect(), s = document.querySelector('.step[data-step="ReplacePads"]').getBoundingClientRect(); return { x: s.left + s.width / 2, y: Math.min(b.bottom - 14, s.bottom + 60) }; })()`);
    assert.equal(await page.run(`(() => { const e = document.elementFromPoint(${spot.x}, ${spot.y}); return !!e.closest('#board') && !e.closest('.step'); })()`), true, 'the spot is the empty board');
    await page.drag(from.x, from.y, spot.x, spot.y, { hold: true });
    await page.until('document.getElementById("board").classList.contains("drop-new")', 'the board lit as where a new step goes');
    assert.equal(await page.run('document.getElementById("drop-hint").textContent'), 'A new step: Replace pads leads to it');
    await page.click(spot.x, spot.y);
    await page.until('!document.getElementById("new-step").hidden && document.activeElement === document.getElementById("new-step-name")', 'its name asked where it was let go');
    await page.type('Bleed brakes');
    await page.run('document.getElementById("new-step").requestSubmit()');
    await page.until('document.querySelector(".step[data-step=Bleedbrakes]")', 'Bleed brakes on the board');
    const world = await app.api('GET', '/api/world');
    assert.equal(world.individuals.length, before + 1, 'one newcomer');
    assert.ok(world.links.some((l) => l.property === 'leadsTo' && l.subject === 'ReplacePads' && l.object === 'Bleedbrakes' && l.stated), 'Replace pads leads to Bleed brakes, stated');
    assert.ok(world.isA.some((m) => m.individual === 'Bleedbrakes' && m.class === 'Step' && !m.stated), 'and a step, concluded (Domain and range)');
    assert.equal(await page.run('document.querySelector(".step[data-step=Bleedbrakes]").dataset.state'), 'waiting', 'waiting for Replace pads');
    assert.equal(await page.run('document.getElementById("new-step").hidden'), true);
    assert.deepEqual(await page.errors(), []);
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'leave', id: 'Bleedbrakes' }] });
  } finally { await page.close(); }
});

test('an arrow clicked is picked, and its cross takes the stated "leads to" away', { timeout: 180000 }, async () => {
  await reset();
  const page = await open();
  try {
    const mid = await page.run(`(() => { const p = document.querySelector('#arrow-hits .arrow-hit[data-from="ReplacePads"][data-to="TestDrive"]'); const m = p.getPointAtLength(p.getTotalLength() / 2), r = p.ownerSVGElement.getScreenCTM(); const q = new DOMPoint(m.x, m.y).matrixTransform(r); return { x: q.x, y: q.y }; })()`);
    await page.click(mid.x, mid.y);
    await page.until('JSON.stringify(window.workflow.arrowPicked()) === \'["ReplacePads","TestDrive"]\'', 'the arrow picked');
    assert.ok(await page.run('document.querySelector("#arrow-paths .arrow[data-from=ReplacePads][data-to=TestDrive]").classList.contains("picked")'));
    const x = await page.run(at('#arrow-picked .arrow-x'));
    assert.ok(x, 'the picked arrow wears a cross');
    assert.equal(await page.run('document.querySelector("#arrow-picked .arrow-x title").textContent'), 'Take away: Replace pads leads to Test drive');
    await page.click(x.x, x.y);
    await page.until('!window.workflow.arrows().some(([s, o]) => s === "ReplacePads" && o === "TestDrive")', 'the arrow gone from the board');
    assert.ok(!(await leads(app)).includes('ReplacePads>TestDrive'), 'the fact taken away');
    assert.equal(await page.run('window.workflow.arrowPicked()'), null);
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); }
});

test('an arrow that passes under a card is picked where it shows, and its cross is drawn over the cards', { timeout: 180000 }, async () => {
  await reset();
  // Replace pads leads to Bleed brakes, which leads to Test drive: the arrow from Replace pads to Test drive passes the column Bleed brakes stands in
  await app.api('POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'ReplacePads', property: 'leadsTo', objectNamed: 'Bleed brakes' }] });
  await app.api('POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'Bleedbrakes', property: 'leadsTo', object: 'TestDrive' }] });
  const page = await open();
  try {
    await page.until('document.querySelector(".step[data-step=Bleedbrakes]")', 'Bleed brakes on the board');
    const point = (frac) => `(() => { const p = document.querySelector('#arrow-hits .arrow-hit[data-from="ReplacePads"][data-to="TestDrive"]'); const m = p.getPointAtLength(p.getTotalLength() * ${frac}), q = new DOMPoint(m.x, m.y).matrixTransform(p.ownerSVGElement.getScreenCTM()); return { x: q.x, y: q.y }; })()`;
    const mid = await page.run(point(0.5));
    assert.ok(await page.run(`!!document.elementFromPoint(${mid.x}, ${mid.y}).closest('.step[data-step="Bleedbrakes"]')`), 'its middle is under Bleed brakes');
    const near = await page.run(point(0.08));
    await page.click(near.x, near.y);
    await page.until('JSON.stringify(window.workflow.arrowPicked()) === \'["ReplacePads","TestDrive"]\'', 'picked where it shows');
    const x = await page.run(at('#arrow-picked .arrow-x'));
    assert.ok(await page.run(`!!document.elementFromPoint(${x.x}, ${x.y}).closest('.arrow-x')`), 'the cross is over the card');
    await page.click(x.x, x.y);
    await page.until('!window.workflow.arrows().some(([s, o]) => s === "ReplacePads" && o === "TestDrive")', 'the arrow gone');
    assert.equal(await page.run('document.querySelector(".step[data-step=TestDrive] .status").textContent'), 'Waiting for Bleed brakes');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); await app.api('POST', '/api/world/edit', { ops: [{ op: 'leave', id: 'Bleedbrakes' }] }); }
});
