// The Fair's heights and its timed rides (owner, 2026-12-20: "If we say 'riding' and the heights don't match up - they should be in a too short to ride
// line - not getting on the ride"; "If the rider is over the limit - it should flag them as riding a ride that they are too big to ride"; "When a user
// starts riding a ride, it should start a timer, and after 30 seconds the ride should be completed"; "The ride should have a settings for how long the
// ride lasts"; and of the world's own clock: "I want to be able to have time based computations and conclusions": a ride's end and the seconds left are
// derived values of the world, and who is still riding and who has finished are concluded from them at the world's clock, which can be stopped, sped
// up or wound back; a Fair page clears a finished ride from its rider: "When a player finishes a ride, it needs to remove that ride from them", "The
// fair page should clear it").
//
// Too short and too tall are defined classes of the Family Fair (worlds/family-fair.world.json): rows of ClassDefinitions that COMPARE two values
// (CompareValue heightCm, CompareOp, CompareToValue minHeight / maxHeight) across isRiding. The platform writes them as formulas of the world's tables
// (rulebook-to-ontology's reasoning.py), so every engine computes them; the Fair reads the classes from GET /api/world and never compares a height.
// Run: node --test testing/app/fair-heights.test.mjs        (ports 44061-44064)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';
import { shotsDir } from '../her-app/lib.mjs';
import { asOnceStated } from './fair-as-once-stated.mjs';

const SHOTS = shotsDir('fair-heights');
const ENGINES = ['typescript', 'postgres', 'owl'];

function familyFair() {
  const hubPath = path.join(tempDir('fair-heights-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(asOnceStated(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8')), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const ask = async (port, engine, method, url, body) => {
  const r = await fetch(`http://127.0.0.1:${port}${url}`, { method, headers: { 'content-type': 'application/json', ...(engine ? { 'X-ERB-Backend': engine } : {}) }, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json();
  if (!r.ok) throw new Error(`${method} ${url} on ${engine || 'the running engine'}: ${j.error}`);
  return j;
};
const membersOf = (world, c) => world.isA.filter((m) => m.class === c).map((m) => m.individual).sort();
const plan = (page) => page.run('window.fair.plan()');
const personOf = async (page, id) => (await plan(page)).people.find((q) => q.id === id);
const shot = async (page, name) => { fs.mkdirSync(SHOTS, { recursive: true }); await page.shot(path.join(SHOTS, name), { width: 1500, height: 820 }); };
const headOf = (page, id) => page.run(`(() => { const r = document.querySelector('.person[data-person="${id}"] .ring').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
const zoneOf = (page, selector, fy = 0.5) => page.run(`(() => { const r = document.querySelector('${selector} .drop-zone').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height * ${fy}]; })()`);

test('who is too short or too tall to ride is the world\'s conclusion on every engine, from a comparison of heights; an unknown height is neither', { timeout: 20 * 60 * 1000 }, async () => {
  const port = 44061, app = await startApp({ port, env: { RULEBOOK_PATH: familyFair() } });
  try {
    for (const engine of ENGINES) {
      const world = await ask(port, engine, 'GET', '/api/world');
      assert.deepEqual(membersOf(world, 'TooShortToRide'), ['Max'], `${engine}: Max (104 cm) is riding the Comet (at least 120 cm)`);
      assert.deepEqual(membersOf(world, 'TooTallToRide'), ['Theo'], `${engine}: Theo (181 cm) is riding the merry-go-round (at most 140 cm)`);
      assert.ok(world.isA.every((m) => !/^TooS|^TooT/.test(m.class) || m.stated === false), `${engine}: nobody is stated to be one`);
    }
    // Max at 125 cm is tall enough for the Comet, on every engine: the class follows the value.
    await ask(port, 'typescript', 'POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'Max', property: 'heightCm', value: 125 }] });
    for (const engine of ENGINES) assert.deepEqual(membersOf(await ask(port, engine, 'GET', '/api/world'), 'TooShortToRide'), [], `${engine}: Max at 125 cm`);
    // A height nobody states is not too short: Pip joins with no height and rides the Comet.
    await ask(port, 'typescript', 'POST', '/api/world/edit', { ops: [{ op: 'join', label: 'Pip', portrait: 'Pip' }] });
    await ask(port, 'typescript', 'POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'Pip', property: 'isRiding', object: 'Comet' }] });
    for (const engine of ENGINES) {
      const world = await ask(port, engine, 'GET', '/api/world');
      assert.ok(world.links.some((l) => l.subject === 'Pip' && l.property === 'isRiding' && l.object === 'Comet'), `${engine}: Pip rides the Comet`);
      assert.deepEqual([membersOf(world, 'TooShortToRide'), membersOf(world, 'TooTallToRide')], [[], ['Theo']], `${engine}: Pip, whose height nobody knows, is neither`);
    }
    // The comparison is a row the OWL file never holds (OWL cannot compare two individuals' values), and the file read back keeps the row whole.
    const res = await fetch(`http://127.0.0.1:${port}/api/owl/ontology.ttl`, { headers: { 'X-ERB-Backend': 'typescript' } });
    const turtle = await res.text();
    assert.ok(res.ok, turtle);
    // (and BusyRide, which counts riders still riding, a class of a derived value no reasoner computes, goes with it; the class of a link beside them is OWL)
    assert.ok(!/TooShortToRide|TooTallToRide|BusyRide/.test(turtle) && /ThrillSeeker/.test(turtle), 'the comparisons, and the count of who is still riding, are not written as OWL; the class beside them is');
    const before = (await ask(port, 'typescript', 'GET', '/api/world')).definitions.filter((d) => /^Too/.test(d.ClassDefinitionId));
    const imported = await fetch(`http://127.0.0.1:${port}/api/owl/import`, { method: 'POST', headers: { 'content-type': 'text/turtle', 'X-ERB-Backend': 'typescript' }, body: turtle });
    assert.ok(imported.ok, await imported.text());
    const after = (await ask(port, 'typescript', 'GET', '/api/world')).definitions.filter((d) => /^Too/.test(d.ClassDefinitionId));
    assert.deepEqual(after, before, 'the file read back keeps the rows it never held');
    assert.deepEqual(after.map((d) => [d.ClassDefinitionId, d.CompareValue, d.CompareOp, d.CompareToValue]), [['TooShortToRide', 'heightCm', '<', 'minHeight'], ['TooTallToRide', 'heightCm', '>', 'maxHeight']]);
  } finally { app.stop(); }
});

