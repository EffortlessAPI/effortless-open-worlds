// The Town Hall's worked-out values each name the class they are about (found while the validator was reviewed, 2026-12-24: a person's card listed
// "candidates with the most votes 0", a number of the hall's, directly above "has the most votes yes"). A value with no domain is worked out for every
// individual, so the hall's counts were computed, as 0, for each person, ward and shop, and a candidate's yes and no for the hall. The Family Fair's
// formulas each say their domain; the Town Hall's world file now does: the election's counts are the hall's (Capitol), a candidate's standing the
// candidate's (Candidate), and a regulation's time the regulation's (Regulation). On every engine.
// Run: node --test testing/app/town-hall-values-name-their-class.test.mjs        (port 44212)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';

function townHall() {
  const hubPath = path.join(tempDir('town-hall-domains-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'town-hall.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const HALL = ['secondsToClose', 'pollsAreClosed', 'mostVotes', 'leaderCount'];
const CANDIDATE = ['voteCount', 'hasTheMost', 'leaderMark', 'isLeading', 'isTied', 'isWinner', 'hasLost', 'isInRunoff'];
const REGULATION = ['secondsToForce', 'isDue'];

test('every worked-out value of the Town Hall names its class in the world file', () => {
  const file = JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds', 'town-hall.world.json'), 'utf8'));
  const worked = file.properties.filter((p) => p.formula);
  assert.deepEqual(worked.filter((p) => !p.domain).map((p) => p.id), [], 'a worked-out value with no class it is about');
  const of = (cls) => worked.filter((p) => p.domain === cls).map((p) => p.id).sort();
  assert.deepEqual([of('Capitol'), of('Candidate'), of('Regulation')], [[...HALL].sort(), [...CANDIDATE].sort(), [...REGULATION].sort()]);
});

test('the hall\'s counts are worked out for the hall, a candidate\'s standing for the candidates and a regulation\'s time for the regulation: on every engine', { timeout: 15 * 60 * 1000 }, async () => {
  const port = 44212, app = await startApp({ port, env: { RULEBOOK_PATH: townHall() } });
  const ask = async (engine, method, url, body) => {
    const r = await fetch(`http://127.0.0.1:${port}${url}`, { method, headers: { 'content-type': 'application/json', ...(engine ? { 'X-ERB-Backend': engine } : {}) }, body: body ? JSON.stringify(body) : undefined });
    const j = await r.json(); if (!r.ok) throw new Error(`${method} ${url}: ${j.error}`); return j;
  };
  try {
    await ask(null, 'POST', '/api/world/edit', { ops: [{ op: 'clock', at: '2026-12-20T15:05:00Z', running: false }] });       // (five past three: the polls are shut)
    for (const engine of ['typescript', 'postgres', 'owl']) {
      const w = await ask(engine, 'GET', '/api/world');
      const are = (c) => w.isA.filter((m) => m.class === c).map((m) => m.individual).sort();
      const whoHas = (property) => [...new Set(w.values.filter((v) => v.property === property && v.value !== null && v.value !== '').map((v) => v.individual))].sort();
      const [halls, candidates, regulations] = [are('Capitol'), are('Candidate'), are('Regulation')];
      assert.ok(halls.length === 1 && candidates.length >= 2 && regulations.length >= 1, `${engine}: a hall, its candidates and a regulation`);
      for (const p of HALL) assert.deepEqual(whoHas(p), halls, `${engine}: ${p} is the hall's alone`);
      for (const p of CANDIDATE) assert.deepEqual(whoHas(p), candidates, `${engine}: ${p} is said of the candidates alone`);
      for (const p of REGULATION) assert.deepEqual(whoHas(p), regulations, `${engine}: ${p} is the regulation's alone`);
      // and what the world works out from them stands as it did: somebody is elected and somebody lost, or two are in a runoff
      const settled = [...are('ElectedCandidate'), ...are('LostCandidate'), ...are('RunoffCandidate')].sort();
      assert.deepEqual(settled, candidates, `${engine}: with the polls shut every candidate is elected, lost or in a runoff`);
    }
  } finally { app.stop(); }
});
