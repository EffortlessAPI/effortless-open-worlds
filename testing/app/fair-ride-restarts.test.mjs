// Dropped on a ride, a rider's ride begins again (owner, 2026-12-20: "When dropping someone on a ride it needs to restart their ride time otherwise it
// looks like they have already finished the ride"). The Fair takes back the start time it read from the world (GET /api/world) and states the world's
// now. Two things kept it from doing so, both fixed here:
//   - a value taken back is named as the page READ it, and the engine spells a time its own way (TypeScript "2026-12-20T14:59:20+00:00" for a start
//     stated as "2026-12-20 14:59:20+00:00"), so { op: 'unstate', value } found no statement and did nothing, without a word: the old start stayed, the
//     ride was over at once, and no new start was said. A value is now matched by what it means (a time by its instant, a number by its value), and a
//     value nobody stated is refused by name.
//   - Postgres answered a time as a JavaScript Date, written out as "Sun Dec 20 2026 ..." (engines.mjs normalize): the world's clock and every time
//     value of that engine were no instant another engine or the tables could read.
//
// Run: node --test testing/app/fair-ride-restarts.test.mjs        (ports 44161-44162)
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
  const hubPath = path.join(tempDir('fair-restarts-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(asOnceStated(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8')), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const NOW = '2026-12-20T15:00:00Z';
const startOf = (world, who) => world.values.find((v) => v.individual === who && v.property === 'startedRidingAt')?.value ?? null;
const valueOf = (world, who, property) => world.values.find((v) => v.individual === who && v.property === property)?.value ?? null;

test('a start time read from any engine is taken back by that reading; one nobody stated is refused; every engine says its clock as an instant', { timeout: 600000 }, async () => {
  const port = 44161, app = await startApp({ port, env: { RULEBOOK_PATH: familyFair() } });
  const edit = (...ops) => app.api('POST', '/api/world/edit', { ops });
  try {
    await edit({ op: 'clock', running: false, at: NOW });
    for (const engine of ['typescript', 'postgres', 'owl']) {
      await edit({ op: 'state', subject: 'Ivy', property: 'startedRidingAt', value: '2026-12-20 14:59:20+00:00' });
      const world = await app.api('GET', `/api/world?backend=${engine}`);
      assert.equal(Date.parse(world.clock.now), Date.parse(NOW), `${engine}: the world's now is an instant (${world.clock.now})`);
      const read = startOf(world, 'Ivy');
      assert.equal(Date.parse(read), Date.parse('2026-12-20T14:59:20Z'), `${engine}: the start reads as an instant (${read})`);
      await edit({ op: 'unstate', subject: 'Ivy', property: 'startedRidingAt', value: read });
      assert.equal(startOf(await app.api('GET', `/api/world?backend=${engine}`), 'Ivy'), null, `${engine}: taken back as it was read (${read})`);
    }
    await assert.rejects(edit({ op: 'unstate', subject: 'Ivy', property: 'startedRidingAt', value: '2026-12-20T10:00:00Z' }), /not stated/, 'a value nobody stated is refused');
  } finally { app.stop(); }
});

test('on the Fair, a rider dropped on a ride rides it from the world\'s now: one whose ride is over, onto it again, and one still riding, onto another', { timeout: 300000 }, async () => {
  const port = 44162, app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: familyFair() } });
  const page = await openPage(`http://127.0.0.1:${port}/fair/`);
  try {
    // The world's clock stopped at 15:00: Ivy started the Comet (30 s) 40 s ago, so her ride is over; Leo started it 10 s ago and has 20 s left.
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', running: false, at: NOW },
      { op: 'state', subject: 'Ivy', property: 'startedRidingAt', value: '2026-12-20T14:59:20Z' }, { op: 'state', subject: 'Leo', property: 'startedRidingAt', value: '2026-12-20T14:59:50Z' }] });
    await page.size(1500, 820);
    await page.until('window.fair?.plan() && document.querySelectorAll(".ride").length === 3', 'the fair');
    await page.until(`(() => { const p = window.fair.plan().people; return p.find((x) => x.id === 'Ivy').rode === 'Comet' && p.find((x) => x.id === 'Leo').where === 'riding'; })()`, 'Ivy has finished the Comet and Leo is on it');
    const centre = (selector) => page.run(`(() => { const r = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
    const drop = async (who, ride) => { const from = await centre(`.person[data-person="${who}"] .ring`), to = await centre(`.ride[data-ride="${ride}"] .drop-zone`); await page.drag(from[0], from[1], to[0], to[1], { steps: 14 }); };

    await drop('Ivy', 'Comet');
    await page.until(`(() => { const q = window.fair.plan().people.find((x) => x.id === 'Ivy'); return q.where === 'riding' && q.at === 'Comet'; })()`, 'Ivy on the Comet again');
    let world = await app.api('GET', '/api/world');
    assert.equal(Date.parse(startOf(world, 'Ivy')), Date.parse(NOW), 'her ride begins at the world\'s now');
    assert.equal(Number(valueOf(world, 'Ivy', 'secondsLeft')), 30, 'the whole ride ahead of her');

    await drop('Leo', 'BigWheel');
    await page.until(`(() => { const q = window.fair.plan().people.find((x) => x.id === 'Leo'); return q.where === 'riding' && q.at === 'BigWheel'; })()`, 'Leo on the Big Wheel');
    world = await app.api('GET', '/api/world');
    assert.equal(Date.parse(startOf(world, 'Leo')), Date.parse(NOW), 'his ride begins at the world\'s now, not when he got on the Comet');
    assert.equal(Number(valueOf(world, 'Leo', 'secondsLeft')), 30, 'the Big Wheel\'s 30 s, not the Comet\'s 20 left');
    assert.deepEqual(await page.errors(), [], 'the page threw nothing');
  } finally { await page.close(); app.stop(); }
});
