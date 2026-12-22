// A brand new car sparkles (owner, 2026-12-20: "New cars should sparkle"; "Anna's car 'is brand new' - but it doesn't sparkle"): every vehicle the world
// says is brand new (the property isBrandNew that Rosa's Garage brings, bound by the catalog as the ParkedVehicle's role brandNew) is drawn with
// twinkling stars for as long as the world says so; the others are not. The page decides nothing: the fact is the world's.
// Run: node --test testing/app/garage-sparkle.test.mjs        (port 44125)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

test('a car the world says is brand new sparkles, as long as it is; the others do not', { timeout: 180000 }, async () => {
  const hubPath = path.join(tempDir('sparkle-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'rosas-garage.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  const port = 44125, app = await startApp({ port, env: { RULEBOOK_PATH: hubPath } });
  const page = await openPage(`http://127.0.0.1:${port}/v2/garage/`);
  try {
    await page.size(1500, 900);
    await page.until('window.garage?.plan() && document.querySelectorAll(".vehicle").length === 2', 'the two vehicles');
    assert.equal(await page.run('document.querySelectorAll(".vehicle .sparkles").length'), 0, 'nothing is brand new yet');
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'AnnsCar', property: 'isBrandNew', value: 'true' }] });
    await page.until(`!!document.querySelector('.vehicle[data-vehicle="AnnsCar"] .sparkles .spark')`, 'Ann\'s car, brand new, sparkling');
    assert.equal(await page.run('document.querySelectorAll(".vehicle .sparkles").length'), 1, 'only Ann\'s car');
    await new Promise((r) => setTimeout(r, 5000));
    assert.ok(await page.run(`!!document.querySelector('.vehicle[data-vehicle="AnnsCar"] .sparkles')`), 'and it keeps sparkling while it is brand new');
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'unstate', subject: 'AnnsCar', property: 'isBrandNew', value: 'true' }] });
    await page.until(`!document.querySelector('.vehicle[data-vehicle="AnnsCar"] .sparkles')`, 'no longer said to be brand new: no sparkle');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
