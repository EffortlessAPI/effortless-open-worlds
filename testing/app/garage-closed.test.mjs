// The Garage says CLOSED when nobody works at the garage, and the built-in worlds that have no school are not about school (owner, 2026-12-20: "The garage
// should show a Closed sign when no one worksAt that garage. Right now it still has attendsLinks which are not a thing in the garage scenario. Also -
// nothing in the default garage scenario should mention grade levels. In fact - go through all of the default worlds, and make sure that we are not still
// world/student/school centric").
// Closed is a class Rosa's Garage defines (ClosedGarage: a Garage nobody works at, MaxCount 0 over the facts in hand), bound by the catalog as the Workshop's
// role `closed`. Every built-in world that states no school fact switches the platform's school kinds out of its ontology (`uses`: attends, grade level,
// role) and its school classes off (`settings`: Big school, At a big school, Empty building, which Rosa's Garage, a kind of Building, was).
// Run: node --test testing/app/garage-closed.test.mjs        (port 44114)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

const SCHOOL_KINDS = ['attends', 'hasGradeLevel', 'hasRole'];
const SCHOOL_CLASSES = ['BigSchoolIsOn', 'BigSchoolStudentIsOn', 'EmptyBuildingIsOn'];
const file = (name) => fs.readFileSync(path.join(PROJECT, 'worlds', name), 'utf8');

test('every built-in world that says nothing of school has school out of its ontology and its school classes off', () => {
  const hub = path.join(tempDir('worlds-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hub);
  for (const name of fs.readdirSync(path.join(PROJECT, 'worlds')).filter((f) => f.endsWith('.world.json'))) {
    const given = JSON.parse(file(name));
    if (given.random) continue;                                                     // (drawn by chance: what it holds is decided when it is drawn)
    if ((given.facts || []).some((f) => f[1] === 'attends')) continue;              // a world with a school keeps it
    const rows = worldRows(file(name), hub);
    // (a world of a type that is no Town has no school to switch out: the kinds are not in its rows at all, lib/taxonomy.mjs)
    for (const k of SCHOOL_KINDS) { const kind = rows.Properties.find((p) => p.PropertyId === k); assert.ok(!kind || kind.IsOutOfOntology === true, `${name}: ${k} is out of its ontology`); }
    // (the switch of a class the world works out is read where the world has the class: a pizzeria has no Big school to switch)
    if (rows.ClassDefinitions.some((d) => d.ClassDefinitionId === 'BigSchool')) for (const s of SCHOOL_CLASSES) assert.equal(rows.Graphs[0][s], false, `${name}: ${s} is off`);
    // and no platform kind it never uses is in its ontology (its own kinds and what it states are)
    const stated = new Set((given.facts || []).map((f) => f[1]));
    for (const p of rows.Properties.filter((x) => x.IsCarried !== true && x.PropertyId !== 'isA' && x.IsOutOfOntology !== true)) {
      const via = { isChildOf: 'isParentOf', isParentOf: 'isChildOf', isGrandparentOf: 'isParentOf', isAncestorOf: 'isParentOf' }[p.PropertyId];
      assert.ok(stated.has(p.PropertyId) || stated.has(via), `${name}: ${p.PropertyId} is in its ontology and nothing in it says it`);
    }
  }
});

test('Rosa\'s Garage: OPEN while somebody works there, CLOSED on every engine once nobody does; never an Empty building, never a grade level', { timeout: 20 * 60 * 1000 }, async () => {
  const hub = path.join(tempDir('garage-closed-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hub);
  const rows = worldRows(file('rosas-garage.world.json'), hub);
  layWorld({ hubPath: hub, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  const port = 44114, app = await startApp({ port, env: { RULEBOOK_PATH: hub } });
  const page = await openPage(`http://127.0.0.1:${port}/garage/`);
  const members = async (engine, c) => (await (await fetch(`http://127.0.0.1:${port}/api/world`, { headers: { 'X-ERB-Backend': engine } })).json()).isA.filter((m) => m.class === c).map((m) => m.individual).sort();
  try {
    await page.until('window.garage?.plan() && document.querySelector(".open-sign")', 'the garage');
    assert.equal(await page.run('document.querySelector(".open-sign").dataset.sign'), 'open', 'Rosa and Sam work here: OPEN');
    const world = await app.api('GET', '/api/world');
    // (a defined class's switch is read by the pages, never by a formula: with Empty building off no page says the garage is one)
    assert.equal(world.world.EmptyBuildingIsOn, false, 'Empty building is off in this world');
    assert.ok(world.properties.filter((p) => SCHOOL_KINDS.includes(p.PropertyId)).every((p) => p.IsOutOfOntology === true), 'no school kind of fact is in this world');
    await app.api('POST', '/api/world/edit', { ops: ['Rosa', 'Sam'].map((subject) => ({ op: 'unstate', subject, property: 'worksAt', object: 'RosasGarage' })) });
    for (const engine of ['typescript', 'postgres', 'owl']) assert.deepEqual(await members(engine, 'ClosedGarage'), ['RosasGarage'], `${engine}: nobody works there: closed`);
    await page.until('document.querySelector(".open-sign")?.dataset.sign === "closed"', 'the sign says CLOSED');
    assert.equal(await page.run('document.querySelector(".open-sign").firstChild.textContent'), 'CLOSED');
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'Sam', property: 'worksAt', object: 'RosasGarage' }] });
    await page.until('document.querySelector(".open-sign")?.dataset.sign === "open"', 'Sam back at work: OPEN again');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
