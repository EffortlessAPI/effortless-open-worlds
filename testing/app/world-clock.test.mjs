// Time-based computations and conclusions (owner, 2026-12-20: "I want to be able to have time based computations and conclusions"): a value of the
// ontology worked out by a formula (Properties.ValueFormula: its own values, the values at the other ends of its links, arithmetic, dates, NOW()), and
// the world's own clock (Graphs ClockInstant, ClockSetAt, ClockIsRunning, ClockSpeed), which every NOW() of such a formula reads. The platform writes
// both as formulas of the world's tables (rulebook-to-ontology's reasoning.py: the world's now is the tables' Reasoning.WorldNow); the app pins each
// engine's own NOW() to the instant of the look, by the platform's way of handing engines a now (FORMULA_NOW, erb.now), and computes nothing itself.
//
//   * every engine (TypeScript, Postgres, the OWL rules) computes the same end time, seconds left and conclusions at the same world clock;
//   * stopped, the clock stands still on every engine; wound on or back, the conclusions follow; a speed runs the world faster;
//   * a derived value added with { op: 'derive' } is computed for everybody it applies to, and one the platform cannot compute is refused, by name,
//     with the whole change; nobody states a derived value;
//   * a world file carries a derived value (its formula) and the clock (its settings) out and back in;
//   * the conversation adds a derived value and sets the clock with the same operations (the model is stood in for: no key is used).
//
// Run: node --test testing/app/world-clock.test.mjs        (ports 44071-44079)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir, discussed } from '../her-app/lib.mjs';
import { worldRows, worldFile } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { Workspace } from '../../app/lib/workspace.mjs';
import { asOnceStated } from './fair-as-once-stated.mjs';

