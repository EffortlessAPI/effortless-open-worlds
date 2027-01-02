// How two kinds of fact relate, said as what it is (notes/the-graph-as-a-world-builder.md, 2027-01-01): { op: 'axiom', kind, property, first, second?, on }. The rails had
// the page compose the axiom's id; the id is the platform's to give, the one a world file's axiom has (worldfile.mjs axiomId). Each kind is held to what the
// world then concludes, on the three engines, with its rule switched on when it was off, and to its being gone once it is taken back.
// Run: node --test testing/app/axiom-op.test.mjs        (ports 44942-44943)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { worldOf, change, linksOf, ruleIsOn, hubOf, onEveryEngine } from './world.mjs';

const RULES = ['inverse', 'subproperty', 'chain', 'disjoint'];
const axioms = (t) => t.axioms.map((a) => [a.id, a.kind, a.property, a.first, a.second]).sort((a, b) => a[0].localeCompare(b[0]));
const state = (subject, property, object) => ({ op: 'state', subject, property, object });

test('inverse, a kind of, follows from and never with: each concludes on every engine, and is taken back', { timeout: 900000 }, async () => {
  const port = 44942, app = await startApp({ port, env: { RULEBOOK_PATH: hubOf('from-scratch') } });
  try {
    await change(app, ...['Ann', 'Bea', 'Acme', 'Leeds'].map((label) => ({ op: 'join', label })), ...RULES.map((rule) => ({ op: 'rule', rule, on: false })),
      ...['works at', 'employs', 'is based in', 'commutes to', 'belongs to', 'competes with'].map((label) => ({ op: 'kind', label })),
      state('Ann', 'worksAt', 'Acme'), state('Acme', 'isBasedIn', 'Leeds'));

    // the inverse: "employs" is "works at" the other way round, whichever of the two is stated
    await change(app, { op: 'axiom', kind: 'inverse', property: 'worksAt', first: 'employs', on: true });
    let t = await worldOf(app);
    assert.ok(ruleIsOn(t, 'inverse'), 'its rule is switched on with it');
    assert.deepEqual(axioms(t), [['inverse:employs', 'inverse', 'employs', 'worksAt', null], ['inverse:worksAt', 'inverse', 'worksAt', 'employs', null]], 'each is said to be the other\'s inverse, under the ids a world file\'s axioms have');
    assert.ok(t.axioms.every((a) => a.carried), 'and they are the world\'s own');
    await change(app, state('Acme', 'employs', 'Bea'));
    await onEveryEngine(port, (w, engine) => assert.deepEqual([linksOf(w, 'employs'), linksOf(w, 'worksAt')], [['Acme>Ann', 'Acme>Bea'], ['Ann>Acme', 'Bea>Acme']], engine));
    // said again it is the same; said of another kind it is refused, and neither is changed
    await change(app, { op: 'axiom', kind: 'inverse', property: 'employs', first: 'worksAt', on: true });
    await assert.rejects(change(app, { op: 'axiom', kind: 'inverse', property: 'worksAt', first: 'belongsTo', on: true }), /works at is already the inverse of employs/);
    await assert.rejects(change(app, { op: 'axiom', kind: 'inverse', property: 'worksAt', first: 'belongsTo', on: false }), /works at is the inverse of employs/);
    assert.equal((await worldOf(app)).axioms.length, 2);

    // a kind of: whoever works at a place belongs to it. By their words this time.
    await change(app, { op: 'axiom', kind: 'subproperty', property: 'works at', first: 'belongs to', on: true });
    // follows from: works at, then is based in
    await change(app, { op: 'axiom', kind: 'chain', property: 'commutesTo', first: 'worksAt', second: 'isBasedIn', on: true });
    t = await worldOf(app);
    assert.deepEqual(axioms(t).map((a) => a[0]), ['chain:commutesTo', 'inverse:employs', 'inverse:worksAt', 'subproperty:worksAt~belongsTo']);
    assert.ok(ruleIsOn(t, 'subproperty') && ruleIsOn(t, 'chain'));
    await onEveryEngine(port, (w, engine) => assert.deepEqual([linksOf(w, 'belongsTo'), linksOf(w, 'commutesTo'), w.totals.IsConsistent], [['Ann>Acme', 'Bea>Acme'], ['Ann>Leeds', 'Bea>Leeds'], true], engine));

    // never with: who works at a place does not compete with it
    await change(app, { op: 'axiom', kind: 'disjoint', property: 'worksAt', first: 'competesWith', on: true }, state('Ann', 'competesWith', 'Acme'));
    await onEveryEngine(port, (w, engine) => {
      assert.equal(w.totals.IsConsistent, false, engine);
      assert.deepEqual(w.checks.map((c) => [c.subject, c.object]), [['Ann', 'Acme']], `${engine}: the contradiction is in the answer`);
    });
    // the pair is one pair, whichever is named first
    await change(app, { op: 'axiom', kind: 'disjoint', property: 'competesWith', first: 'worksAt', on: true });
    assert.equal((await worldOf(app)).axioms.filter((a) => a.kind === 'disjoint').length, 1);
    await change(app, { op: 'axiom', kind: 'disjoint', property: 'competesWith', first: 'worksAt', on: false });

    // the ontology's own file says them
    const owl = await fetch(`http://127.0.0.1:${port}/api/owl/ontology.ttl`).then((r) => r.text());
    assert.match(owl, /owl:inverseOf world:employs/);
    assert.match(owl, /owl:propertyChainAxiom \( world:worksAt world:isBasedIn \)/);

    // each taken back: what it concluded is gone. One that is not there is nothing to take back.
    await change(app, { op: 'axiom', kind: 'inverse', property: 'employs', first: 'worksAt', on: false }, { op: 'axiom', kind: 'subproperty', property: 'worksAt', first: 'belongsTo', on: false },
      { op: 'axiom', kind: 'chain', property: 'commutesTo', first: 'worksAt', second: 'isBasedIn', on: false }, { op: 'axiom', kind: 'subproperty', property: 'worksAt', first: 'commutesTo', on: false });
    assert.deepEqual(axioms(await worldOf(app)), []);
    await onEveryEngine(port, (w, engine) => assert.deepEqual([linksOf(w, 'employs'), linksOf(w, 'worksAt'), linksOf(w, 'belongsTo'), linksOf(w, 'commutesTo'), w.totals.IsConsistent],
      [['Acme>Bea'], ['Ann>Acme'], [], [], true], engine));

    await change(app, { op: 'kind', label: 'salary', datatype: 'number' });
    for (const [op, why] of [
      [{ op: 'axiom', kind: 'opposite', property: 'worksAt', first: 'employs' }, /inverse, subproperty, chain, disjoint/],
      [{ op: 'axiom', kind: 'inverse', property: 'worksAt', first: 'hires' }, /"hires" is not a kind of fact of this world/],
      [{ op: 'axiom', kind: 'inverse', property: 'worksAt' }, /send first/],
      [{ op: 'axiom', kind: 'chain', property: 'commutesTo', first: 'worksAt' }, /send second/],
      [{ op: 'axiom', kind: 'inverse', property: 'worksAt', first: 'employs', second: 'belongsTo' }, /second/],
      [{ op: 'axiom', kind: 'subproperty', property: 'worksAt', first: 'salary' }, /salary holds a value/],
      [{ op: 'axiom', kind: 'inverse', property: 'worksAt', first: 'worksAt' }, /symmetric/],
      [{ op: 'axiom', kind: 'disjoint', property: 'worksAt', first: 'worksAt' }, /itself/],
      [{ op: 'axiom', kind: 'inverse', property: 'isA', first: 'employs' }, /is a/],
    ]) await assert.rejects(change(app, op), why, JSON.stringify(op));
  } finally { app.stop(); }
});

test('an axiom of the platform\'s own is not taken back (it would be there again at the next opening), and one may be said between its kinds', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44943 });
  try {
    await assert.rejects(change(app, { op: 'axiom', kind: 'inverse', property: 'isParentOf', first: 'isChildOf', on: false }), /platform's own/);
    await change(app, { op: 'axiom', kind: 'disjoint', property: 'isFriendOf', first: 'isParentOf', on: true });
    assert.ok((await worldOf(app)).axioms.some((a) => a.id === 'disjoint:isFriendOf~isParentOf' && a.carried));
  } finally { app.stop(); }
});
