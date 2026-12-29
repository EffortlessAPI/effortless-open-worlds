// Whoever is a parent or a spouse is a Person (owner, 2026-12-19, looking at a world whose parents and spouses waited in the list of unknowns: "Parent of
// should be a subclass of person", and "same for spouse of"). The domain of is parent of and of is spouse of is Person, so the Domain and range rule
// concludes it, on every engine, and the street puts them in a house. A world saved before the platform said so is laid with it.
//
// Run: node --test testing/app/parents-and-spouses-are-people.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, committedHub, tempDir, startApp } from '../her-app/lib.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { Workspace } from '../../app/lib/workspace.mjs';
import { worldOf, change, are } from './world.mjs';
import { openPage } from './browser.mjs';

const LINKS = ['isParentOf', 'isSpouseOf'];
const fixture = () => JSON.parse(fs.readFileSync(path.join(PROJECT, 'testing', 'fixtures', 'full-world.json'), 'utf8'));
const laid = (world) => { const hub = path.join(tempDir('worlds-people-'), 'effortless-rulebook.json'); fs.copyFileSync(committedHub(), hub); layWorld({ hubPath: hub, world }); return new Workspace(hub); };

test('the platform says the subject of is parent of and of is spouse of is a Person, and so is a parent\'s child', () => {
  const ws = new Workspace(committedHub());
  for (const id of LINKS) assert.equal(ws.get('Properties', id).DomainClass, 'Person', `${id}: its domain`);
  // (owner, 2026-12-19, of Tiny Town, Otto parent of Clara parent of Tessa: Tessa, only ever a child, stayed unknown, and Clara, a parent too, had a house
  // of her own with nobody in it: "There is a parent/child - and they are in different houses." A child is a Person: the range of is parent of.)
  assert.equal(ws.get('Properties', 'isParentOf').RangeClass, 'Person', 'isParentOf: its range');
});

test('the street: a grandparent, a parent and a child stated with nothing else; the child is a person and lives with the parent', async () => {
  const app = await startApp({ engine: 'typescript', port: 43879 });
  const page = await openPage('http://127.0.0.1:43879/street/');
  try {
    await change(app, { op: 'join', label: 'Milo' }, { op: 'join', label: 'Maya' }, { op: 'join', label: 'Liam' });
    await change(app, { op: 'state', subject: 'Milo', property: 'isParentOf', object: 'Maya' }, { op: 'state', subject: 'Maya', property: 'isParentOf', object: 'Liam' });
    const t = await worldOf(app);
    for (const who of ['Milo', 'Maya', 'Liam']) assert.ok(are(t, 'Person').includes(who), `${who} is a Person`);
    await page.until(`window.street && ['Milo', 'Maya', 'Liam'].every((id) => street.plan().people.some((p) => p.id === id))`, 'all three on the street');
    assert.ok(await page.run(`street.layout().houses.some((h) => h.members.includes('Maya') && h.members.includes('Liam'))`), 'the child lives with the parent');
  } finally { await page.close(); app.stop(); }
});

test('a world saved before the platform said so is laid with it; a class the world\'s own row names stands', () => {
  const world = fixture();
  for (const id of LINKS) assert.equal(world.Properties.data.find((p) => p.PropertyId === id).DomainClass, null, `the tests' world was saved with no domain for ${id}`);
  const ws = laid(world);
  for (const id of LINKS) assert.equal(ws.get('Properties', id).DomainClass, 'Person', `${id}: the build's`);
  assert.equal(ws.get('Properties', 'attends').DomainClass, 'Student', 'what the world says stands where it says something');
  const own = fixture();
  own.Properties.data.find((p) => p.PropertyId === 'isSpouseOf').DomainClass = 'Student';
  assert.equal(laid(own).get('Properties', 'isSpouseOf').DomainClass, 'Student', 'a class the world\'s row names is the world\'s own say');
});

for (const engine of ['typescript', 'postgres']) {
  test(`${engine}: a newcomer who is a parent, and one who is a spouse, are concluded to be a Person by Domain and range`, async () => {
    const app = await startApp({ engine, port: engine === 'typescript' ? 43893 : 43894 });
    try {
      await change(app, { op: 'join', label: 'Milo' }, { op: 'join', label: 'Maya' });
      let t = await worldOf(app);
      assert.ok(!are(t, 'Person').includes('Milo') && !are(t, 'Person').includes('Maya'), 'nothing is said of them yet: not known to be anything');
      await change(app, { op: 'state', subject: 'Milo', property: 'isParentOf', object: 'Donny' });
      t = await worldOf(app);
      assert.ok(are(t, 'Person').includes('Milo'), 'a parent is a Person');
      assert.ok(!are(t, 'Person').includes('Maya'), 'and nobody else became one');
      const why = t.isA.find((m) => m.class === 'Person' && m.individual === 'Milo');
      assert.ok(why.concluded && !why.stated && why.rules.includes('domain'), 'concluded, by the Domain and range rule');
      await change(app, { op: 'state', subject: 'Maya', property: 'isSpouseOf', object: 'Milo' });
      assert.ok(are(await worldOf(app), 'Person').includes('Maya'), 'a spouse is a Person');
      await change(app, { op: 'rule', rule: 'domain', on: false });
      t = await worldOf(app);
      assert.ok(!are(t, 'Person').includes('Milo') && !are(t, 'Person').includes('Maya'), 'with the rule off nothing concludes it');
    } finally { app.stop(); }
  });
}

