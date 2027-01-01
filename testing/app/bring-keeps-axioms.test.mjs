// A session filming a world built by hand (2027-01-01): hasHome, livesAt, keepsHouseAt, spouseHome and House were taken into a world from scratch, Bob was given a
// home, and the School view kept everybody under "Not known". The Town's taxonomy says that a home somebody has is a house they keep, and that a house somebody
// keeps is where they live; of those axioms only the chain of spouseHome had come. Each term was cut out of its source alone, with the axioms that its own cut
// held every term of, so an axiom between two terms brought side by side was in neither cut.
//
// The rule: an axiom between kinds of fact comes when all the terms it names are in the world after the change, those brought now and those there already, whichever
// came first; and it never comes while one of them is not there.
// Run: node --test testing/app/bring-keeps-axioms.test.mjs        (ports 45050-45055)
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { startApp, PROJECT, committedHub } from '../her-app/lib.mjs';
import { builtInWorlds, axiomId } from '../../app/lib/worldfile.mjs';
import { Workspace } from '../../app/lib/workspace.mjs';
import { visualizers } from '../../app/lib/catalog.mjs';
import { termsOf, termSources } from '../../app/lib/terms.mjs';
import { worldOf, change, linksOf, hubOf, onEveryEngine } from './world.mjs';

const WORLDS = path.join(PROJECT, 'worlds');
const fromScratch = (port, options = {}) => startApp({ port, env: { RULEBOOK_PATH: hubOf('from-scratch') }, ...options });
const axiomsOf = (t) => t.axioms.map((a) => a.id).sort();
const idOf = (t, label) => t.individuals.find((i) => i.label === label).id;
const HOMES = ['chain:spouseHome', 'subproperty:hasHome~keepsHouseAt', 'subproperty:keepsHouseAt~livesAt', 'subproperty:spouseHome~keepsHouseAt'];

// Bob is Rita's spouse and has a home: who lives there, as each engine concludes it. (every engine is asked before anything is held, so a red run names each)
async function bobAndRitaLiveThere(app, port) {
  await change(app, { op: 'join', label: 'Bob' }, { op: 'join', label: 'Rita' }, { op: 'join', label: 'Rose Cottage' });
  const t = await worldOf(app), bob = idOf(t, 'Bob'), rita = idOf(t, 'Rita'), cottage = idOf(t, 'Rose Cottage');
  await change(app, { op: 'state', subject: cottage, property: 'isA', objectNamed: 'House' }, { op: 'state', subject: bob, property: 'isSpouseOf', object: rita }, { op: 'state', subject: bob, property: 'hasHome', object: cottage });
  const said = {}, want = [`${bob}>${cottage}`, `${rita}>${cottage}`].sort().join(', ');
  await onEveryEngine(port, (w, engine) => { said[engine] = linksOf(w, 'livesAt').join(', ') || 'nobody'; });
  assert.deepEqual(said, { typescript: want, postgres: want, owl: want }, 'Bob lives in the home he has, and Rita in her spouse\'s');
}

test('terms brought together come with the axioms between them, on each engine, and one Undo takes them back', { timeout: 10 * 60 * 1000 }, async (t) => {
  const app = await fromScratch(45050);
  try {
    await change(app, { op: 'view', id: 'Street', on: true });
    const before = await worldOf(app);
    const TERMS = ['hasHome', 'livesAt', 'keepsHouseAt', 'spouseHome', 'House'];
    await change(app, { op: 'bring', terms: TERMS });
    await app.api('POST', '/api/edits/undo');
    const back = await worldOf(app);
    for (const part of ['axioms', 'properties', 'classes', 'definitions', 'rules']) assert.deepEqual(back[part], before[part], `one Undo takes the whole set back: ${part}`);
    await change(app, { op: 'bring', terms: TERMS });
    await t.test('the axioms', async () => assert.deepEqual(axiomsOf(await worldOf(app)), HOMES));
    await t.test('who lives where', () => bobAndRitaLiveThere(app, 45050));
  } finally { app.stop(); }
});

