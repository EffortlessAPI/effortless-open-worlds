// The Family Tree (app/public/family-tree/), a visualizer of a world of type Town: the world's families drawn as a family tree from GET /api/world, with
// the terms it draws bound by the platform's catalog (worlds/administration.world.json: the tree's widgets). The Linden Family (worlds/linden-family.world.json)
// is the built-in world that shows it: a child stated from the child's end hangs from that parent only by the Inverse rule, a marriage stated once puts the
// other spouse beside them only by the Symmetric rule, a grandparent is the Property chain's, and every ancestor above a parent is the Transitive rule's.
// Run: node --test testing/app/family-tree-visualizer.test.mjs        (ports 44111-44115)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { familyTreePlan, treeLayout } from '../../app/public/family-tree/plan.js';
import { openPage } from './browser.mjs';
import { shotsDir } from '../her-app/lib.mjs';

const SHOTS = shotsDir('D');
const shot = (page, name) => { fs.mkdirSync(SHOTS, { recursive: true }); return page.shot(path.join(SHOTS, name), { width: 1500, height: 1160 }); };

// A built-in world, laid over a copy of the build's rulebook file: the rows a copy of the site is handed its world by.
function world(file) {
  const hubPath = path.join(tempDir('family-tree-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', file), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const edit = (app, ...ops) => app.api('POST', '/api/world/edit', { ops });
const plan = (page) => page.run('window.familyTree.plan()');
const genOf = async (page) => Object.fromEntries((await plan(page)).people.map((p) => [p.id, p.generation]));
const familyOf = async (page, child) => (await plan(page)).families.find((f) => f.children.includes(child));
const centre = (page, selector) => page.run(`(() => { const r = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
const settled = (page) => page.until('window.familyTree.plan().people.every((p) => { const a = window.familyTree.at(p.id); return a && Math.abs(a.x - a.tx) < 1 && Math.abs(a.y - a.ty) < 1; })', 'everybody in their place');

test('The Linden Family: four generations, couples side by side, each child under the parents the world concludes, ancestors lit when one is picked', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44111, env: { RULEBOOK_PATH: world('linden-family.world.json') } });
  const page = await openPage('http://127.0.0.1:44111/family-tree/');
  try {
    await page.until('window.familyTree?.plan() && document.querySelectorAll(".person").length === 9', 'the nine people');
    // The generations are the parent links' (Desmond and Iris married in, Gus is a sibling of Finn: each stands in the row of who places them).
    assert.deepEqual(await genOf(page), { Ada: 0, Bruno: 0, Carla: 1, Desmond: 1, Ella: 2, Finn: 2, Gus: 2, Iris: 2, Hugo: 3 });
    const p = await plan(page);
    assert.deepEqual(p.carried.map((c) => c.id), ['Pip', 'Flat4B', 'Flat7A', 'HollyFarm', 'MapleCourt'], 'the dog is no person, and the four homes (the Family Map\'s) are places: carried');
    assert.ok(p.carriedKinds.some((k) => k.property === 'isPetOf'), 'and whose pet it is, a kind of fact the tree does not draw');
    // Symmetric: each marriage is stated once; the other way round is concluded, so both stand side by side, and Iris (no parents, no children) is placed only by it.
    assert.deepEqual(p.couples.map((c) => [c.a, c.b, c.ab, c.ba]), [['Ada', 'Bruno', 'stated', 'concluded'], ['Carla', 'Desmond', 'stated', 'concluded'], ['Ella', 'Iris', 'stated', 'concluded']]);
    assert.equal(p.people.find((x) => x.id === 'Iris').placedBy, 'spouse');
    assert.equal(p.people.find((x) => x.id === 'Gus').placedBy, 'sibling');
    // Inverse: Carla is stated a child of Bruno, from the child's end: the tree hangs her from those parents by the concluded parent link. Finn's parents are both stated
    // from the parents' end, so his line is solid like Ella's (owner, 2026-12-23, watching the film: "why is Finn not a solid line like every other real child of Carla and Desmond").
    assert.equal(await page.run('(() => { const c = document.querySelector(".kin-line.drop[data-child=Finn]").classList; return c.contains("stated") && !c.contains("concluded"); })()'), true, 'Finn\'s line is stated, like Ella\'s');
    assert.deepEqual((await familyOf(page, 'Carla')).parents, ['Ada', 'Bruno']);
    assert.deepEqual((await familyOf(page, 'Finn')).parents, ['Carla', 'Desmond']);
    assert.deepEqual((await familyOf(page, 'Finn')).children, ['Ella', 'Finn', 'Gus'], 'Gus hangs under his half-brother\'s bar by his own sibling link');
    assert.equal(await page.run('document.querySelector(".kin-line[data-parent=Bruno]").classList.contains("concluded")'), true, 'Bruno\'s line is the Inverse rule\'s: dashed');
    assert.equal(await page.run('document.querySelector(".kin-line[data-parent=Ada]").classList.contains("stated")'), true);
    // Drawn as the plan says: each generation lower than the last, each couple side by side, each child under their parents.
    await settled(page);
    const at = async (id) => page.run(`window.familyTree.at(${JSON.stringify(id)})`);
    assert.ok((await at('Ada')).y < (await at('Carla')).y && (await at('Carla')).y < (await at('Ella')).y && (await at('Ella')).y < (await at('Hugo')).y, 'each generation below the last');
    for (const [a, b] of [['Ada', 'Bruno'], ['Carla', 'Desmond'], ['Ella', 'Iris']]) assert.ok(Math.abs((await at(a)).x - (await at(b)).x) < 130, `${a} beside ${b}`);
    assert.ok(Math.abs((await at('Hugo')).x - (await at('Ella')).x) < 130, 'Hugo under his mother');
    await shot(page, 'family-tree.png');

    // Picked, Hugo has no ancestor yet: this world's `uses` switches isAncestorOf out and never states isGrandparentOf, so the strip offers neither (a world shows only
    // its own kinds, 2026-12-22: bringing a kind in is the gear's job). The gear's own switch (the world edit it sends) brings each in: then Hugo lights every
    // ancestor the world has for him: his mother (Subproperty), and above her (Transitive); his grandparents are the chain's.
    await page.run('window.familyTree.pick("Hugo")');
    await page.until('document.querySelector("#lineage .chip, #lineage .none")', 'the strip is drawn');
    assert.equal(await page.run('document.querySelectorAll("#lineage [data-bring-in]").length'), 0, 'no pill for a kind the world does not use');
    assert.deepEqual((await page.run('window.familyTree.lit()')).ancestors, [], 'no ancestor while the kind is out of the ontology');
    for (const kind of ['isAncestorOf', 'isGrandparentOf']) await edit(app, { op: 'property', property: kind, on: true });
    assert.equal((await app.api('GET', '/api/world')).properties.find((p) => p.PropertyId === 'isAncestorOf').IsOutOfOntology, false, 'in the world\'s ontology now');
    await page.run('window.scrollTo(0, 0)');
    await page.until('window.familyTree.lit().ancestors.length === 5 && window.familyTree.lit().grandparents.length === 2', 'five ancestors lit');
    assert.deepEqual(await page.run('window.familyTree.lit()'), { ancestors: ['Ada', 'Bruno', 'Carla', 'Desmond', 'Ella'], grandparents: ['Carla', 'Desmond'], descendants: [], lines: await page.run('window.familyTree.lit().lines') });
    assert.ok((await page.run('window.familyTree.lit().lines')) >= 6, 'the tree\'s lines from Hugo up to Ada and Bruno are lit');
    // The yellow stays on Hugo's own line (owner, 2026-12-23, watching the film): the bar over Ella, Finn and Gus is lit only between Ella's drop and her parents' lines, never
    // out to Finn or Gus, who are not in Hugo's direct ancestry.
    const litBars = await page.run('[...document.querySelectorAll(".kin-line.bar-lit.lit")].map((e) => e.getAttribute("d"))');
    assert.ok(litBars.length >= 2, `a lit stretch of bar for each family on Hugo's line (${litBars})`);
    const xOf = async (id) => (await page.run(`window.familyTree.at(${JSON.stringify(id)})`)).x;
    const [finnX, gusX] = [await xOf('Finn'), await xOf('Gus')];
    for (const d of litBars) { const m = /M([\d.]+) [\d.]+H([\d.]+)/.exec(d); assert.ok(m, d); assert.ok(Math.max(+m[1], +m[2]) < Math.min(finnX, gusX) - 10, `a lit bar (${d}) stops short of Finn (${finnX}) and Gus (${gusX})`); }
    assert.equal(await page.run('document.querySelectorAll(".kin-line.drop.lit").length'), 3, 'a lit drop for each of Hugo, Ella and Carla, and none for Finn or Gus');
    assert.match(await page.run('document.getElementById("lineage").textContent'), /Hugo.*Aida.*Bruno.*Carla.*Desmond.*Ella/);
    // Hover draws the links among those drawn (the shared LinksOnHover widget): Hugo's mother, stated; an ancestor, concluded.
    await page.run('window.familyTree.point("Hugo")');
    const related = await page.run('window.familyTree.related()');
    assert.ok(related.some((l) => l.s === 'Ella' && l.o === 'Hugo' && l.words === 'is parent of' && l.state === 'stated'));
    assert.ok(related.some((l) => l.s === 'Ada' && l.o === 'Hugo' && l.state === 'concluded'), 'Ada is his ancestor, concluded');
    await new Promise((r) => setTimeout(r, 500));
    await shot(page, 'family-tree-hugo-hover.png');
    await page.run('window.familyTree.point(null)');
    await new Promise((r) => setTimeout(r, 600));
    await shot(page, 'family-tree-hugo.png');

    // Transitive off: only Hugo's mother is still his ancestor (a parent is one by the Subproperty rule); the gold goes from everybody above her.
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'rule', rule: 'transitive', on: false }] });
    await page.until('JSON.stringify(window.familyTree.lit().ancestors) === JSON.stringify(["Ella"])', 'only Ella lit');
    assert.deepEqual((await page.run('window.familyTree.lit()')).grandparents, ['Carla', 'Desmond'], 'the grandparents are still the chain\'s');
    await new Promise((r) => setTimeout(r, 600));
    await shot(page, 'family-tree-no-transitive.png');
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'rule', rule: 'transitive', on: true }] });
    await page.until('window.familyTree.lit().ancestors.length === 5', 'the five again');
    await page.run('window.familyTree.unpick()');

    // Inverse off: Bruno is no parent of Carla (stated from her end); Carla hangs from her mother alone, and Finn, stated from both his parents' ends, keeps both.
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'rule', rule: 'inverse', on: false }] });
    await page.until('window.familyTree.plan().families.find((f) => f.children.includes("Carla")).parents.join() === "Ada"', 'Carla under Ada alone');
    assert.deepEqual((await familyOf(page, 'Carla')).parents, ['Ada']);
    assert.deepEqual((await familyOf(page, 'Finn')).parents, ['Carla', 'Desmond'], 'Finn keeps both parents: each is stated from the parent\'s end');
    assert.deepEqual((await familyOf(page, 'Ella')).parents, ['Carla', 'Desmond']);
    assert.equal((await plan(page)).people.find((x) => x.id === 'Bruno').placedBy, 'spouse', 'Bruno stands beside Ada by their marriage alone');
    await new Promise((r) => setTimeout(r, 1500));
    await shot(page, 'family-tree-no-inverse.png');
    // Symmetric off: Iris and Gus are said to be somebody's spouse and sibling only from the other end: nothing places them, nothing says they are people.
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'rule', rule: 'inverse', on: true }, { op: 'rule', rule: 'symmetric', on: false }] });
    await page.until('window.familyTree.plan().carried.map((c) => c.id).sort().join() === "Flat4B,Flat7A,Gus,HollyFarm,Iris,MapleCourt,Pip"', 'Iris and Gus carried');
    assert.deepEqual((await plan(page)).couples.map((c) => [c.a, c.b, c.ab, c.ba]), [['Ada', 'Bruno', 'stated', null], ['Carla', 'Desmond', 'stated', null]], 'each marriage one way only');
    assert.equal(await page.run('document.querySelectorAll(".bond.one-way").length'), 2, 'drawn as one way, with an arrow');
    await new Promise((r) => setTimeout(r, 1500));
    await shot(page, 'family-tree-no-symmetric.png');
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'rule', rule: 'symmetric', on: true }] });
    await page.until('window.familyTree.plan().people.length === 9', 'the nine again');

    // A fact changed elsewhere is drawn again within seconds: Iris is Hugo's parent too, so he hangs from both of them.
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'Iris', property: 'isParentOf', object: 'Hugo' }] });
    await page.until('window.familyTree.plan().families.find((f) => f.children.includes("Hugo")).parents.join() === "Ella,Iris"', 'Hugo under Ella and Iris');

    // Dragged with the mouse onto Desmond, Gus is said to be Desmond's child: stated, and he hangs from Desmond.
    await settled(page);
    const gus = await centre(page, '.person[data-person=Gus] .ring');
    const des = await centre(page, '.person[data-person=Desmond] .ring');
    await page.drag(gus[0], gus[1], des[0], des[1], { steps: 14 });
    await page.until('!document.getElementById("link-menu").hidden', 'the link menu');
    assert.match(await page.run('document.getElementById("link-menu").textContent'), /Gus is a child of Desmond/);
    await page.run('document.querySelector("#link-menu [data-choice=child]").click()');
    await page.until('window.familyTree.plan().lineage.Gus.parents.join() === "Desmond"', 'Gus under Desmond');
    const world = await app.api('GET', '/api/world');
    assert.ok(world.links.some((l) => l.subject === 'Desmond' && l.property === 'isParentOf' && l.object === 'Gus' && l.stated), 'stated in the world');
    assert.equal((await plan(page)).people.find((x) => x.id === 'Gus').placedBy, 'parents');
    await new Promise((r) => setTimeout(r, 1800));
    await shot(page, 'family-tree-after.png');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('the tests\' world (the default world\'s people): Otto above Martin above Donny, Clara beside Martin, whoever has no family on the bench', { timeout: 180000 }, async () => {
  const app = await startApp({ port: 44112 });
  const page = await openPage('http://127.0.0.1:44112/family-tree/');
  try {
    await page.until('window.familyTree?.plan()?.people.length > 0', 'the tree');
    const g = await genOf(page);
    assert.ok(g.Otto < g.Martin && g.Martin < g.Donny, 'three generations');
    assert.equal(g.Clara, g.Martin, 'Clara in Martin\'s row');
    assert.ok((await plan(page)).couples.some((c) => [c.a, c.b].sort().join() === 'Clara,Martin'));
    assert.ok(await page.run('document.getElementById("note").hidden'), 'a world with families says nothing of having none');
    await new Promise((r) => setTimeout(r, 1500));
    await shot(page, 'family-tree-default.png');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('Transitive Town: five generations from parent links alone, every ancestor of the youngest lit', { timeout: 180000 }, async () => {
  const app = await startApp({ port: 44113, env: { RULEBOOK_PATH: world('../testing/fixtures/transitive-town.world.json') } });
  const page = await openPage('http://127.0.0.1:44113/family-tree/');
  try {
    await page.until('window.familyTree?.plan()?.people.length === 6', 'the six people');
    assert.deepEqual(await genOf(page), { Greta: 0, Hanne: 1, Otto: 2, Lena: 3, Piet: 4, Nina: 4 });
    await page.run('window.familyTree.pick("Nina")');
    await page.until('window.familyTree.lit().ancestors.length === 4', 'four ancestors');
    assert.deepEqual((await page.run('window.familyTree.lit()')).ancestors, ['Greta', 'Hanne', 'Lena', 'Otto']);
    await new Promise((r) => setTimeout(r, 1200));
    await shot(page, 'family-tree-transitive-town.png');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('a world with no family opens, says so in words, and lists everything it carries', { timeout: 180000 }, async () => {
  const app = await startApp({ port: 44114, env: { RULEBOOK_PATH: world('brake-job.world.json') } });
  const page = await openPage('http://127.0.0.1:44114/family-tree/');
  try {
    const world = await app.api('GET', '/api/world');
    await page.until('window.familyTree?.plan() && !document.getElementById("note").hidden', 'the note');
    assert.match(await page.run('document.getElementById("note").textContent'), new RegExp(`^${world.world.Label} has no family`));
    assert.equal(await page.run('document.querySelectorAll(".person").length'), 0, 'nothing drawn as what it is not');
    assert.equal(await page.run('document.querySelectorAll("#carried-things [data-unknown]").length'), world.individuals.length, 'every individual is listed as carried');
    await shot(page, 'family-tree-none.png');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('the Family Tree is one + away on every world of type Town, and a view once installed', { timeout: 120000 }, async () => {
  const app = await startApp({ port: 44115 });
  // (the tests' world names no views, and its type suggests the Street and the forms: the FamilyTree is one + away, and installed here; owner, 2026-12-20)
  assert.ok((await app.api('GET', '/api/views')).available.some((v) => v.id === 'FamilyTree'), 'the + offers the FamilyTree');
  await app.api('POST', '/api/world/edit', { ops: [{ op: 'view', id: 'FamilyTree', on: true, at: 1 }] });
  const page = await openPage('http://127.0.0.1:44115/?stop=street&visualizer=FamilyTree');
  try {
    const { type, visualizers } = await app.api('GET', '/api/visualizers');
    assert.equal(type, 'Town');
    const tree = visualizers.find((v) => v.id === 'FamilyTree');
    assert.deepEqual([tree?.page, tree?.hosting, tree?.canShow], ['/family-tree/', 'in-page', true]);
    assert.ok(['Generations', 'Couples', 'SiblingBar', 'Lineage', 'Unknowns', 'LinksOnHover'].every((w) => tree.implements.includes(w)));
    assert.equal(tree.widgets.Generations.roles.parentOf, 'isParentOf', 'the terms are the catalog\'s');
    assert.ok((await app.api('GET', '/api/views')).views.some((v) => v.id === 'FamilyTree'), 'the Family Tree is one of the world\'s views, once installed');
    await page.until(`document.body.dataset.visualizer === 'FamilyTree'`, 'the Family Tree view');
    assert.match(await page.run(`document.getElementById('stop-editor').src`), /\/family-tree\//);
    await page.until(`(() => { const d = document.getElementById('stop-editor').contentDocument; return d && d.defaultView.familyTree?.plan(); })()`, 'the tree in the left frame');
    await new Promise((r) => setTimeout(r, 2500));
    await shot(page, 'family-tree-in-stop.png');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('the plan reads only the terms the catalog binds, and one way round', () => {
  const P = (id) => ({ id, label: id });
  const view = {
    individuals: ['Ma', 'Pa', 'Kid', 'Pal', 'Cat'].map(P),
    isA: ['Ma', 'Pa', 'Kid', 'Pal'].map((individual) => ({ individual, class: 'Human' })),
    links: [{ subject: 'Ma', property: 'begat', object: 'Kid', stated: true }, { subject: 'Kid', property: 'begotBy', object: 'Pa', stated: true },
      { subject: 'Ma', property: 'weds', object: 'Pa', stated: true }, { subject: 'Kid', property: 'kin', object: 'Pal', stated: true },
      { subject: 'Cat', property: 'likes', object: 'Kid', words: 'likes', stated: true }],
    values: [{ property: 'year', individual: 'Ma', value: 1970 }],
  };
  const roles = (r) => ({ roles: r });
  const bindings = { Generations: roles({ person: 'Human', parentOf: 'begat', born: 'year' }), Couples: roles({ spouseOf: 'weds' }), SiblingBar: roles({ siblingOf: 'kin' }),
    Lineage: roles({ ancestorOf: 'forebearOf', grandparentOf: 'grandOf' }) };
  const plan = familyTreePlan(view, bindings);
  // Pa is the Kid's parent only from the Kid's end (a term the tree does not read): he is no parent here, and stands beside Ma by her marriage alone.
  assert.deepEqual(plan.families.map((f) => [f.parents, f.children]), [[['Ma'], ['Kid']]]);
  assert.deepEqual(plan.people.map((p) => [p.id, p.generation, p.placedBy]), [['Ma', 0, 'parents'], ['Kid', 1, 'parents']]);
  // Pa's marriage is Ma's link, not his; the Pal's sibling link is the Kid's: nothing of their own places them.
  assert.deepEqual(plan.loose.map((p) => p.id), ['Pa', 'Pal']);
  assert.equal(plan.people[0].born, 1970);
  assert.deepEqual(plan.carried.map((c) => c.id), ['Cat']);
  assert.deepEqual(plan.carriedKinds.map((k) => k.property).sort(), ['begotBy', 'likes']);
  const lay = treeLayout(plan);
  assert.ok(Math.abs(lay.x.get('Ma') - lay.x.get('Kid')) < 1, 'a parent over an only child');
  assert.throws(() => familyTreePlan(view, { ...bindings, Lineage: roles({}) }), /role ancestorOf of the widget Lineage/);
});
