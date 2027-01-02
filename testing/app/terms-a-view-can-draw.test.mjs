// Owner, 2026-12-31: "A world template has specific predicates ... we need to keep track of which ones are supported for each visualizer. And then the UI
// (when adding or changing data on a card) needs to be able to click + and then see a list of all of the different kinds of facts that specific visualizer can
// handle. Like, on the street, the jugglers, and schools, and empty buildings and big schools - these are all things that the visualizer supports. There
// should be a formal way to add those ... an add more - and have it show those extra items to 'turn them on' and basically define them in the ontology."
//
// Which terms a view draws is the catalog's say; what a term is, is said where the platform ships it (lib/terms.mjs). A world asks which of them it has
// (GET /api/world/terms) and takes one in with everything it needs ({ op: 'bring', terms }), whatever its type: a world started from scratch, which stands on
// no taxonomy, gets a juggler and a big school on its street the same way a town switches them on.
// Run: node --test testing/app/terms-a-view-can-draw.test.mjs        (ports 44904-44906, 44909)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, PROJECT, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows, builtInWorlds } from '../../app/lib/worldfile.mjs';
import { Workspace } from '../../app/lib/workspace.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { visualizers } from '../../app/lib/catalog.mjs';
import { termsOf, termSources, definitionOf } from '../../app/lib/terms.mjs';
import { openPage } from './browser.mjs';
import { worldOf, change, are } from './world.mjs';