test('the same when the terms are brought in two changes, the other way round', { timeout: 10 * 60 * 1000 }, async (t) => {
  const app = await fromScratch(45051);
  try {
    await change(app, { op: 'view', id: 'Street', on: true });
    await change(app, { op: 'bring', terms: ['House', 'livesAt', 'keepsHouseAt'] });
    assert.ok((await worldOf(app)).axioms.every((a) => ![a.property, a.first, a.second].some((p) => ['hasHome', 'spouseHome'].includes(p))), 'no axiom of a term that is not there yet');
    await change(app, { op: 'bring', terms: ['spouseHome', 'hasHome'] });
    await t.test('the axioms', async () => assert.deepEqual(axiomsOf(await worldOf(app)), HOMES));
    await t.test('who lives where', () => bobAndRitaLiveThere(app, 45051));
  } finally { app.stop(); }
});

test('an axiom waits for the last term it names, whichever comes last; one a person took back stays back', { timeout: 5 * 60 * 1000 }, async () => {
  const app = await fromScratch(45052, { engine: 'typescript' });
  const APART = 'disjoint:isParentOf~isSpouseOf';
  try {
    await change(app, { op: 'view', id: 'Street', on: true });
    for (const [first, last] of [['isParentOf', 'isSpouseOf'], ['isSpouseOf', 'isParentOf']]) {
      await change(app, { op: 'bring', terms: [first] });
      const t = await worldOf(app), held = new Set(t.properties.map((p) => p.PropertyId));
      assert.ok(!held.has(last), `${first} comes without ${last}`);
      for (const a of t.axioms) for (const p of [a.property, a.first, a.second]) assert.ok(p == null || held.has(p), `${a.id} names ${p}, which the world does not have`);
      await change(app, { op: 'bring', terms: [last] });
      assert.ok(axiomsOf(await worldOf(app)).includes(APART), `${first}, then ${last}: nobody is the spouse of their own child`);
      if (last === 'isSpouseOf') for (const _ of [1, 2]) await app.api('POST', '/api/edits/undo');
    }
    // (the Pizzeria's toppings are defined by a world that knows no ingredients, and its ingredients by one that says a topping is one: the same either way round)
    await change(app, { op: 'view', id: 'Pizzeria', on: true });
    for (const order of [['hasTopping', 'hasIngredient'], ['hasIngredient', 'hasTopping']]) {
      for (const term of order) await change(app, { op: 'bring', terms: [term] });
      assert.ok(axiomsOf(await worldOf(app)).includes('subproperty:hasTopping~hasIngredient'), `${order.join(', then ')}: a topping is an ingredient`);
      for (const _ of order) await app.api('POST', '/api/edits/undo');
    }
    // what a person took back is not said again because something else is brought
    await change(app, { op: 'axiom', kind: 'disjoint', property: 'isParentOf', first: 'isSpouseOf', on: false });
    await change(app, { op: 'bring', terms: ['hasFavoriteColor'] });
    assert.ok(!axiomsOf(await worldOf(app)).includes(APART), 'a favourite colour says nothing of parents and spouses');
  } finally { app.stop(); }
});

// What a ticked term needs: the School view draws who is in a house from livesAt, and a home somebody has is read there through the house they keep.
test('a kind of fact brings the broader kind its view draws it by', { timeout: 5 * 60 * 1000 }, async () => {
  const app = await fromScratch(45053, { engine: 'typescript' });
  try {
    await change(app, { op: 'view', id: 'Street', on: true });
    const term = (await app.api('GET', '/api/world/terms?view=Street')).views.find((v) => v.id === 'Street').terms.find((t) => t.id === 'hasHome');
    assert.deepEqual(term.brings.map((b) => b.id).filter((id) => ['keepsHouseAt', 'livesAt'].includes(id)).sort(), ['keepsHouseAt', 'livesAt'], 'and the list says so before it is brought');
    await change(app, { op: 'bring', terms: ['hasHome'] });
    await change(app, { op: 'join', label: 'Bob' }, { op: 'join', label: 'Rose Cottage' });
    let t = await worldOf(app);
    await change(app, { op: 'state', subject: idOf(t, 'Bob'), property: 'hasHome', object: idOf(t, 'Rose Cottage') });
    t = await worldOf(app);
    assert.deepEqual(linksOf(t, 'livesAt'), [`${idOf(t, 'Bob')}>${idOf(t, 'Rose Cottage')}`]);
  } finally { app.stop(); }
});

