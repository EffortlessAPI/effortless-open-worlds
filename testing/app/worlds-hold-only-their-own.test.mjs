// A world holds only its own kinds of fact and kinds of thing (owner, 2026-12-21: "in all of these videos/examples, can we get rid of all the unused
// predicates like families, parent of, grandparent of, etc. Those are all from the first world's ontology, but they are not needed here, and
// they just clutter up the board. Remove them from the templates themselves"). The platform's own kinds (is parent of, attends, has role ...; School,
// Student ...) a world does not use are NOT PART OF IT (lib/world-kinds.mjs): not in the gear's lists, not in the graph's, not in the file it goes out
// as, and the template files do not say "uses: false" for them. A world that uses a family keeps what it uses.
// Run: node --test testing/app/worlds-hold-only-their-own.test.mjs        (port 43456)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows, worldFile } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { Workspace } from '../../app/lib/workspace.mjs';
import { worldOf, change } from './world.mjs';

const WorldTools = (() => { const module = { exports: {} }; new Function('module', fs.readFileSync(path.join(PROJECT, 'app/public/world-tools.js'), 'utf8'))(module); return module.exports; })();
const FAMILY = ['isParentOf', 'isChildOf', 'isGrandparentOf', 'isAncestorOf', 'isSiblingOf', 'isSpouseOf', 'isFriendOf'];
const PERSON = ['hasRole', 'hasFavoriteColor', 'isJuggler', 'hasHome', 'livesAt', 'keepsHouseAt', 'parentHome', 'houseNumber', 'onStreet'];
const SCHOOL = ['attends', 'hasGradeLevel'];
const SCHOOL_CLASSES = ['School', 'Student', 'class:BigSchool', 'class:BigSchoolStudent', 'class:EmptyBuilding'];

function world(file) {
  const hubPath = path.join(tempDir('own-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', file), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
// Everything a gear, a graph and a Board can list of a world: its kinds of fact, its rules' kinds, its kinds of thing.
const listed = (view) => {
  const P = WorldTools.picks(view);
  return { ids: P.all.filter((p) => p.kind !== 'rule').map((p) => (p.kind === 'type' ? p.id.slice('type:'.length) : p.id)), picks: P.all.map((p) => p.id),
    properties: view.properties.map((p) => p.PropertyId), classes: view.classes.map((c) => c.id), definitions: view.definitions.map((d) => d.ClassDefinitionId), kinds: view.kinds.map((k) => k.term) };
};
const everything = (l) => [...l.ids, ...l.picks, ...l.properties, ...l.classes, ...l.definitions.map((d) => `class:${d}`), ...l.kinds];

// Worlds that are no family and no school: none of the family's, the person's or the school's kinds are anywhere in them.
for (const [file, keeps] of [['anns-brakes.world.json', []], ['corner-kitchen.world.json', []], ['valley-line.world.json', []], ['town-hall.world.json', ['isFriendOf']], ['brake-job.world.json', []]]) {
  test(`${file}: no family, person-detail or school kind is part of the world`, { timeout: 300000 }, async () => {
    const app = await startApp({ port: 43456, env: { RULEBOOK_PATH: world(file) } });
    try {
      const l = listed(await worldOf(app)), all = everything(l);
      for (const id of [...FAMILY, ...PERSON, ...SCHOOL, ...SCHOOL_CLASSES]) if (!keeps.includes(id)) assert.ok(!all.includes(id), `${file} lists ${id} (${all.filter((x) => FAMILY.concat(PERSON, SCHOOL, SCHOOL_CLASSES).includes(x)).join(', ')})`);
      assert.ok(l.properties.length > 3, 'the world still has its own kinds of fact');
    } finally { app.stop(); }
  });
}

test('the Family Fair keeps the family it states (parent, child, spouse, sibling) and has no friend, grandparent, ancestor, school or person-detail kind', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 43456, env: { RULEBOOK_PATH: world('family-fair.world.json') } });
  try {
    const l = listed(await worldOf(app)), all = everything(l);
    for (const id of ['isParentOf', 'isChildOf', 'isSpouseOf', 'isSiblingOf']) assert.ok(all.includes(id), `the fair states ${id}`);
    for (const id of ['isFriendOf', 'isGrandparentOf', 'isAncestorOf', ...PERSON, ...SCHOOL, ...SCHOOL_CLASSES, 'Building']) assert.ok(!all.includes(id), `the fair lists ${id}`);
  } finally { app.stop(); }
});

