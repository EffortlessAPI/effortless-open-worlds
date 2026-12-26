// The street's widgets take WHICH words they draw from the platform's catalog (worlds/administration.world.json), never from code (2026-12-19). Held here:
// the street's code names no term of the world; the catalog gives each widget its bindings; the planner follows the bindings it is handed (Gathering bound to
// another property makes classmates play at the park); a widget whose required term the world lacks draws nothing.
// Run: node --test testing/app/street-bindings.test.mjs   (the first test and the second need no app; the third starts one on 43981)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp } from '../her-app/lib.mjs';
import { widgetBindings, visualizers } from '../../app/lib/catalog.mjs';

const STREET = path.join(PROJECT, 'app/public/street');
const catalogFile = () => JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds/administration.world.json'), 'utf8'));
const planWith = (() => { const module = { exports: {} }; new Function('module', fs.readFileSync(path.join(STREET, 'plan.js'), 'utf8'))(module); return module.exports.plan; })();
const NS = 'https://effortlessapi.github.io/effortless-open-worlds/ns/towns#';

test('plan.js and the widgets name no term of the world as a string', () => {
  const bindings = widgetBindings(catalogFile());
  const terms = new Set(Object.values(bindings).flatMap((b) => Object.values(b.roles)));
  assert.ok(terms.size >= 17, `the catalog binds ${terms.size} terms`);
  const files = [path.join(STREET, 'plan.js'), path.join(STREET, 'street.js'), ...fs.readdirSync(path.join(STREET, 'widgets')).filter((f) => f.endsWith('.js')).map((f) => path.join(STREET, 'widgets', f))];
  const found = [];
  for (const file of files) fs.readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    // A comment says words; only code is held to this. Nor is a widget's own id, where the code asks the catalog for that widget's role
    // (term('Ride', 'bigStudent') names the Street's Ride widget, not a class Ride a world may have).
    const code = line.replace(/^\s*\/\/.*$/, '').replace(/\s\/\/\s.*$/, '').replace(/\bterm\((['"])\w+\1/g, 'term(');
    for (const term of terms) if (new RegExp(`(['"\`])${term}\\1`).test(code)) found.push(`${path.basename(file)}:${i + 1} ${term}`);
  });
  assert.deepEqual(found, [], 'a term of the world is the catalog\'s to name');
});

test('the catalog gives each widget its terms and its roles, and refuses a binding it cannot read', () => {
  const file = catalogFile();
  const b = widgetBindings(file);
  assert.deepEqual(b.Gathering.requires, ['isFriendOf']);
  assert.equal(b.Gathering.roles.friend, 'isFriendOf');
  assert.equal(b.Gathering.iris.isFriendOf, `${NS}isFriendOf`);
  assert.equal(b.Dwelling.roles.partner, 'isSpouseOf');
  assert.equal(b.Dwelling.roles.parent, 'isParentOf');
  assert.deepEqual([b.Dwelling.roles.home, b.Dwelling.roles.lives, b.Dwelling.roles.stated, b.Dwelling.roles.number, b.Dwelling.roles.street],
    ['House', 'livesAt', 'hasHome', 'houseNumber', 'onStreet'], 'where people live is the world\'s homes (2026-12-25)');
  assert.ok(!('follows' in b.Dwelling.roles), 'nobody is followed home: the rules link a person to a house (lives at their spouse\'s home), and the street reads those links');
  assert.equal(b.DailyTrip.roles.teacher, 'teachesAt');
  assert.equal(b.Act.roles.juggler, 'Juggles', 'a juggler is the world\'s class');
  for (const [id, w] of Object.entries(b)) for (const t of w.requires) assert.ok(w.iris[t], `${id} requires ${t}`);
  const street = visualizers(null, null, { file }).find((v) => v.id === 'Street');
  assert.deepEqual(Object.keys(street.widgets).sort(), [...street.implements].sort(), 'each widget the street implements, with its bindings');
  // a modified catalog: Gathering reads isClassmateOf
  const other = structuredClone(file);
  other.facts = other.facts.filter((f) => !(f[0] === 'Gathering' && ['requiresTerm', 'binds'].includes(f[1]))).concat([['Gathering', 'requiresTerm', `${NS}isClassmateOf`], ['Gathering', 'binds', 'friend=isClassmateOf']]);
  assert.equal(visualizers(null, null, { file: other }).find((v) => v.id === 'Street').widgets.Gathering.roles.friend, 'isClassmateOf');
  // a role naming a term the widget does not state, and a binding that is not role=Term
  const strange = structuredClone(file); strange.facts.push(['Gathering', 'binds', 'mate=isNobodyOf']);
  assert.throws(() => widgetBindings(strange), /neither requires nor supports/);
  const garbled = structuredClone(file); garbled.facts.push(['Gathering', 'binds', 'mate']);
  assert.throws(() => widgetBindings(garbled), /role=Term/);
});

// a world as it answers: Otto, Martin and Clara are people; Otto and Martin are classmates (one way each), Otto and Clara friends
function view({ withClassmate = true } = {}) {
  const person = (id) => ({ id, label: id, image: null });
  const ids = ['Otto', 'Martin', 'Clara'];
  const link = (property, subject, object) => ({ property, subject, object, stated: true });
  const properties = ['isFriendOf', 'isParentOf', 'isSpouseOf', 'attends', 'teachesAt', 'hasHome', 'livesAt', 'houseNumber', 'onStreet', 'isSiblingOf', 'isJuggler', 'hasFavoriteColor', 'hasGradeLevel', ...(withClassmate ? ['isClassmateOf'] : [])];
  return { individuals: ids.map(person), classes: ['Person', 'Student', 'School', 'Building'].map((id) => ({ id })), properties: properties.map((PropertyId) => ({ PropertyId })),
    definitions: [{ ClassDefinitionId: 'BigSchool' }, { ClassDefinitionId: 'BigSchoolStudent' }, { ClassDefinitionId: 'EmptyBuilding' }],
    links: [link('isFriendOf', 'Otto', 'Clara'), link('isFriendOf', 'Clara', 'Otto'), ...(withClassmate ? [link('isClassmateOf', 'Otto', 'Martin'), link('isClassmateOf', 'Martin', 'Otto')] : [])],
    isA: ids.map((individual) => ({ class: 'Person', individual })), values: [], world: {} };
}

test('the planner follows the bindings it is handed: friends play at the park, or, with Gathering bound to another property, classmates do', () => {
  const file = catalogFile();
  const friends = (bindings, v = view()) => { const p = planWith(v, { bindings }); return Object.fromEntries(Object.entries(p.friends).filter(([, l]) => l.length)); };
  assert.deepEqual(friends(widgetBindings(file)), { Otto: ['Clara'], Clara: ['Otto'] });
  const other = structuredClone(file);
  other.facts = other.facts.filter((f) => !(f[0] === 'Gathering' && ['requiresTerm', 'binds'].includes(f[1]))).concat([['Gathering', 'requiresTerm', `${NS}isClassmateOf`], ['Gathering', 'binds', 'friend=isClassmateOf']]);
  assert.deepEqual(friends(widgetBindings(other)), { Otto: ['Martin'], Martin: ['Otto'] }, 'classmates play at the park; the friends no longer do');
  // a world without the property the widget requires: it draws nothing, and says so
  const none = planWith(view({ withClassmate: false }), { bindings: widgetBindings(other) });
  assert.deepEqual(Object.values(none.friends).flat(), []);
  assert.ok(none.inactive.includes('Gathering'));
  assert.equal(none.people.length, 3, 'the rest of the street is drawn');
  // a world without Person: nobody is a person, everybody is listed as unknown
  const noPerson = view(); noPerson.classes = noPerson.classes.filter((c) => c.id !== 'Person');
  const p = planWith(noPerson, { bindings: widgetBindings(file) });
  assert.ok(p.inactive.includes('Dwelling'));
  assert.deepEqual([p.households.length, p.unknowns.length], [0, 3]);
  assert.throws(() => planWith(view(), {}), /bindings/);
});

test('the app serves one visualizer with its widgets and their bindings', { timeout: 120000 }, async () => {
  const app = await startApp({ port: 43981 });
  try {
    const street = await app.api('GET', '/api/visualizers/Street');
    assert.equal(street.id, 'Street');
    assert.equal(street.widgets.Gathering.roles.friend, 'isFriendOf');
    assert.deepEqual(street.widgets.Dwelling.requires, ['Person']);
  } finally { app.stop(); }
});
