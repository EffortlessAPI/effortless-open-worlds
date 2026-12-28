// The Family Fair's turns: a go on a ride is a Turn, a timed state machine (in the line, at the height check, on the ride, on the way out, rode it,
// or turned away), and everything about it but who, which ride, when they joined and whose turn they stood behind is the world's own conclusion against
// its clock (owner, 2026-12-22: "let's turn 'isRiding' to a full ride concept, with the full state machine ... each of these should be timed, so that we
// know how long each thing took - including the whole ride"; notes/the-fair-turns-and-its-board.md, slice 1).
//
// The afternoon here, on the Comet (height check 10 s a rider, ride 30 s, way out 10 s, at least 120 cm), with the clock stopped and set by hand. (The
// Family Fair's check is 3 s since 2026-12-23; this test states the Comet's 10 first, the times below are written for it.)
//   Leo joins at 15:00:00 (nobody in line), Ivy at 15:00:00 behind Leo, Max (104 cm) at 15:00:05 behind Ivy.
//   Leo: front 15:00:00, checked 15:00:10, ride ends 15:00:40, through the exit 15:00:50.
//   Ivy: front 15:00:10 (after Leo's check), checked 15:00:20, ride ends 15:00:50, out 15:01:00.
//   Max: front 15:00:20, checked 15:00:30, and turned away: too short.
// Is riding, is watching (Nora is with Leo), busy and has ridden follow from the turns, by a Property chain through the class of turns that are on the
// ride: nothing is written as the clock moves. The three engines agree on every value of every turn.
// Run: node --test testing/app/fair-turns.test.mjs        (port 44181)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';

const ENGINES = ['typescript', 'postgres', 'owl'];
const AT = (hms) => `2026-12-20T${hms}Z`;

