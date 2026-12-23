// Who is ON a ride is one class the world concludes, and a world saved before the clock gets one (owner, 2026-12-20, of a Family Fair saved earlier
// that day, Ivy on the Comet with no countdown and the band saying "no clock · stopped": "can the ride kick her off right out of the gate (like it does
// when it rejects the people who are too short, or too tall)", "their entire status (too short, too tall, no start time, etc - all acting as red flags
// that 'kick someone off the ride'. In fact - rideReady could really be its own predicate"; and, of the rides: "the fair needs to stop the rides. The
// problem is rides going when time is stopped", "the time should start by default, and should maybe be more prominent").
//
//   * A world whose row says nothing of its clock (a house saved before the clock: its four fields blank) is laid with this build's clock, which runs
//     at the time outside it (layworld.mjs layWorldInto). A rider who started longer ago than the ride lasts is finished at once, one who started a
//     moment ago has a countdown.
//   * "On the ride" (ReadyToRide, worlds/family-fair.world.json) is riding and none of too short, too tall, no start time or finished: a closed-world
//     complement (ClassDefinitions.NotIn, rulebook-to-ontology's reasoning.py), never OWL. Each flag alone keeps a rider off and clearing it puts them
//     on; the Fair seats exactly its members (the catalog binds the Midway role onRide), and a busy ride counts them.
//   * The Fair's rides and people move by the world's clock: stopped, the wheel does not turn; running, it does. The band's clock shows the time and
//     whether it runs at every width.
// Run: node --test testing/app/fair-ready-to-ride.test.mjs        (ports 44151-44154)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld, layWorldInto, CLOCK } from '../../app/lib/layworld.mjs';
import { Workspace } from '../../app/lib/workspace.mjs';
import { fairPlan } from '../../app/public/fair/plan.js';
import { openPage } from './browser.mjs';
import { asOnceStated } from './fair-as-once-stated.mjs';

const SHOTS = process.env.SHOTS_DIR;
const FAIR = asOnceStated(fs.readFileSync(path.join(PROJECT, 'testing', 'fixtures', 'timed-rides.world.json'), 'utf8'));
const membersOf = (world, c) => world.isA.filter((m) => m.class === c).map((m) => m.individual).sort();

