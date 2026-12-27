// Ann's Brakes (worlds/anns-brakes.world.json): Rosa's Garage at noon, a brake job of four steps (estimate, source the parts, perform the repairs, pay; owner, 2026-12-22: no test drive, the job was meant to take 45 minutes, the parts took far longer because Rosa had to leave the shop), and the world's own clock (owner,
// 2026-12-21: "let's extend the story to have each job work like the ferris wheel. Let's put a clock on it, where Ann can start out as being very frustrated,
// because it was estimated that her repairs were going to take 15 minutes"; then "combine the invoice story with her garage": the invoice wants to be paid,
// the brakes are not done, and the world's own rules hold the line).
//
// Everything here is the world's: when the car was promised (dropped off, plus its quote), how far past that the world's clock is, the work its steps add
// up to, who is stressed (owns an overdue vehicle) or fuming (nobody is repairing it), which step waits on one not done, a test drive ticked too early, an
// invoice ready to pay and a car ready to go. The Garage reads them from GET /api/world and draws them: a ring that counts down to the promise and then, red,
// how late it is, a word over the customer, a sign on the car, and the car coming down off the lift. A mechanic is dragged onto a car (its job), the bench
// (no job) or the lot (clocked out): each a fact of the world.
// Run: node --test testing/app/garage-job-clock.test.mjs        (ports 43473-43474)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function world() {
  const hubPath = path.join(tempDir('anns-brakes-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'anns-brakes.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const ask = async (port, engine, method, url, body) => {
  const r = await fetch(`http://127.0.0.1:${port}${url}`, { method, headers: { 'content-type': 'application/json', ...(engine ? { 'X-ERB-Backend': engine } : {}) }, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json();
  if (!r.ok) throw new Error(`${method} ${url} on ${engine || 'the running engine'}: ${j.error}`);
  return j;
};
const are = (t, c) => t.isA.filter((m) => m.class === c).map((m) => m.individual).sort();
const value = (t, id, p) => t.values.find((v) => v.individual === id && v.property === p)?.value ?? null;
const edit = (port, ...ops) => ask(port, null, 'POST', '/api/world/edit', { ops });

test('the world works out the job on its own clock, on every engine: promised by 11:45, fifteen minutes late at noon, 45 minutes of work, Ann fuming (Rosa is at the supplier)', { timeout: 15 * 60 * 1000 }, async () => {
  const port = 43473, app = await startApp({ port, env: { RULEBOOK_PATH: world() } });
  try {
    for (const engine of ['typescript', 'postgres', 'owl']) {
      const t = await ask(port, engine, 'GET', '/api/world');
      assert.equal(new Date(value(t, 'AnnsCar', 'promisedBy')).toISOString(), '2026-12-21T11:45:00.000Z', `${engine}: dropped off at 11:00, quoted 45 minutes`);
      assert.equal(Number(value(t, 'AnnsCar', 'minutesPastPromise')), 15, `${engine}: the world's clock stands at noon`);
      assert.equal(Number(value(t, 'AnnsCar', 'minutesOfWork')), 45, `${engine}: the work in its four steps`);
      assert.deepEqual(are(t, 'Overdue'), ['AnnsCar'], engine);
      assert.deepEqual(are(t, 'Stressed'), ['Ann'], `${engine}: Ann owns an overdue car that is not ready`);
      assert.deepEqual(are(t, 'Fuming'), ['Ann'], `${engine}: Rosa is at the supplier, so nobody is repairing it: stressed, with no progress`);
      assert.deepEqual(are(t, 'WaitingStep'), ['Pay', 'PerformRepairs'], `${engine}: source parts (not done) comes before both, the payment by Transitive`);
      assert.deepEqual(are(t, 'ReadyToPay'), [], engine);
      assert.deepEqual(are(t, 'ReadyToGo'), [], engine);
      assert.deepEqual(are(t, 'MissingPlate'), ['AnnsCar'], `${engine}: the new car has no plate yet, and the world says so`);
    }
    // Given a plate, the car is no longer missing one, on every engine.
    await edit(port, { op: 'state', subject: 'AnnsCar', property: 'hasPlate', value: '7KQ 214' });
    for (const engine of ['typescript', 'postgres', 'owl']) {
      const p = await ask(port, engine, 'GET', '/api/world');
      assert.deepEqual(are(p, 'MissingPlate'), [], `${engine}: with a plate, the car is not missing one`);
    }
    await edit(port, { op: 'unstate', subject: 'AnnsCar', property: 'hasPlate', value: '7KQ 214' });
    // Wound back to 11:35, the promise is ten minutes ahead and nobody is stressed.
    await edit(port, { op: 'clock', at: '2026-12-21T11:35:00Z' });
    let t = await ask(port, null, 'GET', '/api/world');
    assert.equal(Number(value(t, 'AnnsCar', 'minutesPastPromise')), -10);
    assert.deepEqual(are(t, 'Stressed'), []);
    await edit(port, { op: 'clock', at: '2026-12-21T12:00:00Z' });

    // The corner cut: the repairs ticked before the parts are sourced. The world says they were ticked too early and the car is not safe to drive; the payment
    // still waits, because Transitive says sourcing the parts comes before it.
    await edit(port, { op: 'state', subject: 'PerformRepairs', property: 'isDone', value: true });
    for (const engine of ['typescript', 'postgres', 'owl']) {
      t = await ask(port, engine, 'GET', '/api/world');
      assert.deepEqual(are(t, 'TickedTooEarly'), ['PerformRepairs'], engine);
      assert.deepEqual(are(t, 'NotSafeToDrive'), ['AnnsCar'], engine);
      assert.deepEqual(are(t, 'ReadyToPay'), [], `${engine}: the payment waits for the parts`);
    }
    // Transitive off: the payment is ready to pay, and the car is still not safe to drive, so it is not ready to go.
    await edit(port, { op: 'rule', rule: 'transitive', on: false });
    for (const engine of ['typescript', 'postgres', 'owl']) {
      t = await ask(port, engine, 'GET', '/api/world');
      assert.deepEqual(are(t, 'ReadyToPay'), ['Pay'], `${engine}: with Transitive off, only the repairs come before the payment`);
      assert.deepEqual(are(t, 'NotSafeToDrive'), ['AnnsCar'], `${engine}: Subproperty alone still says the parts come before the repairs`);
      assert.deepEqual(are(t, 'ReadyToGo'), [], `${engine}: the car stays up`);
    }
    // Done right: Transitive back, the repairs unticked, then the parts and the repairs done. The car is ready to go.
    await edit(port, { op: 'rule', rule: 'transitive', on: true }, { op: 'unstate', subject: 'PerformRepairs', property: 'isDone', value: true });
    await edit(port, { op: 'state', subject: 'SourceParts', property: 'isDone', value: true });
    await edit(port, { op: 'state', subject: 'PerformRepairs', property: 'isDone', value: true });
    for (const engine of ['typescript', 'postgres', 'owl']) {
      t = await ask(port, engine, 'GET', '/api/world');
      assert.deepEqual(are(t, 'TickedTooEarly'), [], engine);
      assert.deepEqual(are(t, 'ReadyToPay'), ['Pay'], engine);
      assert.deepEqual(are(t, 'ReadyToGo'), ['AnnsCar'], engine);
      assert.deepEqual(are(t, 'LeftWaiting'), [], `${engine}: a finished car is not left waiting`);
      assert.deepEqual(are(t, 'Fuming'), [], `${engine}: Ann is no longer fuming, though the car is late and Rosa has left it`);
      assert.deepEqual(are(t, 'Stressed'), [], `${engine}: the stress goes as soon as the work is done`);
    }
  } finally { app.stop(); }
});

test('the Garage draws the job: a red ring counting how late, still while the clock is stopped; Ann fuming and the door CLOSED while Rosa is at the supplier, stressed and OPEN when she is put back on the job; the car down off the lift when it is ready to go', { timeout: 15 * 60 * 1000 }, async () => {
  const port = 43474, app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: world() } });
  // (the lift is Bay 2's and the car starts on the floor of Bay 1: this test is about a car up on the lift, so it starts in Bay 2, stated up on it)
  await edit(port, { op: 'unstate', subject: 'AnnsCar', property: 'isParkedIn', object: 'Bay1' }, { op: 'state', subject: 'AnnsCar', property: 'isParkedIn', object: 'Bay2' }, { op: 'state', subject: 'AnnsCar', property: 'isOnLift', object: 'Lift' });
  const page = await openPage(`http://127.0.0.1:${port}/garage/`);
  const job = () => page.run(`window.garage.job('AnnsCar')`);
  // (a person who is walking is pressed where they stand once they stop: a drag starts where they are)
  const settled = (id) => page.until(`(() => { const a = window.garage.at(${JSON.stringify(id)}); return a && Math.abs(a.x - a.tx) < 0.5 && Math.abs(a.y - a.ty) < 0.5; })()`, `${id} standing still`);
  const at = (sel) => page.run(`(() => { const el = document.querySelector(${JSON.stringify(sel)}); if (!el) return null; const r = el.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
  try {
    await page.size(1500, 900);
    await page.until(`window.garage?.plan() && window.garage.job('AnnsCar')?.ring && window.garage.at('AnnsCar')?.lift > 60`, 'the car up on the lift, with its ring');
    let j = await job();
    assert.equal(j.late, true, 'late');
    assert.equal(Math.round(j.pastNow), 900, 'fifteen minutes past the promise');
    assert.equal(await page.run(`document.querySelector('[data-job="AnnsCar"]').classList.contains('late')`), true, 'the ring is red');
    // a job is counted in minutes, never m:ss (owner, 2026-12-22), and the shop has a wall clock on the picture that tells the world's own time
    assert.match(await page.run(`document.querySelector('[data-job="AnnsCar"] .left').textContent`), /^\+15 min$/);
    assert.match(await page.run(`document.querySelector('[data-job="AnnsCar"] title').textContent`), /15 min late/);
    assert.equal(await page.run(`document.querySelector('#wall-clock .wall-clock-digits').textContent`), '12:00 PM', 'the wall clock tells noon');
    assert.equal(await page.run(`window.garage.clock().slice(0, 16)`), '2026-12-21T12:00', 'and it is the world\'s clock');
    await new Promise((r) => setTimeout(r, 2000));
    assert.equal(Math.round((await job()).pastNow), 900, 'the clock is stopped: the ring stands still');
    assert.equal(await page.run(`document.querySelector('[data-thing="Ann"]').dataset.mood`), 'fuming', 'Ann wears Fuming: nobody is repairing the car');
    assert.equal(await page.run(`document.querySelector('[data-thing="Ann"] .mood text').textContent`), 'FUMING');
    assert.equal(await page.run(`document.querySelector('.open-sign').dataset.sign`), 'closed', 'the door reads closed: Rosa is not on shift');

    // The clock runs, ten times as fast: the ring counts on.
    await edit(port, { op: 'clock', running: true, speed: 10 });
    await page.until(`window.garage.job('AnnsCar').pastNow > 930`, 'the ring counts on while the clock runs');
    await edit(port, { op: 'clock', running: false });
    // how late is whole minutes gone by, as the world's list says it: 30 minutes and some seconds past is "+30 min", never "+31" (owner, 2026-12-22, the Garage film: the ring said 32 where the list said 30)
    await new Promise((r) => setTimeout(r, 800));
    const sc = await page.run(`({ past: window.garage.job('AnnsCar').pastNow, text: document.querySelector('[data-job="AnnsCar"] .left').textContent })`);
    assert.equal(sc.text, `+${Math.floor(sc.past / 60)} min`, `the ring says the minutes gone by at ${Math.round(sc.past)} s`);

    // Rosa put on the bench (she works at the garage again, on no job): OPEN, and Ann is still fuming. Then on the car: Ann is stressed, no longer fuming.
    await settled('Rosa');
    const rosa = await at('[data-thing="Rosa"] .head'), bench = await at('[data-bench="RosasGarage"]');
    await page.drag(rosa[0], rosa[1], bench[0], bench[1]);
    await page.until(`!window.garage.plan().garages[0].closed`, 'OPEN');
    assert.equal(await page.run(`document.querySelector('.open-sign').dataset.sign`), 'open');
    assert.equal(await page.run(`document.querySelector('[data-thing="Ann"]').dataset.mood`), 'fuming', 'nobody is repairing the car yet');
    await settled('Rosa');
    const rosa4 = await at('[data-thing="Rosa"] .head'), car = await at('[data-vehicle="AnnsCar"] .vehicle-body');
    await page.drag(rosa4[0], rosa4[1], car[0], car[1]);
    await page.until(`window.garage.plan().mechanics.find((m) => m.id === 'Rosa').repairs === 'AnnsCar'`, 'Rosa is on the job');
    await page.until(`document.querySelector('[data-thing="Ann"]').dataset.mood === 'stressed'`, 'stressed, not fuming');
    assert.ok((await job()).ring, 'the car is still up on the lift, with its ring');
    assert.ok((await page.run(`window.garage.at('AnnsCar').lift`)) > 60);
    // Out to the lot: Rosa works at no garage, and the world says it is closed.
    await settled('Rosa');
    const rosa2 = await at('[data-thing="Rosa"] .head'), lot = await at('[data-lot] .drop-zone');
    await page.drag(rosa2[0], rosa2[1], lot[0], lot[1]);
    await page.until(`window.garage.plan().garages[0].closed`, 'CLOSED');
    await settled('Rosa');
    const rosa5 = await at('[data-thing="Rosa"] .head'), bench3 = await at('[data-bench="RosasGarage"]');
    await page.drag(rosa5[0], rosa5[1], bench3[0], bench3[1]);
    await page.until(`!window.garage.plan().garages[0].closed`, 'OPEN again');
    await settled('Rosa');
    const rosa6 = await at('[data-thing="Rosa"] .head'), car3 = await at('[data-vehicle="AnnsCar"] .vehicle-body');
    await page.drag(rosa6[0], rosa6[1], car3[0], car3[1]);
    await page.until(`window.garage.plan().mechanics.find((m) => m.id === 'Rosa').repairs === 'AnnsCar'`, 'Rosa is on the job again');

    // The repairs ticked too early: the car says it is not safe to drive, and stays up.
    await edit(port, { op: 'state', subject: 'PerformRepairs', property: 'isDone', value: true }, { op: 'rule', rule: 'transitive', on: false });
    await page.until(`document.querySelector('[data-vehicle="AnnsCar"] .job-sign')?.dataset.sign === 'not-safe'`, 'NOT SAFE TO DRIVE');
    assert.ok((await page.run(`window.garage.at('AnnsCar').lift`)) > 60, 'and stays up on the lift');
    // The sign says the class's own words (a defined class is no individual of the world's classes: its label is the definition's), and clears the ring.
    assert.equal(await page.run(`document.querySelector('[data-vehicle="AnnsCar"] .job-sign text').textContent`), 'NOT SAFE TO DRIVE');
    assert.equal(await page.run(`(() => { const a = document.querySelector('[data-vehicle="AnnsCar"] .job-sign rect').getBoundingClientRect(), b = document.querySelector('[data-job="AnnsCar"] .track').getBoundingClientRect(); return a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top; })()`), true, 'the sign does not sit over the ring');
    // Done right: the car is ready to go, and comes down off the lift; its ring goes.
    await edit(port, { op: 'rule', rule: 'transitive', on: true }, { op: 'unstate', subject: 'PerformRepairs', property: 'isDone', value: true });
    await edit(port, { op: 'state', subject: 'SourceParts', property: 'isDone', value: true }, { op: 'state', subject: 'PerformRepairs', property: 'isDone', value: true });
    // (ready with no plate says MISSING PLATE; garage-job-signs holds that. With a plate it says READY TO GO.)
    await edit(port, { op: 'state', subject: 'AnnsCar', property: 'hasPlate', value: '7KQ 214' });
    await page.until(`document.querySelector('[data-vehicle="AnnsCar"] .job-sign')?.dataset.sign === 'ready'`, 'READY TO GO');
    await page.until(`window.garage.at('AnnsCar').lift < 1 && !window.garage.job('AnnsCar').ring`, 'down off the lift, no ring');
    // Driven out to the lot: Ann goes with it.
    await settled('AnnsCar');
    // (pressed at its back end: the mechanic beside it stands over its middle)
    const car2 = await page.run(`(() => { const r = document.querySelector('[data-vehicle="AnnsCar"] .vehicle-body').getBoundingClientRect(); return [r.x + r.width * 0.15, r.y + r.height * 0.6]; })()`), lot2 = await at('[data-lot] .drop-zone');
    await page.drag(car2[0], car2[1], lot2[0], lot2[1]);
    await page.until(`window.garage.plan().lot.includes('AnnsCar') && !window.garage.plan().customers.find((c) => c.id === 'Ann').bay`, 'the car and Ann in the lot');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('a step that runs over its estimate is late as soon as the estimate has gone by, and the steps after it with it, live; ticked, its actual time replaces the estimate, on every engine', { timeout: 15 * 60 * 1000 }, async () => {
  const port = 43476, app = await startApp({ port, env: { RULEBOOK_PATH: world() } });
  const at = (t, id, p) => new Date(value(t, id, p)).toISOString();
  try {
    // at noon, source parts (meant to take 5 minutes from 11:00) is 55 minutes over, and what follows it is that late too: repairs are expected from now, the bill from 12:35, the car at 12:40
    for (const engine of ['typescript', 'postgres', 'owl']) {
      const t = await ask(port, engine, 'GET', '/api/world');
      assert.equal(Number(value(t, 'SourceParts', 'runningOverMinutes')), 55, `${engine}: source parts is 55 minutes past its 5, still running`);
      assert.equal(Number(value(t, 'PerformRepairs', 'delayMinutes')), 55, `${engine}: repairs are 55 minutes behind their plan`);
      assert.equal(at(t, 'PerformRepairs', 'expectedStartAt'), '2026-12-21T12:00:00.000Z', `${engine}: repairs are expected from now`);
      assert.equal(at(t, 'Pay', 'expectedStartAt'), '2026-12-21T12:35:00.000Z', engine);
      assert.equal(at(t, 'AnnsCar', 'expectedReadyAt'), '2026-12-21T12:40:00.000Z', engine);
      assert.equal(Number(value(t, 'AnnsCar', 'minutesBehindQuote')), 55, engine);
    }
    // twenty minutes on, with nothing ticked, it is 75 over, and everything after it has moved with the clock
    await edit(port, { op: 'clock', at: '2026-12-21T12:20:00Z' });
    for (const engine of ['typescript', 'postgres', 'owl']) {
      const t = await ask(port, engine, 'GET', '/api/world');
      assert.equal(Number(value(t, 'SourceParts', 'runningOverMinutes')), 75, `${engine}: 75 over at 12:20`);
      assert.equal(at(t, 'AnnsCar', 'expectedReadyAt'), '2026-12-21T13:00:00.000Z', `${engine}: the car expected at one`);
      assert.equal(Number(value(t, 'AnnsCar', 'minutesBehindQuote')), 75, engine);
    }
    // ticked at 12:20: it stops running, its actual time (80 minutes) replaces the estimate, and the expected times stand where the running lateness left them
    await edit(port, { op: 'state', subject: 'SourceParts', property: 'finishedAt', value: '2026-12-21T12:20:00Z' }, { op: 'state', subject: 'SourceParts', property: 'isDone', value: true }, { op: 'unstate', subject: 'SourceParts', property: 'runningSince', value: '2026-12-21T11:00:00Z' });
    await edit(port, { op: 'clock', at: '2026-12-21T12:30:00Z' });
    for (const engine of ['typescript', 'postgres', 'owl']) {
      const t = await ask(port, engine, 'GET', '/api/world');
      assert.equal(Number(value(t, 'SourceParts', 'actualMinutes')), 80, `${engine}: it took 80 minutes`);
      assert.equal(Number(value(t, 'SourceParts', 'overMinutes')), 75, `${engine}: 75 over its 5`);
      assert.equal(value(t, 'SourceParts', 'runningOverMinutes'), null, `${engine}: it is no longer running: ten minutes on, nothing climbs`);
      assert.equal(at(t, 'PerformRepairs', 'expectedStartAt'), '2026-12-21T12:20:00.000Z', `${engine}: repairs are expected from 12:20, the moment the parts were ticked`);
      assert.equal(at(t, 'Pay', 'expectedStartAt'), '2026-12-21T12:55:00.000Z', engine);
      assert.equal(at(t, 'AnnsCar', 'expectedReadyAt'), '2026-12-21T13:00:00.000Z', engine);
      assert.equal(Number(value(t, 'AnnsCar', 'minutesBehindQuote')), 75, engine);
    }
  } finally { app.stop(); }
});