function familyFair() {
  const hubPath = path.join(tempDir('fair-turns-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'testing', 'fixtures', 'family-fair-whole-family.world.json'), 'utf8'), hubPath);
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
const statedLink = (w, s, p, o) => w.links.some((l) => l.subject === s && l.property === p && l.object === o && l.stated);
const turnOf = (who, at) => `${who}'s turn on The Comet, ${at}`;
// A turn, as the Fair's drop states it: who, which ride, when they joined, and whose turn they stood behind when there was a line.
const join = (who, at, behind) => [
  { op: 'join', label: turnOf(who, at) },
  { op: 'state', subjectNamed: turnOf(who, at), property: 'isA', objectNamed: 'Turn' },
  { op: 'state', subjectNamed: turnOf(who, at), property: 'isTurnOf', object: who },
  { op: 'state', subjectNamed: turnOf(who, at), property: 'isTurnOn', object: 'Comet' },
  { op: 'state', subjectNamed: turnOf(who, at), property: 'joinedLineAt', value: AT(at) },
  ...(behind ? [{ op: 'state', subjectNamed: turnOf(who, at), property: 'isBehind', objectNamed: turnOf(...behind) }] : []),
];
const idOf = (w, who, at) => w.individuals.find((i) => i.label === turnOf(who, at)).id;

test('a turn is a timed state machine the world works out from its clock: the line, the height check, the ride, the way out, or turned away', { timeout: 20 * 60 * 1000 }, async () => {
  const port = 44181, app = await startApp({ port, env: { RULEBOOK_PATH: familyFair() } });
  try {
    await edit(port, { op: 'clock', at: AT('15:00:00'), running: false }, { op: 'state', subject: 'Comet', property: 'qualifySeconds', value: 10 });
    let w = await look(port);
    assert.equal(w.individuals.some((i) => /turn on/.test(i.label)), false, 'the Fair opens with nobody in a line');
    await edit(port, ...join('Leo', '15:00:00'), ...join('Ivy', '15:00:00', ['Leo', '15:00:00']), ...join('Max', '15:00:05', ['Ivy', '15:00:00']));
    w = await look(port);
    const [leo, ivy, max] = [idOf(w, 'Leo', '15:00:00'), idOf(w, 'Ivy', '15:00:00'), idOf(w, 'Max', '15:00:05')];
    const times = (id) => ['reachesFrontAt', 'checkDoneAt', 'rideEndsAt', 'exitDoneAt'].map((p) => instant(value(w, id, p)));
    assert.deepEqual(times(leo), [AT('15:00:00'), AT('15:00:10'), AT('15:00:40'), AT('15:00:50')], "Leo's turn, nobody ahead");
    assert.deepEqual(times(ivy), [AT('15:00:10'), AT('15:00:20'), AT('15:00:50'), AT('15:01:00')], "Ivy's, after Leo's height check");
    assert.deepEqual(times(max).slice(0, 2), [AT('15:00:20'), AT('15:00:30')], "Max's, after Ivy's");
    assert.deepEqual([leo, ivy, max].map((id) => Number(value(w, id, 'turnsAhead'))), [0, 1, 2], 'how many stood ahead (the Transitive rule)');
    assert.deepEqual([leo, ivy, max].map((id) => Number(value(w, id, 'queueSeconds'))), [0, 10, 15], 'how long each waited in the line');

    const at = async (hms) => { await edit(port, { op: 'clock', at: AT(hms), running: false }); return look(port); };
    w = await at('15:00:12');
    assert.deepEqual([leo, ivy, max].map((id) => value(w, id, 'stage')), ['riding', 'qualifying', 'queuing']);
    assert.deepEqual([leo, ivy, max].map((id) => Number(value(w, id, 'secondsLeftInStage'))), [28, 8, 8], 'the seconds left in each stage');
    assert.deepEqual(members(w, 'RidingTurn'), [leo]);
    assert.ok(holds(w, 'Leo', 'isRiding', 'Comet') && !holds(w, 'Ivy', 'isRiding', 'Comet') && !holds(w, 'Max', 'isRiding', 'Comet'), 'only a turn on the ride is riding');
    assert.ok(holds(w, 'Max', 'isQueuingFor', 'Comet') && holds(w, 'Comet', 'hasInLine', 'Max'), 'Max is in the line');
    assert.ok(holds(w, 'Nora', 'isWatching', 'Comet') && !holds(w, 'Theo', 'isWatching', 'Comet'), 'Nora (with Leo) watches; Theo (with Max) does not');
    assert.ok(!statedLink(w, 'Leo', 'isRiding', 'Comet'), 'nobody stated it');

    w = await at('15:00:35');
    assert.deepEqual([leo, ivy, max].map((id) => value(w, id, 'stage')), ['riding', 'riding', 'turned-away']);
    assert.deepEqual(members(w, 'TurnedAway'), [max]);
    assert.deepEqual(members(w, 'TooShortForTheRide'), [max], 'too short: 104 cm against 120');
    assert.ok(!holds(w, 'Max', 'isRiding', 'Comet') && !holds(w, 'Theo', 'isWatching', 'Comet'), 'a turned-away rider is not riding, and nobody watches him ride (the owner\'s bug)');
    assert.deepEqual(members(w, 'BusyRide'), ['Comet'], 'two on the Comet: busy');
    assert.deepEqual([Number(value(w, 'Comet', 'turnsGiven')), Number(value(w, 'Comet', 'onItNow')), Number(value(w, 'Comet', 'turnedAwayCount'))], [3, 2, 1]);
    assert.equal(Number(value(w, 'TheFairground', 'turnsToday')), 3, 'the park adds up its rides');
    assert.equal(Number(value(w, max, 'wholeTurnSeconds')), 25, "Max's whole turn: 15 s in the line and 10 at the check");
    // the three engines agree on every value of every turn
    const turnValues = (x) => x.values.filter((v) => [leo, ivy, max].includes(v.individual)).map((v) => [v.individual, v.property, /At$/.test(v.property) ? instant(v.value) : String(v.value)]).sort((a, b) => `${a[0]}${a[1]}`.localeCompare(`${b[0]}${b[1]}`));
    for (const engine of ENGINES.slice(1)) {
      const other = await look(port, engine);
      assert.deepEqual(turnValues(other), turnValues(w), `${engine} agrees with typescript at 15:00:35`);
      assert.deepEqual(members(other, 'RidingTurn'), members(w, 'RidingTurn'), `${engine}: who is on the ride`);
      assert.equal(holds(other, 'Ivy', 'isRiding', 'Comet'), true, `${engine}: Ivy is riding`);
    }

    w = await at('15:00:55');
    assert.deepEqual([leo, ivy].map((id) => value(w, id, 'stage')), ['done', 'exiting']);
    assert.ok(holds(w, 'Leo', 'hasRidden', 'Comet') && !statedLink(w, 'Leo', 'hasRidden', 'Comet'), 'Leo has ridden the Comet: concluded, never written');
    assert.ok(!holds(w, 'Max', 'hasRidden', 'Comet'), 'a turned-away rider has not ridden it');
    w = await at('15:00:12');
    assert.ok(holds(w, 'Leo', 'isRiding', 'Comet') && !holds(w, 'Leo', 'hasRidden', 'Comet'), 'wound back, Leo is on the ride again');

    // The rules each turn on show: the Property chain off, nobody is riding though Leo's turn is on the ride; Transitive off, Max counts only Ivy.
    await edit(port, { op: 'rule', rule: 'chain', on: false });
    w = await look(port);
    assert.ok(members(w, 'RidingTurn').includes(leo) && !holds(w, 'Leo', 'isRiding', 'Comet'), 'chain off');
    await edit(port, { op: 'rule', rule: 'chain', on: true }, { op: 'rule', rule: 'transitive', on: false });
    w = await look(port);
    assert.equal(Number(value(w, max, 'turnsAhead')), 1, 'transitive off');
  } finally { app.stop(); }
});

test('a rider nobody knows the height of fits the ride; the world says nothing of a turn with no time but that it has none', { timeout: 10 * 60 * 1000 }, async () => {
  const port = 44182, app = await startApp({ port, env: { RULEBOOK_PATH: familyFair() } });
  try {
    await edit(port, { op: 'clock', at: AT('15:00:00'), running: false }, { op: 'join', label: 'Pip', portrait: 'Pip' }, { op: 'state', subject: 'Pip', property: 'isWith', object: 'Max' });
    await edit(port, ...join('Pip', '15:00:00'));
    await edit(port, { op: 'join', label: 'A turn with no time' }, { op: 'state', subjectNamed: 'A turn with no time', property: 'isA', objectNamed: 'Turn' },
      { op: 'state', subjectNamed: 'A turn with no time', property: 'isTurnOn', object: 'Comet' });
    await edit(port, { op: 'clock', at: AT('15:00:15'), running: false });
    const w = await look(port);
    const pip = idOf(w, 'Pip', '15:00:00'), none = w.individuals.find((i) => i.label === 'A turn with no time').id;
    assert.equal(value(w, pip, 'stage'), 'riding', 'an unknown height is not too short');
    assert.deepEqual(members(w, 'TurnWithNoTime'), [none]);
    assert.equal(value(w, none, 'stage'), null, 'a turn with no time has no stage');
  } finally { app.stop(); }
});
