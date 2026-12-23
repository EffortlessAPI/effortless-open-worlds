// Changing a ride's minimum in the Fair states a new height board from the world's now (owner, 2026-12-22, option A: "the board's changes are facts with a
// time"; notes/the-fair-turns-and-its-board.md, "A ride's height limits have a history"). On the Comet's height board, − twice with the mouse: each press is one
// change, a new board in force from now with the minimum 10 cm lower (and the board that said no end in force until now). The post draws 100; Max, turned away
// at 15:00 against 120, is still turned away; the Dashboard lists the Comet's boards in the order they went up, and Max's turn says what it was checked against.
// FAIR_BOARD_SHOTS=<folder> keeps the pictures (the Fair after the change, the Dashboard with Max picked).
// Run: node --test testing/app/fair-board-gesture.test.mjs        (port 44393)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';
import { turnOps } from './fair-turn.mjs';

function familyFair() {
  const hubPath = path.join(tempDir('fair-board-gesture-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([n, data]) => [n, { data }])) });
  return hubPath;
}
const AT = (hms) => `2026-12-20T${hms}Z`;
const SHOTS = process.env.FAIR_BOARD_SHOTS || null;
const value = (w, id, property) => w.values.find((v) => v.individual === id && v.property === property)?.value ?? null;
const instant = (v) => (v == null ? null : new Date(String(v).replace(' ', 'T')).toISOString().replace('.000', ''));

test('− on the Comet\'s height board states a new board from now; the post draws 100, and Max\'s turn at 15:00 stays turned away', { timeout: 300000 }, async () => {
  const port = 44393, app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: familyFair() } });
  const page = await openPage(`http://127.0.0.1:${port}/fair/`);
  try {
    await page.size(1920, 1080);
    await page.until('window.fair?.plan() && document.querySelectorAll(".ride").length === 3', 'the fair');
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: AT('15:00:00'), running: false }, ...turnOps('Max', 'Comet', AT('15:00:00'))] });
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: AT('15:05:00'), running: false }] });
    await page.run('window.postMessage({ type: "erb-look" }, location.origin)');
    await page.until('window.fair.plan().people.find((p) => p.id === "Max")?.where === "too-short"', 'Max turned away from the Comet');
    await page.until('document.querySelector(\'.height-board[data-board="Comet"]\')?.dataset.cm === "120"', 'the Comet\'s post at 120');

    // The gesture, with the mouse: − on the Comet's height board, twice.
    for (const want of ['110', '100']) {
      const at = await page.run('(() => { const r = document.querySelector(\'.height-board[data-board="Comet"] [data-board-step="lower"]\').getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()');
      await page.click(at.x, at.y);
      await page.until(`document.querySelector('.height-board[data-board="Comet"]')?.dataset.cm === ${JSON.stringify(want)}`, `the post at ${want}`);
    }

    const w = await app.api('GET', '/api/world');
    const boards = w.links.filter((l) => l.subject === 'Comet' && l.property === 'hasBoard').map((l) => l.object);
    assert.equal(boards.length, 3, 'the opening board and the two that went up');
    const said = (id) => ({ min: Number(value(w, id, 'minHeight')), from: instant(value(w, id, 'inForceFrom')), until: instant(value(w, id, 'inForceUntil')) });
    assert.deepEqual(said('CometBoard'), { min: 120, from: AT('09:00:00'), until: AT('15:05:00') }, 'the opening board is in force until the change');
    const later = boards.filter((b) => b !== 'CometBoard').map(said).sort((a, b) => a.min - b.min);
    assert.deepEqual(later, [{ min: 100, from: AT('15:05:00'), until: null }, { min: 110, from: AT('15:05:00'), until: AT('15:05:00') }], 'each press a board from now, the one before it closed');
    assert.ok(w.individuals.some((i) => i.label === "The Comet's height board, from 3:05:00 PM"), 'a board is named for its ride and its moment');
    assert.equal(Number(value(w, 'Comet', 'minHeightNow')), 100);
    const max = w.individuals.find((i) => i.label.startsWith("Max's turn on The Comet")).id;
    assert.equal(value(w, max, 'stage'), 'turned-away', "Max's turn, checked at 15:00:10 against 120, is still turned away");
    assert.equal(Number(value(w, max, 'rideMinCm')), 120);
    assert.ok(!w.links.some((l) => l.subject === 'Max' && l.property === 'hasRidden' && l.object === 'Comet'), 'he has not ridden the Comet');
    await page.until('window.fair.plan().people.find((p) => p.id === "Max")?.where === "too-short"', 'Max still beside the Comet under its sign');
    if (SHOTS) { fs.mkdirSync(SHOTS, { recursive: true }); await page.shot(path.join(SHOTS, 'fair-after-board-change.png'), { width: 1920, height: 1080 }); }

    // The Dashboard: the Comet's boards in the order they went up, and Max's turn with the limits it was checked against.
    await page.run('window.fair.face("board"); window.fair.pick("Max")');
    await page.until('document.querySelectorAll(\'.boards [data-board-of="Comet"] .board-step\').length === 3', 'the Comet\'s three boards on the dashboard');
    const rows = await page.run('[...document.querySelectorAll(\'.boards [data-board-of="Comet"] .board-step\')].map((b) => [b.querySelector(".limit").title, b.querySelector(".limit").textContent.trim(), b.querySelector(".when").textContent.trim()])');
    assert.deepEqual(rows[0], ["The Comet's height board", 'at least 120 cm', 'from 9:00:00 AM until 3:05:00 PM']);
    assert.deepEqual(rows.slice(1).map((r) => r[2].slice(0, 'from 3:05:00 PM'.length)), ['from 3:05:00 PM', 'from 3:05:00 PM']);
    await page.until(`!!document.querySelector('.dossier[data-person="Max"] .turn[data-turn=${JSON.stringify(max)}] [data-value=${JSON.stringify(`${max}|rideMinCm`)}]')`, "Max's turn, checked against");
    assert.equal(await page.run(`document.querySelector('[data-value=${JSON.stringify(`${max}|rideMinCm`)}]').textContent`), '120 cm');
    if (SHOTS) await page.shot(path.join(SHOTS, 'dashboard-board-history.png'), { width: 1920, height: 1080 });
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
