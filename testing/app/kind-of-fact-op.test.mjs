// The graph as a world builder (notes/the-graph-as-a-world-builder.md, 2027-01-01): "a kind of fact has no op of its own". Making one went through the rails, where the
// page named the table Properties and its columns, and a value went through a second route. { op: 'kind' } says what it is: its words, what it reads like from
// the other end, which classes it runs between, one at a time or many, both ways, carrying on, or a value and what it holds.
// Run: node --test testing/app/kind-of-fact-op.test.mjs        (ports 44940-44941)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { worldOf, change, are, holds, linksOf, valueOf, ruleIsOn, hubOf, fileOf, onEveryEngine } from './world.mjs';

const kind = (t, id) => t.properties.find((p) => p.PropertyId === id) ?? null;
const shown = (p) => p && [p.Label, p.InverseWording, p.PropertyKind, p.Datatype, p.DomainClass, p.RangeClass, p.HasOneCurrentValue, p.IsSymmetric, p.IsTransitive];

test('a kind of fact is made by saying what it is, with the classes it runs between, and changed the same way', { timeout: 600000 }, async () => {
  const port = 44940, hub = hubOf('from-scratch'), app = await startApp({ port, env: { RULEBOOK_PATH: hub } });
  try {
    await change(app, { op: 'join', label: 'Bob' }, { op: 'join', label: 'Linda' }, { op: 'join', label: 'Bingham Financial' });
    // one change: the kind, and the fact said with it, by its words
    const said = await change(app, { op: 'kind', label: 'works at', inverseLabel: 'employs', from: 'Person', to: 'Building' },
      { op: 'state', subject: 'Bob', property: 'works at', object: 'BinghamFinancial' });
    assert.deepEqual(said.kinds, ['worksAt'], 'the answer says the id it was given');
    let t = await worldOf(app);
    assert.deepEqual(shown(kind(t, 'worksAt')), ['works at', 'employs', 'object', null, 'Person', 'Building', false, false, false]);
    assert.deepEqual(t.classes.map((c) => c.label).sort(), ['Building', 'Person'], 'the classes are made when the world has none by that name');
    await onEveryEngine(port, (w, engine) => assert.deepEqual([holds(w, 'Bob', 'worksAt', 'BinghamFinancial'), are(w, 'Person'), are(w, 'Building')], [true, ['Bob'], ['BinghamFinancial']], engine));

    // a value, of each kind of value there is
    await change(app, { op: 'kind', label: 'salary', datatype: 'number', from: 'person' }, { op: 'kind', label: 'employee number', datatype: 'integer' },
      { op: 'kind', label: 'nickname', datatype: 'text' }, { op: 'kind', label: 'is full time', datatype: 'yes/no' }, { op: 'kind', label: 'started at', datatype: 'moment' });
    await change(app, { op: 'state', subject: 'Linda', property: 'salary', value: '52000.5' });
    t = await worldOf(app);
    assert.deepEqual(['salary', 'employeeNumber', 'nickname', 'isFullTime', 'startedAt'].map((id) => kind(t, id)?.Datatype), ['xsd:decimal', 'xsd:integer', 'xsd:string', 'xsd:boolean', 'xsd:dateTime']);
    assert.deepEqual(shown(kind(t, 'salary')), ['salary', null, 'datatype', 'xsd:decimal', 'Person', null, true, false, false], 'one value at a time unless the change says otherwise');
    await onEveryEngine(port, (w, engine) => assert.deepEqual([Number(valueOf(w, 'Linda', 'salary')), are(w, 'Person')], [52000.5, ['Bob', 'Linda']], engine));

    // changed: only what is said
    await change(app, { op: 'kind', property: 'worksAt', label: 'is employed at', single: true });
    t = await worldOf(app);
    assert.deepEqual(shown(kind(t, 'worksAt')), ['is employed at', 'employs', 'object', null, 'Person', 'Building', true, false, false]);
    assert.ok(holds(t, 'Bob', 'worksAt', 'BinghamFinancial'), 'and its facts stay');
    await change(app, { op: 'kind', property: 'worksAt', from: null, to: 'Office', inverseLabel: '' });
    t = await worldOf(app);
    assert.deepEqual(shown(kind(t, 'worksAt')), ['is employed at', null, 'object', null, null, 'Office', true, false, false]);
    await onEveryEngine(port, (w, engine) => assert.deepEqual([are(w, 'Person'), are(w, 'Office'), are(w, 'Building')], [['Linda'], ['BinghamFinancial'], []], engine));
    // the words it had are free: a second kind may have them, under an id of its own
    assert.deepEqual((await change(app, { op: 'kind', label: 'works at' })).kinds, ['worksAt2']);
    // (and a name a class has, in small letters: an invoice has an invoice number, a class Salary beside the value salary)
    assert.deepEqual((await change(app, { op: 'class', label: 'Ledger' }, { op: 'kind', label: 'ledger', datatype: 'text' }, { op: 'state', subject: 'Bob', property: 'ledger', value: 'A' })).kinds.length, 1);
    await onEveryEngine(port, (w, engine) => assert.ok(w.values.some((v) => v.individual === 'Bob' && v.words === 'ledger' && v.value === 'A'), engine));

    // it is the world's own: its file has it, whole
    const file = await fileOf(app, hub);
    assert.deepEqual(file.properties.find((p) => p.id === 'worksAt'), { id: 'worksAt', label: 'is employed at', kind: 'link', single: true, range: 'Office' });

    // refused, each in words, and nothing is changed
    const before = JSON.stringify((await worldOf(app)).properties);
    for (const [op, why] of [
      [{ op: 'kind', label: 'Salary', datatype: 'text' }, /kind of fact "salary" already/],
      [{ op: 'kind', property: 'worksAt', label: 'nickname' }, /kind of fact "nickname" already/],
      [{ op: 'kind', label: '  ' }, /needs words/],
      [{ op: 'kind', label: '!!' }, /letters/],
      [{ op: 'kind', property: 'nothingLikeIt', label: 'x' }, /nothingLikeIt/],
      [{ op: 'kind', label: 'audits', to: 'Bob' }, /Bob is somebody or something in this world/],
      [{ op: 'kind', label: 'audits', datatype: 'colour' }, /colour/],
      [{ op: 'kind', label: 'audits', datatype: 'text', to: 'Office' }, /holds a value/],
      [{ op: 'kind', property: 'salary', symmetric: true }, /salary holds a value/],
      [{ op: 'kind', property: 'worksAt', datatype: 'text' }, /is a link/],
      [{ op: 'kind', property: 'isA', label: 'is an' }, /is a/],
      [{ op: 'kind', property: 'worksAt', single: 'yes' }, /single/],
      [{ op: 'kind', property: 'worksAt' }, /Say what to change/],
      [{ op: 'kind', property: 'nickname', datatype: 'number', singel: true }, /singel/],
    ]) await assert.rejects(change(app, op), why, JSON.stringify(op));
    await change(app, { op: 'state', subject: 'Bob', property: 'nickname', value: 'Bobby' });
    await assert.rejects(change(app, { op: 'kind', property: 'nickname', datatype: 'number' }), /Bobby/, 'a value already said that the new datatype cannot hold');
    assert.equal(JSON.stringify((await worldOf(app)).properties), before);
  } finally { app.stop(); }
});