test('on the Fair, a rider who is too short or too tall waits beside the ride under its sign; a height stated elsewhere puts them on it', { timeout: 300000 }, async () => {
  const port = 44062, app = await startApp({ port, env: { RULEBOOK_PATH: familyFair() } });
  const page = await openPage(`http://127.0.0.1:${port}/fair/`);
  try {
    await page.until('window.fair?.plan() && document.querySelectorAll(".ride").length === 3', 'the three rides');
    const p = await plan(page);
    const comet = p.rides.find((r) => r.id === 'Comet'), carousel = p.rides.find((r) => r.id === 'MerryGoRound');
    assert.deepEqual([comet.tooShort, comet.riders, comet.noStart.sort()], [['Max'], [], ['Ivy', 'Leo']], 'Max stands in the Comet\'s too-short line, off the ride (and Ivy and Leo, whose start nobody said, wait beside it: fair-no-start.test.mjs)');
    assert.deepEqual([carousel.tooTall, carousel.riders], [['Theo'], []], 'Theo stands in the merry-go-round\'s too-tall line');
    assert.deepEqual([(await personOf(page, 'Max')).where, (await personOf(page, 'Theo')).where], ['too-short', 'too-tall']);
    assert.equal(await page.run(`document.querySelector('.turned-sign[data-turned="short"][data-ride="Comet"] text').textContent`), 'Too short to ride');
    assert.equal(await page.run(`document.querySelector('.turned-sign[data-turned="tall"][data-ride="MerryGoRound"] text').textContent`), 'Too tall to ride');
    assert.match(await page.run(`document.querySelector('.height-board .max').textContent`), /140/, 'the merry-go-round\'s board marks its most height');
    assert.deepEqual(p.rides.map((r) => [r.id, r.rideSeconds]), [['BigWheel', 30], ['Comet', 30], ['MerryGoRound', 20]], 'each ride says how long it lasts');
    assert.equal(await page.run('window.fair.countdown("Leo")'), null, 'a rider the world file states riding has no start: no countdown');
    await page.until('(() => { const a = window.fair.at("Max"); return a && Math.hypot(a.x - a.tx, a.y - a.ty) < 1; })()', 'Max in his line');
    await new Promise((r) => setTimeout(r, 2000));
    await shot(page, 'heights.png');
    // Max's height stated elsewhere: 125 cm, and a start: he is on the Comet within seconds.
    const now = (await app.api('GET', '/api/world')).clock.now;
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'Max', property: 'heightCm', value: 125 }, { op: 'state', subject: 'Max', property: 'startedRidingAt', value: now }] });
    await page.until('window.fair.plan().rides.find((r) => r.id === "Comet").riders.includes("Max")', 'Max on the Comet');
    assert.equal(await page.run('document.querySelector(".turned-sign.short")'), null, 'the too-short sign is gone with its line');
    assert.equal((await personOf(page, 'Max')).where, 'riding');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('a ride is timed by the world: a drag states the start at the world\'s clock, the world works out the seconds left and who has finished, and the clock stops, speeds and winds them', { timeout: 300000 }, async () => {
  const port = 44063, app = await startApp({ port, env: { RULEBOOK_PATH: familyFair() } });
  const page = await openPage(`http://127.0.0.1:${port}/fair/`);
  const second = await openPage(`http://127.0.0.1:${port}/fair/`);      // a second page on the same world: when a ride ends, the two clear it once between them
  const clock = (op) => app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', ...op }] });
  const valueOf = (world, who, property) => world.values.find((v) => v.individual === who && v.property === property)?.value ?? null;
  const isOf = (world, who, c) => world.isA.some((m) => m.individual === who && m.class === c);
  try {
    await page.until('window.fair?.plan() && document.querySelectorAll(".ride").length === 3', 'the three rides');
    await second.until('window.fair?.plan() && document.querySelectorAll(".ride").length === 3', 'the second page');
    // The ride's length is its setting, changed on the ride itself: − on the Big Wheel's timer makes 30 s 25 s.
    const minus = await page.run(`(() => { const r = document.querySelector('[data-timer="BigWheel"] [data-seconds="less"]').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
    await page.click(minus[0], minus[1]);
    await page.until('window.fair.plan().rides.find((r) => r.id === "BigWheel").rideSeconds === 25', 'the Big Wheel at 25 s');
    let world = await app.api('GET', '/api/world');
    assert.ok(world.values.some((v) => v.individual === 'BigWheel' && v.property === 'rideSeconds' && Number(v.value) === 25), 'stated in the world');
    assert.ok(world.clock && world.clock.running, `the fair's clock runs: ${JSON.stringify(world.clock)}`);
    // Ivy dragged from the Comet onto the Big Wheel: riding it, with a start at the world's clock, and a countdown from 25.
    for (let tries = 0; tries < 4 && (await personOf(page, 'Ivy')).at !== 'BigWheel'; tries++) {
      const [from, to] = [await headOf(page, 'Ivy'), await zoneOf(page, '.ride[data-ride="BigWheel"]', 0.4)];
      await page.drag(from[0], from[1], to[0], to[1], { steps: 14 });
      await new Promise((r) => setTimeout(r, 1500));
    }
    await page.until('window.fair.plan().people.find((q) => q.id === "Ivy").startedAt', 'Ivy\'s start stated');
    world = await app.api('GET', '/api/world');
    assert.ok(world.links.some((l) => l.subject === 'Ivy' && l.property === 'isRiding' && l.object === 'BigWheel' && l.stated), 'Ivy is riding the wheel, stated');
    const start = valueOf(world, 'Ivy', 'startedRidingAt');
    assert.ok(start && Math.abs(Date.parse(start) - Date.parse(world.clock.now)) < 15000, `her start is the world's now: ${start}, the clock ${world.clock.now}`);
    // The world works out when her ride ends (her start and the wheel's 25 s), the seconds left at its clock, and that she is still riding.
    assert.equal(Date.parse(valueOf(world, 'Ivy', 'rideEndsAt')), Date.parse(start) + 25000, 'the end is her start and the ride\'s length');
    assert.ok(Number(valueOf(world, 'Ivy', 'secondsLeft')) > 10 && isOf(world, 'Ivy', 'StillRiding') && !isOf(world, 'Ivy', 'FinishedRide'), 'still riding, concluded');
    await page.until('window.fair.countdown("Ivy") > 10', 'the countdown over Ivy');
    await shot(page, 'countdown.png');
    // Stopped, the world's time stands still and her ride with it.
    await clock({ running: false });
    const stood = Number(valueOf(await app.api('GET', '/api/world'), 'Ivy', 'secondsLeft'));
    await new Promise((r) => setTimeout(r, 3000));
    world = await app.api('GET', '/api/world');
    assert.equal(Number(valueOf(world, 'Ivy', 'secondsLeft')), stood, 'the seconds left stand still while the clock is stopped');
    assert.ok(Math.abs((await page.run('window.fair.countdown("Ivy")')) - stood) <= 1, 'and so does the ring');
    // Run at 10 times as fast, her ride is over in a couple of seconds: the world concludes she has finished, and the Fair page clears the ride from
    // her: she has ridden it (stated), rides it no more, and her start is taken back.
    await clock({ running: true, speed: 10 });
    for (let i = 0; i < 80; i++) { world = await app.api('GET', '/api/world'); if (!world.links.some((l) => l.subject === 'Ivy' && l.property === 'isRiding' && l.object === 'BigWheel')) break; await new Promise((r) => setTimeout(r, 250)); }
    assert.ok(!world.links.some((l) => l.subject === 'Ivy' && l.property === 'isRiding' && l.object === 'BigWheel'), 'she rides the wheel no more');
    assert.ok(world.links.some((l) => l.subject === 'Ivy' && l.property === 'hasRidden' && l.object === 'BigWheel' && l.stated), 'she has ridden it, stated');
    assert.equal(valueOf(world, 'Ivy', 'startedRidingAt'), null, 'and her start is taken back');
    assert.ok(!isOf(world, 'Ivy', 'StillRiding'), 'not still riding');
    await page.until('window.fair.plan().people.find((q) => q.id === "Ivy").where !== "riding"', 'Ivy off the wheel');
    await page.until('window.fair.moment("Ivy")', 'the moment over Ivy');
    assert.equal(await page.run('window.fair.moment("Ivy")'), 'Rode Big Wheel ✓');
    assert.match(await page.run('document.getElementById("ridden").textContent'), /Ivy: Big Wheel/, 'the list of what each has ridden');
    await shot(page, 'rode.png');
    // Wound back a minute, the ride stays cleared: what a page stated when it ended is the world's facts now, and both pages have her off the wheel.
    await clock({ running: false, speed: 1, by: -60 });
    world = await app.api('GET', '/api/world');
    assert.ok(!isOf(world, 'Ivy', 'StillRiding') && !world.links.some((l) => l.subject === 'Ivy' && l.property === 'isRiding'), 'wound back, she is still off the wheel');
    await second.until('window.fair.plan().people.find((q) => q.id === "Ivy").where !== "riding"', 'and off it on the second page');
    await clock({ running: true });
    // A rider who is too short gets no start and no timer: Max, taken off the Comet and dragged onto it again, is riding it (stated), in its
    // too-short line, and no start is stated for him.
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'unstate', subject: 'Max', property: 'isRiding', object: 'Comet' }] });
    await page.until('window.fair.plan().people.find((q) => q.id === "Max").where !== "too-short"', 'Max off the Comet');
    await page.until('(() => { const a = window.fair.at("Max"); return a && Math.hypot(a.x - a.tx, a.y - a.ty) < 2; })()', 'Max where he stands');
    for (let tries = 0; tries < 4 && (await personOf(page, 'Max')).where !== 'too-short'; tries++) {
      const [from, to] = [await headOf(page, 'Max'), await zoneOf(page, '.ride[data-ride="Comet"]', 0.4)];
      await page.drag(from[0], from[1], to[0], to[1], { steps: 14 });
      await new Promise((r) => setTimeout(r, 1500));
    }
    assert.equal((await personOf(page, 'Max')).where, 'too-short');
    assert.ok((await app.api('GET', '/api/world')).links.some((l) => l.subject === 'Max' && l.property === 'isRiding' && l.object === 'Comet' && l.stated), 'riding it, stated');
    await new Promise((r) => setTimeout(r, 1500));
    world = await app.api('GET', '/api/world');
    assert.ok(!world.values.some((v) => v.individual === 'Max' && v.property === 'startedRidingAt'), 'a rider turned away has no start');
    assert.equal(await page.run('window.fair.countdown("Max")'), null, 'and no timer');
    assert.deepEqual([...await page.errors(), ...await second.errors()], []);
  } finally { await page.close(); await second.close(); app.stop(); }
});

