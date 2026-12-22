// A ride that has a length lets nobody on without a start time (owner, 2026-12-20: "At the fair, the time bubble doesn't work for the first riders, or
// for some riders now. The ride should refuse entry if they don't have a start riding time unless the ride has no duration"). The file's own riders were
// stated riding with no start: they sat in the ride with no countdown, and a busy ride did not count them.
//
// "No start time" is a class the Family Fair defines (worlds/family-fair.world.json): riding a ride that has a length (the derived value onATimedRide,
// MAX of the rides' seconds > 0, read by the class On a timed ride) with no start time said (OnProperty startedRidingAt, MaxCount 0, IsClosedWorld: a
// count over the facts in hand, which rulebook-to-ontology writes as formulas of the world's tables and never as OWL). The Fair turns such a rider away
// beside the ride under a sign, as it does one too short or too tall, and a drag onto the ride says the start and lets them on.
// Run: node --test testing/app/fair-no-start.test.mjs        (ports 44096-44097)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';
import { asOnceStated } from './fair-as-once-stated.mjs';

const ENGINES = ['typescript', 'postgres', 'owl'];

function familyFair() {
  const hubPath = path.join(tempDir('fair-no-start-'), 'effortless-rulebook.json');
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

test('who rides a ride that has a length with no start said is the world\'s conclusion on every engine; a start, or a ride with no length, ends it', { timeout: 20 * 60 * 1000 }, async () => {
  const port = 44096, app = await startApp({ port, env: { RULEBOOK_PATH: familyFair() } });
  try {
    // The file's riders: Leo, Ivy and Max on the Comet (30 s), Theo on the merry-go-round (20 s); nobody said when they started.
    for (const engine of ENGINES) assert.deepEqual(membersOf(await ask(port, engine, 'GET', '/api/world'), 'NoStartTime'), ['Ivy', 'Leo', 'Max', 'Theo'], `${engine}: the file's riders`);
    // Ivy's start is said: she is on. The Comet loses its length: nobody on it needs a start, and Theo on the merry-go-round still does.
    const now = (await ask(port, 'typescript', 'GET', '/api/world')).clock.now;
    await ask(port, 'typescript', 'POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'Ivy', property: 'startedRidingAt', value: now }] });
    for (const engine of ENGINES) assert.deepEqual(membersOf(await ask(port, engine, 'GET', '/api/world'), 'NoStartTime'), ['Leo', 'Max', 'Theo'], `${engine}: Ivy has a start`);
    await ask(port, 'typescript', 'POST', '/api/world/edit', { ops: [{ op: 'unstate', subject: 'Comet', property: 'rideSeconds', value: 30 }] });
    for (const engine of ENGINES) assert.deepEqual(membersOf(await ask(port, engine, 'GET', '/api/world'), 'NoStartTime'), ['Theo'], `${engine}: a ride with no length needs no start`);
    // A closed-world count is never OWL.
    const turtle = await (await fetch(`http://127.0.0.1:${port}/api/owl/ontology.ttl`, { headers: { 'X-ERB-Backend': 'typescript' } })).text();
    assert.ok(!/NoStartTime/.test(turtle), 'no start time said is a count over the facts in hand, which OWL never concludes');
  } finally { app.stop(); }
});

test('on the Fair, a rider with no start time waits beside the ride under its sign, and a drag onto the ride starts it with a countdown', { timeout: 300000 }, async () => {
  const port = 44097, app = await startApp({ port, env: { RULEBOOK_PATH: familyFair() } });
  const page = await openPage(`http://127.0.0.1:${port}/fair/`);
  try {
    await page.size(1500, 820);
    await page.until('window.fair?.plan() && document.querySelectorAll(".ride").length === 3 && document.querySelectorAll(".person").length === 5', 'the fair');
    const plan = () => page.run('window.fair.plan()');
    const at = async (id) => { const q = (await plan()).people.find((p) => p.id === id); return [q.where, q.at]; };
    assert.deepEqual(await at('Ivy'), ['no-start', 'Comet'], 'Ivy is not let on the Comet');
    assert.deepEqual(await at('Leo'), ['no-start', 'Comet'], 'nor Leo');
    assert.deepEqual(await at('Max'), ['too-short', 'Comet'], 'Max is too short, whatever his start');
    assert.deepEqual((await plan()).rides.find((r) => r.id === 'Comet').riders, [], 'nobody sits in the Comet');
    assert.equal(await page.run(`document.querySelector('.turned-sign[data-turned="no-start"][data-ride="Comet"] text').textContent`), 'No start time');
    // Ivy dragged onto the Comet: her start is said at the world's clock, she sits in it, and her countdown runs.
    const from = await page.run(`(() => { const r = document.querySelector('.person[data-person="Ivy"] .ring').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
    const to = await page.run(`(() => { const r = document.querySelector('.ride[data-ride="Comet"] .drop-zone').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
    await page.drag(from[0], from[1], to[0], to[1], { steps: 14 });
    await page.until(`window.fair.plan().people.find((p) => p.id === 'Ivy').where === 'riding'`, 'Ivy on the Comet');
    await page.until(`!!document.querySelector('[data-countdown="Ivy"]')`, 'her countdown');
    assert.deepEqual(await at('Leo'), ['no-start', 'Comet'], 'Leo still waits');
  } finally { await page.close(); app.stop(); }
});
