// The Railroad Open World, through the morning its film tells (notes/railroad-open-world.md): each time the decision changes, it is changed as the page or the chat
// would change it (POST /api/world/edit), and the TypeScript engine, Postgres and the OWL rules say the same of every train.
// Run: node --test testing/app/railroad-open-world.test.mjs
import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, worldHub, tempDir, PROJECT, SPEED_FACTOR } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { change, are, valueOf } from './world.mjs';

const PORT = 43463, ENGINES = ['typescript', 'postgres', 'owl'], DAY = '2026-12-21T', FRIDAY = '2026-12-25T12:00:00Z';
let app;
before(async () => {
  const hubPath = path.join(tempDir('railroad-'), 'effortless-rulebook.json');
  fs.copyFileSync(worldHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds/railroad-open-world.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  app = await startApp({ port: PORT, env: { RULEBOOK_PATH: hubPath } });
}, { timeout: 300000 * SPEED_FACTOR });
after(() => app?.stop());

const ask = async (engine, url) => {
  const r = await fetch(`http://127.0.0.1:${PORT}${url}`, { headers: { 'X-ERB-Backend': engine } }), body = await r.json();
  assert.ok(r.ok, `${engine} ${url}: ${body.error}`);
  return body;
};
// What each engine says: who must not go, who is clear to go. One answer, or the engines are named.
async function theLine(barred, { clear } = {}) {
  const said = await Promise.all(ENGINES.map(async (e) => [e, await ask(e, '/api/world')]));
  for (const [engine, w] of said) {
    assert.deepEqual(are(w, 'Barred'), barred, `${engine}: who must not go`);
    if (clear) assert.deepEqual(are(w, 'ClearToGo'), clear, `${engine}: who is clear to go`);
  }
  return Object.fromEntries(said);
}
const state = (subject, property, to) => ({ op: 'state', subject, property, ...(/^[A-Z][A-Za-z]+$/.test(to) ? { object: to } : { value: to }) });
const unstate = (subject, property, to) => ({ ...state(subject, property, to), op: 'unstate' });
const ALL = ['BeachTrain', 'MilkTrain', 'OldBess', 'ValleyFlyer'];
const slow = { timeout: 300000 * SPEED_FACTOR };

test('8:41: four trains, a crack, and no decision yet: each train is clear to go', slow, async () => {
  const w = (await theLine([], { clear: ALL })).typescript;
  assert.equal(Number(valueOf(w, 'BeachTrain', 'timeLeft')), 19 * 60);
  assert.equal(Number(valueOf(w, 'BeachTrain', 'heaviestEngine')), 38, 'the engine that pushes is not yet one that moves it');
});
test('Wren says it in the chat: nothing pulled by a heavy engine goes over the river bridge, and the milk train must not go', slow, async () => {
  await change(app, { op: 'class', label: 'Moved by a heavy engine', subClassOf: 'Train' });
  await change(app, { op: 'class', label: 'Barred from the river bridge', subClassOf: 'Barred' });
  const w = await ask('typescript', '/api/world'), id = (label) => w.classes.find((c) => c.label === label).id;
  await change(app, { op: 'add', table: 'ClassDefinitions', values: { ClassDefinitionId: id('Moved by a heavy engine'), Label: 'Moved by a heavy engine', Meaning: 'A train moved by a heavy engine.', IntersectionOf: 'Train', OnProperty: 'isMovedBy', SomeValuesFrom: 'HeavyEngine' } },
    { op: 'add', table: 'ClassDefinitions', values: { ClassDefinitionId: id('Barred from the river bridge'), Label: 'Barred from the river bridge', Meaning: 'A train moved by a heavy engine that goes over the river bridge, or over a bridge built the same way.', IntersectionOf: id('Moved by a heavy engine'), OnProperty: 'reliesOnBuildOf', HasValue: 'RiverBridge' } });
  await theLine(['MilkTrain'], { clear: ['BeachTrain', 'OldBess', 'ValleyFlyer'] });
});
test('Imogen holds the milk train', slow, async () => {
  await change(app, state('MilkTrain', 'isOnHold', 'true'));
  for (const [e, w] of Object.entries(await theLine(['MilkTrain']))) assert.deepEqual(are(w, 'OnHold'), ['MilkTrain'], e);
});
test("Ansel's one line: pushing a train is a way of moving it, and the beach train must not go", slow, async () => {
  await change(app, { op: 'add', table: 'PropertyAxioms', values: { PropertyAxiomId: 'subproperty:isPushedBy~isMovedBy', Kind: 'subproperty', Property: 'isPushedBy', First: 'isMovedBy' } });
  await theLine(['BeachTrain', 'MilkTrain']);
});
test('Dov swaps the engines: the beach train may go and Old Bess may not', slow, async () => {
  await change(app, unstate('BeachTrain', 'isPushedBy', 'Samson'), state('BeachTrain', 'isPushedBy', 'Tansy'), unstate('OldBess', 'isPulledBy', 'Tansy'), state('OldBess', 'isPulledBy', 'Samson'));
  await theLine(['MilkTrain', 'OldBess']);
});
test('Imogen sends Old Bess over the viaduct', slow, async () => {
  await change(app, unstate('OldBess', 'goesOver', 'RiverBridge'), state('OldBess', 'goesOver', 'OldViaduct'));
  await theLine(['MilkTrain']);
});
test('Wren draws a line: the viaduct is built the same as the river bridge, and Old Bess may not go that way either', slow, async () => {
  await change(app, state('OldViaduct', 'isBuiltSameAs', 'RiverBridge'));
  await theLine(['MilkTrain', 'OldBess']);
});
test('headquarters puts in fifty-five tons: the 9:40 must not go, and Tansy weighs fifty-two', slow, async () => {
  await change(app, state('RiverBridge', 'takesEnginesUpTo', '55'));
  const w = (await theLine(['MilkTrain', 'OldBess', 'ValleyFlyer'], { clear: ['BeachTrain'] })).typescript;
  assert.equal(Number(valueOf(w, 'BeachTrain', 'heaviestEngine')), 52);
});
test('four o’clock: walking pace, a look in the last hour, and nothing after Friday at noon', slow, async () => {
  const at = (when) => change(app, { op: 'clock', at: when });
  const sign = (tons, worlds) => { for (const [engine, w] of Object.entries(worlds)) assert.equal(String(valueOf(w, 'RiverBridge', 'takesEnginesUpTo') ?? ''), tons, `${engine}: what the river bridge takes`); };
  await at(`${DAY}16:00:00Z`);
  // the word is a number now, so the rule that read the word goes, and what the bridge takes follows its checks
  const w = await ask('typescript', '/api/world'), id = (label) => w.classes.find((c) => c.label === label).id;
  await change(app, { op: 'remove', table: 'ClassDefinitions', key: id('Barred from the river bridge') });
  const value = (PropertyId, Label, Datatype, DomainClass) => ({ op: 'add', table: 'Properties', values: { PropertyId, Label, PropertyKind: 'datatype', Datatype, IsUserAddable: true, HasOneCurrentValue: true, IsSymmetric: false, IsTransitive: false, IsOutOfOntology: false, DomainClass, InputName: Label } });
  await change(app, value('wasCheckedAt', 'was last checked at', 'xsd:dateTime', 'Bridge'), value('takesUnchecked', 'takes when nobody has checked it (tons)', 'xsd:integer', 'Bridge'), value('takesAtWalkingPace', 'takes at walking pace, when it has been checked (tons)', 'xsd:integer', 'Bridge'),
    value('isGoodForMinutes', 'a check is good for (minutes)', 'xsd:integer', 'Bridge'), value('limitsEndAt', 'its limits end at', 'xsd:dateTime', 'Bridge'),
    { op: 'add', table: 'Properties', values: { PropertyId: 'wasCheckedBy', Label: 'was last checked by', PropertyKind: 'object', IsUserAddable: true, HasOneCurrentValue: false, IsSymmetric: false, IsTransitive: false, IsOutOfOntology: false, DomainClass: 'Bridge', RangeClass: 'Person', InputName: 'was last checked by' } });
  await change(app, unstate('RiverBridge', 'takesEnginesUpTo', '55'), state('RiverBridge', 'takesUnchecked', '55'), state('RiverBridge', 'wasCheckedAt', `${DAY}16:00:00Z`), state('RiverBridge', 'wasCheckedBy', 'Wren'), state('RiverBridge', 'takesAtWalkingPace', '100'), state('RiverBridge', 'isGoodForMinutes', '60'), state('RiverBridge', 'limitsEndAt', FRIDAY));
  // (what it takes is the number on the sign beside it: worked out from its last check, and gone when its limits end)
  await change(app, { op: 'change', table: 'Properties', key: 'takesEnginesUpTo', values: { ValueFormula: '=IF({{limitsEndAt}} > NOW(), IF(DATETIME_DIFF(NOW(), {{wasCheckedAt}}, "minutes") < {{isGoodForMinutes}}, {{takesAtWalkingPace}}, {{takesUnchecked}}), "")' } });
  sign('100', await theLine([]));
  await at(`${DAY}17:01:00Z`);
  sign('55', await theLine(['MilkTrain', 'OldBess', 'ValleyFlyer']));
  await change(app, unstate('RiverBridge', 'wasCheckedAt', `${DAY}16:00:00Z`), state('RiverBridge', 'wasCheckedAt', `${DAY}17:01:00Z`));
  sign('100', await theLine([]));
  await at('2026-12-25T11:59:00Z');
  sign('55', await theLine(['MilkTrain', 'OldBess', 'ValleyFlyer']));
  await at('2026-12-25T12:01:00Z');
  sign('', await theLine([]));
});