test('the plan puts nobody the world says is too short or too tall in a seat, and compares no heights itself', async () => {
  const { fairPlan } = await import('../../app/public/fair/plan.js');
  const view = {
    individuals: ['Spin', 'Ann', 'Bo', 'Cy'].map((id) => ({ id, label: id })),
    isA: [{ individual: 'Spin', class: 'Attraction' }, ...['Ann', 'Bo', 'Cy'].map((i) => ({ individual: i, class: 'Guest' })), { individual: 'Ann', class: 'Tiny' }, { individual: 'Cy', class: 'Giant' }, { individual: 'Bo', class: 'Aboard' }],
    links: ['Ann', 'Bo', 'Cy'].flatMap((p) => [{ subject: p, property: 'sitsOn', object: 'Spin' }, { subject: 'Spin', property: 'carries', object: p }]).concat([{ subject: 'Bo', property: 'rode', object: 'Spin' }]),
    // Ann is the tallest and Cy the shortest: the classes say otherwise, and the classes are what the plan reads.
    values: [{ individual: 'Ann', property: 'tall', value: 190 }, { individual: 'Cy', property: 'tall', value: 90 }, { individual: 'Spin', property: 'tallEnough', value: 100 },
      { individual: 'Spin', property: 'lasts', value: 30 }, { individual: 'Bo', property: 'since', value: '2026-12-20T10:00:00.000Z' },
      { individual: 'Bo', property: 'onNow', value: true }],
  };
  const roles = (r) => ({ roles: r });
  const bindings = { Midway: roles({ ride: 'Attraction', wheel: 'Whirl', coaster: 'Loop', carousel: 'Roundabout', riders: 'carries', minHeight: 'tallEnough', busy: 'Packed',
    maxHeight: 'shortEnough', rideSeconds: 'lasts', tooShort: 'Tiny', tooTall: 'Giant', noStart: 'Unstarted', onRide: 'Aboard' }),
  Concession: roles({ vendor: 'Kiosk', hotdog: 'Grill', candy: 'Sugar', boughtFrom: 'buysAt' }), RideQueue: roles({ queuesFor: 'linesUpFor' }), Onlookers: roles({ watches: 'looksAt' }),
  Fairgoer: roles({ person: 'Guest', isWith: 'accompanies', height: 'tall', rides: 'sitsOn', thrill: 'Daredevil', startedAt: 'since', hasRidden: 'rode',
    endsAt: 'until', secondsLeft: 'left', stillRiding: 'StillOn', finished: 'Done', rideIsOn: 'onNow' }) };
  const plan = fairPlan(view, bindings);
  assert.deepEqual(plan.rides.map((r) => [r.riders, r.tooShort, r.tooTall, r.rideSeconds]), [[['Bo'], ['Ann'], ['Cy'], 30]]);
  assert.deepEqual(plan.people.map((q) => [q.id, q.where, q.at, q.startedAt, q.ridden]),
    [['Ann', 'too-short', 'Spin', null, []], ['Bo', 'riding', 'Spin', '2026-12-20T10:00:00.000Z', ['Spin']], ['Cy', 'too-tall', 'Spin', null, []]]);
  // Whether a rider is still on the ride is the world's derived value (the Fairgoer's role rideIsOn): read as yes, no or not known, and never carried.
  assert.deepEqual(plan.people.map((q) => [q.id, q.rideIsOn]), [['Ann', null], ['Bo', true], ['Cy', null]]);
  assert.deepEqual(plan.carriedKinds, [], 'every kind of fact here is read by a widget');
});

