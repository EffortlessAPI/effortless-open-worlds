// A world stands on the taxonomy of its TYPE, and on no other type's (owner, 2026-12-31: "Any time I see 'towns' or 'big school' I know that is a
// legacy holdover", and of a world started from scratch: "100% of the town stuff should be gone"). Until this date the Town's kinds (is parent of,
// attends ...; Person, School, Student; Big school, Empty building) were rows of the build's rulebook laid under EVERY world, and hidden where a world
// did not use them: a Pizza world's rows held a school. Now each type has a taxonomy (worlds/types/<Type>.taxonomy.json, lib/taxonomy.mjs) and a
// world's rows hold its type's and its own, nothing else.
// Run: node --test testing/app/taxonomy-is-the-types.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows, worldFile, WORLD_TYPES } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { Workspace } from '../../app/lib/workspace.mjs';
import { taxonomyOf, typesWithATaxonomy } from '../../app/lib/taxonomy.mjs';
import { hiddenInRows } from '../../app/lib/world-kinds.mjs';
import { upgraded } from '../../app/lib/upgrades.mjs';

const hub = () => { const p = path.join(tempDir('taxonomy-'), 'effortless-rulebook.json'); fs.copyFileSync(committedHub(), p); return p; };
const fileOf = (id) => JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds', `${id}.world.json`), 'utf8'));
const TOWN = taxonomyOf('Town');
const townClasses = TOWN.Things.map((t) => t.ThingId), townKinds = TOWN.Properties.filter((p) => p.PropertyKind !== 'type').map((p) => p.PropertyId);
const townDefinitions = TOWN.ClassDefinitions.map((d) => d.ClassDefinitionId);
// What a world's rows hold of classes, kinds of fact, axioms, definitions and links to other vocabularies, by id.
const held = (rows) => ({ classes: rows.Things.filter((t) => t.Kind === 'class').map((t) => t.ThingId), kinds: rows.Properties.map((p) => p.PropertyId), axioms: rows.PropertyAxioms.map((a) => a.PropertyAxiomId),
  definitions: rows.ClassDefinitions.map((d) => d.ClassDefinitionId), links: rows.VocabularyLinks.map((l) => l.VocabularyLinkId) });

test('every type of world has a taxonomy, and a town\'s is what the build\'s own rows were', () => {
  assert.deepEqual(typesWithATaxonomy(), [...WORLD_TYPES].sort(), 'a taxonomy file for each type a world file may say, and no other');
  for (const type of WORLD_TYPES) assert.equal(taxonomyOf(type).Properties.filter((p) => p.PropertyKind === 'type').length, 1, `${type} has the one kind of fact that states a class`);
  assert.deepEqual(townClasses, ['Person', 'Building', 'School', 'Student', 'House']);
  for (const id of ['isParentOf', 'attends', 'hasGradeLevel', 'isFriendOf', 'hasHome']) assert.ok(townKinds.includes(id), `a town has ${id}`);
  assert.deepEqual(townDefinitions.slice(0, 3), ['BigSchool', 'BigSchoolStudent', 'EmptyBuilding']);
  // (the build's rulebook still holds a town as its version 1; while it does, the town's taxonomy and those rows say the same)
  const ws = new Workspace(committedHub());
  const stored = (name, row) => Object.fromEntries(ws.table(name).stored.filter((f) => row[f] !== null && row[f] !== undefined).map((f) => [f, row[f]]));
  for (const [name, mine] of [['Things', (t) => t.Kind === 'class' && t.IsCarried !== true], ['Properties', (p) => p.IsCarried !== true], ['PropertyAxioms', (a) => a.IsCarried !== true], ['ClassDefinitions', (d) => d.IsCarried !== true], ['PickGroups', () => true], ['PickLinks', () => true]]) {
    assert.deepEqual(TOWN[name], ws.rows(name).filter(mine).map((r) => stored(name, r)), `the town's ${name} are the build's own rows`);
  }
});

for (const id of ['open-crust', 'roccos-rope-crust', 'brake-job', 'administration']) {
  test(`${id}: nothing of a town is in the world's rows, in or out of its ontology`, () => {
    const file = fileOf(id), h = held(worldRows(file, hub()));
    assert.deepEqual(h.classes, (file.classes ?? []).map((c) => c.id), 'the classes are the file\'s own');
    assert.deepEqual(h.kinds.slice().sort(), ['isA', ...(file.properties ?? []).map((p) => p.id)].sort(), 'the kinds of fact are the one that states a class and the file\'s own');
    assert.deepEqual(h.definitions.slice().sort(), (file.definitions ?? []).map((d) => d.ClassDefinitionId).sort(), 'the classes it works out are the file\'s own');
    assert.equal(h.axioms.length, (file.axioms ?? []).length, 'the axioms are the file\'s own');
    assert.deepEqual(h.links, [], 'no link to another vocabulary: a town\'s person and friend are not here to have one');
    for (const term of [...townClasses, ...townKinds, ...townDefinitions]) assert.ok(![...h.classes, ...h.kinds, ...h.definitions].includes(term), `${id} holds the town's ${term}`);
  });
}

