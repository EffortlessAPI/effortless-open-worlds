// A class of the world's own is taken away ({ op: 'remove', table: 'Things', key }, the class editor's Remove; notes/the-graph-as-a-world-builder.md, 2027-01-01). Until this date the
// rails refused it in the words for somebody who leaves ("Office is a class, not an individual who can leave the world"), so a class made by mistake stayed for good.
// What goes with it is what was said with it: who is stated to be one, what it is never together with, what a kind of fact runs from or to. A class that was a kind of it is then a kind of what
// it was a kind of. Its members stay in the world. A class that something the world works out reads is refused, by name.
// Run: node --test testing/app/class-removed.test.mjs        (port 44985)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { worldOf, change, are, everybody, hubOf, fileOf, onEveryEngine } from './world.mjs';

const gone = (key) => ({ op: 'remove', table: 'Things', key });
const cls = (t, id) => t.classes.find((c) => c.id === id);

test('a class goes with what was said with it, its members stay, and one Undo brings it all back', { timeout: 600000 }, async () => {
  const port = 44985, hub = hubOf('from-scratch'), app = await startApp({ engine: 'typescript', port, env: { RULEBOOK_PATH: hub } });
  try {
    await change(app, { op: 'class', label: 'Person' }, { op: 'class', label: 'Worker', subClassOf: 'Person' }, { op: 'class', label: 'Accountant', subClassOf: 'Worker' }, { op: 'class', label: 'Building', disjointWith: ['Worker', 'Person'] },
      { op: 'kind', label: 'works at', from: 'Worker', to: 'Building' }, { op: 'join', label: 'Bob' }, { op: 'join', label: 'Linda' }, { op: 'join', label: 'Bank' });
    await change(app, { op: 'state', subject: 'Bob', property: 'isA', object: 'Worker' }, { op: 'state', subject: 'Linda', property: 'isA', object: 'Accountant' }, { op: 'state', subject: 'Bob', property: 'works at', object: 'Bank' });
    const before = await worldOf(app);
    assert.deepEqual(are(before, 'Worker'), ['Bob', 'Linda']);
    await change(app, gone('Worker'));
    const t = await worldOf(app);
    assert.deepEqual([cls(t, 'Worker') ?? null, everybody(t), are(t, 'Accountant')], [null, ['Bank', 'Bob', 'Linda'], ['Linda']], 'the class alone goes: nobody leaves');
    assert.equal(cls(t, 'Accountant').subClassOf, 'Person', 'an accountant is a kind of person still');
    assert.deepEqual(cls(t, 'Building').disjointWith, ['Person']);
    const worksAt = t.properties.find((p) => p.PropertyId === 'worksAt');
    assert.deepEqual([worksAt.DomainClass ?? null, worksAt.RangeClass], [null, 'Building']);
    assert.ok(t.links.some((l) => l.subject === 'Bob' && l.property === 'worksAt'), 'the fact stays');
    await onEveryEngine(port, (w, engine) => assert.deepEqual([are(w, 'Person'), are(w, 'Building')], [['Linda'], ['Bank']], engine));
    const file = await fileOf(app, hub);
    assert.doesNotThrow(() => worldRows(JSON.stringify(file), hub), 'the world goes out as a file that comes back');
    await app.api('POST', '/api/edits/undo');
    const back = await worldOf(app);
    assert.deepEqual([are(back, 'Worker'), cls(back, 'Accountant').subClassOf, cls(back, 'Building').disjointWith], [['Bob', 'Linda'], 'Worker', ['Worker', 'Person']]);

    // One that a definition reads is refused by the name of what reads it; with its own definition it goes, definition and all.
    await change(app, { op: 'add', table: 'ClassDefinitions', values: { ClassDefinitionId: 'Busy', Label: 'Busy one', OnProperty: 'worksAt', SomeValuesFrom: 'Building' } });
    await assert.rejects(change(app, gone('Building')), /Building.*Busy one/);
    assert.ok(cls(await worldOf(app), 'Building'));
    await change(app, { op: 'class', label: 'Insider' }, { op: 'add', table: 'ClassDefinitions', values: { ClassDefinitionId: 'Insider', Label: 'Insider', OnProperty: 'worksAt', MinCount: 1 } });
    assert.deepEqual(are(await worldOf(app), 'Insider'), ['Bob']);
    await change(app, gone('Insider'));
    const last = await worldOf(app);
    assert.deepEqual([cls(last, 'Insider') ?? null, last.definitions.map((d) => d.ClassDefinitionId)], [null, ['Busy']]);
  } finally { app.stop(); }
});
