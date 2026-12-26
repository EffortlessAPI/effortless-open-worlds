// Where people live is the world's, and the Street draws it (2026-12-25; owner: "I want whatever the RIGHT answer is"). Until this date the Street's
// plan.js worked out households itself (a union-find over spouses and parents, "a grandparent lives alone", a child of parents in two houses put in one
// "by chance" with Math.random()), numbered every house nobody gave an address (`Math.max(100, ...) + 1`), and street.js decided who may marry whom. Now a
// home is a House of the world with its number and street stated; whoever `lives at` it, as the world concludes (a stated home; the home a spouse states, for
// somebody who states none; each home a parent keeps house at, for a child who is nobody's parent), lives there; and the Street draws what the world says.
//
// Held here: the page's own reckoning is gone (the source); the households the Street draws are the world's livesAt on each of the three engines; changing
// the world's rule changes the street; no house number is drawn that the world does not state; a new home takes the world's next number; a candidate row a
// stated fact rules out (a house as somebody's parent) is no row, and comes back when that fact is taken back; and a world saved, or a file written, with
// addresses is read with homes.
//
//   node --test testing/app/street-homes-are-the-worlds.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, worldHub, tempDir, committedHub } from '../her-app/lib.mjs';
import { worldOf, change } from './world.mjs';
import { openPage } from './browser.mjs';
import { Workspace } from '../../app/lib/workspace.mjs';
import { syncCandidates } from '../../app/lib/candidates.mjs';
import { upgraded } from '../../app/lib/upgrades.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';

const { plan } = (() => { const module = { exports: {} }; new Function('module', fs.readFileSync(path.join(PROJECT, 'app/public/street/plan.js'), 'utf8'))(module); return module.exports; })();
const source = (file) => fs.readFileSync(path.join(PROJECT, 'app/public/street', file), 'utf8');
const bindingsOf = async (app) => (await app.api('GET', '/api/visualizers/Street')).widgets;
// The tests' world: Otto at 101 Main St; Martin, Clara, Donny and Tessa at 102; Dax at 103 (each states their home).
const HOMES = { Home101MainSt: ['Otto'], Home102MainSt: ['Clara', 'Donny', 'Martin', 'Tessa'], Home103MainSt: ['Dax'] };
const drawnHomes = (p) => Object.fromEntries(p.households.map((h) => [h.house, [...h.members].sort()]));
// What the world says: each person's homes (lives at, stated or concluded), in the world's order of individuals.
const livesAt = (view) => {
  const order = new Map(view.individuals.map((i, n) => [i.id, n])), out = {};
  for (const l of view.links.filter((x) => x.property === 'livesAt').sort((a, b) => order.get(a.object) - order.get(b.object))) (out[l.subject] ||= []).push(l.object);
  return out;
};

