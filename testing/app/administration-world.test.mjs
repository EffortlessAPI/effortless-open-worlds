// The platform's own catalog is a world like any other (2026-12-19: "the platform must run on its own model"). worlds/administration.world.json is a
// world of type Administration: which visualizers there are, which widgets each implements, which stories plug which words into which widgets,
// which engines compute which types. It is laid over the build and reasoned by the same rules as a world, on the same engines, and read by the same
// call (GET /api/world). Past 12 individuals a world is reasoned by its tables, not step by step; that is intended here.
//
// Needs no WorldTemplates row: it lays the file itself (the row is held by world-files.test.mjs and front.test.mjs).
// Run: node --test testing/app/administration-world.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows, readWorldFile } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';

const FILE = path.join(PROJECT, 'worlds', 'administration.world.json');
const PORT = 43951;
const NS = 'https://effortlessapi.github.io/effortless-open-worlds/ns/towns#';

test('the file is read with its type, and a type that is no type is refused', () => {
  const file = readWorldFile(fs.readFileSync(FILE, 'utf8'));
  assert.equal(file.type, 'Administration');
  // 2026-12-20: five more visualizers (Garage, Workflow, Fair, Railway, Kitchen), their widgets and stories (59); then the Family Tree and the Town Hall with
  // theirs, the world type Process, and the platform's own pages as visualizers (Graph, OWL and SHACL, LinkML, two form editors, the tables, the rulebook
  // editor, Excel, Docs): 82; and Discuss, the conversation as a view: 83; the Family Map with its four widgets and its story (2026-12-21): 89; then Pets (the widget Family history uses, 5ac506e), Job clock (Garage, ee7ce89) and
  // Delivery clock (Kitchen, 1eb67e6), each added on purpose by the commit that built it and none of them counted here: 92; then Supplier (the Garage's widget for a parts supplier, 2026-12-22) and three more never counted either: 96;
  // the HermiT validator, its six widgets and the story that uses them (Points of view: any world, seen from one thing; 2026-12-24): 104; then the Step schedule (the Workflow's widget for the times the world concludes of each step; 2026-12-24): 105; then the world type Garages (2026-12-25, the garage worlds' own namespace): 106;
  // then the world type Pizza, the Pizzeria, its eleven widgets and the story that uses them (2026-12-25): 120; then the Class tree and its two widgets (any world's classes as their tree): 123;
  // then four more widgets of the Pizzeria (the rope crust, the guests at the table, the promised time, the oven's room; 2026-12-26): 127
  // The Help desk, Mentor queue and Hackathon support story bring the count to 130; then the Orders board and its widget OrderStages (the pizza's stages, 2026-12-28): 132; then World, the type of a world started from scratch (2026-12-31): 133; then Tables, the widget of a restaurant's tables: 134; then Railways, the type of a railroad's world, and the four widgets that draw its engines, bridges, signals and who is on board (2027-01-01): 139.
  // The railway's Control room (2027-01-01): 140. The Handbook (2027-01-01): 141. The four groups the view picker files the visualizers under (ViewGroup, 2027-01-01): 145.
  assert.equal(file.individuals.length, 145);
  assert.throws(() => readWorldFile({ ...file, type: 'Planet' }), /type is "Planet"/);
  assert.equal(readWorldFile({ ...file, type: undefined }).type, undefined, 'a file that says no type is a Town');
});

test('laid into an app, the catalog says what it states and the rules conclude the rest', { timeout: 20 * 60 * 1000 }, async () => {
  const hubPath = path.join(tempDir('administration-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(FILE, 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  const app = await startApp({ port: PORT, env: { RULEBOOK_PATH: hubPath } });
  try {
    const world = await (await fetch(`http://127.0.0.1:${PORT}/api/world`, { headers: { 'X-ERB-Backend': 'typescript' } })).json();
    assert.ok(!world.error, world.error);
    const link = (s, p, o) => world.links.find((l) => l.subject === s && l.property === p && l.object === o);
    const isA = (i, c) => world.isA.find((m) => m.individual === i && m.class === c);
    const value = (i, p) => world.values.filter((v) => v.individual === i && v.property === p).map((v) => v.value).sort();

    assert.equal(world.world.WorldType, 'Administration', 'the world row says the world is of type Administration');
    assert.ok(link('Street', 'implements', 'Dwelling')?.stated, 'Street implements Dwelling, stated');
    assert.ok(link('Dwelling', 'implementedBy', 'Street')?.concluded, 'Dwelling is implemented by Street, concluded (the inverse)');
    assert.ok(link('Families', 'uses', 'Quarrel')?.stated && link('Families', 'uses', 'Ride') === undefined);
    assert.ok(link('Quarrel', 'usedBy', 'Families')?.concluded, 'Quarrel is used by Families, concluded');
    assert.ok(link('Street', 'canPartlyShow', 'Families')?.concluded, 'Street can partly show Families, concluded by the chain');
    assert.ok(link('Board', 'canPartlyShow', 'Catalog')?.concluded, 'Board can partly show the Catalog story');
    assert.equal(link('HostedApp', 'canPartlyShow', 'Families'), undefined, 'a visualizer that implements nothing shows nothing');
    assert.ok(link('Board', 'implements', 'BoxesAndArrows')?.stated && link('Board', 'shows', 'Administration')?.stated);
    assert.ok(isA('HostedApp', 'Visualizer')?.stated);
    assert.deepEqual(value('HostedApp', 'hosting'), ['external']);
    assert.deepEqual(value('Street', 'hasPage'), ['/street/']);
    assert.deepEqual(value('Ring', 'requiresTerm'), [`${NS}hasFavoriteColor`]);
    assert.deepEqual(value('Dwelling', 'supportsTerm'), [NS + 'Student', NS + 'House', NS + 'livesAt', NS + 'hasHome', NS + 'houseNumber', NS + 'onStreet', NS + 'keepsHouseAt', NS + 'spouseHome', NS + 'parentHome', NS + 'isParentOf', NS + 'isSpouseOf'].sort());
    // A defined class, closed world: the one widget no story uses (the street's hover on links is drawn by every story's lines, and by none of them as a part)
    assert.deepEqual(world.isA.filter((m) => m.class === 'UnusedWidget').map((m) => m.individual), ['LinksOnHover']);
    assert.equal(world.individuals.length, 145);
  } finally { app.stop(); }
});