// BUSY counts who is still riding (2026-12-20). A busy ride is a ride at least two are STILL riding (BusyRide's OnClass, since 2026-12-20 ReadyToRide: on the ride and no red flag; as BigSchool counts
// Students): a rider whose ride has ended, or who never started it, is riding it (the fact stays stated) but is not counted. Until this date BusyRide
// counted every stated isRiding fact, so the Comet said BUSY after both its riders had finished and stepped off.
test('a ride is busy only while two are still riding it, on every engine: once their rides have ended by the world\'s clock it is busy no more', { timeout: 300000 }, async () => {
  const port = 44081, app = await startApp({ port, env: { RULEBOOK_PATH: familyFair() } });
  let page = await openPage(`http://127.0.0.1:${port}/fair/`);
  const clock = (op) => app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', ...op }] });
  const busy = (world) => membersOf(world, 'BusyRide');
  try {
    await clock({ running: false, at: '2026-12-20T15:00:00Z' });
    // Leo and Ivy are riding the Comet (stated) and never started: neither still riding nor done, so not counted.
    for (const engine of ENGINES) assert.deepEqual(busy(await ask(port, engine, 'GET', '/api/world')), [], `${engine}: two who never started make no busy ride`);
    // Both started 10 s ago by the world's clock (the Comet lasts 30 s): still riding, and the Comet is busy.
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'Leo', property: 'startedRidingAt', value: '2026-12-20T14:59:50Z' },
      { op: 'state', subject: 'Ivy', property: 'startedRidingAt', value: '2026-12-20T14:59:50Z' }] });
    for (const engine of ENGINES) assert.deepEqual(busy(await ask(port, engine, 'GET', '/api/world')), ['Comet'], `${engine}: two still riding the Comet`);
    await page.until('window.fair?.plan()?.rides.find((r) => r.id === "Comet")?.busy && document.querySelector(".busy-sign")', 'the BUSY sign on the Comet');
    await new Promise((r) => setTimeout(r, 1500));
    await shot(page, 'busy-while-riding.png');
    // With no Fair page open (one clears a finished ride from its rider), wound on 25 s: both rides have ended. They are still stated riding it, and
    // the Comet is busy no more.
    await page.close(); page = null;
    await clock({ by: 25 });
    for (const engine of ENGINES) {
      const said = await ask(port, engine, 'GET', '/api/world');
      assert.deepEqual(membersOf(said, 'FinishedRide'), ['Ivy', 'Leo'], `${engine}: both have finished`);
      assert.ok(['Leo', 'Ivy'].every((p) => said.links.some((l) => l.subject === p && l.property === 'isRiding' && l.object === 'Comet' && l.stated)), `${engine}: still stated riding it`);
      assert.deepEqual(busy(said), [], `${engine}: a ride whose riders have finished is not busy`);
    }
    // Wound back: both are riding again, and the Comet is busy again.
    await clock({ by: -20 });
    for (const engine of ENGINES) assert.deepEqual(busy(await ask(port, engine, 'GET', '/api/world')), ['Comet'], `${engine}: wound back, busy again`);
    // A Fair page open, wound on again: their rides end, the page clears them (both have ridden the Comet), and the BUSY sign is gone.
    page = await openPage(`http://127.0.0.1:${port}/fair/`);
    await page.until('window.fair?.plan()?.rides.find((r) => r.id === "Comet")?.busy', 'the Comet busy on the page');
    await clock({ by: 25 });
    await page.until('!window.fair.plan().rides.find((r) => r.id === "Comet").busy && !document.querySelector(".busy-sign")', 'the BUSY sign gone');
    let world = null;
    for (let i = 0; i < 60; i++) { world = await app.api('GET', '/api/world'); if (['Leo', 'Ivy'].every((p) => world.links.some((l) => l.subject === p && l.property === 'hasRidden' && l.object === 'Comet' && l.stated))) break; await new Promise((r) => setTimeout(r, 250)); }
    assert.ok(['Leo', 'Ivy'].every((p) => world.links.some((l) => l.subject === p && l.property === 'hasRidden' && l.object === 'Comet' && l.stated) && !world.links.some((l) => l.subject === p && l.property === 'isRiding' && l.object === 'Comet')), 'both have ridden the Comet, and ride it no more');
    await new Promise((r) => setTimeout(r, 2500));
    await shot(page, 'not-busy-after-riders-finish.png');
    assert.deepEqual(await page.errors(), []);
  } finally { if (page) await page.close(); app.stop(); }
});