const WORLDS = path.join(PROJECT, 'worlds');
const scratchHub = () => {
  const hubPath = path.join(tempDir('terms-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(WORLDS, 'from-scratch.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
};
const termOf = (answer, view, id) => answer.views.find((v) => v.id === view)?.terms.find((t) => t.id === id);

test('every term a visualizer names is defined by something the platform ships, with all it needs', () => {
  const ws = new Workspace(committedHub()), sources = termSources(builtInWorlds(ws, WORLDS));
  const all = visualizers(ws, WORLDS), undefinedTerms = new Set();
  let terms = 0;
  for (const v of all) for (const t of termsOf(v)) {
    terms++;
    const said = definitionOf(t.id, sources, v.id);
    if (!said) { undefinedTerms.add(t.id); continue; }
    const ids = new Set([...said.parts.classes.map((c) => c.id), ...said.parts.properties.map((p) => p.id), ...said.parts.definitions.map((d) => d.ClassDefinitionId)]);
    assert.ok(ids.has(t.id), `${v.id}: the definition of ${t.id} holds ${t.id}`);
    // (what it is cut out with is whole: every class a kind of fact is said of is there with it)
    for (const p of said.parts.properties) for (const c of [p.domain, p.range]) assert.ok(c == null || ids.has(c), `${v.id}: ${t.id} comes with ${p.id}, said of ${c}, and ${c} does not come with it`);
    for (const c of said.parts.classes) assert.ok(c.subClassOf == null || ids.has(c.subClassOf), `${v.id}: ${t.id} comes with ${c.id}, a kind of ${c.subClassOf}, and ${c.subClassOf} does not come with it`);
  }
  assert.ok(terms > 300, `the catalog's visualizers name ${terms} terms`);
  // (the Kitchen still reads a table written as a text, which a Corner Kitchen saved before 2026-12-31 holds; no world the platform ships says it now)
  assert.deepEqual([...undefinedTerms], ['isForTable'], 'the terms nothing defines');
  // a juggler is the Town's: the class it works out, with the kind of fact it reads and the class that is said of
  const street = all.find((v) => v.id === 'Street'), juggles = definitionOf('Juggles', sources, 'Street');
  assert.ok(termsOf(street).some((t) => t.id === 'Juggles' && t.required), 'the Street draws jugglers');
  assert.deepEqual([juggles.kind, juggles.from, juggles.parts.properties.map((p) => p.id), juggles.parts.classes.map((c) => c.id)], ['defined', 'the Town taxonomy', ['isJuggler'], ['Person']]);
});

// Owner, 2026-12-31: "Why doesn't car ownership show up in the garage world?" The Garage draws a customer, a vehicle and the line "owns" between them (its links on
// hover), and its widgets named the first two and not the third, so a world that took the Garage's terms in was offered no way to say whose car it is.
test('a kind of link a built-in world states between two classes its view draws is a term of that view', () => {
  const ws = new Workspace(committedHub()), builtIns = builtInWorlds(ws, WORLDS), missing = [];
  for (const v of visualizers(ws, WORLDS)) {
    const terms = new Set(termsOf(v).map((t) => t.id));
    for (const t of builtIns.filter((b) => !b.isRandom)) {
      const file = t.read();
      if (!terms.size || !(file.views ?? []).includes(v.id)) continue;
      const stated = new Set((file.facts ?? []).map((f) => f[1]));
      for (const p of file.properties ?? []) {
        const ends = [p.domain, p.range].filter(Boolean);
        if (p.kind === 'link' && stated.has(p.id) && ends.length && ends.every((c) => terms.has(c)) && !terms.has(p.id)) missing.push(`${v.id}: ${p.id} (${t.id})`);
      }
    }
  }
  assert.deepEqual(missing, []);
});

// (2027-01-01: Orders listed when a pizza went into the oven and no pizza, so an empty world could not be filled from its list)
test('a view that draws a fact somebody states draws what the fact is about', () => {
  const ws = new Workspace(committedHub()), sources = termSources(builtInWorlds(ws, WORLDS)), missing = [];
  for (const v of visualizers(ws, WORLDS)) {
    const terms = termsOf(v), ids = new Set(terms.map((t) => t.id));
    for (const t of terms) {
      const d = definitionOf(t.id, sources, v.id), p = d && !d.workedOut ? d.parts.properties.find((x) => x.id === t.id) : null;
      for (const c of [p?.domain, p?.range]) if (c && !ids.has(c)) missing.push(`${v.id}: ${t.id} is said of ${c}`);
    }
  }
  assert.deepEqual(missing, []);
});

test('a world started from scratch takes in a juggler and a big school for its street, and each engine works them out', { timeout: 20 * 60 * 1000 }, async () => {
  const hubPath = scratchHub(), port = 44904;
  const app = await startApp({ port, env: { RULEBOOK_PATH: hubPath } });
  const on = (engine) => fetch(`http://127.0.0.1:${port}/api/world`, { headers: { 'X-ERB-Backend': engine } }).then((r) => r.json());
  try {
    // with the Graph alone it is asked nothing: the Graph draws any world
    assert.deepEqual((await app.api('GET', '/api/world/terms')).views.flatMap((v) => v.terms), [], 'none of its first views names a term');
    await change(app, { op: 'view', id: 'Street', on: true });
    const before = await app.api('GET', '/api/world/terms?page=/street/');
    assert.equal(before.here, 'Street', 'the page /street/ is the Street\'s');
    const juggles = termOf(before, 'Street', 'Juggles');
    assert.deepEqual([juggles.state, juggles.kind, juggles.label, juggles.from, juggles.brings.map((b) => b.id).sort()], ['absent', 'defined', 'Juggler', 'the Town taxonomy', ['Person', 'isJuggler']]);
    assert.ok(before.views.find((v) => v.id === 'Street').terms.every((t) => t.state === 'absent'), 'a world with no term has none of the Street\'s');

    const said = await change(app, { op: 'bring', terms: ['Juggles'] });
    assert.deepEqual([said.brought.terms, said.brought.from, said.brought.added], [['Juggler'], ['the Town taxonomy'], 3], 'the class it works out, its kind of fact, and Person');
    let t = await worldOf(app);
    assert.deepEqual(t.properties.map((p) => p.PropertyId), ['isA', 'isJuggler']);
    assert.deepEqual(t.classes.map((c) => c.id).sort(), ['Juggles', 'Person'].filter((id) => t.classes.some((c) => c.id === id)).sort());
    assert.ok(t.definitions.some((d) => d.ClassDefinitionId === 'Juggles'), 'the world works out who juggles');
    const after = await app.api('GET', '/api/world/terms');
    for (const id of ['Juggles', 'Person']) assert.equal(termOf(after, 'Street', id).state, 'in', `${id} is in the world now`);
    assert.equal(termOf(after, 'Street', 'BigSchool').state, 'absent', 'and what was not asked for is not');

    // a big school comes with the school, the student, the building and who attends; its setting is the world's
    await change(app, { op: 'bring', terms: ['BigSchool'] });
    await change(app, { op: 'join', label: 'Ada', portrait: 'Ada' }, { op: 'join', label: 'Ben', portrait: 'Ben' }, { op: 'join', label: 'Hill School' });
    t = await worldOf(app);
    const ada = t.individuals.find((i) => i.label === 'Ada').id, ben = t.individuals.find((i) => i.label === 'Ben').id, school = t.individuals.find((i) => i.label === 'Hill School').id;
    await change(app, { op: 'state', subject: ada, property: 'isJuggler', value: 'true' }, { op: 'state', subject: school, property: 'isA', objectNamed: 'School' },
      { op: 'state', subject: ada, property: 'attends', object: school }, { op: 'state', subject: ben, property: 'attends', object: school }, { op: 'set', values: { BigSchoolMinSize: 2 } });
    for (const engine of ['typescript', 'postgres', 'owl']) {
      const w = await on(engine);
      assert.ok(!w.error, `${engine}: ${w.error}`);
      assert.deepEqual(are(w, 'Juggles'), [ada], `${engine}: Ada juggles`);
      assert.deepEqual(are(w, 'Student'), [ada, ben].sort(), `${engine}: who attends is a student`);
      assert.deepEqual(are(w, 'BigSchool'), [school], `${engine}: two students make Hill School a big school`);
    }
    // and they are the world's own (its file says them when it goes out: the second bring read the world as its file, the juggler's terms in it, and laid it again)
    t = await worldOf(app);
    for (const id of ['Person', 'School', 'Student', 'Building']) assert.equal(t.classes.find((c) => c.id === id)?.carried, true, `the class ${id} is the world's own`);
    for (const id of ['isJuggler', 'attends']) assert.equal(t.properties.find((p) => p.PropertyId === id)?.IsCarried, true, `the kind of fact ${id} is the world's own`);
    assert.equal(t.world.WorldType, 'World', 'and the world is the type it was');
    // a term no view of the world draws, and a term nothing defines, are refused by name; nothing else is said in the same change
    await assert.rejects(change(app, { op: 'bring', terms: ['isServedAt'] }), /None of this world's views draws a term isServedAt/);
    await assert.rejects(change(app, { op: 'bring', terms: ['Juggles'] }, { op: 'join', label: 'Cy' }), /a change of their own/);
  } finally { app.stop(); }
});

test('a town switches on what its taxonomy has: the same change, and nothing is added', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44905, engine: 'typescript' });
  try {
    await change(app, { op: 'property', property: 'isJuggler', on: false });
    const before = await app.api('GET', '/api/world/terms');
    const juggles = termOf(before, 'Street', 'Juggles');
    assert.equal(juggles.state, 'off', 'a town that keeps is juggler out has the juggler\'s terms, switched out');
    assert.deepEqual(juggles.brings.map((b) => b.id), ['isJuggler'], 'and says what switching it on brings');
    const said = await change(app, { op: 'bring', terms: ['Juggles'] });
    assert.equal(said.brought.added, 0, 'nothing is added to a world whose type has the term');
    assert.ok(said.brought.switchedOn >= 1);
    assert.equal(termOf(await app.api('GET', '/api/world/terms'), 'Street', 'Juggles').state, 'in');
    const t = await worldOf(app);
    assert.ok(t.properties.some((p) => p.PropertyId === 'isJuggler' && p.IsOutOfOntology !== true && p.IsCarried !== true), 'is juggler is the town\'s own kind, switched on');
  } finally { app.stop(); }
});

