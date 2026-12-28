// The Class tree (app/public/class-tree/), a visualizer of a world of any type: every class under the class it is a kind of, who is stated to be in each
// and who the rules put there, the classes that share no member, the classes the world works out and the classes nothing can be. Held here on The Open
// Crust (worlds/open-crust.world.json): the plan is the world's own answer; a drop on a class is one fact; a clash is the world's finding; and it opens on
// a world of another type with nothing typed for it.
// Run: node --test testing/app/class-tree-visualizer.test.mjs        (ports 44721-44723)        PIZZA_SHOTS=<folder> keeps the pictures
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, tempDir } from '../her-app/lib.mjs';
import { classTreePlan } from '../../app/public/class-tree/plan.js';
import { openPage } from './browser.mjs';
import { pizzaHub, stated } from './pizza-world.mjs';
import { change, worldOf } from './world.mjs';

const SHOTS = process.env.PIZZA_SHOTS || tempDir('class-tree-shots-');
const shot = (page, name, size = { width: 1100, height: 1300 }) => { fs.mkdirSync(SHOTS, { recursive: true }); return page.shot(path.join(SHOTS, name), size); };
const centre = (page, selector) => page.run(`(() => { const el = document.querySelector(${JSON.stringify(selector)}); el.scrollIntoView({ block: 'center' }); const r = el.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);

test('the plan is the world\'s stated tree of classes, with who is stated to be in each and who the rules put there', { timeout: 240000 }, async () => {
  const app = await startApp({ port: 44721, engine: 'typescript', env: { RULEBOOK_PATH: pizzaHub() } });
  try {
    const world = await worldOf(app), widgets = (await app.api('GET', '/api/visualizers/ClassTree')).widgets;
    assert.deepEqual(Object.keys(widgets).sort(), ['Clashes', 'ClassBranches', 'ClassMembers']);
    const p = classTreePlan(world, widgets), node = (id) => p.nodes.find((n) => n.id === id);
    // The tree is the world's own: each class under the class it says it is a kind of.
    assert.deepEqual(['Food', 'Pizza', 'PizzaTopping', 'VegetableTopping', 'PepperTopping'].map((id) => [id, node(id).parent, node(id).depth]),
      [['Food', null, 0], ['Pizza', 'Food', 1], ['PizzaTopping', 'Food', 1], ['VegetableTopping', 'PizzaTopping', 2], ['PepperTopping', 'VegetableTopping', 3]]);
    // A class the world works out stands under the class its own definition names, and says what makes somebody one.
    assert.deepEqual([node('SpicyPizza').parent, !!node('SpicyPizza').defined, node('SpicyPizza').defined.meaning.startsWith('A pizza with at least one spicy topping')], ['Pizza', true, true]);
    assert.equal(node('SpicyTopping').parent, 'PizzaTopping');
    // Who is in a class: the jalapeño is STATED a pepper topping, and a vegetable topping, a topping and food by the Subclass rule; counted in each, listed under the narrowest.
    const jalapeno = (id) => node(id).members.find((m) => m.id === 'Jalapeno');
    assert.deepEqual([jalapeno('PepperTopping').stated, jalapeno('PepperTopping').narrowest], [true, true]);
    assert.deepEqual([jalapeno('VegetableTopping').stated, jalapeno('VegetableTopping').narrowest, jalapeno('VegetableTopping').rules], [false, false, ['subclass']]);
    assert.deepEqual([node('PizzaTopping').count, node('PizzaTopping').statedCount], [4, 0]);
    // Nobody is stated a pizza: both are concluded ones, listed under Pizza and under each class the world works out for them. The rules that conclude
    // Pizza are Domain and range and, since a pizza's stages are classes of the world defined as kinds of pizza (2026-12-27), Subclass: somebody stated
    // to be delivered is a pizza.
    assert.deepEqual(node('Pizza').members.map((m) => [m.id, m.stated, m.narrowest, m.rules]), [['Margherita', false, true, ['domain', 'subclass']], ['Firecracker', false, true, ['domain', 'subclass']]]);
    assert.deepEqual(node('SpicyPizza').members.map((m) => [m.id, m.rules, m.at.field]), [['Firecracker', ['definition'], 'IsSpicyPizza']]);
    // The classes that share no member are the world's own checks, and so is the class nothing can be.
    assert.deepEqual(node('Pizza').disjointWith.map((c) => c.id).sort(), ['IceCream', 'PizzaBase', 'PizzaTopping']);
    assert.deepEqual(node('CheesyVegetableTopping').impossible.because, [['CheeseTopping', 'VegetableTopping']]);
    assert.equal(node('Pizza').impossible, null);
    assert.deepEqual([p.clashes, p.carried, p.none], [[], [], false]);
    // A catalog that leaves a widget out: no members without ClassMembers, no tree without ClassBranches (everybody is then carried), no clash without Clashes.
    const without = (w) => Object.fromEntries(Object.entries(widgets).filter(([k]) => k !== w));
    assert.ok(classTreePlan(world, without('ClassMembers')).nodes.every((n) => n.members.length === 0));
    assert.equal(classTreePlan(world, without('ClassBranches')).carried.length, world.individuals.length);
    const clashing = (await change(app, { op: 'state', subject: 'Mozzarella', property: 'isA', object: 'VegetableTopping' })).view;
    assert.deepEqual(classTreePlan(clashing, widgets).clashes.map((c) => [c.subject, c.terms]), [['Mozzarella', ['CheeseTopping', 'VegetableTopping']]]);
    assert.deepEqual(classTreePlan(clashing, without('Clashes')).clashes, []);
  } finally { app.stop(); }
});

test('on the page: somebody dragged onto a class is stated to be of it, the world objects where two classes share no member, and the cross takes it back', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44722, engine: 'typescript', env: { RULEBOOK_PATH: pizzaHub() } });
  const page = await openPage('http://127.0.0.1:44722/class-tree/?backend=typescript');
  try {
    await page.size(1100, 1300);
    await page.until('window.classTree?.plan() && document.querySelector("[data-class=PepperTopping] [data-member=Jalapeno]")', 'the tree');
    assert.deepEqual(await page.errors(), []);
    // A stated member is solid with a cross; a concluded one is dashed, wears the mark of the rule that put it there and is marked for the explainer.
    assert.equal(await page.run('document.querySelector("[data-class=PepperTopping] > .members [data-member=Jalapeno]").classList.contains("stated")'), true);
    const pizza = await page.run('(() => { const c = document.querySelector("[data-class=Pizza] > .members [data-member=Margherita]"); const i = c.querySelector(".why-icon"); return [c.classList.contains("concluded"), i.dataset.erDag, i.dataset.erRow, c.querySelector(".by").textContent, !!c.querySelector(".off")]; })()');
    assert.deepEqual(pizza, [true, 'Individuals.IsPizza', 'Margherita', '⇥⊑', false]);
    assert.match(await page.run('document.querySelector("[data-class=CheesyVegetableTopping] .never").textContent'), /Nothing can be a Cheesy vegetable topping/);
    await shot(page, 'class-tree.png');
    // "Stated only": what the world worked out steps out of the tree, and what was said stays.
    await page.run('document.querySelector("[data-show=stated]").click()');
    assert.equal(await page.run('!document.querySelector("[data-class=Pizza] > .members") && !!document.querySelector("[data-class=PepperTopping] > .members [data-member=Jalapeno]")'), true);
    await page.run('document.querySelector("[data-show=all]").click()');

    // GESTURE: the mozzarella dragged onto Vegetable topping. The hint says the fact first; the drop states it; a cheese is no vegetable, and the world says so.
    assert.equal(await page.run('window.classTree.wouldSay("Mozzarella", "VegetableTopping")'), 'Mozzarella is a Vegetable topping');
    await centre(page, '[data-class=VegetableTopping] > .row');
    const [x2, y2] = await centre(page, '[data-class=VegetableTopping] > .row'), [x1, y1] = await page.run('(() => { const r = document.querySelector("[data-class=CheeseTopping] > .members [data-member=Mozzarella]").getBoundingClientRect(); return [r.x + 30, r.y + r.height / 2]; })()');
    await page.drag(x1, y1, x2 - 60, y2, { steps: 10, hold: true });
    await new Promise((r) => setTimeout(r, 200));
    assert.equal(await page.run('document.getElementById("drop-hint").textContent'), 'Mozzarella is a Vegetable topping');
    await page.drag(x2 - 60, y2, x2 - 60, y2, { steps: 1 });
    await page.until('document.querySelector("#clashes:not([hidden])")', 'the clash');
    assert.ok(stated(await worldOf(app), 'Mozzarella', 'isA', 'VegetableTopping'));
    assert.match(await page.run('document.querySelector("#clashes li").textContent'), /Mozzarella cannot be a Cheese topping and a Vegetable topping at once/);
    assert.equal(await page.run('document.querySelectorAll("[data-member=Mozzarella].clash").length'), 2, 'red in both classes');
    await new Promise((r) => setTimeout(r, 600));
    await shot(page, 'class-tree-clash.png');
    // The cross takes the stated fact back, and the world is consistent again.
    await page.run('document.querySelector("[data-take-back=Mozzarella][data-of=VegetableTopping]").click()');
    await page.until('document.querySelector("#clashes[hidden]")', 'no clash');
    assert.equal((await worldOf(app)).totals.IsConsistent, true);

    // GESTURE: a new kind of a class, and a new member of it, each by name.
    await page.run('document.querySelector("[data-new-kind=CheeseTopping]").click()');
    await page.until('document.querySelector(".choose.ask input")', 'the name box');
    await page.type('Blue cheese');
    await page.run('document.querySelector(".choose.ask").requestSubmit()');
    await page.until('[...document.querySelectorAll("[data-class=CheeseTopping] > ul > .node > .row .name")].some((n) => n.textContent === "Blue cheese")', 'the new class under Cheese topping');
    const made = (await worldOf(app)).classes.find((c) => c.label === 'Blue cheese');
    assert.equal(made.subClassOf, 'CheeseTopping');
    await page.run(`document.querySelector('[data-new-member="${made.id}"]').click()`);
    await page.until('document.querySelector(".choose.ask input")', 'the name box');
    await page.type('Stilton');
    await page.run('document.querySelector(".choose.ask").requestSubmit()');
    await page.until('document.querySelector("[data-member=Stilton]")', 'the new member');
    const world = await worldOf(app);
    assert.ok(stated(world, 'Stilton', 'isA', made.id));
    assert.ok(world.isA.some((m) => m.individual === 'Stilton' && m.class === 'PizzaTopping' && !m.stated), 'and a topping by the Subclass rule, two steps up');
    assert.deepEqual(await page.errors(), []);
    assert.equal(await page.run('document.querySelector("#message").textContent'), '');
  } finally { await page.close(); app.stop(); }
});

test('it names no class: the tests\' own world, a Town, opens in it as the tree it is, at a phone\'s width too', { timeout: 240000 }, async () => {
  const app = await startApp({ port: 44723, engine: 'typescript' });
  const page = await openPage('http://127.0.0.1:44723/class-tree/?backend=typescript');
  try {
    await page.size(360, 800);
    await page.until('window.classTree?.plan()?.nodes.length > 2', 'the tree');
    const p = await page.run('window.classTree.plan()'), world = await worldOf(app);
    assert.deepEqual(p.nodes.filter((n) => !n.defined).map((n) => n.id).sort(), world.classes.filter((c) => c.in !== false).map((c) => c.id).sort(), 'a node for each class the world has');
    assert.equal(p.nodes.find((n) => n.id === 'Student').parent, 'Person');
    assert.ok(await page.run('document.documentElement.scrollWidth') <= 360, 'no wider than the phone');
    assert.deepEqual(await page.errors(), []);
    await shot(page, 'class-tree-town-phone.png', { width: 360, height: 800 });
  } finally { await page.close(); app.stop(); }
});