const FAIR = path.join(PROJECT, 'testing', 'fixtures', 'timed-rides.world.json');
function familyFair() {
  const hubPath = path.join(tempDir('clock-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(asOnceStated(fs.readFileSync(FAIR, 'utf8')), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const ENGINES = ['typescript', 'postgres', 'owl'];
const asked = (port, engine) => async (method, url, body) => {
  const r = await fetch(`http://127.0.0.1:${port}${url}`, { method, headers: { 'content-type': 'application/json', 'X-ERB-Backend': engine }, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json();
  if (!r.ok) throw new Error(`${method} ${url} (${engine}): ${j.error}`);
  return j;
};
const valueOf = (world, who, property) => world.values.find((v) => v.individual === who && v.property === property)?.value ?? null;
const classesOf = (world, who) => world.isA.filter((m) => m.individual === who).map((m) => m.class).sort();
const instant = (v) => (v == null ? null : new Date(Date.parse(v)).toISOString());
// What a rider's ride is, as one engine says it: the world's now, the end, the seconds left, still riding or finished.
const rideOf = (world, who) => ({ now: instant(world.clock?.now), endsAt: instant(valueOf(world, who, 'rideEndsAt')), left: valueOf(world, who, 'secondsLeft') == null ? null : Number(valueOf(world, who, 'secondsLeft')),
  on: valueOf(world, who, 'rideIsOn'), classes: classesOf(world, who).filter((c) => ['StillRiding', 'FinishedRide'].includes(c)) });

test('every engine computes the same end time, seconds left and who has finished, at the world\'s own clock: stopped, wound and run faster', { timeout: 600000 }, async () => {
  const port = 44071, app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: familyFair() } });
  try {
    const clock = (op) => app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', ...op }] });
    // Stopped at a time of the world's own, so every engine is asked about one instant.
    await clock({ running: false, at: '2026-12-20T15:00:00Z' });
    let world = await app.api('GET', '/api/world');
    assert.equal(instant(world.clock.now), '2026-12-20T15:00:00.000Z', 'the world\'s now is the time it was set to');
    assert.equal(world.clock.running, false);
    // Leo (on the Comet, 30 s) started 10 s ago by the world's clock, Ivy (on the Comet too) 40 s ago; Theo is on the merry-go-round (20 s) and has no start.
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'Leo', property: 'startedRidingAt', value: '2026-12-20T14:59:50Z' },
      { op: 'state', subject: 'Ivy', property: 'startedRidingAt', value: '2026-12-20T14:59:20Z' }] });
    const want = { Leo: { now: '2026-12-20T15:00:00.000Z', endsAt: '2026-12-20T15:00:20.000Z', left: 20, on: true, classes: ['StillRiding'] },
      Ivy: { now: '2026-12-20T15:00:00.000Z', endsAt: '2026-12-20T14:59:50.000Z', left: 0, on: false, classes: ['FinishedRide'] },      // (a ride that is over has 0 left, never fewer: owner, 2026-12-20)
      Theo: { now: '2026-12-20T15:00:00.000Z', endsAt: null, left: null, on: null, classes: [] } };
    for (const engine of ENGINES) {
      const seen = await asked(port, engine)('GET', '/api/world');
      for (const who of Object.keys(want)) assert.deepEqual(rideOf(seen, who), want[who], `${engine}: ${who}`);
      assert.ok(!seen.isA.some((m) => ['StillRiding', 'FinishedRide'].includes(m.class) && m.stated), `${engine}: concluded, never stated`);
    }
    // Stopped, the time outside the world passes and nothing in it moves.
    await new Promise((r) => setTimeout(r, 2500));
    for (const engine of ENGINES) assert.deepEqual(rideOf(await asked(port, engine)('GET', '/api/world'), 'Leo'), want.Leo, `${engine}: still stopped`);
    // Wound on 25 s: Leo's ride is over too, on every engine.
    await clock({ by: 25 });
    for (const engine of ENGINES) {
      const seen = await asked(port, engine)('GET', '/api/world');
      assert.deepEqual(rideOf(seen, 'Leo'), { ...want.Leo, now: '2026-12-20T15:00:25.000Z', left: 0, on: false, classes: ['FinishedRide'] }, `${engine}: wound on`);
    }
    // Wound back a minute: both are riding again.
    await clock({ by: -60 });
    world = await app.api('GET', '/api/world');
    assert.deepEqual([rideOf(world, 'Leo').classes, rideOf(world, 'Ivy').classes], [['StillRiding'], ['StillRiding']], 'wound back, both are on the Comet again');
    // Run at 10 times as fast: in two seconds outside, twenty go by in the world.
    const ran = Date.parse(world.clock.now);
    await clock({ running: true, speed: 10 });
    await new Promise((r) => setTimeout(r, 2200));
    world = await app.api('GET', '/api/world');
    const passed = (Date.parse(world.clock.now) - ran) / 1000;
    assert.ok(passed >= 15 && passed <= 40, `at speed 10, about 20 world seconds in 2 outside: ${passed}`);
    assert.equal(world.clock.running, true);
    assert.equal(Number(world.clock.speed), 10);
    // Run backwards, 60 times as fast: on every engine the world's time goes back.
    await clock({ running: true, speed: -60 });
    const from = Date.parse((await app.api('GET', '/api/world')).clock.now);
    await new Promise((r) => setTimeout(r, 2200));
    for (const engine of ENGINES) {
      const went = (from - Date.parse((await asked(port, engine)('GET', '/api/world')).clock.now)) / 1000;
      assert.ok(went >= 60 && went <= 900, `${engine}: at speed -60, the world's time went back: ${went}`);
    }
    await clock({ running: true, speed: 10 });
    // The clock is a setting of the world: in the world row, and an unsaved change.
    assert.equal(world.world.ClockIsRunning, true);
    assert.ok(world.unsaved > 0, 'the clock\'s changes are unsaved changes, the reader\'s to save');
  } finally { app.stop(); }
});

test('a derived value added by { op: "derive" } is computed for everybody, and one the platform cannot compute is refused by name with the whole change', { timeout: 300000 }, async () => {
  const port = 44072, app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: familyFair() } });
  try {
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'derive', label: 'riders on board', formula: '=COUNT({{isRiddenBy}})', datatype: 'integer' },
      { op: 'derive', label: 'tall rider', formula: '={{heightCm}} >= 130', datatype: 'boolean' }] });
    let world = await app.api('GET', '/api/world');
    assert.equal(Number(valueOf(world, 'Comet', 'ridersOnBoard')), 3, 'the Comet carries three (Leo, Ivy, Max: the Inverse rule\'s links)');
    assert.equal(valueOf(world, 'Leo', 'tallRider'), true);
    assert.equal(valueOf(world, 'Max', 'tallRider'), false);
    assert.equal(valueOf(world, 'Comet', 'tallRider'), null, 'a ride says no height: blank, never false');
    assert.ok(world.values.some((v) => v.property === 'ridersOnBoard' && v.derived === true && v.at?.field), 'a derived value says so, and where it is held');
    const before = world.unsaved;
    for (const [formula, words] of [['={{wingspan}} * 2', /no value property/], ['={{isRiding}}', /links two individuals/], ['=TODAY()', /NOW\(\)/]]) {
      await assert.rejects(app.api('POST', '/api/world/edit', { ops: [{ op: 'derive', label: `bad ${formula.length}`, formula, datatype: 'number' }] }), words, formula);
    }
    world = await app.api('GET', '/api/world');
    assert.equal(world.unsaved, before, 'a refused change leaves nothing behind');
    await assert.rejects(app.api('POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'Leo', property: 'tallRider', value: 'false' }] }), /worked out by its formula/, 'nobody states a derived value');
  } finally { app.stop(); }
});