test('the family worlds keep what they use: Linden keeps its family, Bremen its family and its school', { timeout: 300000 }, async () => {
  for (const [file, has, hasNot] of [['linden-family.world.json', ['isParentOf', 'isChildOf'], [...SCHOOL, 'School', 'Student', 'isGrandparentOf']],
    ['bremen-musician-town.world.json', ['isParentOf', 'isFriendOf', 'attends', 'hasGradeLevel', 'School', 'Student', 'class:BigSchool'], ['isGrandparentOf']],
    ['../testing/fixtures/transitive-town.world.json', ['isParentOf', 'isAncestorOf'], ['isGrandparentOf']]]) {
    const app = await startApp({ port: 43456, env: { RULEBOOK_PATH: world(file) } });
    try {
      const all = everything(listed(await worldOf(app)));
      for (const id of has) assert.ok(all.includes(id), `${file} lost ${id}`);
      for (const id of hasNot) assert.ok(!all.includes(id), `${file} lists ${id}`);
    } finally { app.stop(); }
  }
});

test('a kind the world does not hold is not in its file, and a template file does not say "uses: false" for one', { timeout: 300000 }, async () => {
  const hubs = new Map();
  for (const file of ['anns-brakes.world.json', 'corner-kitchen.world.json', 'valley-line.world.json', 'town-hall.world.json']) {
    const out = worldFile(new Workspace(world(file))), kinds = [...FAMILY, ...PERSON, ...SCHOOL, ...SCHOOL_CLASSES.filter((c) => !c.includes(':')), 'Building'];
    for (const id of kinds) assert.ok(!(id in out.uses) || out.uses[id] === true, `${file} goes out saying ${id}: false`);
    const written = JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds', file), 'utf8'));
    for (const id of FAMILY.concat(PERSON, SCHOOL)) assert.ok(!(id in (written.uses ?? {})), `${file} says "${id}" in uses: it is no part of this world`);
    hubs.set(file, out);
  }
  assert.ok(hubs.size === 4);
});

test('a kind ticked on purpose brings the platform\'s kind in: the Kitchen with "is parent of" switched on lists it', { timeout: 300000 }, async () => {
  const hub = world('corner-kitchen.world.json'), app = await startApp({ port: 43456, env: { RULEBOOK_PATH: hub } });
  try {
    assert.ok(!listed(await worldOf(app)).properties.includes('isParentOf'));
    await change(app, { op: 'property', property: 'isParentOf', on: true });
    const l = listed(await worldOf(app));
    assert.ok(l.properties.includes('isParentOf'), 'it is part of the world now');
  } finally { app.stop(); }
});

test('the three Street starters draw different conclusions from their own ontologies', async () => {
  const examples = [
    ['bremen-musician-town', 'MsCarter', 'teachesAt', 'BremenElementary'],
    ['emoji-town', 'BellBakery', 'employs', 'Theo'],
    ['ascii-town', 'Caret', 'borrowsWithHelpFrom', 'Asterisk'],
  ];
  for (const [id, subject, property, object] of examples) {
    const app = await startApp({port: 44837, engine:'typescript', env:{RULEBOOK_PATH:world(id+'.world.json')}});
    try {
      const view = await worldOf(app);
      assert.ok(view.links.some(l => l.subject === subject && l.property === property && l.object === object && l.concluded), id+' concludes '+property);
      for (const [other,,term] of examples) if (other !== id) assert.ok(!listed(view).properties.includes(term), id+' excludes '+term);
    } finally { app.stop(); }
  }
});
