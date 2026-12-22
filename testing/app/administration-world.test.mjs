// The platform's own catalog is a world like any other (2026-12-19: "the platform must run on its own model"). towns/administration.town.json is a
// world of type Administration: which visualizers there are, which widgets each implements, which stories plug which words into which widgets,
// which engines compute which types. It is laid over the build and reasoned by the same rules as a town, on the same engines, and read by the same
// call (GET /api/town). Past 12 individuals a world is reasoned by its tables, not step by step; that is intended here.
//
// Needs no TownTemplates row: it lays the file itself (the row is held by town-files.test.mjs and front.test.mjs).
// Run: node --test testing/app/administration-world.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { townRows, readTownFile } from '../../app/lib/townfile.mjs';
import { layTown } from '../../app/lib/laytown.mjs';

const FILE = path.join(PROJECT, 'towns', 'administration.town.json');
const PORT = 43951;
const NS = 'https://effortlessapi.github.io/effortless-open-worlds/ns/towns#';

test('the file is read with its type, and a type that is no type is refused', () => {
  const file = readTownFile(fs.readFileSync(FILE, 'utf8'));
  assert.equal(file.type, 'Administration');
  // 2026-12-20: five more visualizers (Garage, Workflow, Fair, Railway, Kitchen), their widgets and stories (59); then the Family Tree and the Town Hall with
  // theirs, the world type Process, and the platform's own pages as visualizers (Graph, OWL and SHACL, LinkML, two form editors, the tables, the rulebook
  // editor, Excel, Docs): 82; and Discuss, the conversation as a view: 83; the Family Map with its four widgets and its story (2026-12-21): 89; then Pets (the widget Family history uses, 5ac506e), Job clock (Garage, ee7ce89) and
  // Delivery clock (Kitchen, 1eb67e6), each added on purpose by the commit that built it and none of them counted here: 92
  assert.equal(file.individuals.length, 92);
  assert.throws(() => readTownFile({ ...file, type: 'Planet' }), /type is "Planet"/);
  assert.equal(readTownFile({ ...file, type: undefined }).type, undefined, 'a file that says no type is a Town');
});

test('laid into an app, the catalog says what it states and the rules conclude the rest', { timeout: 20 * 60 * 1000 }, async () => {
  const hubPath = path.join(tempDir('administration-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = townRows(fs.readFileSync(FILE, 'utf8'), hubPath);
  layTown({ hubPath, town: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  const app = await startApp({ port: PORT, env: { RULEBOOK_PATH: hubPath } });
  try {
    const town = await (await fetch(`http://127.0.0.1:${PORT}/api/town`, { headers: { 'X-ERB-Backend': 'typescript' } })).json();
    assert.ok(!town.error, town.error);
    const link = (s, p, o) => town.links.find((l) => l.subject === s && l.property === p && l.object === o);
    const isA = (i, c) => town.isA.find((m) => m.individual === i && m.class === c);
    const value = (i, p) => town.values.filter((v) => v.individual === i && v.property === p).map((v) => v.value).sort();

    assert.equal(town.world.WorldType, 'Administration', 'the world row says the world is of type Administration');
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
    assert.deepEqual(value('Street', 'hasPage'), ['/v2/street/']);
    assert.deepEqual(value('Ring', 'requiresTerm'), [`${NS}hasFavoriteColor`]);
    assert.deepEqual(value('Dwelling', 'supportsTerm'), [NS + 'Student', NS + 'hasAddress', NS + 'isParentOf', NS + 'isSpouseOf'].sort());
    // A defined class, closed world: the one widget no story uses (the street's hover on links is drawn by every story's lines, and by none of them as a part)
    assert.deepEqual(town.isA.filter((m) => m.class === 'UnusedWidget').map((m) => m.individual), ['LinksOnHover']);
    assert.equal(town.individuals.length, 92);
  } finally { app.stop(); }
});
