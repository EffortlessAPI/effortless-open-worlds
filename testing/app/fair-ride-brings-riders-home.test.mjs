// Two things the Max film's owner saw in cut 8 (2026-12-23), both of the Fair's drawing (the world's times do not change):
//   "When he steps up to the board, there is a glitch": Max, dropped high on the Comet, floated down through the sky to its height board for seconds.
//     Somebody dropped up on a ride whose place is on the ground (its line, its board, beside it) is there at once.
//   "when a ride is over the cart or carriage goes to the exit sign before they get off ... Right now they basically get thrown off the ride, often
//     right at the top": a rider whose turn is on the way out stays in their seat while the ride brings it home (the coaster's run by its exit, the
//     wheel's bottom), and steps off there.
// Each records the drawing frame by frame (window.fair.at, where the plan puts them) and reads the frames.
// Run: node --test testing/app/fair-ride-brings-riders-home.test.mjs        (ports 44395-44396)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';
import { turnOps } from './fair-turn.mjs';

const FLOOR = 432;                                  // the Fair's ground line (fair.js), in the drawing's own units
const AT = (hms) => `2026-12-20T${hms}Z`;
function familyFair() {
  const hubPath = path.join(tempDir('fair-home-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'testing', 'fixtures', 'family-fair-whole-family.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
// Every frame of the drawing, for one person: where the plan puts them, whether they sit in the ride, and where their head is.
const record = (page, id) => page.run(`(() => { window.__frames = []; const me = (window.__recording = (window.__recording || 0) + 1);
  const tick = () => { if (window.__recording !== me) return; const p = window.fair.plan()?.people.find((q) => q.id === ${JSON.stringify(id)}), a = window.fair.at(${JSON.stringify(id)});
  if (p && a) window.__frames.push({ where: p.where, seated: a.seated, x: a.x, y: a.y }); requestAnimationFrame(tick); }; requestAnimationFrame(tick); return true; })()`);
const frames = (page) => page.run('window.__frames');

test('dropped high on the Comet, Max is at its height board at once, never floating down through the sky to it', { timeout: 5 * 60 * 1000 }, async () => {
  const port = 44395, app = await startApp({ port, env: { RULEBOOK_PATH: familyFair() } });
  await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: AT('15:00:00'), running: true, speed: 1 }] });
  const page = await openPage(`http://127.0.0.1:${port}/fair/`);
  try {
    await page.size(1500, 820);
    await page.until('window.fair?.plan() && document.querySelectorAll(".ride").length === 3 && window.fair.at("Max")', 'the fair');
    const from = await page.run(`(() => { const r = document.querySelector('.person[data-person="Max"] .ring').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
    // high on the Comet: near the top of its drop zone, over the lift hill
    const to = await page.run(`(() => { const r = document.querySelector('.ride[data-ride="Comet"] .drop-zone').getBoundingClientRect(); return [r.x + r.width * 0.45, r.y + r.height * 0.2]; })()`);
    await record(page, 'Max');
    await page.drag(from[0], from[1], to[0], to[1], { steps: 12 });
    await page.until(`window.__frames.some((f) => f.where === 'check')`, 'Max at the height check, as the world says');
    await page.until(`window.__frames.filter((f) => f.where === 'check').length > 20`, 'a few frames of it');
    const atCheck = (await frames(page)).filter((f) => f.where === 'check');
    const high = atCheck.filter((f) => f.y < FLOOR - 20);
    assert.deepEqual(high, [], `while the world has him at the height check, his head is never up over the ride (first frames: ${JSON.stringify(atCheck.slice(0, 3))})`);
    assert.deepEqual(await page.errors(), [], 'the page threw nothing');
  } finally { await page.close(); app.stop(); }
});

test('a ride that ends brings its riders home first: they step off the Comet at its run by the exit, and off the Big Wheel at the bottom', { timeout: 5 * 60 * 1000 }, async () => {
  const port = 44396, app = await startApp({ port, env: { RULEBOOK_PATH: familyFair() } });
  const page = await openPage(`http://127.0.0.1:${port}/fair/`, { timeoutMs: 60000 });
  try {
    await page.size(1500, 820);
    await page.until('window.fair?.plan() && document.querySelectorAll(".ride").length === 3', 'the fair');
    const offAt = async (id, ride) => {
      await record(page, id);
      await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: AT(ride === 'Comet' ? '15:00:00' : '15:10:00'), running: true, speed: 5 }, ...turnOps(id, ride, AT(ride === 'Comet' ? '15:00:00' : '15:10:00'))] });
      await page.run('window.postMessage({ type: "erb-look" }, location.origin)');
      await page.until(`window.__frames.some((f) => f.where === 'riding' && f.seated)`, `${id} seated on ${ride}`);
      await page.until(`window.__frames.some((f) => f.where === 'exiting') && window.__frames.at(-1).where !== 'riding' && !window.__frames.at(-1).seated`, `${id} off ${ride}`);
      const fs_ = await frames(page), first = fs_.findIndex((f) => f.where === 'exiting');
      const after = fs_.slice(first), stepped = after.findIndex((f) => !f.seated);
      assert.ok(stepped > 0, `${id} is still in the seat when the world says the ride is over: the ride brings them home first (frames on the way out: ${JSON.stringify(after.slice(0, 3))})`);
      const last = after[stepped - 1], next = after[stepped];
      assert.ok(Math.hypot(next.x - last.x, next.y - last.y) < 30, `${id} steps off where the seat rests, never thrown to the path (${JSON.stringify([last, next])})`);
      await page.run('window.__recording += 1');
      return last;
    };
    const comet = await page.run(`window.fair.rideAt('Comet')`);
    const leo = await offAt('Leo', 'Comet');
    assert.ok(leo.x > comet.x + comet.w - 120 && leo.y > FLOOR - 120, `Leo steps off the Comet at its run by the exit, low and on the right (${leo.x.toFixed(0)}, ${leo.y.toFixed(0)}; the ride ${comet.x}..${comet.x + comet.w})`);
    const wheel = await page.run(`window.fair.rideAt('BigWheel')`);
    const nora = await offAt('Nora', 'BigWheel');
    assert.ok(Math.abs(nora.x - wheel.cx) < 12 && nora.y > FLOOR - 60, `Nora steps off the Big Wheel at the bottom (${nora.x.toFixed(0)}, ${nora.y.toFixed(0)}; the wheel's middle ${wheel.cx})`);
    assert.deepEqual(await page.errors(), [], 'the page threw nothing');
  } finally { await page.close(); app.stop(); }
});