// Owner, 2027-01-01: "the UI is currently pretty clumsy for adding those predicates manually. We should be able to get a popup - and then tick off all/none/select
// ones etc - and then to click okay and just have it add them all, as a set."
test('one popup, from the gear and from a card: ticks, All and None, what comes with a ticked one, and OK adds the set as one change', { timeout: 300000 }, async () => {
  const hubPath = scratchHub(), port = 44906;
  const app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: hubPath } });
  const box = (sel) => `document.querySelector('#terms-pick ${sel}')`, ticks = `[...document.querySelectorAll('#terms-pick input[data-term]')]`;
  const count = `Number(/\\d+/.exec(${box('.tp-ok')}.textContent)?.[0] ?? 0)`;
  try {
    await change(app, { op: 'view', id: 'Street', on: true });
    await change(app, { op: 'view', id: 'Garage', on: true });
    await change(app, { op: 'join', label: 'Ada', portrait: 'Ada' });
    const ada = (await worldOf(app)).individuals[0].id;
    const page = await openPage(`http://127.0.0.1:${port}/street/?backend=typescript`, { timeoutMs: 60000 });
    try {
      // from the gear
      await page.until(`document.getElementById('street-gear') && !document.getElementById('street-gear').hidden`, 'the gear');
      await page.run(`document.getElementById('street-gear').click()`);
      await page.until(`document.querySelector('#street-settings [data-ss-tab="ontology"]')`, 'the gear\'s Ontology half');
      await page.run(`document.querySelector('#street-settings [data-ss-tab="ontology"]').click()`);
      await page.until(`document.querySelector('[data-more-terms]')`, 'the gear offers more kinds of fact');
      await page.run(`document.querySelector('[data-more-terms]').click()`);
      await page.until(`document.getElementById('terms-pick')?.open`, 'the popup');
      assert.deepEqual(await page.run(`[...document.querySelectorAll('#terms-pick [data-view]')].map((b) => [b.dataset.view, b.getAttribute('aria-selected')])`), [['Street', 'true'], ['Garage', 'false']], 'a tab for each view, the one in front first and open');
      assert.equal(await page.run(box('.tp-ok') + '.disabled'), true, 'nothing ticked: nothing to add');
      // All, then None
      await page.run(box('.tp-all') + '.click()');
      assert.ok(await page.run(`${ticks}.length > 15 && ${ticks}.every((i) => i.checked)`), 'All ticks every one the view draws');
      await page.run(box('.tp-none') + '.click()');
      assert.ok(await page.run(`${ticks}.every((i) => !i.checked)`), 'None takes them back');
      // one of them: what it cannot do without is ticked with it, and says so
      await page.run(box('input[data-term="BigSchool"]') + '.click()');
      assert.deepEqual(await page.run(`['School', 'Student', 'attends'].map((id) => { const i = document.querySelector('#terms-pick input[data-term="' + id + '"]'); return [i.checked, i.disabled, /Big school/.test(i.closest('label').textContent)]; })`), [[true, true, true], [true, true, true], [true, true, true]], 'School, Student and attends come with Big school');
      // one of another view, and the words typed find it
      await page.run(box('[data-view="Garage"]') + '.click()');
      await page.run(`(() => { const f = ${box('.tp-find')}; f.value = 'owns'; f.dispatchEvent(new Event('input', { bubbles: true })); })()`);
      assert.ok(await page.run(`${ticks}.some((i) => i.dataset.term === 'owns') && ${ticks}.length < 6`), 'found by a word');
      assert.match(await page.run(box('input[data-term="owns"]') + `.closest('label').textContent`), /Customer → Vehicle/, 'and it says what it joins');
      await page.run(box('input[data-term="owns"]') + '.click()');
      const n = await page.run(count);
      assert.ok(n >= 5, `the button counts what is ticked over both views and what comes along (${n})`);
      const undoBefore = (await app.api('GET', '/api/world-admin/changes'));
      await page.run(box('.tp-ok') + '.click()');
      await page.until(`!document.getElementById('terms-pick')`, 'OK closes the popup once the world has them');
      const t = await worldOf(app);
      for (const id of ['attends', 'owns']) assert.ok(t.properties.some((p) => p.PropertyId === id && p.IsOutOfOntology !== true), `${id} is in the world`);
      assert.ok(t.definitions.some((d) => d.ClassDefinitionId === 'BigSchool'));
      assert.ok(!t.definitions.some((d) => d.ClassDefinitionId === 'Juggles'), 'and nothing that was not ticked');
      await app.api('POST', '/api/edits/undo');
      const back = await worldOf(app);
      assert.ok(!back.properties.some((p) => ['attends', 'owns'].includes(p.PropertyId)), 'one Undo takes the whole set back');
      assert.ok(undoBefore);
      // Cancel changes nothing
      await page.reload();
      // from a card beside the Street
      await page.until(`window.card && document.getElementById('street-gear')`, 'the street');
      await page.run(`window.card.show(${JSON.stringify(ada)}, document.getElementById('street-gear')); window.__card = document.querySelector('#card-pop iframe'); true`);
      await page.until(`__card.contentDocument?.querySelector('#person-pop [data-view-terms]')`, 'Ada\'s card, with the + of what its view draws');
      await page.run(`__card.contentDocument.querySelector('#person-pop [data-view-terms]').click()`);
      await page.until(`document.getElementById('terms-pick')?.open`, 'the same popup, over the whole page and not inside the card');
      await page.run(box('input[data-term="hasFavoriteColor"]') + '.click()');
      await page.run(box('.tp-cancel') + '.click()');
      await page.until(`!document.getElementById('terms-pick')`, 'Cancel');
      assert.ok(!(await worldOf(app)).properties.some((p) => p.PropertyId === 'hasFavoriteColor'), 'Cancel changes nothing');
      await page.run(`__card.contentDocument.querySelector('#person-pop [data-view-terms]').click()`);
      await page.until(`document.getElementById('terms-pick')?.open`, 'open again');
      for (const id of ['hasFavoriteColor', 'Juggles']) await page.run(box(`input[data-term="${id}"]`) + '.click()');
      await page.run(box('.tp-ok') + '.click()');
      await page.until(`!document.getElementById('terms-pick') && __card.contentDocument.querySelector('#person-pop input[data-value="hasFavoriteColor"]') && __card.contentDocument.querySelector('#person-pop input[data-value="isJuggler"]')`, 'both are boxes on the card, which is still open');
      assert.deepEqual(await page.errors(), []);
    } finally { await page.close(); }
  } finally { app.stop(); }
});

