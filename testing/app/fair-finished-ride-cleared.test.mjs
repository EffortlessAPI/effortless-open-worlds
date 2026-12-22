// A rider whose ride is over has it cleared from them by the Fair page (owner, 2026-12-20: "When a player finishes a ride, it needs to remove that ride
// from them. They're not watching it any more"; asked whether the Fair page or the server should do it: "The fair page should clear it"). The world
// concludes who has finished (FinishedRide, by the derived seconds left at its own clock); the page then states that they have ridden the ride and
// takes back their riding it and its start (clearFinished in fair/fair.js). A rider still on the ride keeps it until their time is up.
//
// Run: node --test testing/app/fair-finished-ride-cleared.test.mjs        (port 44165)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';
import { asOnceStated } from './fair-as-once-stated.mjs';

function familyFair() {
  const hubPath = path.join(tempDir('fair-cleared-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(asOnceStated(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8')), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const holds = (world, s, p, o) => world.links.some((l) => l.subject === s && l.property === p && l.object === o);
const statedLink = (world, s, p, o) => world.links.some((l) => l.subject === s && l.property === p && l.object === o && l.stated);
const startOf = (world, who) => world.values.find((v) => v.individual === who && v.property === 'startedRidingAt')?.value ?? null;

test('the Fair page clears a finished ride from its rider: ridden, riding it no more, no start; a rider still on keeps it until their time is up', { timeout: 300000 }, async () => {
  const port = 44165, app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: familyFair() } });
  const edit = (...ops) => app.api('POST', '/api/world/edit', { ops });
  const page = await openPage(`http://127.0.0.1:${port}/fair/`);
  try {
    // The world's clock stopped at 15:00: Ivy started the Comet (30 s) 40 s ago, so her ride is over; Leo started it 10 s ago and has 20 s left.
    await edit({ op: 'clock', running: false, at: '2026-12-20T15:00:00Z' },
      { op: 'state', subject: 'Ivy', property: 'startedRidingAt', value: '2026-12-20T14:59:20Z' }, { op: 'state', subject: 'Leo', property: 'startedRidingAt', value: '2026-12-20T14:59:50Z' });
    await page.size(1500, 820);
    await page.until('window.fair?.plan() && document.querySelectorAll(".ride").length === 3', 'the fair');
    let world = null;
    for (let i = 0; i < 60; i++) { world = await app.api('GET', '/api/world'); if (!holds(world, 'Ivy', 'isRiding', 'Comet')) break; await new Promise((r) => setTimeout(r, 250)); }
    assert.ok(!holds(world, 'Ivy', 'isRiding', 'Comet'), 'Ivy rides the Comet no more');
    assert.ok(statedLink(world, 'Ivy', 'hasRidden', 'Comet'), 'she has ridden it');
    assert.equal(startOf(world, 'Ivy'), null, 'and her start is taken back');
    assert.ok(statedLink(world, 'Leo', 'isRiding', 'Comet') && startOf(world, 'Leo') !== null, 'Leo is still on the Comet, with his start');

    // The clock wound on 30 s: Leo's ride is over too, and the page clears it.
    await edit({ op: 'clock', running: false, at: '2026-12-20T15:00:30Z' });
    for (let i = 0; i < 60; i++) { world = await app.api('GET', '/api/world'); if (!holds(world, 'Leo', 'isRiding', 'Comet')) break; await new Promise((r) => setTimeout(r, 250)); }
    assert.ok(!holds(world, 'Leo', 'isRiding', 'Comet') && statedLink(world, 'Leo', 'hasRidden', 'Comet') && startOf(world, 'Leo') === null, 'Leo\'s ride is cleared when it is over');
    await page.until(`window.fair.plan().people.find((p) => p.id === 'Leo').where === 'green'`, 'Leo on the green');
    assert.deepEqual(await page.errors(), [], 'the page threw nothing');
  } finally { await page.close(); app.stop(); }
});