test('the Street works out no household, no house number and no marriage of its own (the source)', () => {
  const p = source('plan.js'), s = source('street.js'), d = source('widgets/dwelling.js'), lane = source('widgets/lane.js');
  assert.ok(!/const find = \(id\)|group\.set\(|join\(id, /.test(p), 'plan.js joins nobody into a household (no union-find)');
  assert.ok(!/Math\.max\(100/.test(p) && !/Main St`/.test(p), 'plan.js numbers no house');
  assert.ok(!/by chance|a grandparent lives alone|has a family of their own/.test(p), 'plan.js gives no reason of its own in words');
  assert.ok(!/Math\.random/.test(d) && !/Math\.random/.test(s), 'nobody is put in a house at random');
  assert.ok(!/canMarry|partnerAt/.test(s), 'street.js does not decide who may marry whom');
  assert.ok(!/replace\(\/\^\\s\*\\d\+/.test(lane), 'lane.js parses no street out of an address');
});

test('the households the Street draws are the world\'s lives at, on each engine, and they agree', async () => {
  for (const [engine, port] of [['typescript', 44601], ['postgres', 44602], ['owl', 44603]]) {
    const app = await startApp({ engine, port });
    try {
      const view = await worldOf(app), p = plan(view, { bindings: await bindingsOf(app) });
      assert.deepEqual(drawnHomes(p), HOMES, `${engine}: the houses and who lives in each`);
      const said = livesAt(view);
      for (const h of p.households) for (const m of h.members) assert.equal(said[m][0], h.house, `${engine}: ${m} is drawn at the first home the world says`);
      assert.deepEqual(p.households.map((h) => h.address), ['101 Main St', '102 Main St', '103 Main St'], `${engine}: each plate is the number and street the house states`);
      assert.deepEqual(p.nowhere, [], `${engine}: nobody lives nowhere`);
    } finally { app.stop(); }
  }
});

test('changing the world\'s rule changes the street: a spouse with no home stated lives at their spouse\'s, and not once the rule is off', async () => {
  const app = await startApp({ engine: 'typescript', port: 44604 });
  try {
    const bindings = await bindingsOf(app);
    await change(app, { op: 'unstate', subject: 'Clara', property: 'hasHome', object: 'Home102MainSt' });
    let view = await worldOf(app), p = plan(view, { bindings });
    assert.deepEqual(drawnHomes(p).Home102MainSt, ['Clara', 'Donny', 'Martin', 'Tessa'], 'Clara still lives at 102: the world concludes it from her spouse');
    assert.ok(!view.links.some((l) => l.subject === 'Clara' && l.property === 'hasHome'), 'her home is stated no more');
    assert.deepEqual(p.homeFacts.Clara.at.map((a) => [a.house, a.stated]), [['Home102MainSt', false]], 'it is worked out, and the street says so');
    assert.deepEqual(p.homeFacts.Martin.at.map((a) => [a.house, a.stated]), [['Home102MainSt', true]], 'his is his home, as stated');
    assert.deepEqual(p.homeFacts.Clara.at[0].by.map((b) => b.property).sort(), ['keepsHouseAt', 'spouseHome'], 'the plan carries the facts that put her there, as the world says: she lives at her spouse\'s home');
    await change(app, { op: 'rule', rule: 'chain', on: false });
    view = await worldOf(app); p = plan(view, { bindings });
    assert.ok(p.nowhere.includes('Clara'), `with the Property chain rule off nothing says where Clara lives: she stands on the empty lot (${JSON.stringify(drawnHomes(p))})`);
    assert.ok(!drawnHomes(p).Home102MainSt.includes('Clara'), 'and the house no longer has her');
  } finally { app.stop(); }
});

test('no house number is drawn that the world does not state, and a new home takes the world\'s next number', async () => {
  const app = await startApp({ engine: 'typescript', port: 44605 });
  try {
    const bindings = await bindingsOf(app);
    await change(app, { op: 'join', label: 'Wren' }, { op: 'state', subject: 'Wren', property: 'isA', object: 'Person' });
    let view = await worldOf(app), p = plan(view, { bindings });
    assert.deepEqual(p.nowhere, ['Wren'], 'a newcomer nobody says the home of lives nowhere the world says: no house of their own is made up');
    const stated = (house) => ['houseNumber', 'onStreet'].map((prop) => view.values.find((v) => v.individual === house && v.property === prop)?.value).filter((v) => v != null).join(' ');
    for (const h of p.households) assert.equal(h.address, stated(h.house), `the plate of ${h.house} is what the world states of it`);
    await change(app, { op: 'home', of: 'Wren', street: 'Main St' });
    view = await worldOf(app); p = plan(view, { bindings });
    const hers = p.households.find((h) => h.members.includes('Wren'));
    assert.ok(hers, 'Wren has a home now');
    assert.equal(hers.address, '104 Main St', 'with the number the world works out next (the highest is 103)');
    assert.equal(view.values.find((v) => v.individual === hers.house && v.property === 'houseNumber')?.value, 104, 'stated of the house');
  } finally { app.stop(); }
});

test('the Street draws the world\'s homes, their plates and the empty lot (a real browser)', async () => {
  const app = await startApp({ engine: 'typescript', port: 44606 });
  let page;
  try {
    page = await openPage('http://127.0.0.1:44606/street/?backend=typescript');
    await page.until(`document.querySelectorAll('.house').length === 3 && !!document.querySelector('.lot')`, 'three houses and the lot');
    const plates = await page.run(`[...document.querySelectorAll('.house text.address')].map((t) => t.textContent)`);
    assert.deepEqual(plates, ['101 Main St', '102 Main St', '103 Main St']);
  } finally { await page?.close(); app.stop(); }
});

test('a candidate a stated fact rules out is no row, and comes back when that fact is taken back', () => {
  const dir = tempDir('homes-candidates-'), hub = path.join(dir, 'effortless-rulebook.json');
  fs.copyFileSync(worldHub(), hub);
  const ws = new Workspace(hub), next = () => Math.max(0, ...ws.rows('Statements').map((r) => r.SortOrder)) + 1;
  syncCandidates(ws, next());
  const row = (id) => ws.get('Statements', id);
  assert.ok(row('Martin|isParentOf|Donny'), 'a person to person candidate is a row');
  assert.ok(!row('Home101MainSt|isParentOf|Otto') && !row('Otto|isParentOf|Home101MainSt'), 'a house is nobody\'s parent: no row (House is disjoint with Person)');
  assert.ok(!row('Home101MainSt|isA|Person'), 'and is no Person');
  assert.ok(row('Otto|livesAt|Home101MainSt'), 'a person living at a house is a row');
  ws.patch('Statements', 'Home101MainSt|isA|House', { IsStated: false });
  syncCandidates(ws, next());
  assert.ok(row('Home101MainSt|isParentOf|Otto'), 'with the House fact taken back, nothing rules it out: the row is back');
  ws.patch('Statements', 'Home101MainSt|isA|House', { IsStated: true });
  syncCandidates(ws, next());
  assert.ok(!row('Home101MainSt|isParentOf|Otto'), 'stated again, it goes again');
});

// Which candidate rows there are depends on what is stated, so every change leaves them level with the facts, whatever made it (core/state.mjs write).
// Until 2026-12-25 Start blank kept the rows the seed's stated houses had ruled out, and an OWL file taken straight back in made 2,800 of them (lap.test.mjs);
// and a house said to be somebody's ancestor (so a Person, by the range) was no contradiction in the step-by-step form, which checked two disjoint kinds of
// link but not two disjoint classes (owl-reasoner.test.mjs's random walk: HermiT inconsistent, here consistent).
test('the candidate rows follow what is stated after any change, and two disjoint classes of one thing are a contradiction', async () => {
  const hub = path.join(tempDir('homes-level-'), 'effortless-rulebook.json');
  fs.copyFileSync(worldHub(), hub);
  const app = await startApp({ engine: 'typescript', port: 44606, env: { RULEBOOK_PATH: hub } });
  try {
    const rows = async () => new Set((await app.api('GET', '/api/world-admin/tables/Statements')).rows.map((r) => r.StatementId));
    assert.ok(!(await rows()).has('Home101MainSt|isParentOf|Otto'), 'a stated house is nobody\'s parent: no row');
    await app.api('POST', '/api/scenarios/blank/run');
    assert.ok((await rows()).has('Home101MainSt|isParentOf|Otto'), 'with nothing stated, nothing rules it out: the row is there after Start blank');
    const ttl = await (await fetch('http://127.0.0.1:44606/api/owl/ontology.ttl?view=1')).text();
    const before = (await app.api('GET', '/api/world-admin/changes')).unsavedTotal;
    await fetch('http://127.0.0.1:44606/api/owl/import', { method: 'POST', headers: { 'content-type': 'text/turtle' }, body: ttl });
    assert.equal((await app.api('GET', '/api/world-admin/changes')).unsavedTotal, before, 'the OWL file taken straight back in changes nothing');
    await change(app, { op: 'rule', rule: 'domain', on: true }, { op: 'rule', rule: 'disjoint', on: true },
      { op: 'state', subject: 'Home103MainSt', property: 'isA', object: 'House' });
    assert.ok(!(await rows()).has('Otto|isAncestorOf|Home103MainSt'), 'the house stated again: nobody\'s descendant is a row');
    await change(app, { op: 'state', subject: 'Otto', property: 'isAncestorOf', object: 'Home103MainSt' });
    assert.ok((await rows()).has('Home103MainSt|isA|Person'), 'said anyway: the row the range concludes is there, for the check to find');
    const checks = (await app.api('GET', '/api/world-admin/tables/DisjointChecks?computed=1')).rows.filter((r) => r.ViolationUnit === 1);
    assert.deepEqual(checks.map((r) => r.DisjointCheckId), ['Home103MainSt|isA|House~Person'], 'a house that is somebody\'s descendant is a Person by the range: House and Person, which are disjoint');
    assert.match(checks[0].AlarmText, /103 Main St is recorded as both House and Person, which are disjoint/);
  } finally { app.stop(); }
});

test('a world saved with addresses, and a world file written with them, are read with homes', () => {
  const rows = {
    Things: [{ ThingId: 'Ann', Label: 'Ann', Kind: 'individual', SortOrder: 1 }, { ThingId: 'Bo', Label: 'Bo', Kind: 'individual', SortOrder: 2 }],
    Statements: [
      { StatementId: 'Ann|hasAddress|12 Elm St', Graph: 'world', Subject: 'Ann', Property: 'hasAddress', ObjectThing: null, ObjectValue: '12 Elm St', IsListed: true, IsBuiltIn: false, IsDetail: false, IsStated: true, ActivationSeq: 3, SortOrder: 3 },
      { StatementId: 'Bo|hasAddress|12  elm st', Graph: 'world', Subject: 'Bo', Property: 'hasAddress', ObjectThing: null, ObjectValue: '12  elm st', IsListed: true, IsBuiltIn: false, IsDetail: false, IsStated: true, ActivationSeq: 4, SortOrder: 4 },
    ],
    Properties: [{ PropertyId: 'hasAddress', Label: 'has address' }, { PropertyId: 'livesAt', Label: 'lives at', IsOutOfOntology: true }],
  };
  const up = upgraded(rows);
  const said = up.Statements.filter((s) => s.IsStated).map((s) => `${s.Subject} ${s.Property} ${s.ObjectThing ?? s.ObjectValue}`).sort();
  assert.deepEqual(said, ['Ann hasHome Home12ElmSt', 'Bo hasHome Home12ElmSt', 'Home12ElmSt houseNumber 12', 'Home12ElmSt isA House', 'Home12ElmSt onStreet Elm St'], 'one home for the same words, whatever their case and spacing');
  assert.ok(up.Things.some((t) => t.ThingId === 'Home12ElmSt' && t.Kind === 'individual'), 'the home is an individual');
  assert.ok(!up.Properties.some((p) => p.PropertyId === 'hasAddress'), 'has address is gone');
  assert.equal(up.Properties.find((p) => p.PropertyId === 'livesAt').IsOutOfOntology, false, 'and lives at is in the world');

  const file = { format: 'effortless-world/1', id: 'old-file', name: 'An old file', individuals: [{ id: 'Ann', label: 'Ann' }], facts: [['Ann', 'isA', 'Person'], ['Ann', 'hasAddress', '7 Oak Rd']] };
  const laid = worldRows(JSON.stringify(file), committedHub());
  const stated = laid.Statements.filter((s) => s.IsStated).map((s) => `${s.Subject} ${s.Property} ${s.ObjectThing ?? s.ObjectValue}`);
  assert.ok(stated.includes('Ann hasHome Home7OakRd') && stated.includes('Home7OakRd houseNumber 7') && stated.includes('Home7OakRd onStreet Oak Rd'), `the file's address is a home (${stated.join('; ')})`);
});
