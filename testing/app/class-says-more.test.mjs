// A class as the graph's class editor changes it (notes/the-graph-as-a-world-builder.md, 2027-01-01): the classes it is never together with ({ op: 'class', class, disjointWith }), and
// a picture of its own ({ op: 'portrait' } and { op: 'picture' } took an individual alone). GET /api/world's classes say the picture, what the class is a kind of and
// what it is disjoint with. The picture goes out with the world's file, and the file comes back in.
// Run: node --test testing/app/class-says-more.test.mjs        (ports 44947-44948)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { worldOf, change, ruleIsOn, hubOf, fileOf, onEveryEngine } from './world.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { portraitSpec } from '../../app/lib/portraits.mjs';

const cls = (t, id) => t.classes.find((c) => c.id === id);

test('classes never together: said, contradicted, taken back; and a class with a picture of its own', { timeout: 900000 }, async () => {
  const port = 44947, hub = hubOf('from-scratch'), app = await startApp({ port, env: { RULEBOOK_PATH: hub } });
  try {
    await change(app, { op: 'rule', rule: 'disjoint', on: false }, { op: 'class', label: 'Person' }, { op: 'class', label: 'Place' }, { op: 'class', label: 'Building', subClassOf: 'Place' }, { op: 'class', label: 'Office', subClassOf: 'Building', disjointWith: ['person'] });
    let t = await worldOf(app);
    assert.deepEqual([cls(t, 'Office').subClassOf, cls(t, 'Office').disjointWith, cls(t, 'Person').disjointWith, cls(t, 'Person').disjointSaidBy], ['Building', ['Person'], [], ['Office']]);
    assert.ok(ruleIsOn(t, 'disjoint'), 'the rule that reads it is on');
    await change(app, { op: 'class', class: 'Building', disjointWith: ['Person'] }, { op: 'class', class: 'Office', disjointWith: null });
    t = await worldOf(app);
    assert.deepEqual([cls(t, 'Office').disjointWith, cls(t, 'Building').disjointWith, cls(t, 'Building').subClassOf], [[], ['Person'], 'Place'], 'only what is said is changed');
    await change(app, { op: 'join', label: 'Bob' }, { op: 'state', subject: 'Bob', property: 'isA', object: 'Person' }, { op: 'state', subject: 'Bob', property: 'isA', object: 'Office' });
    await onEveryEngine(port, (w, engine) => {
      assert.equal(w.totals.IsConsistent, false, `${engine}: Bob is a person and, an office being a building, a building`);
      assert.ok(w.checks.some((c) => c.subject === 'Bob'), engine);
    });
    await change(app, { op: 'class', class: 'Building', disjointWith: [] });
    await onEveryEngine(port, (w, engine) => assert.deepEqual([w.totals.IsConsistent, w.checks.length], [true, 0], engine));
    await assert.rejects(change(app, { op: 'class', class: 'Office', disjointWith: ['Spaceship'] }), /"Spaceship" is not a class/);
    await assert.rejects(change(app, { op: 'class', class: 'Office', disjointWith: ['Office'] }), /itself/);

    // the picture: one of the library's, one of the world's own, one by its address, none
    const { pictures } = await app.api('GET', '/api/pictures'), image = (id) => pictures.find((p) => p.id === id).image;
    await change(app, { op: 'portrait', id: 'Office', picture: 'OfficeBuilding' });
    t = await worldOf(app);
    assert.equal(cls(t, 'Office').image, image('OfficeBuilding'));
    assert.equal(t.portraits.find((p) => p.PortraitId === cls(t, 'Office').portrait).DisplayName, pictures.find((p) => p.id === 'OfficeBuilding').label);
    await change(app, { op: 'picture', id: 'Building', image: 'https://example.org/building.png' }, { op: 'portrait', id: 'Person', portrait: 'Ada' }, { op: 'class', label: 'Library' }, { op: 'class', label: 'Accountant' }, { op: 'portrait', id: 'Bob', picture: 'Accountant' });
    await change(app, { op: 'portrait', id: 'Bob', portrait: null });
    t = await worldOf(app);
    assert.deepEqual([cls(t, 'Building').image, cls(t, 'Person').portrait, cls(t, 'Place').image, cls(t, 'Place').portrait], ['https://example.org/building.png', 'Ada', null, null]);

    // out as a file and in again: the pictures are still theirs. (The world has spare portraits named Library and Accountant, and classes by those names too: a
    // file that named one id twice was refused when it came back.)
    const file = await fileOf(app, hub);
    assert.ok(file.classes.find((c) => c.id === 'Office').portrait.svg, 'the class says its picture, as it is drawn');
    const back = worldRows(JSON.stringify(file), hub);
    const specOf = (image) => (image ? portraitSpec(image) : null), worn = (id) => specOf(back.Portraits.find((p) => p.PortraitId === back.Things.find((x) => x.ThingId === id).Portrait)?.Image);
    assert.deepEqual(['Office', 'Building', 'Person', 'Place', 'Library'].map(worn), [portraitSpec(image('OfficeBuilding')), { url: 'https://example.org/building.png' }, specOf(cls(t, 'Person').image), null, null]);
    assert.equal(back.Portraits.length, t.portraits.length, 'every portrait the world had, worn or spare');

    // (and a change made in the concept form, where a class is a table, leaves them as they were)
    await app.api('POST', '/api/concepts/edit', [{ op: 'addColumn', table: 'Things', name: 'motto', label: 'motto', datatype: 'string' }]);
    assert.deepEqual(['Office', 'Building', 'Person'].map((id) => cls(t, id).portrait), await worldOf(app).then((w) => ['Office', 'Building', 'Person'].map((id) => cls(w, id).portrait)));

    await change(app, { op: 'portrait', id: 'Office', portrait: null });
    assert.equal(cls(await worldOf(app), 'Office').image, null);
    await assert.rejects(change(app, { op: 'picture', id: 'Nothing', image: 'https://example.org/x.png' }), /Nothing/);
  } finally { app.stop(); }
});

test('the platform\'s own classes stay the build\'s: what they are never together with and their picture are refused in words', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44948 });
  try {
    await assert.rejects(change(app, { op: 'class', class: 'Person', disjointWith: ['Building'] }), /Person is one of the platform's own classes/);
    await assert.rejects(change(app, { op: 'portrait', id: 'School', picture: 'School' }), /School is one of the platform's own classes/);
    // (a class of the world's own says it of a platform class)
    await change(app, { op: 'class', label: 'Statue', subClassOf: 'Building', disjointWith: 'Person' });
    const t = await worldOf(app);
    assert.deepEqual([cls(t, 'Statue').disjointWith, cls(t, 'Person').disjointSaidBy.includes('Statue')], [['Person'], true]);
  } finally { app.stop(); }
});
