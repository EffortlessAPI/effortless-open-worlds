// Whoever is a parent or a spouse is a Person (owner, 2026-12-19, looking at a town whose parents and spouses waited in the list of unknowns: "Parent of
// should be a subclass of person", and "same for spouse of"). The domain of is parent of and of is spouse of is Person, so the Domain and range rule
// concludes it, on every engine, and the street puts them in a house. A town saved before the platform said so is laid with it.
//
// Run: node --test testing/app/parents-and-spouses-are-people.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, committedHub, tempDir, startApp } from '../her-app/lib.mjs';
import { layTown } from '../../app/lib/laytown.mjs';
import { Workspace } from '../../app/lib/workspace.mjs';
import { townOf, change, are } from './town.mjs';
import { openPage } from './browser.mjs';

const LINKS = ['isParentOf', 'isSpouseOf'];
const fixture = () => JSON.parse(fs.readFileSync(path.join(PROJECT, 'testing', 'fixtures', 'full-town.json'), 'utf8'));
const laid = (town) => { const hub = path.join(tempDir('towns-people-'), 'effortless-rulebook.json'); fs.copyFileSync(committedHub(), hub); layTown({ hubPath: hub, town }); return new Workspace(hub); };

test('the platform says the subject of is parent of and of is spouse of is a Person', () => {
  const ws = new Workspace(committedHub());
  for (const id of LINKS) assert.equal(ws.get('Properties', id).DomainClass, 'Person', `${id}: its domain`);
});

test('a town saved before the platform said so is laid with it; a class the town\'s own row names stands', () => {
  const town = fixture();
  for (const id of LINKS) assert.equal(town.Properties.data.find((p) => p.PropertyId === id).DomainClass, null, `the tests' town was saved with no domain for ${id}`);
  const ws = laid(town);
  for (const id of LINKS) assert.equal(ws.get('Properties', id).DomainClass, 'Person', `${id}: the build's`);
  assert.equal(ws.get('Properties', 'attends').DomainClass, 'Student', 'what the town says stands where it says something');
  const own = fixture();
  own.Properties.data.find((p) => p.PropertyId === 'isSpouseOf').DomainClass = 'Student';
  assert.equal(laid(own).get('Properties', 'isSpouseOf').DomainClass, 'Student', 'a class the town\'s row names is the town\'s own say');
});

for (const engine of ['typescript', 'postgres']) {
  test(`${engine}: a newcomer who is a parent, and one who is a spouse, are concluded to be a Person by Domain and range`, async () => {
    const app = await startApp({ engine, port: engine === 'typescript' ? 43893 : 43894 });
    try {
      await change(app, { op: 'join', label: 'Milo' }, { op: 'join', label: 'Maya' });
      let t = await townOf(app);
      assert.ok(!are(t, 'Person').includes('Milo') && !are(t, 'Person').includes('Maya'), 'nothing is said of them yet: not known to be anything');
      await change(app, { op: 'state', subject: 'Milo', property: 'isParentOf', object: 'Donny' });
      t = await townOf(app);
      assert.ok(are(t, 'Person').includes('Milo'), 'a parent is a Person');
      assert.ok(!are(t, 'Person').includes('Maya'), 'and nobody else became one');
      const why = t.isA.find((m) => m.class === 'Person' && m.individual === 'Milo');
      assert.ok(why.concluded && !why.stated && why.rules.includes('domain'), 'concluded, by the Domain and range rule');
      await change(app, { op: 'state', subject: 'Maya', property: 'isSpouseOf', object: 'Milo' });
      assert.ok(are(await townOf(app), 'Person').includes('Maya'), 'a spouse is a Person');
      await change(app, { op: 'rule', rule: 'domain', on: false });
      t = await townOf(app);
      assert.ok(!are(t, 'Person').includes('Milo') && !are(t, 'Person').includes('Maya'), 'with the rule off nothing concludes it');
    } finally { app.stop(); }
  });
}

test('the street: a parent with nothing else said of them is in a house, not in the list of unknowns', async () => {
  const app = await startApp({ engine: 'typescript', port: 43895 });
  const page = await openPage('http://127.0.0.1:43895/v2/street/');
  try {
    await change(app, { op: 'join', label: 'Milo' });
    await page.until(`window.street && street.plan()?.unknowns.some((x) => x.id === 'Milo')`, 'Milo among the unknowns');
    await change(app, { op: 'state', subject: 'Milo', property: 'isParentOf', object: 'Donny' });
    await page.until(`street.plan().people.some((p) => p.id === 'Milo') && !street.plan().unknowns.some((x) => x.id === 'Milo')`, 'Milo a person of the street');
    assert.ok(await page.run(`street.layout().houses.some((h) => h.members.includes('Milo'))`), 'in a house');
  } finally { await page.close(); app.stop(); }
});
