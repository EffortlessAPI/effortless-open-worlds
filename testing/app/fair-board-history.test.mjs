// A ride's height limits have a history: a change of the Comet's minimum never rewrites a turn already checked (owner, 2026-12-22, option A:
// "the board's changes are facts with a time"; found filming the Max video: when the Comet's minimum went from 120 to 100 later in the afternoon,
// Max's 15:00 turn, turned away at 104 cm, became "rode it", and "Rode The Comet" went up over him before he rode it).
// A ride's limits are height boards (HeightBoard), each in force from a moment and, once a later board replaces it, until that moment; every turn
// is checked against the board of its ride in force at its own check (checkDoneAt). notes/the-fair-turns-and-its-board.md, "A ride's height
// limits have a history".
//
// The afternoon, on the Comet (check 10 s, ride 30 s, way out 10 s; its opening board: at least 120 cm from 09:00), clock stopped and set by hand:
//   Max (104 cm) joins at 15:00:00, nobody ahead: checked 15:00:10, turned away (too short).
//   15:05:00: the Comet's board becomes 100 cm from now (a new board; the opening one is in force until now).
//   Max's first turn is still turned away and too short; he has NOT ridden the Comet; the Comet's minimum now is 100.
//   Max joins again at 15:06:00: checked 15:06:10 against 100 cm, fits, rides until 15:06:40, through the exit 15:06:50: he has ridden the Comet.
// On all three engines, cell for cell.
// Run: node --test testing/app/fair-board-history.test.mjs        (port 44391)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';

const ENGINES = ['typescript', 'postgres', 'owl'];
const AT = (hms) => `2026-12-20T${hms}Z`;
const WORLD = path.join(PROJECT, 'worlds', 'family-fair.world.json');

function familyFair() {
  const hubPath = path.join(tempDir('fair-board-history-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(WORLD, 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const ask = async (port, engine, method, url, body) => {
  const r = await fetch(`http://127.0.0.1:${port}${url}`, { method, headers: { 'content-type': 'application/json', ...(engine ? { 'X-ERB-Backend': engine } : {}) }, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json();
  if (!r.ok) throw new Error(`${method} ${url} on ${engine || 'the running engine'}: ${j.error}`);
  return j;
};
const edit = (port, ...ops) => ask(port, 'typescript', 'POST', '/api/world/edit', { ops });
const look = (port, engine = 'typescript') => ask(port, engine, 'GET', '/api/world');
const value = (w, id, property) => w.values.find((v) => v.individual === id && v.property === property)?.value ?? null;
const instant = (v) => (v == null ? null : new Date(String(v).replace(' ', 'T')).toISOString().replace('.000', ''));
const members = (w, c) => w.isA.filter((m) => m.class === c).map((m) => m.individual).sort();
const holds = (w, s, p, o) => w.links.some((l) => l.subject === s && l.property === p && l.object === o);
const turnOf = (at) => `Max's turn on The Comet, ${at}`;
const join = (at) => [
  { op: 'join', label: turnOf(at) },
  { op: 'state', subjectNamed: turnOf(at), property: 'isA', object: 'Turn' },
  { op: 'state', subjectNamed: turnOf(at), property: 'isTurnOf', object: 'Max' },
  { op: 'state', subjectNamed: turnOf(at), property: 'isTurnOn', object: 'Comet' },
  { op: 'state', subjectNamed: turnOf(at), property: 'joinedLineAt', value: AT(at) },
];
// The Comet's minimum changed at the world's now, as the Fair's gesture says it: a new board in force from now, and the board in force until now.
const LOWERED = "The Comet's height board, from 15:05:00";
const lowerTheComet = [
  { op: 'join', label: LOWERED },
  { op: 'state', subjectNamed: LOWERED, property: 'isA', object: 'HeightBoard' },
  { op: 'state', subject: 'Comet', property: 'hasBoard', objectNamed: LOWERED },
  { op: 'state', subjectNamed: LOWERED, property: 'inForceFrom', value: AT('15:05:00') },
  { op: 'state', subjectNamed: LOWERED, property: 'minHeight', value: 100 },
  { op: 'state', subject: 'CometBoard', property: 'inForceUntil', value: AT('15:05:00') },
];

test('a change of the Comet\'s minimum never rewrites a turn already checked: Max\'s 15:00 turn stays turned away, and his next turn rides', { timeout: 20 * 60 * 1000 }, async () => {
  const port = 44391, app = await startApp({ port, env: { RULEBOOK_PATH: familyFair() } });
  try {
    const at = async (hms, ...ops) => { await edit(port, { op: 'clock', at: AT(hms), running: false }, ...ops); return look(port); };
    await at('15:00:00', ...join('15:00:00'));
    let w = await at('15:00:15');
    const first = w.individuals.find((i) => i.label === turnOf('15:00:00')).id;
    assert.equal(value(w, first, 'stage'), 'turned-away', 'Max (104 cm) is turned away from the Comet (at least 120)');
    assert.equal(Number(value(w, first, 'rideMinCm')), 120);

    w = await at('15:05:00', ...lowerTheComet);
    const lowered = w.individuals.find((i) => i.label === LOWERED).id;
    assert.equal(Number(value(w, 'Comet', 'minHeightNow')), 100, "the Comet's minimum now is the new board's");
    assert.equal(value(w, first, 'stage'), 'turned-away', "Max's first turn is still turned away");
    assert.equal(value(w, first, 'isTooShort'), true, 'and too short: checked against the board in force at 15:00:10');
    assert.equal(Number(value(w, first, 'rideMinCm')), 120);
    assert.deepEqual(members(w, 'TooShortForTheRide'), [first]);
    assert.ok(!holds(w, 'Max', 'hasRidden', 'Comet'), 'Max has not ridden the Comet');

    await at('15:06:00', ...join('15:06:00'));
    w = await at('15:06:20');
    const again = w.individuals.find((i) => i.label === turnOf('15:06:00')).id;
    assert.equal(Number(value(w, again, 'rideMinCm')), 100, 'his next turn is checked against the new board');
    assert.equal(value(w, again, 'stage'), 'riding');
    assert.ok(holds(w, 'Max', 'isRiding', 'Comet'));
    w = await at('15:07:00');
    assert.equal(value(w, again, 'stage'), 'done');
    assert.ok(holds(w, 'Max', 'hasRidden', 'Comet'), 'now he has ridden the Comet');
    assert.equal(value(w, first, 'stage'), 'turned-away', 'and his first turn is still turned away');
    assert.equal(Number(value(w, 'Comet', 'heightBoards')), 2, 'the Comet has two boards: its history');

    // the three engines agree on every value of the turns, the boards and the ride
    const mine = [first, again, 'CometBoard', lowered, 'Comet'];
    const cells = (x) => x.values.filter((v) => mine.includes(v.individual)).map((v) => [v.individual, v.property, /At$|From$|Until$/.test(v.property) ? instant(v.value) : String(v.value)])
      .sort((a, b) => `${a[0]}|${a[1]}`.localeCompare(`${b[0]}|${b[1]}`));
    for (const engine of ENGINES.slice(1)) {
      const other = await look(port, engine);
      assert.deepEqual(cells(other), cells(w), `${engine} agrees with typescript at 15:07:00`);
      assert.deepEqual(members(other, 'TooShortForTheRide'), members(w, 'TooShortForTheRide'), `${engine}: who was too short`);
      assert.equal(holds(other, 'Max', 'hasRidden', 'Comet'), true, `${engine}: Max has ridden the Comet`);
    }
  } finally { app.stop(); }
});
