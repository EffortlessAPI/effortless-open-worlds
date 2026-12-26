// The class expressions the OWL Pizza tutorial teaches, on a running app: a union, "only" with a closure, an open world's complement and a nested
// restriction, each a row of ClassDefinitions (and one statement of closure), computed by the world's tables on every engine and held to HermiT.
//
// The world is testing/fixtures/pizza-lesson.world.json: a few pizzas, their toppings, how hot each topping is. What is held:
//
// - TypeScript, Postgres and the OWL and SHACL rules say the same links, classes, checks, "proven not" and classes that can have no member;
// - HermiT, asked about the world's own OWL (the file with its definitions and its closures), says the same classes of the same individuals, and
//   the same of each class's complement (who is PROVEN not to be one, which an open world keeps apart from not being known to be one). The
//   expected answers are HermiT's, never typed here; a few of the tutorial's own sentences are asserted beside them so the test proves something;
// - the central lesson: the same pizza with the same toppings is no vegetarian pizza until its toppings are closed ({ op: 'close' }, one change of the
//   world), is one from then on, and is none again when the closure is taken back;
// - the domain trap: a topping stated of an ice cream makes it a Pizza, which no ice cream is: a contradiction on every engine and to HermiT;
// - a class defined as two disjoint classes at once can have no member: listed by every engine and by HermiT, the world still consistent;
// - a closure that is broken (a topping a rule concludes that nobody stated) is a contradiction on every engine and to HermiT;
// - both forms: the world as it starts is small (reasoned step by step, with candidate rows), and with more pizzas it is past that size (its tables alone);
// - the world's file says the closures and the definitions and comes back as the same world, and so does its OWL;
// - a definition whose value is an individual the world does not have leaves the world's OWL writable (it is left out of the file).
//
// Run: node --test testing/tables/class-expressions.test.mjs        (port 43881; HermiT through ROBOT: skipped with the reason when it is not there)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { Workspace } from '../../app/lib/workspace.mjs';
import { ensurePythonPackages, pythonEnv } from '../../app/lib/engines.mjs';
import { worldRows, worldFile } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';

const PORT = 43881;
const ENGINES = ['typescript', 'postgres', 'owl'];
const FIXTURE = path.join(PROJECT, 'testing', 'fixtures', 'pizza-lesson.world.json');
const PLATFORM = path.join(PROJECT, 'testing', 'tables', 'platform_calls.py');

