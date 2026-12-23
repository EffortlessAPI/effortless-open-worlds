// A turn's name is made of labels and a time of day, never ids or an ISO instant (owner, 2026-12-22, the Max film's card): "Nora's turn on Big Wheel, 2:59:55 PM",
// not "Nora's turn on BigWheel, 2026-12-20T14:59:55"; the time on a 12-hour clock (owner, 2026-12-23: "ALL of the clocks should be 12hr, no military time"). The drop of the Fair states the turn with that name, for every ride.
// Run: node --test testing/app/fair-turn-name.test.mjs        (port 44216)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';
import { turnLabel } from './fair-turn.mjs';

function familyFair() {
  const hubPath = path.join(tempDir('fair-turn-name-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([n, data]) => [n, { data }])) });
  return hubPath;
}

test('a turn made by the Fair\'s drop is named with the ride\'s label and a time of day', { timeout: 300000 }, async () => {
  const port = 44216, app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: familyFair() } });
  const page = await openPage(`http://127.0.0.1:${port}/fair/`);
  try {
    await page.size(1500, 820);
    await page.until('window.fair?.plan() && document.querySelectorAll(".ride").length === 3', 'the fair');
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: '2026-12-20T14:59:55Z', running: false }] });
    await page.run('window.postMessage({ type: "erb-look" }, location.origin)');
    await new Promise((r) => setTimeout(r, 800));
    await page.run('window.fair.moveTo("Nora", { ride: "BigWheel" })');
    await page.until('window.fair.plan().people.find((q) => q.id === "Nora").turn?.on === "BigWheel"', 'Nora has a turn on the wheel');
    const world = await app.api('GET', '/api/world');
    const turn = world.links.find((l) => l.property === 'isTurnOf' && l.object === 'Nora').subject;
    const label = world.individuals.find((i) => i.id === turn).label;
    console.log(JSON.stringify({ label }));
    assert.equal(label, "Nora's turn on Big Wheel, 2:59:55 PM", `the turn is named with labels and a time of day: ${label}`);
    assert.equal(turnLabel('Nora', 'BigWheel', '2026-12-20T14:59:55Z'), "Nora's turn on Big Wheel, 2:59:55 PM", "the tests' own helper names a turn the way the drop does");
  } finally { await page.close(); app.stop(); }
});