test('a garage stands on a person, a building and a friend, and on nothing else of a town', () => {
  for (const id of ['rosas-garage', 'anns-brakes']) {
    const file = fileOf(id), h = held(worldRows(file, hub()));
    assert.deepEqual(h.classes.filter((c) => townClasses.includes(c)), ['Person', 'Building']);
    assert.deepEqual(h.kinds.filter((k) => townKinds.includes(k)), ['isFriendOf']);
    assert.deepEqual(h.definitions.slice().sort(), (file.definitions ?? []).map((d) => d.ClassDefinitionId).sort(), 'the classes a garage works out are its file\'s own');
    assert.deepEqual(h.links, ['Person~schema:Person', 'Person~foaf:Person', 'isFriendOf~foaf:knows', 'isFriendOf~rel:friendOf']);
  }
});

test('a town stands on the whole of the town\'s taxonomy, as it did', () => {
  for (const id of ['bremen-musician-town', 'family-fair', 'valley-line']) {
    const h = held(worldRows(fileOf(id), hub(), { random: () => 0.5 }));
    for (const c of townClasses) assert.ok(h.classes.includes(c), `${id} has the class ${c}`);
    for (const k of townKinds) assert.ok(h.kinds.includes(k), `${id} has ${k}`);
    for (const d of townDefinitions) assert.ok(h.definitions.includes(d), `${id} has the definition ${d}`);
  }
});

// A world laid as the app lays it (its rows written into a rulebook file), read back.
function laid(file) {
  const hubPath = hub(), rows = worldRows(file, hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return new Workspace(hubPath);
}

test('a class called Person that somebody makes in a world of another type is that world\'s own: it goes out in its file, and nothing of it is hidden', () => {
  const file = fileOf('open-crust');
  const mine = { ...file, classes: [...file.classes, { id: 'Person', label: 'Person' }, { id: 'School', label: 'Cooking school' }], properties: [...file.properties, { id: 'attends', label: 'attends', kind: 'link', domain: 'Person', range: 'School' }], uses: { ...(file.uses ?? {}), attends: true } };
  const ws = laid(mine), out = worldFile(ws);
  assert.ok(out.classes.some((c) => c.id === 'Person') && out.classes.some((c) => c.id === 'School' && c.label === 'Cooking school'), 'the classes go out with the world');
  assert.ok(out.properties.some((p) => p.id === 'attends' && p.domain === 'Person'), 'the kind of fact goes out with the world');
  const hidden = hiddenInRows(ws);
  assert.deepEqual([[...hidden.classes], [...hidden.properties], [...hidden.definitions]], [[], [], []]);
});

// Rows as a version kept them on 2026-12-30 (testing/fixtures/<id>.saved-2026-12-30.rows.json: made by that day's code, the unstated candidate facts cut to four of each kind).
const savedBefore = (id) => JSON.parse(fs.readFileSync(path.join(PROJECT, 'testing/fixtures', `${id}.saved-2026-12-30.rows.json`), 'utf8'));
// Rows of a saved world, laid as the app lays them when a house is opened, and read back.
function opened(rows) {
  const hubPath = hub();
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return new Workspace(hubPath);
}
const heldBy = (ws) => held(Object.fromEntries(['Things', 'Properties', 'PropertyAxioms', 'ClassDefinitions', 'VocabularyLinks'].map((n) => [n, ws.rows(n)])));

test('a pizzeria saved before this date is read without the town it never held, and opens as the world its file lays today', () => {
  const before = savedBefore('open-crust');
  assert.ok(before.Things.some((t) => t.ThingId === 'School') && before.Statements.some((s) => s.Property === 'isParentOf'), 'the saved rows hold a school, and candidate parents among the pizzas');
  const now = upgraded(structuredClone(before)), today = worldRows(fileOf('open-crust'), hub());
  assert.deepEqual(held(now), held(today), 'what is left is the world as it is laid today');
  assert.ok(!now.Statements.some((s) => townKinds.includes(s.Property)), 'no candidate fact of a town\'s kind is left');
  assert.deepEqual(now.Statements.filter((s) => s.IsStated).map((s) => s.StatementId), today.Statements.filter((s) => s.IsStated).map((s) => s.StatementId), 'every fact it states is still stated');
  const ws = opened(now);
  assert.deepEqual(heldBy(ws), heldBy(opened(today)), 'opened, it holds what the file\'s world holds');
  assert.deepEqual(worldFile(ws), worldFile(opened(today)), 'and goes out as the same file');
});

test('a town kind a world of another type USED is the world\'s own from here on: it stays, and goes out in its file', () => {
  const used = savedBefore('open-crust'), [a, b] = used.Things.filter((t) => t.Kind === 'individual');
  used.Properties.find((p) => p.PropertyId === 'isFriendOf').IsOutOfOntology = false;     // (somebody ticked "is friend of" in the pizzeria's gear)
  used.Statements.push({ ...used.Statements.find((s) => s.Property === 'isFriendOf'), StatementId: `${a.ThingId}|isFriendOf|${b.ThingId}`, Subject: a.ThingId, ObjectThing: b.ThingId, IsStated: true, IsListed: true, ActivationSeq: 99, SortOrder: 9999 });
  const now = upgraded(structuredClone(used));
  assert.equal(now.Properties.find((p) => p.PropertyId === 'isFriendOf')?.IsCarried, true, 'the kind of fact it uses is kept, as the world\'s own');
  assert.equal(now.Things.find((t) => t.ThingId === 'Person')?.IsCarried, true, 'and the class it is said of');
  assert.ok(!now.Properties.some((p) => p.PropertyId === 'attends') && !now.Things.some((t) => t.ThingId === 'School') && !now.ClassDefinitions.some((d) => d.ClassDefinitionId === 'BigSchool'), 'the rest of the town is gone');
  const out = worldFile(opened(now));
  assert.ok(out.properties.some((p) => p.id === 'isFriendOf' && p.symmetric === true && p.domain === 'Person') && out.classes.some((c) => c.id === 'Person'), 'both go out with the world');
  assert.ok(out.facts.some(([s, p, o]) => s === a.ThingId && p === 'isFriendOf' && o === b.ThingId), 'with the fact stated of it');
});

test('a garage and a town saved before are as they were', () => {
  const garage = savedBefore('rosas-garage'), now = upgraded(structuredClone(garage));
  assert.deepEqual(held(now).classes.filter((c) => townClasses.includes(c)), ['Person', 'Building'], 'a garage keeps its person and its building, and loses the school');
  assert.deepEqual(worldFile(opened(now)), worldFile(opened(worldRows(fileOf('rosas-garage'), hub()))), 'and goes out as the file it is today');
  const town = worldRows(fileOf('bremen-musician-town'), hub());
  assert.deepEqual(upgraded(structuredClone(town)), town);
});

// (2026-12-31: the kinds of axiom were read off the rows the running world happened to have, so a world with inverses alone refused the file of a bigger one:
// a home kitchen could not grow into the shop, whose file has a subproperty)
test('the kinds of axiom are the form\'s four, whatever axioms the running world has', () => {
  const dir = tempDir('axiom-kinds-'), hubPath = path.join(dir, 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const lay = (file) => { const rows = worldRows(JSON.stringify(file), hubPath); layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) }); return rows; };
  const scratch = JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds/from-scratch.world.json'), 'utf8'));
  lay(scratch);
  assert.deepEqual(new Workspace(hubPath).rows('PropertyAxioms'), [], 'a world from scratch has no axiom');
  const rows = worldRows(JSON.stringify({ ...scratch, properties: [{ id: 'likes', label: 'likes', kind: 'link' }, { id: 'adores', label: 'adores', kind: 'link' }], axioms: [{ kind: 'subproperty', property: 'likes', first: 'adores' }] }), hubPath);
  assert.deepEqual(rows.PropertyAxioms.map((a) => a.Kind), ['subproperty']);
  assert.throws(() => worldRows(JSON.stringify({ ...scratch, properties: [{ id: 'likes', label: 'likes', kind: 'link' }], axioms: [{ kind: 'sideways', property: 'likes', first: 'likes' }] }), hubPath), /an axiom is inverse, subproperty, chain, disjoint/);
});

