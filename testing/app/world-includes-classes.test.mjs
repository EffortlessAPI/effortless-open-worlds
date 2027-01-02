// What a world includes is classes as well as kinds of fact (owner, 2026-12-20, approving the class switch: a world that is no school has no School
// and no Student). A class is a row of Things; Things.IsOutOfOntology switches it out of the world's ontology, as Properties.IsOutOfOntology does a
// kind of fact: nobody is one, stated or concluded, nothing follows from being one, and the facts that say somebody is one are kept. The world's
// tables carry it as <Class>ClassIsIn (rulebook-to-ontology), a world file as "uses": { "<Class>": false }, a page as the pick type:<ClassId> and the
// op { op: 'uses', class, on }, the conversation as the tool include. A kind of fact that is on needs the classes it is said of (its domain and range).
//
// Run: node --test testing/app/world-includes-classes.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, committedHub, tempDir, startApp } from '../her-app/lib.mjs';
import { worldRows, worldFile } from '../../app/lib/worldfile.mjs';
import { layWorldInto } from '../../app/lib/layworld.mjs';
import { Workspace } from '../../app/lib/workspace.mjs';
import { worldOf, change, are } from './world.mjs';

// world-tools.js is a page's script that also answers Node (module.exports): read as the page reads it, since the app's folder is a package of ES modules.
const WorldTools = (() => { const module = { exports: {} }; new Function('module', fs.readFileSync(path.join(PROJECT, 'app/public/world-tools.js'), 'utf8'))(module); return module.exports; })();
const fileOf = (id) => fs.readFileSync(path.join(PROJECT, 'worlds', `${id}.world.json`), 'utf8');
const hubCopy = () => { const hub = path.join(tempDir('worlds-classes-'), 'effortless-rulebook.json'); fs.copyFileSync(committedHub(), hub); return hub; };
const asWorld = (rows) => Object.fromEntries(Object.entries(rows).map(([k, v]) => [k, { data: Array.isArray(v) ? v : v.data }]));
const outOf = (ws) => ws.rows('Things').filter((t) => t.Kind === 'class' && t.IsOutOfOntology === true).map((t) => t.ThingId).sort();

test('the stored rulebook says of a class whether the world includes it', () => {
  const ws = new Workspace(committedHub());
  assert.ok(ws.table('Things').byName.IsOutOfOntology, 'Things has IsOutOfOntology');
  assert.deepEqual(outOf(ws), [], 'version 1 (a world with schools) includes every class');
});

test('a built-in world that is no school leaves School and Student out, and its file says so again', () => {
  const hub = hubCopy();
  // (a garage and a process are no Town: a school is not a class of theirs to leave out, since 2026-12-31, lib/taxonomy.mjs; the Fair is a Town still)
  for (const [id, out] of [['rosas-garage', []], ['family-fair', ['Building', 'House', 'School', 'Student']], ['brake-job', []], ['bremen-musician-town', []]]) {   // (House: a world with no homes leaves it out, since 2026-12-25)
    const ws = new Workspace(hub);
    ws.replaceAll(worldRows(fileOf(id), hub));
    assert.deepEqual(outOf(ws), out, `${id}: the classes it leaves out`);
    const back = worldFile(ws);
    // (a class the world does not hold is simply not in its file: world-kinds.mjs; laid again from the file, the same classes are out)
    const again = new Workspace(hub);
    again.replaceAll(worldRows(back, hub));
    assert.deepEqual(outOf(again), out, `${id}: its file says them again`);
  }
});

test('a world saved before classes could be left out is laid with every class in, whatever world was laid before it', () => {
  const hub = hubCopy(), ws = new Workspace(hub);
  layWorldInto(ws, asWorld(worldRows(fileOf('family-fair'), hub)));
  assert.deepEqual(outOf(ws), ['Building', 'House', 'School', 'Student']);
  const old = asWorld(worldRows(fileOf('bremen-musician-town'), hub));
  old.Things.data = old.Things.data.map(({ IsOutOfOntology, ...t }) => t);
  layWorldInto(ws, old);
  assert.deepEqual(outOf(ws), [], 'every class in');
});

test('a world file that says a class is out with anything but false or true is refused, and one that names no class or kind of fact too', () => {
  const hub = hubCopy(), file = JSON.parse(fileOf('family-fair'));
  assert.throws(() => worldRows(JSON.stringify({ ...file, uses: { ...file.uses, School: 'no' } }), hub), /uses the class School with "no"/);
  assert.throws(() => worldRows(JSON.stringify({ ...file, uses: { ...file.uses, Dragon: false } }), hub), /no kind of fact, and no class/);
});

test('the picks: a class is a pick of its own, a kind of fact that is on holds the classes it is said of, and ticking one brings them in', () => {
  const view = {
    world: {}, rules: [], definitions: [], picks: { links: [], groups: [] }, schema: { tables: [], fields: [] },
    classes: [{ id: 'Person', label: 'Person', in: true }, { id: 'School', label: 'School', in: false }, { id: 'Student', label: 'Student', in: false }],
    properties: [{ PropertyId: 'attends', Label: 'attends', PropertyKind: 'object', DomainClass: 'Student', RangeClass: 'School', IsOutOfOntology: true },
      { PropertyId: 'hasFavoriteColor', Label: 'has favorite color', PropertyKind: 'datatype', DomainClass: 'Person', IsOutOfOntology: false }],
  };
  const P = WorldTools.picks(view);
  assert.deepEqual(P.groups[0].kinds.map((p) => [p.id, p.on]), [['type:Person', true], ['type:School', false], ['type:Student', false]], 'the kinds of thing lead');
  assert.deepEqual(P.byId.get('type:Person').heldBy, ['has favorite color'], 'a kind of fact that is on holds its class');
  assert.deepEqual(WorldTools.pickOps(view, ['attends'], true).ops, [{ op: 'property', property: 'attends', on: true }, { op: 'uses', class: 'Student', on: true }, { op: 'uses', class: 'School', on: true }]);
  assert.deepEqual(WorldTools.pickOps(view, ['type:Person'], false).ops, [{ op: 'uses', class: 'Person', on: false }]);
});

test('in the running app: a class left out has nobody in it and its facts are kept; brought back, they hold again; saying somebody is one brings it in', async () => {
  const app = await startApp({ engine: 'typescript', port: 44141 });
  try {
    let t = await worldOf(app);
    const students = are(t, 'Student');
    assert.ok(students.length, 'the tests\' world has students');
    assert.equal(t.classes.find((c) => c.id === 'Student').in, true);
    await change(app, { op: 'uses', class: 'Student', on: false });
    t = await worldOf(app);
    assert.equal(t.classes.find((c) => c.id === 'Student').in, false, '/api/world says the class is out');
    assert.deepEqual(are(t, 'Student'), [], 'nobody is a Student, stated or concluded');
    await change(app, { op: 'uses', class: 'Student', on: true });
    assert.deepEqual(are(await worldOf(app), 'Student'), students, 'brought back, the same students');
    // Out again, and somebody said to be one: the class comes back with the fact.
    await change(app, { op: 'uses', class: 'Student', on: false });
    await change(app, { op: 'state', subject: students[0], property: 'isA', objectNamed: 'Student' });
    t = await worldOf(app);
    assert.equal(t.classes.find((c) => c.id === 'Student').in, true, 'saying somebody is a Student brings the class in');
    await assert.rejects(change(app, { op: 'uses', class: 'Dragon', on: false }), /"Dragon" is not a class of this world/);
    await assert.rejects(change(app, { op: 'uses', on: false }), /Say what the world includes or leaves out/);
  } finally { app.stop(); }
});
