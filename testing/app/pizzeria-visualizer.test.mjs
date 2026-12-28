// The Pizzeria (app/public/pizzeria/), the visualizer a world of type Pizza opens in: every pizza from above, the topping classes as a tree, the spiciness
// levels, the bases, the oven and the cold case, drawn from GET /api/world with the terms the catalog binds (worlds/administration.world.json: the
// Pizzeria's widgets). The Open Crust (worlds/open-crust.world.json) is the built-in world that shows it. Held here: the plan is the world's own answer
// (what a pizza is, is what the world's tables conclude); each gesture is one fact; the open-world lesson (no meat stated never makes a pizza
// vegetarian: only a closed crust lets the world say so); the two traps (a topping on the ice cream, a cheese said to be a vegetable) as contradictions
// the world finds; and the page at a phone's width.
// Run: node --test testing/app/pizzeria-visualizer.test.mjs        (ports 44711-44716)        PIZZA_SHOTS=<folder> keeps the pictures
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, tempDir } from '../her-app/lib.mjs';
import { pizzeriaPlan, scatter } from '../../app/public/pizzeria/plan.js';
import { openPage } from './browser.mjs';
import { pizzaHub, classesOf, membersOf, stated, valueOf } from './pizza-world.mjs';
import { change, worldOf } from './world.mjs';

