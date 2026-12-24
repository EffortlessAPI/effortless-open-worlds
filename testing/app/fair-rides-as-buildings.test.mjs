// The owner's beat for the end of the Max film (2026-12-22): "add one beat near the end - where we add a new viewer - called street, and make all of the
// rides subclass of building. Then the rides will just show up as generic buildings on the street visualizer. This just further emphasizes that the world,
// facts, and rules all live separately from the visualizations." The Street is installed on the Family Fair as a view; Ride is made a kind of Building in
// the Ontology view's Things table (its SubClassOf cell: the request that cell sends); the Subclass rule concludes the Big Wheel, the Comet and the
// merry-go-round are buildings, and the Street draws them as plain buildings, named for what they are, while the Fair draws them as rides as before.
// Run: node --test testing/app/fair-rides-as-buildings.test.mjs        (port 44211)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir, shotsDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

const SHOTS = shotsDir('fair-rides-as-buildings');
function familyFair() {
  const hubPath = path.join(tempDir('fair-buildings-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const RIDES = ['BigWheel', 'Comet', 'MerryGoRound'];

test('the Street on the Family Fair, and Ride made a kind of Building in the Ontology view: the rides are plain buildings on the street and rides at the Fair', { timeout: 10 * 60 * 1000 }, async () => {
  const port = 44211, app = await startApp({ port, env: { RULEBOOK_PATH: familyFair() } });
  try {
    const views = await app.api('POST', '/api/world/edit', { ops: [{ op: 'view', id: 'Street', on: true }] });
    assert.ok(views, 'the Street installed');
    assert.ok((await app.api('GET', '/api/views')).views.some((v) => v.id === 'Street'), 'the world shows the Street now');
    const before = await app.api('GET', '/api/world');
    assert.ok(!before.isA.some((m) => m.class === 'Building'), 'nothing at the fair is a building yet');
    // The Ontology view's Things table, the SubClassOf cell of Ride: what that cell sends.
    await app.api('PATCH', '/api/world-admin/tables/Things/rows/Ride', { SubClassOf: 'Building' });
    const after = await app.api('GET', '/api/world');
    for (const r of RIDES) assert.ok(after.isA.some((m) => m.individual === r && m.class === 'Building' && !m.stated), `${r} is a building, concluded by the Subclass rule`);
    assert.ok(after.classes.some((c) => c.id === 'Building' && c.in), 'Building is part of the world now');
    const street = await openPage(`http://127.0.0.1:${port}/street/`);
    try {
      await street.size(1500, 820);
      await street.until(`(() => { const s = window.street?.plan()?.structures ?? []; return ${JSON.stringify(RIDES)}.every((id) => s.some((x) => x.id === id && x.kind === 'building')); })()`, 'the three rides as buildings on the street');
      const kinds = await street.run('window.street.plan().structures.filter((s) => s.kind === "building").map((s) => [s.id, s.types])');
      assert.deepEqual(kinds.filter(([id]) => RIDES.includes(id)).map(([id, t]) => [id, t.includes('Ride')]), RIDES.map((id) => [id, true]), `each named for what it is: ${JSON.stringify(kinds)}`);
      // (the street goes on below the first screen: the still is as tall as the street drawn, so the rides are in it)
      const tall = Math.ceil(await street.run('document.documentElement.scrollHeight'));
      await street.size(1500, Math.min(2400, Math.max(820, tall)));
      await new Promise((r) => setTimeout(r, 2500));
      await street.shot(path.join(SHOTS, 'street-rides-as-buildings.png'), { width: 1500, height: Math.min(2400, Math.max(820, tall)) });
      assert.deepEqual(await street.errors(), []);
    } finally { await street.close(); }
    const fair = await openPage(`http://127.0.0.1:${port}/fair/`);
    try {
      await fair.until('window.fair?.plan() && document.querySelectorAll(".ride").length === 3', 'the Fair');
      assert.deepEqual(await fair.run('window.fair.plan().rides.map((r) => [r.id, r.kind])'), [['BigWheel', 'wheel'], ['Comet', 'coaster'], ['MerryGoRound', 'carousel']], 'the Fair is unchanged: still a wheel, a coaster and a carousel');
    } finally { await fair.close(); }
  } finally { app.stop(); }
});
