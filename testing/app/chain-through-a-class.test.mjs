// A property chain through a class (PropertyAxioms.Through), the app's side of it (design: notes/the-fair-turns-and-its-board.md, slice 0).
//
// The Family Fair's "is riding" is to be "has turn, then is a turn on", THROUGH the class of turns that are on the ride: Max is riding the Comet while,
// and only while, his turn on it is on the ride. The platform's rulebook-to-ontology computes such a chain in the world's tables; here are the parts of
// the app that carry it:
//  - a world file says it ({ kind: 'chain', property, first, second, through }), it is laid as PropertyAxioms.Through, and it goes out again;
//    a through on anything but a chain, or naming no class, is refused in words;
//  - which kinds a world holds (world-kinds.mjs): a chain that is in keeps the class it goes through;
//  - the candidate rows (candidates.mjs): the stored rulebook cannot hold "the turn between is on the ride" (it computes no derived value, and that
//    class reads the clock), so such a chain has no rule applications, and a world in which it has something to go through is reasoned from its
//    tables however small (stepByStepOf: why 'clock'); before its first such fact it is reasoned step by step as before;
//  - GET /api/world says the world's axioms, a chain's through included, so a page (the Fair's board) can show them.
// Run: node --test testing/app/chain-through-a-class.test.mjs        (port 44171)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { committedHub, startApp, tempDir } from '../her-app/lib.mjs';
import { worldRows, worldFile } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { Workspace } from '../../app/lib/workspace.mjs';
import { close } from '../../app/lib/world-kinds.mjs';
import { expectedCandidates, stepByStepOf } from '../../app/lib/candidates.mjs';

const PARK = (facts = [], more = {}) => ({
  format: 'effortless-world/1', type: 'Town', id: 'a-park', name: 'A park', description: 'A ride, a boy and his turn on it.',
  classes: [{ id: 'Ride', label: 'Ride' }, { id: 'Turn', label: 'Turn' }, { id: 'OnTheRide', label: 'On the ride', subClassOf: 'Turn' }],
  properties: [
    { id: 'hasTurn', label: 'has the turn', kind: 'link' },
    { id: 'isTurnOf', label: 'is the turn of', kind: 'link', domain: 'Turn' },
    { id: 'isTurnOn', label: 'is a turn on', kind: 'link', domain: 'Turn', range: 'Ride' },
    { id: 'isRiding', label: 'is riding', kind: 'link' },
    { id: 'isWith', label: 'is with', kind: 'link', symmetric: true },
    { id: 'isWatching', label: 'is watching', kind: 'link' },
  ],
  axioms: [
    { id: 'inverse:isTurnOf', kind: 'inverse', property: 'isTurnOf', first: 'hasTurn' },
    { id: 'inverse:hasTurn', kind: 'inverse', property: 'hasTurn', first: 'isTurnOf' },
    { id: 'chain:isRiding', kind: 'chain', property: 'isRiding', first: 'hasTurn', second: 'isTurnOn', through: 'OnTheRide' },
    { id: 'chain:isWatching', kind: 'chain', property: 'isWatching', first: 'isWith', second: 'isRiding' },
  ],
  individuals: [{ id: 'Comet', label: 'The Comet' }, { id: 'Max', label: 'Max' }, { id: 'Theo', label: 'Theo' }, { id: 'MaxOnTheComet', label: "Max's turn on the Comet" }],
  facts: [['Comet', 'isA', 'Ride'], ['MaxOnTheComet', 'isA', 'Turn'], ['Max', 'isWith', 'Theo'], ...facts],
  rules: { inverse: true, symmetric: true, chain: true, domain: true, subclass: true },
  uses: { hasTurn: true, isTurnOf: true, isTurnOn: true, isRiding: true, isWith: true, isWatching: true },
  ...more,
});