test('the street: a parent with nothing else said of them is in a house, not in the list of unknowns', async () => {
  const app = await startApp({ engine: 'typescript', port: 43895 });
  const page = await openPage('http://127.0.0.1:43895/street/');
  try {
    await change(app, { op: 'join', label: 'Milo' });
    await page.until(`window.street && street.plan()?.unknowns.some((x) => x.id === 'Milo')`, 'Milo among the unknowns');
    await change(app, { op: 'state', subject: 'Milo', property: 'isParentOf', object: 'Donny' });
    await page.until(`street.plan().people.some((p) => p.id === 'Milo') && !street.plan().unknowns.some((x) => x.id === 'Milo')`, 'Milo a person of the street');
    assert.ok(await page.run(`street.layout().houses.some((h) => h.members.includes('Milo'))`), 'in a house');
  } finally { await page.close(); app.stop(); }
});

// Owner, 2026-12-19, of Tiny Town (saved that morning, before is parent of had a domain, with is parent of kept and Domain and range off): Otto and Clara
// were stated parents and stayed unknown until every setting was ticked. "Domain and range needs to be turned on so that personhood can be inferred", and
// "Let's have domain and range having a dependency with parent of." Is parent of needs Domain and range (its domain is a class: the picks read it from the
// tables' rows, WorldTools.picks), and a world that is opened with a kind of fact on and a rule it needs off has the rule switched on as it opens: the same
// change ticking that kind of fact makes on the street. It is laid with the world, as the domain itself is (layworld.mjs).
test('a world opened with is parent of kept and Domain and range off has the rule switched on, and its parents are people', async () => {
  const PORT = 43888, TOKEN = 'the-front-says-this-to-the-copy-0002';
  const env = { RUN_AS: 'world', WORLD_TOKEN: TOKEN, WORLD_TICKET: 'the-browser-shows-this-ticket-0002', WORLD_FRONT_ORIGIN: 'http://localhost:43889' };
  const asFront = async (method, url, body) => {
    const r = await fetch(`http://localhost:${PORT}${url}`, { method, headers: { 'content-type': 'application/json', 'X-World-Token': TOKEN, 'X-ERB-Backend': 'typescript' }, body: body ? JSON.stringify(body) : undefined });
    const j = await r.json(); if (!r.ok) throw new Error(`${method} ${url}: ${j.error}`); return j;
  };
  const world = fixture();
  for (const r of world.Rules.data) r.IsEnabled = r.RuleId === 'disjoint' || r.RuleId === 'subclass';
  for (const p of world.Properties.data) p.IsOutOfOntology = p.PropertyId !== 'isParentOf';
  world.Statements.data = world.Statements.data.filter((s) => s.Property !== 'isA');      // nobody is stated to be anything: a parent is a Person only by the rule
  const app = await startApp({ engine: 'typescript', port: PORT, env });
  try {
    await asFront('POST', '/api/world', { world });
    const t = await asFront('GET', '/api/world');
    assert.equal(t.rules.find((r) => r.RuleId === 'domain').IsEnabled, true, 'Domain and range is on');
    const parents = [...new Set(t.links.filter((l) => l.property === 'isParentOf' && l.stated).map((l) => l.subject))];
    assert.ok(parents.length, 'the world states who is a parent');
    for (const p of parents) assert.ok(are(t, 'Person').includes(p), `${p}, a parent, is concluded a Person`);
    assert.equal(t.rules.find((r) => r.RuleId === 'inverse').IsEnabled, false, 'a rule nothing kept needs stays as the world said');
  } finally { app.stop(); }
});

test('a world that named the domain itself and switched Domain and range off is laid as it says; one that keeps no parent link needs no rule', () => {
  const own = fixture();
  for (const r of own.Rules.data) if (r.RuleId === 'domain') r.IsEnabled = false;
  // (2026-12-22: since 358c8b6, 2026-12-21, "is friend of between Persons", the build gives is friend of a domain and range too, and a world that kept it
  // and left its cells blank is laid with them, which switches Domain and range on: so a world that names the domain itself names it on every kind of
  // fact the build gives one that it keeps, the friend link with the parent and spouse links.)
  // (and is ancestor of, between Persons since 2026-12-25: its pick names Domain and range as a home's links do)
  for (const p of own.Properties.data) if ([...LINKS, 'isFriendOf', 'isAncestorOf'].includes(p.PropertyId)) { p.DomainClass = 'Person'; p.RangeClass = 'Person'; }
  assert.equal(laid(own).get('Rules', 'domain').IsEnabled, false, 'the world\'s own say');
  const none = fixture();
  for (const r of none.Rules.data) if (r.RuleId === 'domain') r.IsEnabled = false;
  for (const p of none.Properties.data) if ([...LINKS, 'isFriendOf', 'isAncestorOf'].includes(p.PropertyId)) p.IsOutOfOntology = true;      // (the friend link too: it has a domain since 358c8b6, so a world that kept it would need the rule; is ancestor of since 2026-12-25)
  assert.equal(laid(none).get('Rules', 'domain').IsEnabled, false, 'nothing kept needs it');
  const before = fixture();
  for (const r of before.Rules.data) if (r.RuleId === 'domain') r.IsEnabled = false;
  assert.equal(laid(before).get('Rules', 'domain').IsEnabled, true, 'saved before the domain: laid with the rule');
});
