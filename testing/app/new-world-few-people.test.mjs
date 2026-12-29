// The fair ontologies.effortlessapi.com hands over (owner, 2026-12-29: "if we start a fairground from the homepage, the fair that we join should really only have
// the roller coaster, bobby, and Nora. No theo, no ivy, etc. ... where a ferris wheel could be added to the world, as could theo (for example) - but it should
// start with just bobby and nora, moved over from the website"): the Family Fair with the Comet, Bobby and Nora in it, under the rule the visitor left on that page.
// Holds, on the three engines alike: who is in it; that the visitor's rule decides who rides (their own words for its parts are values of the world); that a
// Ferris wheel and Theo, added from the +, are who they are at the Family Fair, and he rides it.
// Run: node --test testing/app/new-world-few-people.test.mjs        (port 44891)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { askedWorld } from '../../app/lib/asked-world.mjs';
import { turnOps } from './fair-turn.mjs';
import { are, change, everybody, holds, valueOf, worldOf } from './world.mjs';

// "With a parent, only if almost tall enough", as that page says it, in the fair's own names.
const ASKED = [['called', 'Can Bobby ride the Comet?'], ...['Comet', 'CometBoard', 'TheFairground', 'Nora'].map((id) => ['only', id]), ['new', 'Bobby:Bobby'], ['picture.Bobby', 'Max'],
  ['Bobby.heightCm', '116'], ['Nora.isParentOf', 'Bobby'], ['TheFairground.hasCustomer', 'Nora'], ['TheFairground.hasCustomer', 'Bobby'], ['CometBoard.minHeight', '120'],
  ['new', "NoraTurn:Nora's turn on the Comet"], ['NoraTurn.isA', 'Turn'], ['NoraTurn.isTurnOf', 'Nora'], ['NoraTurn.isTurnOn', 'Comet'], ['NoraTurn.joinedLineAt', '2026-12-20T13:59:50Z'],
  ['new', "BobbyTurn:Bobby's turn on the Comet"], ['BobbyTurn.isA', 'Turn'], ['BobbyTurn.isTurnOf', 'Bobby'], ['BobbyTurn.isTurnOn', 'Comet'], ['BobbyTurn.joinedLineAt', '2026-12-20T13:59:51Z'], ['BobbyTurn.isBehind', 'NoraTurn'],
  ['value', 'parentsAlong:Turn:integer:parents riding along'], ['formula.parentsAlong', '=COUNT({{parentHasTurn}}, {{parentHasTurn.turnRideNumber}} = {{turnRideNumber}}, {{parentHasTurn.checkDoneAt}} >= {{reachesFrontAt}}, {{parentHasTurn.reachesFrontAt}} <= {{checkDoneAt}})'],
  ['value', 'howMuchTooShort:Turn:integer:how much too short'], ['formula.howMuchTooShort', '={{rideMinCm}} - {{riderHeightCm}}'],
  ['value', 'isTallEnough:Turn:boolean:is tall enough'], ['formula.isTallEnough', '={{howMuchTooShort}} <= 0'],
  ['value', 'isAlmostTallEnough:Turn:boolean:is almost tall enough'], ['formula.isAlmostTallEnough', '={{howMuchTooShort}} <= 5'],
  ['value', 'isAccompanied:Turn:boolean:is accompanied'], ['formula.isAccompanied', '={{parentsAlong}} > 0'],
  ['value', 'isAllowedToRide:Turn:boolean:is allowed to ride'], ['formula.isAllowedToRide', '=OR({{isTallEnough}}, AND({{isAlmostTallEnough}}, {{isAccompanied}}))'],
  ['formula.fitsTheRide', '=AND(OR({{isAllowedToRide}}, {{riderHeightCm}} = 0), NOT({{isTooTall}}))'], ['formula.tooShortAlone', '=AND({{isTooShort}}, NOT({{isAllowedToRide}}))'],
  ['world.ClockIsRunning', 'false']];
const ENGINES = ['typescript', 'postgres', 'owl'];

function theirFair() {
  const hubPath = path.join(tempDir('fair-few-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const file = askedWorld(JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8')), new URLSearchParams(ASKED).toString());
  const rows = worldRows(JSON.stringify(file), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}