function laid(world) {
  const hubPath = path.join(tempDir('chain-through-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(JSON.stringify(world), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return { hubPath, rows, ws: new Workspace(hubPath) };
}

test('a world file says a chain through a class, it is laid as PropertyAxioms.Through, and it goes out again', () => {
  const { rows, ws } = laid(PARK());
  const row = rows.PropertyAxioms.find((a) => a.PropertyAxiomId === 'chain:isRiding');
  assert.equal(row.Through, 'OnTheRide', 'the chain goes through the class');
  assert.equal(rows.PropertyAxioms.find((a) => a.PropertyAxiomId === 'chain:isWatching').Through ?? null, null, 'a chain that says none goes through none');
  const out = worldFile(ws);
  assert.deepEqual(out.axioms.find((a) => a.id === 'chain:isRiding'), { id: 'chain:isRiding', kind: 'chain', property: 'isRiding', first: 'hasTurn', second: 'isTurnOn', through: 'OnTheRide' });
  assert.ok(!('through' in out.axioms.find((a) => a.id === 'chain:isWatching')), 'and the file says nothing of a through it does not have');
  // (a class a definition works out is a class a chain may go through too: the Fair's stages are definitions over the clock)
  const defined = PARK([], { definitions: [{ ClassDefinitionId: 'RidingNow', Label: 'Riding now', IntersectionOf: 'Turn', SortOrder: 1 }] });
  defined.axioms[2].through = 'RidingNow';
  assert.equal(worldRows(JSON.stringify(defined), laid(PARK()).hubPath).PropertyAxioms.find((a) => a.PropertyAxiomId === 'chain:isRiding').Through, 'RidingNow');
});

test('a through on anything but a chain, or naming no class, is refused in words', () => {
  const hubPath = laid(PARK()).hubPath;
  const onInverse = PARK();
  onInverse.axioms[0].through = 'OnTheRide';
  assert.throws(() => worldRows(JSON.stringify(onInverse), hubPath), /only a chain goes through a class/);
  const nowhere = PARK();
  nowhere.axioms[2].through = 'Carousel';
  assert.throws(() => worldRows(JSON.stringify(nowhere), hubPath), /through Carousel, which is no class/);
});

test('a chain that is in keeps the class it goes through in the world', () => {
  const model = {
    properties: [{ id: 'isRiding', kind: 'object', platform: true }, { id: 'hasTurn', kind: 'object', platform: true }, { id: 'isTurnOn', kind: 'object', platform: true }],
    classes: [{ id: 'Turn', subClassOf: null, platform: true }, { id: 'OnTheRide', subClassOf: 'Turn', platform: true }],
    axioms: [{ kind: 'chain', property: 'isRiding', first: 'hasTurn', second: 'isTurnOn', through: 'OnTheRide' }], definitions: [], groups: new Set(),
  };
  const within = close(model, { properties: new Set(['isRiding']), classes: new Set() });
  assert.deepEqual([...within.properties].sort(), ['hasTurn', 'isRiding', 'isTurnOn']);
  assert.deepEqual([...within.classes].sort(), ['OnTheRide', 'Turn'], 'the class the chain goes through, and what it is a kind of');
});

test('a chain through a class has no candidate rows, and a world it has something to go through in is reasoned from its tables', () => {
  const before = laid(PARK()).ws;
  assert.deepEqual(stepByStepOf(before), { stepByStep: true, individuals: 4, upTo: stepByStepOf(before).upTo, why: null }, 'nothing to go through yet: step by step');
  // (a world's own kinds of link are carried: they have no candidate rows whatever their axioms, so the platform's own chain is the one to watch:
  // the grandparent chain, through nothing as it is built, and through a class as a row could say)
  const grand = (ws) => [...expectedCandidates(ws).Firings.values()].filter((f) => f.Kind === 'chain' && f.Target.includes('|isGrandparentOf|')).length;
  const through = { rows: (name) => before.rows(name).map((a) => (name === 'PropertyAxioms' && a.PropertyAxiomId === 'chain:isGrandparentOf' ? { ...a, Through: 'Person' } : a)) };
  assert.ok(grand(before) > 0, 'a chain through nothing has its rule applications');
  assert.equal(grand(through), 0, 'a chain through a class has none: the stored rulebook cannot read the class between');
  // the turn's own fact (is the turn of) is the inverse of has the turn, the chain's first link: there is something to go through now
  for (const fact of [['MaxOnTheComet', 'isTurnOf', 'Max'], ['MaxOnTheComet', 'isTurnOn', 'Comet'], ['Max', 'hasTurn', 'MaxOnTheComet']]) {
    const after = laid(PARK([fact])).ws;
    assert.equal(stepByStepOf(after).why, 'clock', `${fact.join(' ')}: reasoned from the tables`);
    assert.equal(expectedCandidates(after).Firings.size, 0, `${fact.join(' ')}: no rule applications at all`);
  }
  const plain = PARK([['MaxOnTheComet', 'isTurnOn', 'Comet']]);
  delete plain.axioms[2].through;
  assert.equal(stepByStepOf(laid(plain).ws).why, null, 'the same facts with a chain through nothing: step by step');
});

test('GET /api/world says the world\'s axioms, a chain\'s through included', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44171, env: { RULEBOOK_PATH: laid(PARK()).hubPath } });
  try {
    const world = await app.api('GET', '/api/world');
    assert.ok(Array.isArray(world.axioms), 'the answer has the axioms');
    const riding = world.axioms.find((a) => a.id === 'chain:isRiding');
    assert.deepEqual(riding, { id: 'chain:isRiding', kind: 'chain', property: 'isRiding', first: 'hasTurn', second: 'isTurnOn', through: 'OnTheRide', from: null, carried: true });   // (from: the class a chain begins from, 2026-12-25)
    assert.equal(world.axioms.find((a) => a.id === 'chain:isWatching').through, null);
    assert.ok(!world.axioms.some((a) => [a.property, a.first, a.second].includes('isGrandparentOf')), 'none about a kind the world does not hold');
  } finally { app.stop(); }
});