test('a world file carries a derived value\'s formula and the clock out and back in', () => {
  const hubPath = familyFair();
  const ws = new Workspace(hubPath);
  const file = worldFile(ws);
  const ends = file.properties.find((p) => p.id === 'rideEndsAt');
  assert.deepEqual([ends.kind, ends.datatype, ends.formula], ['value', 'datetime', '=DATEADD({{startedRidingAt}}, {{isRiding.rideSeconds}}, "seconds")']);
  assert.equal(file.settings.ClockIsRunning, true);
  assert.equal(file.settings.ClockInstant, '2026-12-20T14:00:00Z');
  const back = worldRows(JSON.stringify(file), hubPath);
  assert.equal(back.Properties.find((p) => p.PropertyId === 'secondsLeft').ValueFormula, '=IF(DATETIME_DIFF({{rideEndsAt}}, NOW(), "seconds") > 0, DATETIME_DIFF({{rideEndsAt}}, NOW(), "seconds"), 0)');
  assert.equal(back.Graphs[0].ClockSpeed, 1);
  assert.throws(() => worldRows(JSON.stringify({ ...file, facts: [...file.facts, ['Leo', 'secondsLeft', 3]] }), hubPath), /worked out by its formula/);
});

test('the conversation adds a derived value and sets the world\'s clock with the pages\' own operations', { timeout: 300000 }, async () => {
  const FAKE = 44074;
  const use = (id, name, input) => ({ type: 'tool_use', id, name, input });
  const server = http.createServer((req, res) => {
    let body = '';
    req.on('data', (d) => { body += d; });
    req.on('end', () => {
      const parsed = JSON.parse(body), last = parsed.messages.at(-1);
      const results = Array.isArray(last.content) ? last.content.filter((b) => b.type === 'tool_result') : [];
      const answer = !results.length
        ? { stop_reason: 'tool_use', content: [use('a', 'add_derived_value', { label: 'minutes left', formula: '=ROUND({{secondsLeft}} / 60, 1)', type: 'number' }), use('b', 'set_clock', { running: false, at: '2026-12-20T16:00:00Z' })] }
        : { stop_reason: 'end_turn', content: [{ type: 'text', text: `Done. ${results.map((r) => r.content).join(' | ')}` }] };
      assert.ok(parsed.tools.some((t) => t.name === 'add_derived_value') && parsed.tools.some((t) => t.name === 'set_clock'), 'the model is given both tools');
      assert.ok(/COMPUTES values/.test(parsed.system) && /NOW\(\), which is the world's own clock/.test(parsed.system) && /never say it cannot compute values or has no clock/.test(parsed.system),
        'and told the world computes values against its own clock, and never to say it cannot');
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify(answer));
    });
  });
  await new Promise((r) => server.listen(FAKE, '127.0.0.1', r));
  const port = 44073, app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: familyFair(), ANTHROPIC_API_KEY: 'test-key-not-real', DISCUSS_API_URL: `http://127.0.0.1:${FAKE}/v1/messages` } });
  try {
    const r = await discussed(app.api, { messages: [{ role: 'user', content: 'Show the minutes left on each ride, and stop the clock at 4pm.' }] });
    assert.deepEqual(r.actions.map((a) => [a.tool, a.error]), [['add_derived_value', false], ['set_clock', false]], JSON.stringify(r.actions));
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'Leo', property: 'startedRidingAt', value: '2026-12-20T15:59:30Z' }] });
    const world = await app.api('GET', '/api/world');
    assert.equal(instant(world.clock.now), '2026-12-20T16:00:00.000Z');
    assert.equal(Number(valueOf(world, 'Leo', 'minutesLeft')), 0, 'Leo\'s ride ended at 16:00:00: no minutes left');
    assert.ok(world.properties.some((p) => p.PropertyId === 'minutesLeft' && p.ValueFormula === '=ROUND({{secondsLeft}} / 60, 1)'));
  } finally { app.stop(); server.close(); }
});
