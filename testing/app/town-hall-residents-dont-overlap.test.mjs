// Town Hall: two residents of one ward stand far enough apart that their "represented by ..." labels do not overlap (Small Worlds films, 2026-12-21: Pia moved to
// the South Ward stood 84 units from Tomas and the two labels printed over each other).
// Run: node --test testing/app/town-hall-residents-dont-overlap.test.mjs        (port 43448)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function townHall() {
  const hubPath = path.join(tempDir('hall-labels-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'town-hall.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([n, data]) => [n, { data }])) });
  return hubPath;
}

test('two residents in one ward: their "represented by" labels (and their pictures) do not overlap', { timeout: 300000 }, async () => {
  const port = 43448, app = await startApp({ port, env: { RULEBOOK_PATH: townHall() } });
  const page = await openPage(`http://127.0.0.1:${port}/town-hall/`);
  try {
    await page.size(1500, 900);
    await page.until('window.townHall?.plan() && document.querySelectorAll(".person .rep").length >= 2', 'the residents');
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'Pia', property: 'livesInWard', object: 'SouthWard' }, { op: 'unstate', subject: 'Pia', property: 'livesInWard', object: 'NorthWard' }] });
    await page.until(`window.townHall.plan().residents.every((r) => r.ward === 'SouthWard')`, 'both residents in the South Ward');
    await page.until(`['Pia', 'Tomas'].every((id) => { const a = window.townHall.at(id); return a.x === a.tx && a.y === a.ty; })`, 'both have walked to their places');
    const labels = await page.run(`[...document.querySelectorAll('.person[data-person] .rep')].filter((t) => t.textContent).map((t) => { const r = t.getBoundingClientRect(); return { who: t.closest('.person').dataset.person, x: r.x, r: r.right, y: r.y, b: r.bottom }; })`);
    assert.ok(labels.length >= 2, 'both residents say who represents them');
    for (let i = 0; i < labels.length; i++) for (let j = i + 1; j < labels.length; j++) {
      const a = labels[i], b = labels[j];
      assert.ok(!(a.x < b.r && a.r > b.x && a.y < b.b && a.b > b.y), `${a.who}'s label ${JSON.stringify(a)} overlaps ${b.who}'s ${JSON.stringify(b)}`);
    }
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('four residents of one ward (two arrive late): no label is printed over another resident or label (the Town Hall film, 2026-12-22: Ben\'s "represented by" ran over Ivo)', { timeout: 300000 }, async () => {
  const port = 43449, app = await startApp({ port, env: { RULEBOOK_PATH: townHall() } });
  const page = await openPage(`http://127.0.0.1:${port}/town-hall/`);
  try {
    await page.size(1500, 900);
    await page.until('window.townHall?.plan() && document.querySelectorAll(".person .rep").length >= 2', 'the residents');
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'join', label: 'Ana' }, { op: 'join', label: 'Ben' }] });
    await app.api('POST', '/api/world/edit', { ops: ['Ana', 'Ben'].map((who) => ({ op: 'state', subject: who, property: 'livesInWard', object: 'SouthWard' })) });
    // (first the page has seen both residents in their ward, then all four have stopped walking. The other way round the measure was sometimes taken in the
    // middle of the walk: a look between the two changes showed Ana and Ben standing where the newly joined stand, "at their places", and the next look,
    // which brought their ward and their labels, set them walking as the boxes were read. About one run in four was red: "Ana's label overlaps Ben's label".)
    await page.until(`['Ana', 'Ben'].every((id) => document.querySelector('.person[data-person=' + id + '] .rep')?.textContent)`, 'Ana and Ben are represented');
    const atPlaces = `['Ivo', 'Tomas', 'Ana', 'Ben'].every((id) => { const a = window.townHall.at(id); return a && a.x === a.tx && a.y === a.ty; })`;
    await page.until(atPlaces, 'all four have walked to their places');
    // (and they are still there a moment later: the look that brings a label is drawn before the places it gives are walked to)
    await new Promise((r) => setTimeout(r, 1200));
    await page.until(atPlaces, 'all four are at their places, and stay');
    const boxes = await page.run(`[...document.querySelectorAll('.person[data-person]')].filter((p) => ['Ivo', 'Tomas', 'Ana', 'Ben'].includes(p.dataset.person)).map((p) => { const rect = (e) => { const r = e.getBoundingClientRect(); return { x: r.x, r: r.right, y: r.y, b: r.bottom }; }; return { who: p.dataset.person, label: rect(p.querySelector('.rep')), head: rect(p.querySelector('.ring')) }; })`);
    const hit = (a, b) => a.x < b.r && a.r > b.x && a.y < b.b && a.b > b.y;
    for (const a of boxes) for (const b of boxes) {
      assert.ok(a.who === b.who || !hit(a.label, b.label), `${a.who}'s label overlaps ${b.who}'s label`);
      assert.ok(a.who === b.who || !hit(a.label, b.head), `${a.who}'s label is printed over ${b.who}'s head`);
    }
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
