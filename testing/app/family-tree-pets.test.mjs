// The Family Tree draws exactly the widgets the catalog says it implements, and lists the rest (owner, 2026-12-21, of video 08). Pets is a widget of the
// catalog (a pet, and whose pet it is) that the built-in catalog says no picture implements, so on the Linden Family's tree Pip is carried, as film 06 shows
// him. An admin who states in The Platform that the Family Tree implements Pets, and saves, gives every Family Tree a pet at its person's feet: Pip, at
// Hugo's. A widget the catalog does not state is not drawn and what it would draw is carried (no couples without Couples); without Generations the tree
// has nobody to draw.
// Run: node --test testing/app/family-tree-pets.test.mjs        (port 43453)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp } from '../her-app/lib.mjs';
import { familyTreePlan } from '../../app/public/v2/family-tree/plan.js';
import { widgetBindings } from '../../app/lib/catalog.mjs';

const PORT = 43453;
function visitor(origin) {
  let cookie = null;
  const ask = async (method, url, body) => {
    const r = await fetch(origin + url, { method, redirect: 'manual', headers: { 'content-type': 'application/json', ...(cookie ? { cookie } : {}) }, body: body ? JSON.stringify(body) : undefined });
    const set = r.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    return { status: r.status, body: await r.json().catch(() => null) };
  };
  const ok = async (method, url, body) => { const r = await ask(method, url, body); if (r.status !== 200) throw new Error(`${method} ${url}: ${r.status} ${r.body?.error ?? ''}`); return r.body; };
  return { ask, ok };
}
const catalog = JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds/administration.world.json'), 'utf8'));
const treeWidgets = (extra = []) => { const all = widgetBindings(catalog), mine = new Set(['Generations', 'Couples', 'SiblingBar', 'Lineage', ...extra]); return Object.fromEntries(Object.entries(all).filter(([w]) => mine.has(w))); };

test('Pets: carried while the catalog says the tree does not implement it; at Hugo\'s feet once an admin saves that it does', { timeout: 10 * 60 * 1000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: { RUN_AS: '' } });
  const site = async (email) => { const v = visitor(`http://localhost:${PORT}`); await v.ok('POST', '/api/auth/simulated/sign-in', { email }); return v; };
  try {
    const admin = await site('admin@towns.test'), donny = await site('donny@towns.test');
    // Donny's Linden Family, from its template
    const made = await donny.ok('POST', '/api/worlds', { from: 'world:linden-family', label: 'The Linden Family' });
    const lindens = (await donny.ok('GET', '/api/home')).worlds.find((t) => t.label === 'The Linden Family');
    await donny.ok('POST', '/api/houses/open', { at: { world: lindens.slug, number: 1 } });
    const view = await donny.ok('GET', '/api/world');
    let widgets = (await donny.ok('GET', '/api/visualizers/FamilyTree')).widgets;
    assert.ok(!widgets.Pets, 'the built-in catalog: the tree does not implement Pets');
    let plan = familyTreePlan(view, widgets);
    assert.deepEqual(plan.pets, [], 'no pet drawn');
    assert.ok(plan.carried.some((c) => c.id === 'Pip'), 'Pip is carried, as film 06 shows him');
    // The admin says, in The Platform, that the Family Tree implements Pets, and saves: the catalog everybody reads
    const { slug, number } = await admin.ok('POST', '/api/administration');
    await admin.ok('POST', '/api/houses/open', { at: { world: slug, number } });
    await admin.ok('POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'FamilyTree', property: 'implements', object: 'Pets' }] });
    await admin.ok('POST', '/api/world-admin/save', { name: 'the family tree draws pets' });
    await admin.ok('POST', '/api/copies/site/pull');
    await donny.ok('POST', '/api/houses/open', { at: { world: lindens.slug, number: 1 } });
    widgets = (await donny.ok('GET', '/api/visualizers/FamilyTree')).widgets;
    assert.deepEqual(widgets.Pets?.roles, { pet: 'Pet', petOf: 'isPetOf' }, 'the tree implements Pets now');
    plan = familyTreePlan(await donny.ok('GET', '/api/world'), widgets);
    assert.deepEqual(plan.pets.map((p) => [p.id, p.of, p.state]), [['Pip', 'Hugo', 'stated']], 'Pip sits at Hugo\'s feet');
    assert.ok(!plan.carried.some((c) => c.id === 'Pip'), 'and is no longer carried');
    assert.ok(!plan.carriedKinds.some((k) => k.property === 'isPetOf'), 'is the pet of is a word the tree reads now');
    assert.ok(made);
  } finally { app.stop(); }
});

test('a widget the catalog does not say the tree implements is not drawn, and what it would draw is carried', { timeout: 120000 }, () => {
  const world = JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds/linden-family.world.json'), 'utf8'));
  // the Lindens' answer as the tree reads it: who is a Person (the build's rules would conclude it; here stated in the view), the links as stated
  const people = world.individuals.map((i) => i.id).filter((id) => id !== 'Pip' && !world.facts.some(([s, p, o]) => s === id && p === 'isA' && o !== 'Person'));
  const view = { individuals: world.individuals.map((i) => ({ id: i.id, label: i.label })), isA: [...people.map((id) => ({ individual: id, class: 'Person', stated: false })), { individual: 'Pip', class: 'Pet', stated: true }],
    links: world.facts.filter(([, p]) => ['isParentOf', 'isSpouseOf', 'isSiblingOf', 'isPetOf'].includes(p)).map(([s, p, o]) => ({ subject: s, property: p, object: o, stated: true })), values: [], properties: [] };
  const full = familyTreePlan(view, treeWidgets());
  assert.ok(full.couples.length > 0, 'with Couples: couples');
  const noCouples = familyTreePlan(view, Object.fromEntries(Object.entries(treeWidgets()).filter(([w]) => w !== 'Couples')));
  assert.equal(noCouples.couples.length, 0, 'without Couples: no couple is drawn');
  assert.ok(noCouples.carriedKinds.some((k) => k.property === 'isSpouseOf'), 'and is spouse of is listed as carried');
  assert.deepEqual(noCouples.implemented, ['Generations', 'SiblingBar', 'Lineage']);
  const nobody = familyTreePlan(view, {});
  assert.equal(nobody.people.length, 0, 'without Generations nobody is drawn');
  assert.equal(nobody.carried.length, view.individuals.length, 'and everybody is listed');
  assert.deepEqual(familyTreePlan(view, treeWidgets(['Pets'])).pets.map((p) => p.of), ['Hugo'], 'with Pets: Pip at Hugo\'s feet');
  assert.throws(() => familyTreePlan(view, { ...treeWidgets(), Couples: { roles: {} } }), /the role spouseOf of the widget Couples, which it says the Family Tree implements/);
});
