// Owner, 2026-12-29, with a picture of an empty fair whose gate said "Bobby's Fair": the gate carries the name of the fair, the fairground the world holds (the first
// thing a fair needs), never the name of the world; a world with no fairground has a gate with no name, and one added is on it at once.
// Run: node --test testing/app/fair-gate-names-the-fair.test.mjs        (port 44888)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function hubOf(edit) {
  const hubPath = path.join(tempDir('fair-gate-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const w = JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds', 'starter-fair.world.json'), 'utf8'));
  edit(w);
  const rows = worldRows(JSON.stringify(w), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const gate = (page) => page.run(`document.querySelector('.arch textPath')?.textContent ?? ''`);
test('the gate says the fair\'s name, not the world\'s, and follows the fairground added first', { timeout: 300000 }, async () => {
  const world = hubOf((w) => { w.name = "Bobby's Fair"; });
  let app = await startApp({ port: 44888, env: { RULEBOOK_PATH: world } });
  let page = await openPage('http://127.0.0.1:44888/fair/', { timeoutMs: 60000 });
  try {
    await page.size(1500, 820);
    await page.until('window.fair?.plan() && document.querySelector(".arch textPath")', 'the gate');
    assert.equal(await gate(page), 'STARTER FAIR', 'the fairground\'s name, though the world is called Bobby\'s Fair');
  } finally { await page.close(); app.stop(); }
  const empty = hubOf((w) => {
    w.name = "Bobby's Fair";
    const gone = ['TheFairground', 'BigWheel', 'Comet', 'DotsDogs', 'BigWheelBoard', 'CometBoard'];
    w.individuals = w.individuals.filter((i) => !gone.includes(i.id));
    w.facts = w.facts.filter((f) => !f.some((x) => gone.includes(x)));
  });
  app = await startApp({ port: 44889, env: { RULEBOOK_PATH: empty } });
  page = await openPage('http://127.0.0.1:44889/fair/', { timeoutMs: 60000 });
  try {
    await page.size(1500, 820);
    await page.until('window.fair?.plan() && document.querySelector(".no-fair")', 'an empty fair');
    assert.equal(await gate(page), '', 'no fairground: a gate with no name, never the world\'s');
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'join', label: 'Dream Fair' }, { op: 'state', subjectNamed: 'Dream Fair', property: 'isA', object: 'Fairground' }] });
    await page.run('window.postMessage({ type: "erb-look" }, location.origin)');
    await page.until(`document.querySelector('.arch textPath')?.textContent === 'DREAM FAIR'`, 'the fair added, named on the gate');
  } finally { await page.close(); app.stop(); }
});
