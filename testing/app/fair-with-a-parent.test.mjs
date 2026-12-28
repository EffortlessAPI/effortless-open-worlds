// The Comet's rule, the Max film's story (owner, 2026-12-23: "You have to be 120cm OR with a parent ... he has to wait until he is riding the ride (or
// trying) AND has a parent that is also riding the same ride"): a turn fits a ride when its rider is at least the board's minimum in force at its check,
// or when a parent of its rider rides with them: the parent's turn is on the same ride and goes through its height check right before or right after
// this one (the two checks touch), so they board together. notes/the-fair-turns-and-its-board.md, "Riding with a parent".
//
// The afternoon, clock stopped and set by hand (the Comet: check 3 s, ride 30 s, way out 10 s, at least 120 cm; the merry-go-round: check 5 s, ride 90 s):
//   14:59:50 Leo (132) joins the Comet alone: he fits.
//   15:00:00 Nora (168) and Ivy (124) join the merry-go-round; Max (104) joins the Comet. His check (15:00:00 to :03) is at the same moments as his
//            mother's on the merry-go-round (15:00:00 to :05): she is not on his ride, so he is too short to ride alone, and turned away.
//   15:01:45 Nora, off the merry-go-round, joins the Comet; Max joins right behind her: her check ends as his begins. He rides with his mother.
//   15:03:00 the other order: Max first, Nora right behind him. He rides.
//   15:04:00 Nora, then Leo, then Max: Leo between them, so her check does not touch his. Turned away.
// His first turn stays turned away throughout. The three engines agree cell for cell.
// Run: node --test testing/app/fair-with-a-parent.test.mjs        (port 44393)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { turnOps, turnLabel } from './fair-turn.mjs';

const ENGINES = ['typescript', 'postgres', 'owl'];
const AT = (hms) => `2026-12-20T${hms}Z`;
const WORLD = path.join(PROJECT, 'testing', 'fixtures', 'family-fair-whole-family.world.json');

