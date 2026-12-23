// The Fair: a ride whose board states no maximum height has no maximum: the world's value is blank ("not known"), never the number 0 (found filming the Family Fair
// video: the Dashboard's rides table said "100 – 0"). The height check still works on every engine: a rider over a board's maximum is turned away, one over a
// ride that states no maximum never is. The Family Fair's rides state no maximum (2026-12-23: the merry-go-round's 140 turned Nora away from riding it with
// Ivy, which the Max film's story needs), so the test puts up a board of its own: the merry-go-round for children only, at most 140, from 14:00.
// Run: node --test testing/app/fair-no-maximum-is-blank.test.mjs        (port 43491)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { turnOps, turnLabel } from './fair-turn.mjs';

function world() {
  const hubPath = path.join(tempDir('fair-nomax-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([n, data]) => [n, { data }])) });
  return hubPath;
}
const ask = async (port, engine, method, url, body) => {
  const r = await fetch(`http://127.0.0.1:${port}${url}`, { method, headers: { 'content-type': 'application/json', ...(engine ? { 'X-ERB-Backend': engine } : {}) }, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json();
  if (!r.ok) throw new Error(`${method} ${url} on ${engine || 'the running engine'}: ${j.error}`);
  return j;
};
const value = (t, id, p) => t.values.find((v) => v.individual === id && v.property === p)?.value ?? null;
const AT = '2026-12-20T15:00:00Z';
const KIDS = 'The merry-go-round for children, from 14:00';
const kidsOnly = [
  { op: 'join', label: KIDS },
  { op: 'state', subjectNamed: KIDS, property: 'isA', object: 'HeightBoard' },
  { op: 'state', subject: 'MerryGoRound', property: 'hasBoard', objectNamed: KIDS },
  { op: 'state', subjectNamed: KIDS, property: 'inForceFrom', value: '2026-12-20T14:00:00Z' },
  { op: 'state', subjectNamed: KIDS, property: 'minHeight', value: 90 },
  { op: 'state', subjectNamed: KIDS, property: 'maxHeight', value: 140 },
  { op: 'state', subject: 'MerryGoRoundBoard', property: 'inForceUntil', value: '2026-12-20T14:00:00Z' },
];

test('no maximum is no value, never 0, and the height check still works on every engine', { timeout: 15 * 60 * 1000 }, async () => {
  const port = 43491, app = await startApp({ port, env: { RULEBOOK_PATH: world() } });
  try {
    const edit = (...ops) => ask(port, null, 'POST', '/api/world/edit', { ops });
    for (const engine of ['typescript', 'postgres', 'owl']) {
      const t = await ask(port, engine, 'GET', '/api/world');
      for (const ride of ['Comet', 'BigWheel', 'MerryGoRound']) assert.equal(value(t, ride, 'maxHeightNow'), null, `${engine}: the Family Fair's ${ride} states no maximum`);
    }
    // The test's own board: the merry-go-round for children only (at most 140) from 14:00.
    await edit({ op: 'clock', at: '2026-12-20T14:00:00Z', running: false }, ...kidsOnly);
    // Nora (168) on the merry-go-round (max 140): too tall. Theo (181) on the Comet (no maximum): fits. Max (104) on the Comet (min 120): too short.
    await edit({ op: 'clock', at: AT, running: false }, ...turnOps('Nora', 'MerryGoRound', AT), ...turnOps('Theo', 'Comet', AT), ...turnOps('Max', 'Comet', AT, turnLabel('Theo', 'Comet', AT)));
    await edit({ op: 'clock', at: '2026-12-20T15:01:00Z', running: false });
    for (const engine of ['typescript', 'postgres', 'owl']) {
      const t = await ask(port, engine, 'GET', '/api/world');
      assert.equal(value(t, 'Comet', 'maxHeightNow'), null, `${engine}: the Comet states no maximum`);
      assert.equal(value(t, 'BigWheel', 'maxHeightNow'), null, `${engine}: the Big Wheel states no maximum`);
      assert.equal(Number(value(t, 'MerryGoRound', 'maxHeightNow')), 140, `${engine}: the merry-go-round's maximum`);
      assert.equal(Number(value(t, 'Comet', 'minHeightNow')), 120, `${engine}: the Comet's minimum is untouched`);
      const turn = (who, ride) => turnLabel(who, ride, AT);
      const idOf = (label) => t.individuals.find((i) => i.label === label)?.id;
      const of = (who, ride, p) => value(t, idOf(turn(who, ride)), p);
      assert.equal(of('Theo', 'Comet', 'rideMaxCm'), null, `${engine}: Theo's turn on the Comet was checked against no maximum`);
      assert.equal(of('Nora', 'MerryGoRound', 'isTooTall'), true, `${engine}: Nora is over the merry-go-round's 140`);
      assert.equal(of('Theo', 'Comet', 'isTooTall') === true, false, `${engine}: nobody is too tall for a ride with no maximum`);
      assert.equal(of('Theo', 'Comet', 'fitsTheRide'), true, `${engine}: Theo fits the Comet`);
      assert.equal(of('Max', 'Comet', 'isTooShort'), true, `${engine}: Max is under the Comet's 120`);
      assert.equal(of('Nora', 'MerryGoRound', 'fitsTheRide'), false, `${engine}: Nora does not fit`);
    }
  } finally { app.stop(); }
});
