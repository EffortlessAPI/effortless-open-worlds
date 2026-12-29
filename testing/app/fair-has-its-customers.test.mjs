// Owner, 2026-12-28: "Update the fair templates so that the fair has customers and each customer is linked to their fair so that we can navigate directly from the fair
// to all of the rides, vendors and customers." The Family Fair states its customers, each customer is concluded to be a customer of it (the inverse), and the validator's
// point of view of the fairground has a door to each ride, each vendor and each customer.
// Run: node --test testing/app/fair-has-its-customers.test.mjs        (port 44879)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { worldOf, holds } from './world.mjs';

function familyFair() {
  const hubPath = path.join(tempDir('fair-customers-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
test('the fairground has its rides, its vendors and its customers, and each customer is a customer of it', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44879, env: { RULEBOOK_PATH: familyFair() } });
  try {
    const t = await worldOf(app);
    const customers = ['Gran', 'Ivy', 'Max', 'Nora', 'Theo'];
    for (const who of customers) {
      assert.ok(holds(t, 'TheFairground', 'hasCustomer', who), `the fairground has ${who} as a customer, stated`);
      assert.ok(holds(t, who, 'isCustomerOf', 'TheFairground'), `${who} is a customer of the fairground, concluded`);
    }
    const pov = await app.api('GET', '/api/validator?thing=TheFairground');
    const doors = (property) => pov.lines.filter((l) => l.kind === 'link' && l.property === property && l.way === 'out').map((l) => l.object).sort();
    assert.deepEqual(doors('hasAttraction'), ['BigWheel', 'CloudNine', 'Comet', 'DotsDogs', 'MerryGoRound'], 'a door to each ride and each vendor');
    assert.deepEqual(doors('hasCustomer'), customers, 'and to each customer');
    const nora = await app.api('GET', '/api/validator?thing=Nora');
    assert.ok(nora.lines.some((l) => l.kind === 'link' && l.property === 'isCustomerOf' && l.object === 'TheFairground'), 'and from each customer back to the fairground');
  } finally { app.stop(); }
});