test('All, for every view the platform ships: a world started from scratch takes the whole set in at once and is computed', { timeout: 10 * 60 * 1000 }, async () => {
  const hubPath = scratchHub(), port = 44909;
  const app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: hubPath } });
  const ws = new Workspace(committedHub()), views = visualizers(ws, WORLDS).filter((v) => termsOf(v).length).map((v) => v.id);
  const trouble = [];
  try {
    assert.ok(views.length >= 12, `views with terms: ${views.join(', ')}`);
    for (const id of views) {
      await change(app, { op: 'view', id, on: true });
      const { here, views: now } = await app.api('GET', `/api/world/terms?view=${id}`);
      assert.equal(here, id);
      const all = now.find((v) => v.id === id).terms.filter((t) => t.state === 'absent' || t.state === 'off').map((t) => t.id);
      try {
        await change(app, { op: 'bring', terms: all });
        const left = (await app.api('GET', `/api/world/terms?view=${id}`)).views.find((v) => v.id === id).terms.filter((t) => t.state !== 'in' && t.state !== 'undefined').map((t) => t.id);
        if (left.length) trouble.push(`${id}: still not in the world: ${left.join(', ')}`);
        await app.api('POST', '/api/edits/undo');
      } catch (e) { trouble.push(`${id}: ${e.message.slice(0, 300)}`); }
      await app.api('POST', '/api/edits/undo');         // (the view itself)
    }
    assert.deepEqual(trouble, []);
  } finally { app.stop(); }
});