// The Family Fair as a house saved before the clock: its world row's four clock fields blank, as the owner's v2 of 2026-12-20 is. The Comet lasts a
// quarter of an hour here (so a rider started at the test's start is still on it at its end), and Ivy started it an hour ago.
function aHouseWithNoClock() {
  const hubPath = path.join(tempDir('fair-ready-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const file = JSON.parse(FAIR);
  file.facts = file.facts.map((f) => (f[0] === 'Comet' && f[1] === 'rideSeconds' ? ['Comet', 'rideSeconds', 900] : f));
  file.facts.push(['Ivy', 'startedRidingAt', new Date(Math.floor(Date.now() / 1000) * 1000 - 3600000).toISOString().replace('.000Z', 'Z')]);
  const rows = worldRows(file, hubPath);
  for (const f of CLOCK) rows.Graphs[0][f] = null;
  return { hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) };
}

test('a world whose row says nothing of its clock is laid with this build\'s, running; a clock it does say stands', () => {
  const { hubPath, world } = aHouseWithNoClock();
  const build = new Workspace(committedHub()).rows('Graphs')[0];
  assert.equal(build.ClockIsRunning, true, 'version 1\'s clock runs');
  const ws = new Workspace(hubPath);
  layWorldInto(ws, world);
  assert.deepEqual(CLOCK.map((f) => ws.rows('Graphs')[0][f]), CLOCK.map((f) => build[f]), 'a house with no clock gets the build\'s');
  // A clock the house does say (stopped, at ten times) is the house's.
  const said = structuredClone(world);
  Object.assign(said.Graphs.data[0], { ClockInstant: '2026-12-01T09:00:00Z', ClockSetAt: '2026-12-01T09:00:00Z', ClockIsRunning: false, ClockSpeed: 10 });
  const ws2 = new Workspace(hubPath);
  layWorldInto(ws2, said);
  assert.deepEqual(CLOCK.map((f) => ws2.rows('Graphs')[0][f]), ['2026-12-01T09:00:00Z', '2026-12-01T09:00:00Z', false, 10]);
  // A world file that says nothing of its clock starts with the build's too.
  const file = JSON.parse(FAIR);
  for (const f of CLOCK) delete file.settings[f];
  const rows = worldRows(file, committedHub());
  assert.equal(rows.Graphs[0].ClockIsRunning, true, 'a world file with no clock runs');
});

// (Each red flag keeping a rider off the ride, Ready to ride, was the Fair's until 2026-12-22: a go on a ride is a turn now, and its height check and its
// time are the world's stages, held by testing/app/fair-turns.test.mjs and fair-line-and-check.test.mjs. This file keeps the clock's tests, on the timed-rides
// fixture, the Fair as it was.)

test('the Fair moves by the world\'s clock: stopped, the wheel stands still; running, it turns; and the band shows the time and whether it runs', { timeout: 300000 }, async () => {
  const { hubPath, world } = aHouseWithNoClock();
  layWorld({ hubPath, world });
  const port = 44152, app = await startApp({ port, env: { RULEBOOK_PATH: hubPath } });
  const page = await openPage(`http://127.0.0.1:${port}/fair/`);
  try {
    await page.size(1500, 820);
    await page.until('window.fair?.plan() && document.querySelectorAll(".ride").length === 3', 'the fair');
    const turnIn = async (ms) => { const a = await page.run(`window.fair.wheelTurn('BigWheel')`); await new Promise((r) => setTimeout(r, ms)); return (await page.run(`window.fair.wheelTurn('BigWheel')`)) - a; };
    assert.ok(await turnIn(1000) > 1, 'running, the wheel turns');
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', running: false }] });
    await page.run(`window.postMessage({ type: 'erb-look' }, location.origin)`);
    await page.until(`(() => { const a = window.fair.motion(); return new Promise((r) => setTimeout(() => r(window.fair.motion() === a), 300)); })()`, 'the scene stops with the clock');
    assert.equal(await turnIn(2000), 0, 'stopped, the wheel does not turn');
    if (SHOTS) await page.shot(path.join(SHOTS, 'fair-stopped.png'));
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', running: true, speed: 10 }] });
    await page.run(`window.postMessage({ type: 'erb-look' }, location.origin)`);
    await page.until(`(() => { const a = window.fair.motion(); return new Promise((r) => setTimeout(() => r(window.fair.motion() - a > 2), 400)); })()`, 'the scene runs again, ten times as fast');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); }
  // The band: the time, and the state, at a wide and a narrow width.
  const band = await openPage(`http://127.0.0.1:${port}/?stop=street&visualizer=Fair`);
  try {
    await band.until(`!!window.worldClock && !!document.querySelector('.world-clock')`, 'the band\'s clock');
    for (const [width, label] of [[1700, 'wide'], [1300, 'middle'], [900, 'narrow']]) {
      await band.size(width, 700);
      for (const running of [true, false]) {
        await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', running, speed: 1 }] });
        await band.run(`window.worldClock.read()`);
        await band.until(`document.querySelector('.world-clock')?.dataset.state === '${running ? 'running' : 'stopped'}'`, `the clock ${running ? 'running' : 'stopped'} (${label})`);
        const seen = await band.run(`(() => { const t = document.querySelector('.world-clock .clock-time'), d = document.querySelector('.world-clock .clock-dot'), s = document.querySelector('.world-clock .clock-state');
          const shown = (el) => !!el && getComputedStyle(el).display !== 'none' && el.getBoundingClientRect().width > 0;
          return { time: shown(t) ? t.textContent : null, dot: shown(d), pulses: getComputedStyle(d).animationName, badge: shown(s) ? s.textContent : null }; })()`);
        assert.match(seen.time ?? '', /^\d{1,2}:\d\d:\d\d [AP]M$/, `${label}, ${running ? 'running' : 'stopped'}: the time is shown (${JSON.stringify(seen)})`);
        assert.ok(seen.dot, `${label}: the state's dot is shown`);
        if (running) assert.equal(seen.pulses, 'clock-pulse', `${label}: it pulses while it runs`);
        else { assert.equal(seen.pulses, 'none', `${label}: it does not pulse while stopped`); if (width > 1100) assert.equal(seen.badge, 'stopped', `${label}: a badge says it is stopped`); }
        if (SHOTS) await band.shot(path.join(SHOTS, `band-${label}-${running ? 'running' : 'stopped'}.png`), { width, height: 700 });
      }
    }
  } finally { await band.close(); app.stop(); }
});