function familyFair() {
  const hubPath = path.join(tempDir('fair-with-a-parent-'), 'effortless-rulebook.json');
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
const look = (port, engine = 'typescript') => ask(port, engine, 'GET', '/api/world');
const value = (w, id, property) => w.values.find((v) => v.individual === id && v.property === property)?.value ?? null;
const instant = (v) => (v == null ? null : new Date(String(v).replace(' ', 'T')).toISOString().replace('.000', ''));
const members = (w, c) => w.isA.filter((m) => m.class === c).map((m) => m.individual).sort();
const holds = (w, s, p, o) => w.links.some((l) => l.subject === s && l.property === p && l.object === o);
const turn = (who, ride, hms, behind) => turnOps(who, ride, AT(hms), behind ? turnLabel(behind[0], ride, AT(behind[1])) : undefined);
const idOf = (w, who, ride, hms) => w.individuals.find((i) => i.label === turnLabel(who, ride, AT(hms)))?.id;

test('a child too short for the Comet rides it with a parent who goes through the check right before or after them, and only then', { timeout: 20 * 60 * 1000 }, async () => {
  const port = 44393, app = await startApp({ port, env: { RULEBOOK_PATH: familyFair() } });
  try {
    const at = async (hms, ...ops) => { await ask(port, 'typescript', 'POST', '/api/world/edit', { ops: [{ op: 'clock', at: AT(hms), running: false }, ...ops] }); return look(port); };
    let w = await look(port);
    assert.equal(Number(value(w, 'Comet', 'qualifySeconds')), 3, "the Comet's height check is quick: 3 seconds");
    assert.equal(Number(value(w, 'MerryGoRound', 'rideSeconds')), 90, "the merry-go-round's ride lasts 90 seconds");
    assert.equal(value(w, 'MerryGoRound', 'maxHeightNow'), null, 'the merry-go-round has no maximum: a parent rides it with her child');

    await at('14:59:50', ...turn('Leo', 'Comet', '14:59:50'));
    await at('15:00:00', ...turn('Nora', 'MerryGoRound', '15:00:00'), ...turn('Ivy', 'MerryGoRound', '15:00:00', ['Nora', '15:00:00']), ...turn('Max', 'Comet', '15:00:00'));
    w = await at('15:00:05');
    const first = idOf(w, 'Max', 'Comet', '15:00:00'), nora1 = idOf(w, 'Nora', 'MerryGoRound', '15:00:00'), ivy = idOf(w, 'Ivy', 'MerryGoRound', '15:00:00');
    assert.equal(value(w, first, 'stage'), 'turned-away', 'Max is turned away from the Comet');
    assert.equal(value(w, first, 'ridesWithAParent'), false, 'his mother is checked at the same moments, on another ride: not with him');
    assert.deepEqual(members(w, 'TooShortToRideAlone'), [first], 'too short to ride alone');
    assert.deepEqual(members(w, 'RidesWithAParent'), [ivy], 'Ivy rides the merry-go-round with her mother, who went through its check right before her');
    assert.ok(holds(w, first, 'parentHasTurn', nora1), "his turn reaches his mother's turn (a parent of its rider has the turn): the chain holds, the ride and the check decide");
    w = await at('15:00:30');
    assert.equal(value(w, nora1, 'stage'), 'riding'); assert.equal(value(w, ivy, 'stage'), 'riding', 'Nora and Ivy ride the merry-go-round (Nora is not turned away)');
    assert.ok(holds(w, 'Nora', 'isRiding', 'MerryGoRound') && holds(w, 'Ivy', 'isRiding', 'MerryGoRound'));

    // Nora comes off the merry-go-round (ride ends 15:01:35, through its exit 15:01:43) and takes Max on the Comet: she first, he right behind her.
    w = await at('15:01:45', ...turn('Nora', 'Comet', '15:01:45'));
    assert.equal(value(w, nora1, 'stage'), 'done');
    await at('15:01:46', ...turn('Max', 'Comet', '15:01:46', ['Nora', '15:01:45']));
    w = await at('15:01:49');
    const withMom = idOf(w, 'Max', 'Comet', '15:01:46'), nora2 = idOf(w, 'Nora', 'Comet', '15:01:45');
    assert.equal(value(w, withMom, 'stage'), 'qualifying', 'his check follows hers (15:01:48 to :51)');
    assert.equal(value(w, withMom, 'ridesWithAParent'), true, 'he rides with a parent: her check ends as his begins');
    w = await at('15:01:52');
    assert.equal(value(w, withMom, 'stage'), 'riding', 'Max rides the Comet with his mother');
    assert.equal(value(w, withMom, 'fitsTheRide'), true);
    assert.equal(value(w, withMom, 'isTooShort'), true, 'still too short for the ride by his height');
    assert.equal(value(w, withMom, 'tooShortAlone'), false, 'but not riding alone');
    assert.ok(members(w, 'RidesWithAParent').includes(withMom) && members(w, 'TooShortForTheRide').includes(withMom) && !members(w, 'TooShortToRideAlone').includes(withMom));
    assert.ok(holds(w, 'Max', 'isRiding', 'Comet') && holds(w, 'Nora', 'isRiding', 'Comet'), 'both are riding the Comet');
    assert.equal(value(w, first, 'stage'), 'turned-away', 'his first turn is still turned away: she was not with him then');
    w = await at('15:02:40');
    assert.equal(value(w, withMom, 'stage'), 'done');
    assert.ok(holds(w, 'Max', 'hasRidden', 'Comet'), 'Max has ridden the Comet');
    assert.equal(value(w, nora2, 'ridesWithAParent'), false, 'Nora has no parent at the fair');

    // The other order: Max first, Nora right behind him.
    await at('15:03:00', ...turn('Max', 'Comet', '15:03:00'));
    await at('15:03:01', ...turn('Nora', 'Comet', '15:03:01', ['Max', '15:03:00']));
    w = await at('15:03:04');
    const ahead = idOf(w, 'Max', 'Comet', '15:03:00');
    assert.equal(value(w, ahead, 'ridesWithAParent'), true, 'his mother right behind him rides with him too');
    assert.equal(value(w, ahead, 'stage'), 'riding');

    // Not right next to each other: Leo between them.
    await at('15:04:00', ...turn('Nora', 'Comet', '15:04:00'));
    await at('15:04:01', ...turn('Leo', 'Comet', '15:04:01', ['Nora', '15:04:00']));
    await at('15:04:02', ...turn('Max', 'Comet', '15:04:02', ['Leo', '15:04:01']));
    w = await at('15:04:10');
    const apart = idOf(w, 'Max', 'Comet', '15:04:02');
    assert.equal(value(w, apart, 'ridesWithAParent'), false, 'Leo is between them: her check does not touch his');
    assert.equal(value(w, apart, 'stage'), 'turned-away');
    assert.equal(value(w, first, 'stage'), 'turned-away', 'and his first turn is still turned away');

    // the three engines agree on every value of every turn
    const turns = members(w, 'Turn');
    const cells = (x) => x.values.filter((v) => turns.includes(v.individual)).map((v) => [v.individual, v.property, /At$/.test(v.property) ? instant(v.value) : String(v.value)])
      .sort((a, b) => `${a[0]}|${a[1]}`.localeCompare(`${b[0]}|${b[1]}`));
    for (const engine of ENGINES.slice(1)) {
      const other = await look(port, engine);
      assert.deepEqual(cells(other), cells(w), `${engine} agrees with typescript at 15:04:10`);
      for (const c of ['RidesWithAParent', 'TooShortToRideAlone', 'TooShortForTheRide', 'TurnedAway']) assert.deepEqual(members(other, c), members(w, c), `${engine}: ${c}`);
      assert.equal(holds(other, 'Max', 'hasRidden', 'Comet'), true, `${engine}: Max has ridden the Comet`);
    }
  } finally { app.stop(); }
});
