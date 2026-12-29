// Ann's Brakes has two bays (owner, 2026-12-25, Small Worlds 10: "we could change what bay her car is in ... bay 2 could be empty to start with. It would just be a very
// visual way to demonstrate that a change made in the OWL (or one of the other visualizers) shows up concretely on the main world page"). The car stands in the bay the
// world says it is parked in; a change of that one fact, by any page, and the Garage drives it into the other bay.
// Run: node --test testing/app/garage-bay.test.mjs        (port 43478)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function world() {
  const hubPath = path.join(tempDir('garage-bay-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'anns-brakes.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}

test('the Garage has two bays, the car in the first, and a change of the car\'s bay drives it into the second', { timeout: 10 * 60 * 1000 }, async () => {
  const port = 43478, app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: world() } });
  const page = await openPage(`http://127.0.0.1:${port}/garage/`);
  try {
    await page.size(1500, 900);
    await page.until(`window.garage?.plan() && window.garage.at('AnnsCar')`, 'the garage, with its car');
    assert.equal(await page.run(`window.garage.plan().bays.map((b) => b.id).join()`), 'Bay1,Bay2', 'two bays');
    assert.equal(await page.run(`window.garage.plan().vehicles.find((v) => v.id === 'AnnsCar').bay`), 'Bay1');
    const x1 = await page.run(`window.garage.at('AnnsCar').tx`);
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'unstate', subject: 'AnnsCar', property: 'isParkedIn', object: 'Bay1' }, { op: 'state', subject: 'AnnsCar', property: 'isParkedIn', object: 'Bay2' }] });
    await page.until(`window.garage.plan().vehicles.find((v) => v.id === 'AnnsCar').bay === 'Bay2'`, 'the car in bay 2');
    await page.until(`window.garage.at('AnnsCar').tx > ${x1} + 100`, 'the car driving to the second bay, right of the first');
    assert.equal(await page.run(`window.garage.plan().customers.find((c) => c.id === 'Ann').bay`), 'Bay2', 'Ann waits by the bay her car is in');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
