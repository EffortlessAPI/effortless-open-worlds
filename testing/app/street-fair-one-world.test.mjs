// What the sixth cut of the Max film showed on the Family Fair's Street (2026-12-22), each a bug of the app:
//  1. the "Schools and buildings" cards named a class by its id ("A EmptyBuilding and a Ferris wheel"): a class is shown by its label, with the article that agrees ("An Empty building");
//     (2026-12-25: the Fair's rides are no longer called Empty building at all. An Empty building is a building nobody attends, the Fair keeps no "attends", and since 247d3e5
//     a class defined over a kind of fact the world does not hold is no part of the world on any page: core/state.mjs worldNow. That membership, of a class this world has no
//     row for, was where the id came from. What is still held here is the card itself: every class on it by its label, the article agreeing, on a class the test names.)
//  2. the Quills' house drew four of its five people: the fifth stood in the corner of another (corners were told apart by object, not by place), under Max, whose name plate
//     showed the ends of his name ("'Max(");
//  3. the Street's three counts and the Fair's, of one world at one moment, said different things.
// Run: node --test testing/app/street-fair-one-world.test.mjs        (port 44212)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function familyFair() {
  const hubPath = path.join(tempDir('street-fair-one-world-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const CHIPS = '[...document.querySelectorAll(".fact-count")].map((b) => b.textContent.trim())';

test('the Street on the Family Fair: classes by their labels, everybody of a house drawn in a place of their own, the same three counts as the Fair', { timeout: 10 * 60 * 1000 }, async () => {
  const port = 44212, app = await startApp({ port, env: { RULEBOOK_PATH: familyFair() } });
  try {
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'view', id: 'Street', on: true }] });
    await app.api('PATCH', '/api/world-admin/tables/Things/rows/Ride', { SubClassOf: 'Building' });
    // (a class whose label begins with a vowel and is not its id, for the article: the Fair has none of its own since its rides are no Empty building)
    await app.api('PATCH', '/api/world-admin/tables/Things/rows/FerrisWheel', { Label: 'Observation wheel' });
    const street = await openPage(`http://127.0.0.1:${port}/street/`);
    let streetChips;
    try {
      await street.size(1500, 1400);
      await street.until('(() => { const s = window.street?.plan()?.structures ?? []; return s.filter((x) => x.kind === "building").length === 3 && window.street.layout(); })()', 'the street');
      const types = await street.run('window.street.plan().structures.filter((s) => s.kind === "building").map((s) => s.types)');
      assert.deepEqual(types.map((t) => [...t].sort()).sort(), [['Carousel', 'Ride'], ['Observation wheel', 'Ride'], ['Ride', 'Roller coaster']], 'a class is shown by its label, and a ride is what the Fair says it is: no Empty building, a class of a kind the Fair does not keep');
      const text = await street.run('document.body.innerText');
      assert.match(text, /An Observation wheel and a Ride, drawn as a building/, 'the card says it with the article that agrees');
      assert.doesNotMatch(text, /EmptyBuilding|FerrisWheel|RollerCoaster/, 'no class id on the page');
      assert.doesNotMatch(text, /\bA Observation/, 'a / an agrees with the word');
      // Everybody of the house stands in a place of their own: five people, five places (Nora, Theo, Ivy, Max and Gran, who is a customer of the fairground and so a person; the Family Fair has had no Leo since 2026-12-28).
      const nests = await street.run('(() => { const h = window.street.layout().houses[0]; return h.members.map((m) => [m, h.nests[m].x, h.nests[m].y]); })()');
      assert.equal(nests.length, 5, 'five people live in the Quills\' house');
      const places = new Set(nests.map(([, x, y]) => `${Math.round(x)},${Math.round(y)}`));
      assert.equal(places.size, nests.length, `each in a place of their own, none under another: ${JSON.stringify(nests)}`);
      streetChips = await street.run(CHIPS);
    } finally { await street.close(); }
    const fair = await openPage(`http://127.0.0.1:${port}/fair/`);
    try {
      await fair.size(1500, 900);
      await fair.until('window.fair?.plan() && document.querySelectorAll(".fact-count").length === 3', 'the Fair');
      assert.deepEqual(await fair.run(CHIPS), streetChips, 'one world at one moment says the same three counts on both pages');
    } finally { await fair.close(); }
  } finally { app.stop(); }
});

test('the Fair\'s lede describes the Fair of turns, and no leftover words of the old one are in the rulebook', () => {
  const rows = JSON.parse(fs.readFileSync(path.join(PROJECT, 'effortless-rulebook', 'effortless-rulebook.json'), 'utf8')).WorldTexts.data;
  const lede = rows.find((r) => r.WorldTextId === 'fair-lede').Text;
  for (const part of [/line/, /height/, /one at a time/, /walk out/, /who has ridden/, /stand/, /fence/]) assert.match(lede, part, `the lede says ${part}`);
  assert.doesNotMatch(lede, /carrying the riders/, 'not the old Fair');
  assert.deepEqual(rows.filter((r) => ['tree-bring-in', 'tree-out'].includes(r.WorldTextId)), [], 'texts of the lineage strip\'s retired bring-in pills');
});

test('the Fair\'s second face is the Dashboard (the tab row\'s Board is the catalog\'s lanes view), and its address key is the same', { timeout: 5 * 60 * 1000 }, async () => {
  const port = 44213, app = await startApp({ port, env: { RULEBOOK_PATH: familyFair() } });
  try {
    const fair = await openPage(`http://127.0.0.1:${port}/fair/?face=board`);
    try {
      await fair.size(1500, 900);
      await fair.until('window.fair?.plan() && document.querySelector("#faces [data-face=board]")?.textContent.trim()', 'the Fair');
      assert.deepEqual(await fair.run('[...document.querySelectorAll("#faces [data-face]")].map((b) => b.textContent.trim())'), ['Picture', 'Dashboard']);
      assert.equal(await fair.run('window.fair.face()'), 'board', 'the address key still opens it');
      assert.ok(!/\bBoard\b/.test(await fair.run('document.querySelector("#faces").title + document.querySelector("#faces").textContent')), 'no second "Board" beside the tab row\'s');
    } finally { await fair.close(); }
  } finally { app.stop(); }
});

test('in the built-in Family Fair a Ferris wheel is slow: the Big Wheel\'s ride lasts 90 seconds, the Comet\'s 30, and the merry-go-round\'s 90 (long enough to run under the Max film\'s opening while Max waits for his mother)', () => {
  const file = JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8'));
  const seconds = Object.fromEntries(file.facts.filter(([, property]) => property === 'rideSeconds').map(([ride, , value]) => [ride, value]));
  assert.deepEqual(seconds, { Comet: 30, BigWheel: 90, MerryGoRound: 90 });
});