// The fixture laid over the committed build's rulebook, as the app lays a world file: the rulebook an app runs on.
function hubOf(file) {
  const hubPath = path.join(tempDir('class-expressions-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(file, 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([n, data]) => [n, { data }])) });
  return hubPath;
}

test('the world file says a closure and the new columns of a definition, and comes back as the same world', () => {
  const hubPath = hubOf(FIXTURE), ws = new Workspace(hubPath), file = JSON.parse(fs.readFileSync(FIXTURE, 'utf8'));
  assert.deepEqual(ws.rows('Things').filter((t) => t.ClosedProperties).map((t) => [t.ThingId, t.ClosedProperties]),
    [['Margherita', 'hasTopping'], ['American', 'hasTopping'], ['Fiery', 'hasTopping'], ['Plain', 'hasTopping']], 'each closure is its individual\'s ClosedProperties');
  const out = worldFile(ws);
  assert.deepEqual(out.closed, file.closed, 'the file the world goes out as says the closures');
  const row = (id) => out.definitions.find((d) => d.ClassDefinitionId === id);
  assert.equal(row('VegetarianTopping').UnionOf, 'CheeseTopping, VegetableTopping');
  assert.equal(row('VegetarianPizza').AllValuesFrom, 'VegetarianTopping');
  assert.equal(row('NonVegetarianPizza').NotIn, 'VegetarianPizza');
  assert.equal(row('NonVegetarianPizza').IsClosedWorld, undefined, 'an open world\'s complement says no IsClosedWorld');
  // What a closure cannot be said of is refused in words.
  for (const [closed, words] of [[[['Nobody', 'hasTopping']], /Nobody, who is not one of its individuals/], [[['Margherita', 'hasNothing']], /no kind of link/],
    [[['Margherita', 'hasTopping'], ['Margherita', 'hasTopping']], /twice/], [[['Margherita']], /not \[individual, property\]/]]) {
    assert.throws(() => worldRows(JSON.stringify({ ...file, closed }), hubPath), words);
  }
});

test('union, only with a closure, the open world\'s complement and a nested restriction: every engine and HermiT say the same', { timeout: 40 * 60 * 1000 }, async (t) => {
  await ensurePythonPackages();
  const app = await startApp({ port: PORT, engine: 'typescript', env: { RULEBOOK_PATH: hubOf(FIXTURE) } });
  const ask = async (engine, method, url, body, raw = false) => {
    const r = await fetch(`http://127.0.0.1:${PORT}${url}`, { method, headers: { 'content-type': typeof body === 'string' ? 'text/turtle' : 'application/json', 'X-ERB-Backend': engine }, body: body ? (typeof body === 'string' ? body : JSON.stringify(body)) : undefined });
    if (raw) { const text = await r.text(); if (!r.ok) throw new Error(`${method} ${url} on ${engine}: ${text}`); return text; }
    const j = await r.json();
    if (!r.ok) throw new Error(`${method} ${url} on ${engine}: ${j.error}`);
    return j;
  };
  const edit = (...ops) => ask('typescript', 'POST', '/api/world/edit', { ops });
  // What an engine says of the world, in an order that does not depend on the engine.
  const said = async (engine) => {
    const w = await ask(engine, 'GET', '/api/world');
    assert.equal(w.engine, engine, `the world is computed by the engine asked for (${engine})`);
    const line = (x) => JSON.stringify(x);
    return { world: w, totals: line([w.totals.CountOfContradictions, w.totals.CountOfViolations, w.totals.IsConsistent]),
      links: w.links.map((l) => line([l.subject, l.property, l.object, l.stated])).sort(), classes: w.isA.map((c) => line([c.class, c.individual])).sort(),
      checks: w.checks.map((c) => line([c.kind, c.terms, c.subject, c.object])).sort(), provenNot: w.provenNot.map((m) => line([m.class, m.individual])).sort(),
      unsatisfiable: w.unsatisfiable.map((u) => line([u.class, u.because])).sort(), closed: w.closed.map((c) => line([c.individual, c.property])).sort() };
  };
  let held = 0;
  const same = async (where) => {
    const first = await said(ENGINES[0]);
    for (const engine of ENGINES.slice(1)) {
      const other = await said(engine);
      for (const part of ['links', 'classes', 'checks', 'provenNot', 'unsatisfiable', 'closed', 'totals']) assert.deepEqual(other[part], first[part], `${where}: ${engine} and ${ENGINES[0]} say different ${part}`);
    }
    held += first.links.length + first.classes.length + first.provenNot.length;
    return first;
  };
  // HermiT's verdict on the world as it stands: asked about the world's own OWL, with a probe for the complement of each class the tables prove a "not" of.
  let hermitRan = true;
  const hermit = async () => {
    const dir = tempDir('class-expressions-hermit-'), stored = path.join(dir, 'world.ttl');
    fs.writeFileSync(stored, await ask('typescript', 'GET', '/api/owl/ontology.ttl', null, true));
    const tables = JSON.parse(await ask('typescript', 'GET', '/api/tables/rulebook.json', null, true));
    const probes = tables.ERBClassChecks.data.filter((c) => c.Kind === 'proven-not').map((c) => c.Class);
    const answer = JSON.parse(execFileSync('python3', [PLATFORM, 'expressions', stored, '--probe', probes.join(',')], { env: pythonEnv(), encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 }));
    if (!answer.ran && answer.refused === undefined) { hermitRan = false; t.diagnostic(`HermiT was not asked: ${answer.reason}`); return null; }
    assert.ok(answer.ran, `HermiT gave no answer about the world's OWL: ${answer.reason}`);
    return { ...answer, probes };
  };
  const members = (first, name) => first.classes.map((c) => JSON.parse(c)).filter(([c]) => c === name).map(([, i]) => i).sort();
  // The engines' classes and "proven not" are HermiT's, class for class.
  const asHermit = async (where) => {
    const first = await same(where), theirs = await hermit();
    if (!theirs) return first;
    assert.equal(theirs.consistent, true, `${where}: HermiT says the world is consistent`);
    assert.equal(JSON.parse(first.totals)[2], true, `${where}: and so do the tables`);
    const names = [...new Set([...first.world.kinds.filter((k) => k.kind === 'class').map((k) => k.term), ...Object.keys(theirs.classes)])].filter((n) => !n.startsWith('ProbeNot')).sort();
    for (const name of names) assert.deepEqual(members(first, name), theirs.classes[name] ?? [], `${where}: who is a ${name} is what HermiT says`);
    for (const name of theirs.probes) {
      assert.deepEqual(first.provenNot.map((c) => JSON.parse(c)).filter(([c]) => c === name).map(([, i]) => i).sort(), theirs.provenNot[name], `${where}: who is PROVEN not a ${name} is who HermiT says is of its complement`);
    }
    return first;
  };
  try {
    // ---- as the world stands (small: reasoned step by step)
    const start = await asHermit('as the world stands');
    assert.ok(start.world.individuals.length <= 12, 'the world starts small enough to be reasoned step by step');
    assert.deepEqual(members(start, 'VegetarianTopping'), ['Jalapeno', 'Mozzarella', 'Tomato'], 'a union: a cheese topping or a vegetable topping');
    assert.deepEqual(members(start, 'VegetarianPizza'), ['Fiery', 'Margherita', 'Plain'], 'only: the pizzas whose toppings are closed and all vegetarian (one with none, closed, too)');
    assert.ok(!members(start, 'VegetarianPizza').includes('OpenMargherita'), 'the open Margherita has the same toppings and is no vegetarian pizza: nobody said they are all it has');
    assert.deepEqual(members(start, 'NonVegetarianPizza'), ['American'], 'a complement in an open world: proven by its ham, never by what is not known');
    assert.deepEqual(members(start, 'SpicyPizza'), ['Fiery'], 'nested: some topping that has the spiciness Hot');
    assert.deepEqual(members(start, 'MeatFreePizza'), ['Fiery', 'Margherita', 'Plain'], 'no meat is proven only where the toppings are closed');
    const notVegetarian = start.world.provenNot.filter((m) => m.class === 'VegetarianPizza').map((m) => m.individual);
    assert.ok(notVegetarian.includes('American') && !notVegetarian.includes('OpenMargherita'), 'the open Margherita is neither a vegetarian pizza nor proven not one: not known');
    assert.deepEqual(start.world.closed.map((c) => c.individual), ['Margherita', 'American', 'Fiery', 'Plain'], 'the world says which pizzas are closed');
    assert.ok(start.world.provenNot.every((m) => m.at?.table && m.at?.field), 'each "proven not" says the cell that holds it, for the explainer');

    // ---- the central lesson: one change closes a pizza, and one takes it back
    await edit({ op: 'close', subject: 'OpenMargherita', property: 'hasTopping' });
    const closed = await asHermit('the open Margherita closed');
    assert.ok(members(closed, 'VegetarianPizza').includes('OpenMargherita'), 'closed, the same toppings make it a vegetarian pizza');
    await edit({ op: 'close', subject: 'OpenMargherita', property: 'hasTopping', on: false });
    const reopened = await same('the closure taken back');
    assert.ok(!members(reopened, 'VegetarianPizza').includes('OpenMargherita') && !reopened.world.closed.some((c) => c.individual === 'OpenMargherita'), 'taken back, it is not known again');
    await assert.rejects(() => edit({ op: 'close', subject: 'Margherita', property: 'isA' }), /closure/, 'a closure is said of a kind of link');

    // ---- the world's OWL says all of it, and comes back as the same rows
    const turtle = await ask('typescript', 'GET', '/api/owl/ontology.ttl', null, true);
    for (const words of ['owl:unionOf', 'owl:allValuesFrom', 'owl:complementOf', 'owl:oneOf', 'owl:AllDifferent']) assert.ok(turtle.includes(words), `the world's OWL says ${words}`);
    const before = await ask('typescript', 'GET', '/api/world');
    await ask('typescript', 'POST', '/api/owl/import', turtle);
    const after = await ask('typescript', 'GET', '/api/world');
    assert.deepEqual(after.closed, before.closed, 'the closures the file states are the closures');
    assert.deepEqual(after.definitions, before.definitions, 'and its definitions are the rows they were');
    assert.deepEqual(after.isA.map((m) => `${m.class}|${m.individual}`).sort(), before.isA.map((m) => `${m.class}|${m.individual}`).sort(), 'so the world concludes what it did');

    // ---- the domain trap: a topping stated of an ice cream
    await edit({ op: 'join', label: 'Vanilla' }, { op: 'state', subject: 'Vanilla', property: 'isA', object: 'IceCream' }, { op: 'state', subject: 'Vanilla', property: 'hasTopping', object: 'Tomato' });
    const trap = await same('a topping stated of an ice cream');
    assert.ok(trap.checks.includes(JSON.stringify(['disjoint-classes', 'Pizza, IceCream', 'Vanilla', null])), `every engine reports that Vanilla is a Pizza and an IceCream: ${trap.checks}`);
    assert.ok(members(trap, 'Pizza').includes('Vanilla'), 'and says why: it was concluded a Pizza, by the domain of has topping');
    let theirs = await hermit();
    if (theirs) assert.equal(theirs.consistent, false, 'HermiT says the same: the ontology contradicts itself');
    await edit({ op: 'unstate', subject: 'Vanilla', property: 'hasTopping', object: 'Tomato' });
    await asHermit('the topping taken off the ice cream');

    // ---- a closure that is broken: a topping a rule concludes and nobody stated
    await edit({ op: 'state', subject: 'Margherita', property: 'hasSpecialTopping', object: 'Jalapeno' });
    const broken = await same('a special topping on a closed pizza');
    assert.ok(broken.checks.includes(JSON.stringify(['closure', 'hasTopping', 'Margherita', 'Jalapeno'])), `every engine reports the closure broken: ${broken.checks}`);
    theirs = await hermit();
    if (theirs) assert.equal(theirs.consistent, false, 'HermiT says the same: the Margherita has a topping that is none of the ones it has only');
    // (and a page says it in words: the validator's line about the Margherita)
    const about = await ask('typescript', 'GET', '/api/validator?thing=Margherita');
    assert.match(about.lines.find((l) => l.check === 'closure')?.sentence ?? '', /Margherita has topping Jalape.o, which nobody stated: the has topping facts stated of Margherita were said to be all there are/);
    await edit({ op: 'unstate', subject: 'Margherita', property: 'hasSpecialTopping', object: 'Jalapeno' });

    // ---- a class that can have no member: defined as two disjoint classes at once (the tables' fields change, so each engine's part is made again)
    await edit({ op: 'add', table: 'ClassDefinitions', values: { ClassDefinitionId: 'CheeseyVegetableTopping', Label: 'Cheesey vegetable topping', Meaning: 'A cheese topping that is a vegetable topping.', IntersectionOf: 'CheeseTopping, VegetableTopping' } });
    const none = await same('a class defined as two disjoint classes');
    assert.deepEqual(none.world.unsatisfiable.map((u) => [u.class, u.because]), [['CheeseyVegetableTopping', [['CheeseTopping', 'VegetableTopping']]]], 'every engine lists the class nothing can be, with the disjoint classes it is both of');
    assert.equal(JSON.parse(none.totals)[2], true, 'and the world is still consistent: nothing is stated to be one');
    theirs = await hermit();
    if (theirs) {
      assert.deepEqual(theirs.unsatisfiable, ['CheeseyVegetableTopping'], 'HermiT lists the same class');
      assert.equal(theirs.consistent, true);
      assert.deepEqual(members(none, 'VegetarianPizza'), theirs.classes.VegetarianPizza, 'and, with it set aside, says the same of the pizzas');
    }
    await edit({ op: 'remove', table: 'ClassDefinitions', key: 'CheeseyVegetableTopping' });

    // ---- a definition whose value is an individual the world does not have: the world's OWL is still written, without it (until rulebook-to-ontology
    // 2026.12.25.1928 the file could not be written at all: KeyError 'Scorching'), and nobody is one
    await edit({ op: 'add', table: 'ClassDefinitions', values: { ClassDefinitionId: 'ScorchingTopping', Label: 'Scorching topping', Meaning: 'A topping whose spiciness is Scorching.', OnProperty: 'hasSpiciness', HasValue: 'Scorching' } });
    const without = await ask('typescript', 'GET', '/api/owl/ontology.ttl', null, true);
    assert.ok(!without.includes('ScorchingTopping') && without.includes('owl:allValuesFrom'), 'the file leaves out the class whose value is nobody of the world, and says the rest');
    assert.deepEqual(members(await said('typescript'), 'ScorchingTopping'), [], 'and nobody is one');
    await edit({ op: 'remove', table: 'ClassDefinitions', key: 'ScorchingTopping' });

    // ---- past the step-by-step size: the same lesson from the tables alone
    await edit({ op: 'join', label: 'Garden' }, { op: 'state', subject: 'Garden', property: 'hasTopping', object: 'Tomato' }, { op: 'state', subject: 'Garden', property: 'hasTopping', object: 'Jalapeno' },
      { op: 'join', label: 'Feast' }, { op: 'state', subject: 'Feast', property: 'hasTopping', object: 'Ham' }, { op: 'close', subject: 'Feast', property: 'hasTopping' },
      { op: 'join', label: 'Bare' }, { op: 'state', subject: 'Bare', property: 'isA', object: 'Pizza' });
    const large = await asHermit('with more pizzas than the step-by-step form holds');
    assert.ok(large.world.individuals.length > 12, `the world is past the step-by-step size (${large.world.individuals.length} individuals)`);
    assert.ok(!members(large, 'VegetarianPizza').includes('Garden') && members(large, 'SpicyPizza').includes('Garden'), 'the Garden is spicy, and not known to be vegetarian while it is open');
    await edit({ op: 'close', subject: 'Garden', property: 'hasTopping' });
    const all = await asHermit('the Garden closed, in the larger world');
    assert.ok(members(all, 'VegetarianPizza').includes('Garden') && members(all, 'NonVegetarianPizza').includes('Feast'), 'closed, it is a vegetarian pizza; the Feast is proven not one');
    console.log(`# class expressions: ${held} facts held equal on ${ENGINES.join(', ')}${hermitRan ? ', and to HermiT' : ' (HermiT was not there to be asked)'}`);
  } finally { app.stop(); }
});