// Owner, 2026-12-31, opening a world started from Hello World on his own machine: "The catalog (The Platform) says a world of type World startsWith Graph,
// which is no other visualizer that shows World". The catalog said World opens in the Graph AND starts with it. Saying the opener again is nothing wrong:
// it is the first view either way. His catalog was a Platform world he had saved, so the file alone could not mend it: the reading does.
test('every type of world has its views, and a type that names its opener again among what it starts with is read, not refused', async () => {
  const { viewsOf } = await import('../../app/lib/catalog.mjs');
  const ws = new Workspace(committedHub()), worlds = path.join(PROJECT, 'worlds');
  const catalog = JSON.parse(fs.readFileSync(path.join(worlds, 'administration.world.json'), 'utf8'));
  for (const type of WORLD_TYPES) {
    const v = viewsOf(ws, worlds, type, [], { file: catalog });
    assert.ok(v.views.length >= 2, `${type}: ${JSON.stringify(v.views.map((x) => x.id))}`);
    assert.equal(new Set(v.views.map((x) => x.id)).size, v.views.length, `${type} names no view twice`);
  }
  const opener = (t) => catalog.facts.find(([s, p]) => s === t && p === 'opensIn')[2];
  const again = { ...catalog, facts: [...catalog.facts, ['World', 'startsWith', opener('World')]] };
  const v = viewsOf(ws, worlds, 'World', [], { file: again });
  assert.equal(v.views[0].id, opener('World'));
  assert.equal(v.views.filter((x) => x.id === opener('World')).length, 1, 'the opener is one view');
  assert.throws(() => viewsOf(ws, worlds, 'World', [], { file: { ...catalog, facts: [...catalog.facts, ['World', 'startsWith', 'Kitchen']] } }), /no other visualizer that shows World/, 'a view that does not show the type is still refused');
});
