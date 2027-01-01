// Owner, 2027-01-01: "When you are picking a new thing to add to the world we only need a name and (optionally) a picture", and "We should [have] a whole
// list of unique pictures, named, and searchable with jobs, kinds of buildings, kinds of objects, etc. Let's aim for like 150 of them." Until this date the
// pictures a new thing could wear were the world's own spare portraits and the people of the other built-in worlds. The library is the rulebook's Pictures
// table; GET /api/pictures lists it, and a picture is worn by naming it: { op: 'join', label, picture } and { op: 'portrait', id, picture }. A picture that is
// worn is a portrait of that world, so the world's file goes out with it.
// Run: node --test testing/app/picture-library.test.mjs        (port 44930)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { worldOf, change } from './world.mjs';
import { portraitSpec } from '../../app/lib/portraits.mjs';

const KINDS = ['People', 'Jobs', 'Buildings', 'Places', 'Vehicles', 'Objects', 'Papers and money', 'Animals', 'Food'];

test('the library lists at least 150 pictures, each with a name of its own, a group and words to find it by', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44930 });
  try {
    const { kinds, pictures } = await app.api('GET', '/api/pictures');
    assert.ok(pictures.length >= 150, `${pictures.length} pictures`);
    assert.deepEqual(kinds, KINDS, 'the groups, in the order the chooser files them');
    for (const what of ['id', 'label', 'image']) assert.equal(new Set(pictures.map((p) => p[what])).size, pictures.length, `every picture has its own ${what}`);
    for (const p of pictures) {
      assert.ok(KINDS.includes(p.kind), `${p.label} is filed under ${p.kind}`);
      assert.ok(p.keywords.length > 0 && p.keywords.every((k) => k === k.toLowerCase() && !/\s/.test(k)), `${p.label} has words to find it by`);
      assert.match(p.image, /^data:image\/svg\+xml/, `${p.label} is a picture a page can show`);
    }
    // what the owner named: jobs, kinds of buildings, kinds of objects
    const found = (word) => pictures.filter((p) => p.label.toLowerCase().includes(word) || p.keywords.includes(word)).map((p) => p.label);
    assert.ok(found('accountant').includes('Accountant'));
    assert.ok(found('building').length >= 10, 'a search for "building" finds the buildings');
    assert.ok(found('invoice').includes('Invoice') && found('payment').length >= 2 && found('tax').includes('Tax return'));

    // Somebody new by a name, wearing a picture of the library: one change, and the picture is a portrait of this world.
    const before = (await worldOf(app)).portraits.length;
    await change(app, { op: 'join', label: 'Bob', picture: 'Accountant' });
    let t = await worldOf(app);
    const bob = t.individuals.find((i) => i.label === 'Bob'), accountant = pictures.find((p) => p.id === 'Accountant');
    assert.equal(bob.image, accountant.image, 'Bob wears the accountant');
    assert.equal(t.portraits.length, before + 1);
    assert.equal(t.portraits.find((p) => String(p.PortraitId) === String(bob.portrait)).DisplayName, 'Accountant');
    // A second one wearing the same picture: no second portrait.
    await change(app, { op: 'join', label: 'Linda', picture: 'Accountant' });
    t = await worldOf(app);
    assert.equal(t.portraits.length, before + 1);
    assert.equal(t.individuals.find((i) => i.label === 'Linda').image, accountant.image);
    // Somebody who is here already changes picture the same way.
    await change(app, { op: 'portrait', id: bob.id, picture: 'OfficeBuilding' });
    t = await worldOf(app);
    assert.equal(t.individuals.find((i) => i.label === 'Bob').image, pictures.find((p) => p.id === 'OfficeBuilding').image);
    // A picture the library does not have is refused by name, and nothing joins.
    await assert.rejects(change(app, { op: 'join', label: 'Nobody', picture: 'Unicorn' }), /Unicorn/);
    assert.ok(!(await worldOf(app)).individuals.some((i) => i.label === 'Nobody'));
    // A world's file says a portrait as the description it was drawn from (worldfile.mjs pictureOf): this one, its emoji.
    assert.deepEqual(portraitSpec((await worldOf(app)).individuals.find((i) => i.label === 'Linda').image), { emoji: '🧑‍💼' });
  } finally { app.stop(); }
});