const SHOTS = process.env.PIZZA_SHOTS || tempDir('pizzeria-shots-');
const shot = (page, name, size = { width: 1400, height: 1100 }) => { fs.mkdirSync(SHOTS, { recursive: true }); return page.shot(path.join(SHOTS, name), size); };
const plan = (page) => page.run('window.pizzeria.plan()');
const pizzaOf = async (page, id) => (await plan(page)).pizzas.find((p) => p.id === id);
const centre = (page, selector) => page.run(`(() => { const el = document.querySelector(${JSON.stringify(selector)}); el.scrollIntoView({ block: 'center' }); const r = el.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
const drop = async (page, from, to) => {
  await centre(page, to);
  const [x2, y2] = await centre(page, to), [x1, y1] = await page.run(`(() => { const r = document.querySelector(${JSON.stringify(from)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
  if (y1 < 0 || y1 > 1100) throw new Error(`${from} is not on the screen beside ${to}: the drag needs both in view`);
  await page.drag(x1, y1, x2, y2, { steps: 10, hold: true });
  await new Promise((r) => setTimeout(r, 200));
  const hint = await page.run('document.getElementById("drop-hint").hidden ? null : document.getElementById("drop-hint").textContent');
  await page.drag(x2, y2, x2, y2, { steps: 1 });
  return hint;
};
const bindings = async (app) => (await app.api('GET', '/api/visualizers/Pizzeria')).widgets;

test('The Open Crust: what a pizza is, is what the world concludes of what is on it; the plan reads it and decides nothing', { timeout: 240000 }, async () => {
  const app = await startApp({ port: 44711, engine: 'typescript', env: { RULEBOOK_PATH: pizzaHub() } });
  try {
    const world = await worldOf(app), widgets = await bindings(app);
    // Stated: only what is on each pizza (and what each topping is). Nobody says anything is a pizza: has topping is said of a Pizza (Domain and range).
    assert.ok(!stated(world, 'Margherita', 'isA', 'Pizza') && !stated(world, 'Firecracker', 'isA', 'Pizza'));
    assert.deepEqual(membersOf(world, 'Pizza'), ['Firecracker', 'Margherita']);
    // The classes the world works out: cheese on both; meat, a spicy topping and three toppings or more on the Firecracker alone.
    assert.deepEqual(membersOf(world, 'CheesyPizza'), ['Firecracker', 'Margherita']);
    assert.deepEqual(membersOf(world, 'MeatyPizza'), ['Firecracker']);
    assert.deepEqual(membersOf(world, 'SpicyTopping'), ['Jalapeno'], 'a topping is spicy because its spiciness is hot');
    assert.deepEqual(membersOf(world, 'SpicyPizza'), ['Firecracker'], 'and a pizza is spicy because a topping of it is');
    assert.deepEqual(membersOf(world, 'InterestingPizza'), ['Firecracker'], 'at least three toppings');
    assert.deepEqual(membersOf(world, 'ThinAndCrispyPizza'), ['Margherita']);
    assert.deepEqual(membersOf(world, 'DeepPanPizza'), ['Firecracker']);
    // The class tree: a jalapeño is stated a pepper topping, and is a vegetable topping, a topping and food by the Subclass rule.
    assert.deepEqual(classesOf(world, 'Jalapeno'), ['Food', 'PepperTopping', 'PizzaTopping', 'SpicyTopping', 'VegetableTopping', 'VegetarianTopping']);
    // Inverse, subproperty and transitive: is a topping of, and has ingredient over both has topping and has base.
    assert.ok(world.links.some((l) => l.subject === 'Mozzarella' && l.property === 'isToppingOf' && l.object === 'Margherita' && !l.stated));
    assert.deepEqual(world.links.filter((l) => l.subject === 'Margherita' && l.property === 'hasIngredient').map((l) => l.object).sort(), ['Mozzarella', 'ThinCrust', 'TomatoSauce']);
    // A value the world works out: the menu price is the base's and the toppings' (5 + 1 + 1.5).
    assert.equal(Number(valueOf(world, 'Margherita', 'menuPrice')), 7.5);
    assert.equal(Number(valueOf(world, 'Firecracker', 'menuPrice')), 12);
    // The oven, on the world's clock (18:05): the Firecracker went in at 18:00 on a deep pan (12 minutes), so it is ready at 18:12 and is baking.
    assert.deepEqual(membersOf(world, 'PizzaInTheOven'), ['Firecracker']);
    assert.equal(Date.parse(String(valueOf(world, 'Firecracker', 'readyAt')).replace(' ', 'T')), Date.parse('2026-12-25T18:12:00Z'));
    assert.equal(Number(valueOf(world, 'Firecracker', 'secondsToReady')), 420);
    // THE OPEN WORLD. The margherita has no meat on it and the world does not call it vegetarian: nobody has said those are all its toppings.
    assert.deepEqual(membersOf(world, 'VegetarianPizza'), [], 'no meat stated is not enough');
    assert.deepEqual(membersOf(world, 'NonVegetarianPizza'), ['Firecracker'], 'one meat topping is proof enough, crust open or not');
    assert.deepEqual(world.closed, [], 'no crust is closed as the world starts');
    assert.deepEqual(membersOf(world, 'VegetarianTopping'), ['Jalapeno', 'Mozzarella', 'TomatoSauce'], 'a union: a sauce, a cheese, a vegetable, a herb or a fruit topping');
    assert.deepEqual(world.unsatisfiable.map((u) => [u.class, u.because]), [['CheesyVegetableTopping', [['CheeseTopping', 'VegetableTopping']]]], 'a class of two classes that share no member can have no member, and the world says so');

    const p = pizzeriaPlan(world, widgets);
    assert.deepEqual(p.pizzas.map((x) => x.id), ['Margherita', 'Firecracker']);
    const margherita = p.pizzas[0], firecracker = p.pizzas[1];
    assert.deepEqual(margherita.toppings, [{ id: 'Mozzarella', stated: true }, { id: 'TomatoSauce', stated: true }]);
    assert.equal(margherita.base, 'thin'); assert.equal(firecracker.base, 'deep');
    assert.equal(margherita.closed, false);
    assert.equal(margherita.vegetarian, null, 'the plan says vegetarian only when the world does');
    assert.equal(margherita.nonVegetarian, null, 'and not vegetarian only when the world does: the margherita is neither, it is not known');
    assert.ok(firecracker.nonVegetarian);
    assert.deepEqual(margherita.badges.map((b) => [b.class, b.mark]), [['CheesyPizza', 'cheesy'], ['ThinAndCrispyPizza', null]]);
    assert.deepEqual(firecracker.badges.map((b) => b.class), ['CheesyPizza', 'MeatyPizza', 'SpicyPizza', 'InterestingPizza', 'DeepPanPizza'], 'the oven\'s and the closure\'s classes are those widgets\' to draw');
    assert.ok(firecracker.badges.every((b) => b.at?.table && b.at.field && b.at.key === 'Firecracker'), 'each badge names the cell of the world\'s tables that says it, for the explainer');
    assert.equal(margherita.price, 7.5);
    assert.deepEqual([firecracker.oven.baking, firecracker.oven.baked, firecracker.oven.secondsLeft], [true, false, 420]);
    assert.deepEqual(margherita.oven, { wentIn: null, readyAt: null, secondsLeft: null, baking: false, baked: false });
    // The topping tray: the classes under Pizza topping as their tree, each topping in the tub of its most specific class.
    assert.deepEqual(p.tubs.map((t) => [t.class, t.depth, t.members]), [['PizzaTopping', 0, []], ['SauceTopping', 1, ['TomatoSauce']], ['CheeseTopping', 1, ['Mozzarella']], ['VegetableTopping', 1, []],
      ['PepperTopping', 2, ['Jalapeno']], ['MeatTopping', 1, ['Pepperoni']], ['FishTopping', 1, []], ['HerbTopping', 1, []], ['FruitTopping', 1, []]]);
    assert.deepEqual(p.tubs.find((t) => t.class === 'CheeseTopping').disjointWith.sort(), ['FishTopping', 'FruitTopping', 'HerbTopping', 'MeatTopping', 'SauceTopping', 'VegetableTopping'], 'the classes a tub shares no member with are the world\'s own checks');
    assert.deepEqual(p.toppings.find((t) => t.id === 'Jalapeno').on, ['Firecracker']);
    assert.deepEqual(p.toppings.map((t) => [t.id, t.level?.id, t.spicy, t.vegetarian]), [['TomatoSauce', 'Mild', false, true], ['Mozzarella', 'Mild', false, true], ['Pepperoni', 'Medium', false, false], ['Jalapeno', 'Hot', true, true]]);
    assert.deepEqual(p.impossible.map((u) => [u.class, u.because.map((pair) => pair.map((c) => c.id))]), [['CheesyVegetableTopping', [['CheeseTopping', 'VegetableTopping']]]]);
    assert.deepEqual(p.levels.map((l) => [l.id, l.heat]), [['Mild', 1], ['Medium', 2], ['Hot', 3]], 'the levels in the order of their heat, whatever order the world lists them in');
    assert.deepEqual(p.bases.map((b) => [b.id, b.kind, b.minutes, b.under]), [['ThinCrust', 'thin', 6, ['Margherita']], ['DeepPan', 'deep', 12, ['Firecracker']]]);
    assert.deepEqual(p.desserts.map((d) => d.id), ['Sundae']);
    assert.deepEqual([p.carried, p.clashes, p.none], [[], [], false]);
    assert.deepEqual(p.carriedKinds.map((k) => k.property).sort(), [], 'every kind of fact of the world is read by a widget');

    // Where the pieces lie is the same every time, and no topping lands outside the pizza.
    const pieces = scatter('Firecracker', ['Pepperoni', 'Jalapeno'], { r: 60 });
    assert.deepEqual(pieces, scatter('Firecracker', ['Pepperoni', 'Jalapeno'], { r: 60 }));
    assert.equal(pieces.length, 16);
    assert.ok(pieces.every((q) => Math.hypot(q.x, q.y) <= 60.1));

    // The closure is one change ({ op: 'close' }: the toppings stated of the margherita are all it has), and with it the world calls the margherita
    // vegetarian; taken back, it does not. No fact about a topping changed: what changed is that the world may now count on there being no other.
    const closes = widgets.ClosedCrust.roles.closes;
    assert.equal(closes, 'hasTopping');
    const closed = (await change(app, { op: 'close', subject: 'Margherita', property: closes, on: true })).view;
    assert.deepEqual(closed.closed, [{ individual: 'Margherita', property: 'hasTopping' }]);
    assert.deepEqual(membersOf(closed, 'VegetarianPizza'), ['Margherita']);
    assert.equal(closed.totals.CountOfStatedFacts, world.totals.CountOfStatedFacts, 'a closure states no fact of its own');
    assert.ok(pizzeriaPlan(closed, widgets).pizzas[0].closed && pizzeriaPlan(closed, widgets).pizzas[0].vegetarian);
    // (a closed crust with meat under it is no vegetarian pizza)
    const meat = (await change(app, { op: 'close', subject: 'Firecracker', property: closes, on: true })).view;
    assert.deepEqual(membersOf(meat, 'VegetarianPizza'), ['Margherita']);
    assert.deepEqual(membersOf(meat, 'NonVegetarianPizza'), ['Firecracker']);
    const reopened = (await change(app, { op: 'close', subject: 'Margherita', property: closes, on: false })).view;
    assert.deepEqual(membersOf(reopened, 'VegetarianPizza'), []);
    assert.equal(pizzeriaPlan(reopened, widgets).pizzas[0].closed, false);
  } finally { app.stop(); }
});

test('the two traps are contradictions the world finds: a topping on the ice cream makes it a pizza, and a cheese is no vegetable', { timeout: 240000 }, async () => {
  const app = await startApp({ port: 44712, engine: 'typescript', env: { RULEBOOK_PATH: pizzaHub() } });
  try {
    const widgets = await bindings(app);
    // has topping is said of a Pizza, so the sundae is concluded a Pizza; it is stated Ice cream, and the two classes share no member.
    let world = (await change(app, { op: 'state', subject: 'Sundae', property: 'hasTopping', object: 'Jalapeno' })).view;
    assert.deepEqual(classesOf(world, 'Sundae').filter((c) => ['IceCream', 'Pizza'].includes(c)), ['IceCream', 'Pizza']);
    assert.equal(world.totals.IsConsistent, false);
    let p = pizzeriaPlan(world, widgets);
    assert.deepEqual(p.clashes.map((c) => [c.subject, c.terms]), [['Sundae', ['Pizza', 'IceCream']]]);
    assert.deepEqual(p.pizzas.map((x) => [x.id, x.alsoDessert, x.clashes.length]), [['Margherita', false, 0], ['Firecracker', false, 0], ['Sundae', true, 1]], 'the world says the sundae is a pizza, so it is drawn as one, with what it also is');
    assert.deepEqual(p.desserts, []);
    world = (await change(app, { op: 'unstate', subject: 'Sundae', property: 'hasTopping', object: 'Jalapeno' })).view;
    assert.equal(world.totals.IsConsistent, true);
    assert.deepEqual(pizzeriaPlan(world, widgets).desserts.map((d) => d.id), ['Sundae']);
    // A cheese topping stated to be a vegetable topping: sibling classes of the topping tree share no member.
    world = (await change(app, { op: 'state', subject: 'Mozzarella', property: 'isA', object: 'VegetableTopping' })).view;
    p = pizzeriaPlan(world, widgets);
    assert.deepEqual(p.clashes.map((c) => [c.subject, c.terms]), [['Mozzarella', ['CheeseTopping', 'VegetableTopping']]]);
    assert.deepEqual(p.toppings.find((t) => t.id === 'Mozzarella').kinds.map((k) => k.class).sort(), ['CheeseTopping', 'VegetableTopping'], 'it sits in both tubs: the world said both');
    // With the Disjoint rule off the world finds nothing wrong: the page shows what the world finds, never a check of its own.
    world = (await change(app, { op: 'rule', rule: 'disjoint', on: false })).view;
    assert.deepEqual(pizzeriaPlan(world, widgets).clashes, []);
  } finally { app.stop(); }
});

test('on the page: a pizza wears what the world concludes, the crust is the closure, and each gesture is one fact', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44713, engine: 'typescript', env: { RULEBOOK_PATH: pizzaHub() } });
  const page = await openPage('http://127.0.0.1:44713/pizzeria/?backend=typescript');
  try {
    await page.size(1400, 1100);
    await page.until('window.pizzeria?.plan() && document.querySelectorAll(".pizza").length === 2', 'the two pizzas');
    assert.deepEqual(await page.errors(), []);
    const badges = (id) => page.run(`[...document.querySelectorAll('[data-pizza=${id}] .badges .badge')].map((b) => b.textContent.replace(/[^A-Za-z ]/g, '').trim())`);
    assert.deepEqual(await badges('Margherita'), ['Cheesy', 'Thin and crispy']);
    assert.deepEqual(await badges('Firecracker'), ['Cheesy', 'Meaty', 'Spicy', 'Interesting', 'Deep pan']);
    // Every badge has the explainer's mark beside it (a small i of its own), on the cell of the world's tables that says it.
    const markOf = (selector) => page.run(`(() => { const i = document.querySelector(${JSON.stringify(selector)}).parentElement.querySelector('.why-icon'); return [i.dataset.erDag, i.dataset.erRow]; })()`);
    assert.deepEqual(await markOf('[data-pizza=Firecracker] .badge.mark-spicy'), ['Individuals.IsSpicyPizza', 'Firecracker']);
    // The pieces on the pizza are its toppings': the sauce and the cheese spread, the pepperoni and the jalapeño lie in pieces.
    assert.deepEqual(await page.run('[...new Set([...document.querySelectorAll("[data-pizza=Firecracker] .pie [data-piece]")].map((g) => `${g.dataset.piece}:${g.classList.contains("spread") ? "spread" : "piece"}`))].sort()'),
      ['Jalapeno:piece', 'Mozzarella:spread', 'Pepperoni:piece', 'TomatoSauce:spread']);
    // The margherita: no meat on it, its crust open, and the page says vegetarian is not known (never "vegetarian", and never "not vegetarian").
    assert.equal(await page.run('document.querySelector("[data-pizza=Margherita] .pie").classList.contains("closed")'), false);
    assert.equal(await page.run('!!document.querySelector("[data-pizza=Margherita] .badge.unknown-veg") && !document.querySelector("[data-pizza=Margherita] .badge.veg, [data-pizza=Margherita] .badge.nonveg")'), true);
    assert.equal(await page.run('!!document.querySelector("[data-pizza=Firecracker] .badge.nonveg")'), true);
    // The class nothing can be is said under the tubs, in the world's words; the toppings the world counts as vegetarian wear the leaf.
    assert.match(await page.run('document.querySelector("[data-impossible=CheesyVegetableTopping]").textContent'), /Nothing can be a Cheesy vegetable topping: a Cheese topping and a Vegetable topping share no member/);
    assert.deepEqual(await page.run('[...document.querySelectorAll("#tray .topping")].filter((c) => c.querySelector(".veg-mark")).map((c) => c.dataset.topping).sort()'), ['Jalapeno', 'Mozzarella', 'TomatoSauce']);
    await shot(page, 'pizzeria.png');

    // GESTURE: the crust closed (its button). One change: the toppings stated are all it has. The crust is drawn whole and the world calls it vegetarian.
    const before = (await worldOf(app)).totals.CountOfStatedFacts;
    await page.run('document.querySelector("[data-close=Margherita]").click()');
    await page.until('document.querySelector("[data-pizza=Margherita] .badge.veg")', 'the vegetarian badge');
    assert.equal(await page.run('document.querySelector("[data-pizza=Margherita] .pie").classList.contains("closed")'), true);
    let world = await worldOf(app);
    assert.deepEqual(world.closed, [{ individual: 'Margherita', property: 'hasTopping' }], 'closing the crust is the one closure, of has topping');
    assert.equal(world.totals.CountOfStatedFacts, before, 'and states no fact about a topping');
    assert.deepEqual(membersOf(world, 'VegetarianPizza'), ['Margherita']);
    assert.deepEqual(await markOf('[data-pizza=Margherita] .badge.veg'), ['Individuals.IsVegetarianPizza', 'Margherita']);
    await new Promise((r) => setTimeout(r, 1000));
    await shot(page, 'pizzeria-closed.png');

    // GESTURE: a topping dragged from its tub onto a pizza. The hint says the fact first; the drop states it, and what follows is the world's.
    assert.equal(await page.run('window.pizzeria.wouldSay("topping", "Pepperoni", "[data-pizza=Margherita]")'), 'Margherita has topping Pepperoni');
    assert.equal(await drop(page, '[data-topping=Pepperoni]', '[data-pizza=Margherita]'), 'Margherita has topping Pepperoni');
    await page.until('window.pizzeria.plan().pizzas[0].toppings.some((t) => t.id === "Pepperoni")', 'pepperoni on the margherita');
    world = await worldOf(app);
    assert.ok(stated(world, 'Margherita', 'hasTopping', 'Pepperoni'));
    assert.equal(world.totals.CountOfStatedFacts, before + 1, 'the drop states one fact');
    // (the crust is still closed, and with meat under it the world no longer calls the margherita vegetarian: the page follows, it keeps no badge of its own)
    assert.deepEqual(membersOf(world, 'VegetarianPizza'), []);
    assert.deepEqual(await badges('Margherita'), ['Cheesy', 'Meaty', 'Interesting', 'Thin and crispy']);
    assert.equal(await page.run('!!document.querySelector("[data-pizza=Margherita] .badge.nonveg") && !document.querySelector("[data-pizza=Margherita] .badge.veg")'), true);
    assert.equal(await page.run('document.querySelectorAll("[data-pizza=Margherita] .pie .piece[data-piece=Pepperoni]").length') > 0, true);
    // GESTURE: the cross on a stated topping takes that fact back.
    await page.run('document.querySelector("[data-take-off=Pepperoni][data-of=Margherita]").click()');
    await page.until('document.querySelector("[data-pizza=Margherita] .badge.veg")', 'vegetarian again');
    assert.ok(!stated(await worldOf(app), 'Margherita', 'hasTopping', 'Pepperoni'));

    // GESTURE: a topping dropped on the ice cream. One fact, and the world objects: the sundae is drawn as the pizza the world says it is, in red.
    assert.equal(await drop(page, '[data-topping=Jalapeno]', '[data-dessert=Sundae]'), 'Sundae has topping Jalapeño');
    await page.until('document.querySelector("#clashes:not([hidden])") && document.querySelector("[data-pizza=Sundae].clash")', 'the clash');
    assert.match(await page.run('document.querySelector("#clashes li").textContent'), /Sundae cannot be a Pizza and an Ice cream at once/);
    assert.equal(await page.run('document.querySelector("#clashes li .why-icon").dataset.erDag'), 'Individuals.IsPizzaAndIceCream');
    await page.run('window.scrollTo(0, 0)');
    await new Promise((r) => setTimeout(r, 900));
    await shot(page, 'pizzeria-ice-cream.png');
    await page.run('document.querySelector("[data-take-off=Jalapeno][data-of=Sundae]").click()');
    await page.until('document.querySelector("#clashes[hidden]") && document.querySelector("[data-dessert=Sundae]")', 'the sundae back in the cold case');

    // GESTURE: a spiciness level dragged onto a topping: the mozzarella is hot now, so it is a spicy topping, so the margherita is a spicy pizza.
    assert.equal(await drop(page, '[data-level=Hot]', '[data-topping=Mozzarella]'), 'Mozzarella has spiciness Hot');
    await page.until('window.pizzeria.plan().pizzas[0].badges.some((b) => b.class === "SpicyPizza")', 'a spicy margherita');
    world = await worldOf(app);
    assert.deepEqual(world.links.filter((l) => l.subject === 'Mozzarella' && l.property === 'hasSpiciness').map((l) => l.object), ['Hot'], 'a topping has one spiciness: the new level replaces the old');
    assert.deepEqual(membersOf(world, 'SpicyTopping'), ['Jalapeno', 'Mozzarella']);

    // GESTURE: into the oven (its button). One fact, at the world's own now; the world works out the rest (a thin crust takes six minutes).
    await page.run('document.querySelector("[data-bake-now=Margherita]").click()');
    await page.until('window.pizzeria.plan().pizzas[0].oven.baking', 'the margherita baking');
    world = await worldOf(app);
    assert.equal(Date.parse(String(valueOf(world, 'Margherita', 'wentInAt')).replace(' ', 'T')), Date.parse('2026-12-25T18:05:00Z'));
    assert.equal(Date.parse(String(valueOf(world, 'Margherita', 'readyAt')).replace(' ', 'T')), Date.parse('2026-12-25T18:11:00Z'));
    assert.match(await page.run('document.querySelector("[data-pizza=Margherita] .bake-says").textContent'), /Ready at 6:11 PM, 6:00 to go/);
    assert.equal(await page.run('document.querySelectorAll("#oven .in-oven").length'), 2);
    // The world's clock wound on ten minutes: both are baked, by the world's clock, and the page follows: each is out of the oven and in its box (2026-12-28).
    await change(app, { op: 'clock', by: 600 });
    await page.until('window.pizzeria.plan().pizzas.every((p) => p.oven.baked)', 'both baked');
    assert.match(await page.run('document.querySelector("[data-pizza=Firecracker] .bake-says").textContent'), /In a box since 6:12 PM/);
    assert.deepEqual(await page.run('[...document.querySelectorAll("[data-pizza=Firecracker] .plate, [data-pizza=Margherita] .plate")].map((p) => p.dataset.frame)'), ['box', 'box']);
    assert.equal(await page.run('document.querySelectorAll("#oven .in-oven").length'), 0, 'the oven is empty');
    assert.equal(await page.run('!!document.querySelector("[data-pizza=Firecracker] .pie .steam")'), true);

    // GESTURE: a new pizza by name. Somebody new, stated to be a pizza: no base and no topping, and the page says so.
    await page.run('document.querySelector("[data-new-pizza]").click()');
    await page.until('document.querySelector(".choose.ask input")', 'the name box');
    await page.run('document.querySelector(".choose.ask input").focus()');
    await page.type('Bianca');
    await page.run('document.querySelector(".choose.ask").requestSubmit()');
    await page.until('document.querySelector("[data-pizza=Bianca]")', 'the new pizza');
    world = await worldOf(app);
    assert.ok(stated(world, 'Bianca', 'isA', 'Pizza'));
    assert.match(await page.run('document.querySelector("[data-pizza=Bianca] .no-base-says").textContent'), /No base stated/);
    // (its base by the list beside the Base button: for a hand with no room to drag)
    await page.run('document.querySelector("[data-set-base=Bianca]").click()');
    await page.until('document.querySelector(".choose button[data-n]")', 'the list of bases');
    assert.equal(await page.run('document.querySelector(".choose button[data-n]").title'), 'Bianca has base Thin crust');
    await page.run('document.querySelector(".choose button[data-n]").click()');
    await page.until('window.pizzeria.plan().pizzas.find((p) => p.id === "Bianca").base === "thin"', 'a base under it');
    assert.deepEqual(await page.errors(), []);
    assert.equal(await page.run('document.querySelector("#message").textContent'), '');
  } finally { await page.close(); app.stop(); }
});

test('what the page shows is what the world concludes: a rule switched off takes the pizzas with it, and they are listed as not drawn', { timeout: 240000 }, async () => {
  const app = await startApp({ port: 44714, engine: 'typescript', env: { RULEBOOK_PATH: pizzaHub() } });
  const page = await openPage('http://127.0.0.1:44714/pizzeria/?backend=typescript');
  try {
    await page.size(1400, 1100);
    await page.until('document.querySelectorAll(".pizza").length === 2', 'the two pizzas');
    // Nobody states that anything is a pizza: it is the Domain and range rule's conclusion. With the rule off, the world knows of no pizza.
    await change(app, { op: 'rule', rule: 'domain', on: false });
    await page.until('document.querySelectorAll(".pizza").length === 0', 'no pizza drawn');
    assert.deepEqual(await page.run('[...document.querySelectorAll("#carried .unknown")].map((b) => b.dataset.unknown).sort()'), ['Firecracker', 'Margherita'], 'what the page cannot draw is listed, never dropped');
    // Subclass off, with the jalapeño on no pizza (on one, has topping's range still makes it a topping): it is stated a pepper topping and is no longer a
    // vegetable topping or a topping at all, so it leaves the tray and is listed as not drawn.
    await change(app, { op: 'rule', rule: 'domain', on: true }, { op: 'unstate', subject: 'Firecracker', property: 'hasTopping', object: 'Jalapeno' }, { op: 'rule', rule: 'subclass', on: false });
    await page.until('document.querySelectorAll(".pizza").length === 2 && !document.querySelector("[data-topping=Jalapeno]")', 'the pizzas back, the jalapeño gone from the tray');
    assert.deepEqual(await page.run('[...document.querySelectorAll("#carried .unknown")].map((b) => b.dataset.unknown)'), ['Jalapeno']);
    await change(app, { op: 'rule', rule: 'subclass', on: true });
    await page.until('document.querySelector("[data-tub=PepperTopping] [data-topping=Jalapeno]")', 'the jalapeño in its tub again');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

// 2026-12-25: a price read "7.50ƒ". The explainer puts its ƒ inside whatever is marked for it, the price was marked itself, and no currency was shown, so
// the ƒ read as the price's currency. A value is now never marked itself: the mark is a small i of its own after it, and a price is said in the currency
// the world's own words give (WorldTexts pizzeria-price). Held for every value either page marks, at a desk's width and at a phone's.
test('a price is a number in the world\'s currency, and the explainer\'s mark stands apart from every value it explains', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44716, engine: 'typescript', env: { RULEBOOK_PATH: pizzaHub() } });
  const page = await openPage('http://127.0.0.1:44716/pizzeria/?backend=typescript');
  // What the page marks for the explainer, as a reader sees it: every mark is an i of its own (never a value with a mark in it), the explainer's ƒ over it is
  // not seen, and nothing a reader reads (a price, a time, a count, a name) holds a ƒ or stands closer than 3 px to a mark.
  const marks = `(() => {
    const seen = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
    const cells = [...document.querySelectorAll('[data-er-dag]')].filter(seen);
    const glyphs = [...document.querySelectorAll('.dag-cell-fx')].filter(seen);
    return { cells: cells.length, enhanced: cells.filter((c) => c.dataset.erEnhanced).length,
      notAnIcon: cells.filter((c) => !c.classList.contains('why-icon') || c.firstChild.textContent !== 'i').map((c) => c.className + ':' + c.textContent),
      shownGlyphs: glyphs.filter((g) => !g.closest('.why-icon') || getComputedStyle(g).opacity !== '0').length,
      tooClose: cells.filter((c) => { const before = c.previousElementSibling; return before && seen(before) && c.getBoundingClientRect().top < before.getBoundingClientRect().bottom && c.getBoundingClientRect().bottom > before.getBoundingClientRect().top && c.getBoundingClientRect().left - before.getBoundingClientRect().right < 3 && c.getBoundingClientRect().left >= before.getBoundingClientRect().right - 1; }).map((c) => c.previousElementSibling.textContent),
      readWithGlyph: [...document.querySelectorAll('.price, .bake-says, .used, .count, .chip small, .chip b, .badge, .oven-clock, h3')].filter((el) => seen(el) && (/ƒ/.test(el.textContent) || el.querySelector('[data-er-dag]'))).map((el) => el.textContent) };
  })()`;
  const held = async (what) => {
    await page.until('document.querySelectorAll("[data-er-dag]").length > 0 && [...document.querySelectorAll("[data-er-dag]")].every((c) => c.dataset.erEnhanced)', `${what}: the explainer has its marks`);
    const m = await page.run(marks);
    assert.ok(m.cells > 0 && m.enhanced === m.cells, `${what}: every mark is the explainer's`);
    assert.deepEqual([m.notAnIcon, m.shownGlyphs, m.tooClose, m.readWithGlyph], [[], 0, [], []], `${what}: no value carries the mark itself, no ƒ is seen, no mark stands against what it explains`);
  };
  try {
    for (const [width, height, name] of [[1400, 1100, 'desk'], [360, 800, 'phone']]) {
      await page.size(width, height);
      await page.run('window.scrollTo(0, 0)');
      await page.until('document.querySelectorAll(".pizza").length === 2', 'the two pizzas');
      // The price: the currency and the number, and nothing else. Its mark is beside the tag, apart from it.
      assert.deepEqual(await page.run('[...document.querySelectorAll(".pizza .price")].map((p) => p.textContent)'), ['€7.50', '€12.00'], `${name}: the price in the world's currency`);
      const tag = await page.run('(() => { const t = document.querySelector("[data-pizza=Margherita] .price-tag"), p = t.querySelector(".price").getBoundingClientRect(), i = t.querySelector(".why-icon"); return { gap: i.getBoundingClientRect().left - p.right, dag: i.dataset.erDag, row: i.dataset.erRow, says: i.getAttribute("aria-label"), text: i.firstChild.textContent }; })()');
      assert.deepEqual([tag.dag, tag.row, tag.says, tag.text], ['Individuals.MenuPrice', 'Margherita', 'Why this holds', 'i'], `${name}: the price's mark is its own element, on the cell that works the price out`);
      assert.ok(tag.gap >= 5, `${name}: the mark stands ${tag.gap} px from the price (at least 5)`);
      await held(`${name}, the Pizzeria`);
      await shot(page, `pizzeria-price-${name}.png`, { width, height });
    }
    // With a crust closed (the vegetarian badge), a clash (its sentences) and a pizza baking (its times): the same holds.
    await page.size(1400, 1100);
    await change(app, { op: 'close', subject: 'Margherita', property: 'hasTopping', on: true }, { op: 'state', subject: 'Sundae', property: 'hasTopping', object: 'Jalapeno' });
    await page.until('document.querySelector("[data-pizza=Margherita] .badge.veg") && document.querySelector("#clashes li .why-icon")', 'the badge and the clash');
    assert.match(await page.run('document.querySelector("[data-pizza=Firecracker] .bake-says").textContent'), /^Ready at 6:12 PM, 7:00 to go$/);
    assert.equal(await page.run('document.querySelector("[data-pizza=Sundae] .price").textContent'), '€1.00');
    await held('with a closed crust and a clash, the Pizzeria');
    // The Class tree marks who the world put in a class: the same i, after the name and the rule's mark; a count is never marked.
    await page.goto('http://127.0.0.1:44716/class-tree/?backend=typescript');
    for (const [width, height, name] of [[1100, 1300, 'desk'], [360, 800, 'phone']]) {
      await page.size(width, height);
      await page.until('document.querySelector("[data-class=Pizza] > .members [data-member=Margherita] .why-icon")', 'the tree');
      await held(`${name}, the Class tree`);
      assert.deepEqual(await page.run('[...document.querySelectorAll("[data-class=Pizza] > .row .count")].map((c) => c.textContent)'), ['3'], `${name}: a count is a number and nothing else`);
      await shot(page, `class-tree-marks-${name}.png`, { width, height });
    }
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('at a phone\'s width (360 px) the page is one column and nothing runs off its side', { timeout: 240000 }, async () => {
  const app = await startApp({ port: 44715, engine: 'typescript', env: { RULEBOOK_PATH: pizzaHub() } });
  const page = await openPage('http://127.0.0.1:44715/pizzeria/?backend=typescript');
  try {
    await page.size(360, 800);
    await page.until('document.querySelectorAll(".pizza").length === 2', 'the two pizzas');
    assert.ok(await page.run('document.documentElement.scrollWidth') <= 360, 'the page is no wider than the phone');
    const wide = await page.run('[...document.querySelectorAll("main *")].filter((el) => el.getBoundingClientRect().right > 361 && !el.closest(".threads")).map((el) => el.className || el.tagName).slice(0, 5)');
    assert.deepEqual(wide, [], 'nothing reaches past the right edge');
    assert.ok(await page.run('document.querySelector("[data-pizza=Margherita]").getBoundingClientRect().width') > 320, 'a pizza takes the width');
    // The buttons do what a drag does: a topping from the list beside "Topping".
    await page.run('document.querySelector("[data-add-topping=Margherita]").click()');
    await page.until('document.querySelectorAll(".choose button[data-n]").length === 4', 'the four toppings');
    assert.ok(await page.run('document.querySelector(".choose").getBoundingClientRect().right') <= 360);
    await page.run('[...document.querySelectorAll(".choose button[data-n]")].find((b) => b.title === "Margherita has topping Jalapeño").click()');
    await page.until('window.pizzeria.plan().pizzas[0].badges.some((b) => b.class === "SpicyPizza")', 'a spicy margherita');
    await shot(page, 'pizzeria-phone.png', { width: 360, height: 800 });
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