test('a fair with the Comet, Bobby and Nora in it runs under the rule that came with it, and a Ferris wheel and Theo come back with one click each', { timeout: 10 * 60 * 1000 }, async () => {
  const app = await startApp({ port: 44891, env: { RULEBOOK_PATH: theirFair() } });
  try {
    const bobby = (t) => ['stage', 'fitsTheRide', 'isAllowedToRide', 'howMuchTooShort', 'isTallEnough', 'isAlmostTallEnough', 'isAccompanied', 'parentsAlong'].map((p) => String(valueOf(t, 'BobbyTurn', p)));
    const onEach = async (want, why) => {
      for (const engine of ENGINES) {
        const t = await app.api('GET', `/api/world?backend=${engine}`);
        assert.deepEqual(bobby(t), want, `${why} (${engine})`);
      }
    };
    const t = await worldOf(app);
    assert.deepEqual(everybody(t), ['Bobby', 'BobbyTurn', 'Comet', 'CometBoard', 'Nora', 'NoraTurn', 'TheFairground'], 'the Comet and its sign, the fair, Bobby and Nora and their two turns');
    assert.deepEqual(are(t, 'Person'), ['Bobby', 'Nora']);
    await onEach(['riding', 'true', 'true', '4', 'false', 'true', 'true', '1'], '116 cm, 4 too short, with his mother');
    await change(app, { op: 'state', subject: 'Bobby', property: 'heightCm', value: 110 });
    await onEach(['turned-away', 'false', 'false', '10', 'false', 'false', 'true', '1'], '10 too short: the rule he came with turns him away, where the fair\'s own lets anybody on with a parent');
    assert.deepEqual(are(await worldOf(app), 'TooShortToRideAlone'), ['BobbyTurn'], 'under the sign that says why');

    // A Ferris wheel and Theo, from the pictures that wait in the +: one click each (the pages' own op), and they are who they are at the Family Fair.
    await change(app, { op: 'join', label: 'Big Wheel', portrait: 'BigWheel' });
    await change(app, { op: 'join', label: 'Theo', portrait: 'Theo' });
    let grown = await worldOf(app);
    assert.deepEqual(everybody(grown), ['BigWheel', 'BigWheelBoard', 'Bobby', 'BobbyTurn', 'Comet', 'CometBoard', 'Nora', 'NoraTurn', 'TheFairground', 'Theo'], 'the wheel with its height sign, and Theo; nobody else');
    assert.ok(are(grown, 'FerrisWheel').includes('BigWheel') && are(grown, 'Ride').includes('BigWheel'), 'a Ferris wheel, and so a ride');
    assert.ok(holds(grown, 'BigWheel', 'hasBoard', 'BigWheelBoard') && holds(grown, 'TheFairground', 'hasAttraction', 'BigWheel'));
    assert.deepEqual([Number(valueOf(grown, 'BigWheel', 'minHeightNow')), Number(valueOf(grown, 'Theo', 'heightCm'))], [100, 181]);
    assert.ok(are(grown, 'Person').includes('Theo') && holds(grown, 'TheFairground', 'hasCustomer', 'Theo'));
    assert.deepEqual(grown.links.filter((l) => l.stated && [l.subject, l.object].includes('Bobby')).map((l) => `${l.subject} ${l.property} ${l.object}`).sort(), ['BobbyTurn isTurnOf Bobby', 'Nora isParentOf Bobby', 'TheFairground hasCustomer Bobby'], 'nothing new is said of Bobby');
    // He rides it, and the rule that came with the world is asked of him too.
    await change(app, ...turnOps('Theo', 'BigWheel', '2026-12-20T13:59:50Z'));
    grown = await worldOf(app);
    const turn = grown.links.find((l) => l.property === 'isTurnOf' && l.object === 'Theo').subject;
    assert.deepEqual([valueOf(grown, turn, 'stage'), String(valueOf(grown, turn, 'isAllowedToRide'))], ['riding', 'true']);
    // Somebody new by name has nothing said of them.
    await change(app, { op: 'join', label: 'Pip', portrait: 'Pip' });
    assert.ok(!are(await worldOf(app), 'Person').includes('Pip'), 'a spare picture of the Family Fair is a picture and no more, as before');
  } finally { app.stop(); }
});