test('two classes that share no member say so whichever comes last, and a class comes with what it is a kind of', { timeout: 5 * 60 * 1000 }, async () => {
  const ws = new Workspace(committedHub()), views = visualizers(ws, WORLDS), sources = termSources(builtInWorlds(ws, WORLDS));
  // (the first two classes the Pizzeria draws that a world made for it says are apart, and neither a kind of the other)
  const drawn = new Set(termsOf(views.find((v) => v.id === 'Pizzeria')).map((t) => t.id));
  const pair = sources.filter((s) => s.views.includes('Pizzeria')).flatMap((s) => [...s.classes.values()].flatMap(({ row: c }) => (c.disjointWith ?? []).map((d) => [c.id, d]))).find((p) => p.every((id) => drawn.has(id)));
  assert.ok(pair, 'the Pizzeria draws two classes that share no member');
  const app = await fromScratch(45054, { engine: 'typescript' });
  const apart = (t, a, b) => { const of = (x) => t.classes.find((c) => c.id === x).disjointWith ?? []; return of(a).includes(b) || of(b).includes(a); };
  try {
    await change(app, { op: 'view', id: 'Pizzeria', on: true });
    for (const [first, last] of [pair, [...pair].reverse()]) {
      await change(app, { op: 'bring', terms: [first] });
      await change(app, { op: 'bring', terms: [last] });
      const t = await worldOf(app), ids = new Set(t.classes.map((c) => c.id));
      assert.ok(apart(t, first, last), `${first}, then ${last}: apart`);
      for (const c of t.classes) for (const o of [c.subClassOf, ...(c.disjointWith ?? [])]) assert.ok(o == null || ids.has(o), `${c.id} names ${o}, which the world does not have`);
      for (const _ of [1, 2]) await app.api('POST', '/api/edits/undo');
    }
  } finally { app.stop(); }
});

test('every view: all its terms, in a world from scratch, have the axioms among them that each world it was made for has', { timeout: 15 * 60 * 1000 }, async () => {
  const app = await fromScratch(45055, { engine: 'typescript' });
  const ws = new Workspace(committedHub()), sources = termSources(builtInWorlds(ws, WORLDS)), trouble = [];
  const says = (a) => [a.kind, a.property, a.first, a.second, a.through, a.from].map((x) => x ?? '').join(' ');
  let held = 0;
  try {
    for (const v of visualizers(ws, WORLDS).filter((x) => termsOf(x).length)) {
      await change(app, { op: 'view', id: v.id, on: true });
      const terms = (await app.api('GET', `/api/world/terms?view=${v.id}`)).views.find((x) => x.id === v.id).terms.filter((t) => t.state !== 'undefined').map((t) => t.id);
      await change(app, { op: 'bring', terms });
      const t = await worldOf(app), ids = new Set([...t.properties.map((p) => p.PropertyId), ...t.classes.map((c) => c.id), ...t.definitions.map((d) => d.ClassDefinitionId)]);
      const here = new Map(t.axioms.map((a) => [a.id, says(a)])), known = new Set(sources.flatMap((s) => s.axioms.map(({ row }) => says(row))));
      for (const s of sources.filter((x) => x.views.includes(v.id))) for (const { row: a } of s.axioms) {
        if (![a.property, a.first, a.second, a.through, a.from].every((x) => x == null || ids.has(x))) continue;
        held++;
        if (here.get(axiomId(a)) !== says(a)) trouble.push(`${v.id}: ${axiomId(a)}, which ${s.label} says, is ${here.has(axiomId(a)) ? `"${here.get(axiomId(a))}"` : 'not there'}`);
      }
      for (const [id, a] of here) if (!known.has(a)) trouble.push(`${v.id}: ${id} is said by nothing the platform ships`);
      for (const _ of [1, 2]) await app.api('POST', '/api/edits/undo');
    }
    assert.ok(held > 50, `axioms compared: ${held}`);
    assert.deepEqual(trouble, []);
  } finally { app.stop(); }
});
