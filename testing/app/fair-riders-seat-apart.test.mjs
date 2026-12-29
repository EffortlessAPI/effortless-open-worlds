// Two drawing bugs of the Family Fair seen in the film's rehearsal (owner, 2026-12-22):
//  1. Two riders of one car sat on the same spot: their countdown rings overlapped (numbers read "2025"), and on the car's way back the rings covered the
//     ride's name plate ("ne Comet"). Each rider of a ride has a seat of their own, a ring's width apart, and no ring covers the plate.
//  2. A rider the ride keeps off (Max, 104 cm, on the Comet that wants 120), dropped on the car, stood at the boarding spot over the car and its riders
//     while his red sign was far below. He stands beside the ride at once, right over his sign, clear of the car, the riders and the line.
// Drawing only: who rides and who is too short comes from the world (GET /api/world), never from the page. (Since 2026-12-22 a drop is a turn:
// the line, the height check, the ride; notes/the-fair-turns-and-its-board.md.)
// Run: node --test testing/app/fair-riders-seat-apart.test.mjs        (ports 44151-44152)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { worldOf } from './world.mjs';
import { openPage } from './browser.mjs';

function familyFair() {
  const hubPath = path.join(tempDir('fair-seat-apart-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'testing', 'fixtures', 'family-fair-whole-family.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const box = (r) => ({ x: r.x, y: r.y, w: r.width, h: r.height });
const meets = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
const rect = (page, sel) => page.run(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height }; })()`).then((r) => r && box(r));
const centre = (page, sel) => page.run(`(() => { const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
const dropZone = (page, ride) => page.run(`(() => { const r = document.querySelector('.ride[data-ride="${ride}"] .drop-zone').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height * 0.5]; })()`);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function openFair(port) {
  const app = await startApp({ port, env: { RULEBOOK_PATH: familyFair() } });
  const page = await openPage(`http://127.0.0.1:${port}/fair/`);
  await page.size(1500, 820);
  await page.until('window.fair?.plan() && document.querySelectorAll(".ride").length === 3 && document.querySelectorAll(".person").length === 5', 'the fair');
  return { app, page };
}
async function dragOnto(page, id, ride) {
  const from = await centre(page, `.person[data-person="${id}"] .ring`), to = await dropZone(page, ride);
  await page.drag(from[0], from[1], to[0], to[1], { steps: 14 });
}

test('two riders of one ride are drawn a ring apart at every moment of the ride, and no ring covers the ride\'s name plate', { timeout: 300000 }, async () => {
  const { app, page } = await openFair(44151);
  try {
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', running: true, speed: 2 }] });
    await dragOnto(page, 'Ivy', 'Comet');
    await dragOnto(page, 'Leo', 'Comet');
    await page.until(`['Ivy', 'Leo'].every((id) => window.fair.plan().people.find((p) => p.id === id).where === 'riding') && document.querySelectorAll('.countdown').length === 2`, 'Ivy and Leo riding, with a ring each');
    await wait(1500);                                                                // (they glide into their seats)
    const seen = [];
    for (let i = 0; i < 44; i++) {                                                   // 11 seconds of the car going round (speed 2: well over a lap)
      const m = await page.run(`(() => {
        const ring = (id) => { const g = document.querySelector('.countdown[data-countdown="' + id + '"]'); if (!g) return null; const c = g.querySelector('.track').getBoundingClientRect(), t = g.querySelector('.left').getBoundingClientRect(); return { c: [c.x, c.y, c.width, c.height], t: [t.x, t.y, t.width, t.height] }; };
        const p = document.querySelector('.ride[data-ride="Comet"] .plate-sign rect').getBoundingClientRect();
        return { ivy: ring('Ivy'), leo: ring('Leo'), plate: [p.x, p.y, p.width, p.height] };
      })()`);
      if (m.ivy && m.leo) seen.push(m);
      await wait(250);
    }
    assert.ok(seen.length >= 30, `both rings were on show through the ride (${seen.length} looks)`);
    const b = (a) => ({ x: a[0], y: a[1], w: a[2], h: a[3] });
    for (const m of seen) {
      const dx = m.ivy.c[0] + m.ivy.c[2] / 2 - (m.leo.c[0] + m.leo.c[2] / 2), dy = m.ivy.c[1] + m.ivy.c[3] / 2 - (m.leo.c[1] + m.leo.c[3] / 2);
      assert.ok(Math.hypot(dx, dy) >= m.ivy.c[2] - 1, `the two rings are at least a ring's width apart (${Math.hypot(dx, dy).toFixed(1)} apart, rings ${m.ivy.c[2].toFixed(1)} wide)`);
      assert.ok(!meets(b(m.ivy.t), b(m.leo.t)), 'and their numbers do not overlap');
      for (const who of [m.ivy, m.leo]) assert.ok(!meets(b(who.c), b(m.plate)), `no ring covers the ride's name plate (ring ${who.c.map(Math.round)}, plate ${m.plate.map(Math.round)})`);
    }
  } finally { await page.close(); await app.stop(); }
});

test('a rider the ride keeps off, dropped on the car, stands beside it right over their red sign, clear of the car and its riders', { timeout: 300000 }, async () => {
  const { app, page } = await openFair(44152);
  try {
    // (each drop is a turn: Ivy, then Leo behind her, then Max behind Leo; the clock at three times its speed so Max's height check comes soon)
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', running: true, speed: 3 }] });
    await dragOnto(page, 'Ivy', 'Comet');
    await dragOnto(page, 'Leo', 'Comet');
    await dragOnto(page, 'Max', 'Comet');
    await page.until(`['Ivy', 'Leo'].every((id) => window.fair.plan().people.find((p) => p.id === id).where === 'riding')`, 'Ivy and Leo riding');
    await page.until(`window.fair.plan().people.find((p) => p.id === 'Max').where === 'too-short' && !!document.querySelector('.turned-sign[data-turned="short"]')`, 'the world turns Max away, under a red sign');
    // (dropped on the car, he is put on the ground at once, never walked through the car; since the Comet's check is 3 s (2026-12-23) the page may see
    // him first in the line and then turned away, and he walks the few steps along the ground to his sign)
    await page.until(`(() => { const a = window.fair.at('Max'); return a && Math.hypot(a.x - a.tx, a.y - a.ty) < 2; })()`, 'Max at his place beside the ride');
    const max = await rect(page, '.person[data-person="Max"] .hit'), sign = await rect(page, '.turned-sign[data-turned="short"] rect');
    assert.ok(Math.abs(max.x + max.w / 2 - (sign.x + sign.w / 2)) < sign.w / 2, `Max stands over his sign sideways (him ${Math.round(max.x + max.w / 2)}, sign ${Math.round(sign.x + sign.w / 2)})`);
    const gap = sign.y - (max.y + max.h);
    assert.ok(gap >= -20 && gap < 40, `Max is drawn a short way above his sign (${Math.round(gap)} px between)`);
    const hit = [];
    for (const sel of ['.countdown .track', '.coaster-car']) for (const r of await page.run(`[...document.querySelectorAll(${JSON.stringify(sel)})].map((e) => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height }; })`)) hit.push([sel, box(r)]);
    assert.ok(hit.length >= 4, 'two rings and two cars to keep clear of');
    for (const [sel, r] of hit) assert.ok(!meets(max, r), `Max's box does not meet ${sel} (him ${JSON.stringify(max)}, it ${JSON.stringify(r)})`);
    const world = await worldOf(app);
    assert.ok(!world.links.some((l) => l.subject === 'Max' && l.object === 'Comet' && l.property === 'isRiding'), 'the world says he is not riding it: his turn was turned away');
    assert.ok(world.isA.some((m) => m.class === 'TurnedAway' && world.links.some((l) => l.subject === m.individual && l.property === 'isTurnOf' && l.object === 'Max')), 'his turn is of the class Turned away');
  } finally { await page.close(); await app.stop(); }
});