test('both ways and carrying on conclude, on each engine, with their rule switched on when it was off; off again, what followed is gone', { timeout: 600000 }, async () => {
  const port = 44941, app = await startApp({ port, env: { RULEBOOK_PATH: hubOf('from-scratch') } });
  try {
    await change(app, { op: 'join', label: 'Ann' }, { op: 'join', label: 'Bea' }, { op: 'join', label: 'Cal' },
      { op: 'rule', rule: 'symmetric', on: false }, { op: 'rule', rule: 'transitive', on: false }, { op: 'rule', rule: 'domain', on: false },
      { op: 'kind', label: 'works with' }, { op: 'kind', label: 'reports to', transitive: false },
      { op: 'state', subject: 'Ann', property: 'worksWith', object: 'Bea' }, { op: 'state', subject: 'Ann', property: 'reportsTo', object: 'Bea' }, { op: 'state', subject: 'Bea', property: 'reportsTo', object: 'Cal' });
    await onEveryEngine(port, (w, engine) => assert.deepEqual([linksOf(w, 'worksWith'), linksOf(w, 'reportsTo')], [['Ann>Bea'], ['Ann>Bea', 'Bea>Cal']], engine));
    await change(app, { op: 'kind', property: 'worksWith', symmetric: true });
    await change(app, { op: 'kind', property: 'reportsTo', transitive: true, from: 'Employee' });
    const t = await worldOf(app);
    assert.deepEqual(['symmetric', 'transitive', 'domain'].map((r) => ruleIsOn(t, r)), [true, true, true], 'the rules that read them are on');
    await onEveryEngine(port, (w, engine) => assert.deepEqual([linksOf(w, 'worksWith'), linksOf(w, 'reportsTo'), are(w, 'Employee')], [['Ann>Bea', 'Bea>Ann'], ['Ann>Bea', 'Ann>Cal', 'Bea>Cal'], ['Ann', 'Bea']], engine));
    await change(app, { op: 'kind', property: 'worksWith', symmetric: false }, { op: 'kind', property: 'reportsTo', transitive: false });
    await onEveryEngine(port, (w, engine) => assert.deepEqual([linksOf(w, 'worksWith'), linksOf(w, 'reportsTo')], [['Ann>Bea'], ['Ann>Bea', 'Bea>Cal']], engine));
    // one Undo takes one change back
    await change(app, { op: 'kind', label: 'audits', from: 'Auditor', to: 'Ledger' });
    await app.api('POST', '/api/edits/undo');
    const u = await worldOf(app);
    assert.deepEqual([kind(u, 'audits'), u.classes.map((c) => c.label)], [null, ['Employee']]);
  } finally { app.stop(); }
});

test('a kind of fact of the platform\'s own is the same in every world of its type: a change of it is refused in words', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44941 });
  try {
    await assert.rejects(change(app, { op: 'kind', property: 'isFriendOf', label: 'likes' }), /is friend of is one of the platform's own kinds of fact/);
    await assert.rejects(change(app, { op: 'kind', label: 'is friend of' }), /kind of fact "is friend of" already/);
    // a world's own kind may run between the platform's classes
    await change(app, { op: 'kind', label: 'repairs', from: 'Person', to: 'Building' });
    assert.deepEqual(shown(kind(await worldOf(app), 'repairs')), ['repairs', null, 'object', null, 'Person', 'Building', false, false, false]);
  } finally { app.stop(); }
});
