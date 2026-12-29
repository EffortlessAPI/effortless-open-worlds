// A world grown into a bigger world of the same terms (owner, 2026-12-25: "start with the Pizza-Bites world that doesn't have everything, build a bunch of
// pizzas and facts, and then upgrade them to the bigger world"). Held here:
//   - the growth itself, over the two worlds as files (app/lib/grow.mjs): every individual and fact the small world has is kept, in order; what the bigger
//     world has and it lacks is brought; a union is the bigger world's over more classes; a term the two do not say the same of refuses it, by name;
//   - in the running app: { op: 'grow', into } is one change of the world, with whatever a person added kept as it was (who stated it too), the bigger
//     ontology concluding more of the same pizzas, Undo taking all of it back and Redo bringing it again; a world whose term differs is refused and unchanged;
//   - a world says which worlds it grows into in its file, and goes out again saying it;
//   - on the page: the gear offers the growth with what it would bring, one press grows the world, and the Pizzeria then draws the bigger world's shelves
//     over the pizzas that were there.
// Nothing in the growth knows a pizza: the last test grows a world of another type made up here.
// Run: node --test testing/app/grow-world.test.mjs        (ports 44741 to 44743)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, tempDir, SPEED_FACTOR } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { pizzaHub, pizzaFile, classesOf, membersOf, stated, valueOf } from './pizza-world.mjs';
import { grown, GrowError, bringsNothing } from '../../app/lib/grow.mjs';
import { readWorldFile, worldFile } from '../../app/lib/worldfile.mjs';
import { Workspace } from '../../app/lib/workspace.mjs';

const SHOTS = process.env.PIZZA_SHOTS || tempDir('grow-shots-');
const shot = (page, name, size) => { fs.mkdirSync(SHOTS, { recursive: true }); return page.shot(path.join(SHOTS, name), size); };
const change = (app, ...ops) => app.api('POST', '/api/world/edit', { ops });
const bites = () => pizzaFile('pizza-bites'), shop = () => pizzaFile('roccos-rope-crust');
const ids = (items) => items.map((x) => x.id ?? x.ClassDefinitionId);

test('grown as files: the small world keeps every individual and fact in its own order, and gets what the bigger world has that it lacks', () => {
  const small = bites(), big = shop();
  const { file, brought } = grown(small, big);
  assert.deepEqual(ids(file.individuals).slice(0, small.individuals.length), ids(small.individuals), 'its own individuals first, as they stood');
  assert.deepEqual(file.facts.slice(0, small.facts.length), small.facts, 'its own facts first, in the order they were said');
  assert.deepEqual(file.closed.slice(0, small.closed.length), small.closed);
  assert.equal(file.name, small.name); assert.equal(file.id, small.id); assert.deepEqual(file.views, small.views); assert.deepEqual(file.settings, small.settings);
  // Every term of the bigger world is in the grown one, and nothing of the small one is gone.
  for (const part of ['classes', 'properties', 'individuals', 'definitions']) {
    const have = new Set(ids(file[part]));
    for (const id of [...ids(small[part]), ...ids(big[part])]) assert.ok(have.has(id), `${part}: ${id}`);
    assert.equal(have.size, file[part].length, `${part}: none twice`);
  }
  for (const f of big.facts) {
    const there = file.facts.some((x) => JSON.stringify(x) === JSON.stringify(f));
    const single = [...small.properties, ...big.properties].find((p) => p.id === f[1])?.single === true;
    assert.ok(there || (single && small.facts.some(([s, p]) => s === f[0] && p === f[1])), `the bigger world's fact ${JSON.stringify(f)} is brought, unless this world states its one value already`);
  }
  assert.deepEqual(brought.classes.sort(), ['Country', 'FishTopping', 'FruitTopping', 'HerbTopping', 'IceCream', 'Oven', 'PepperTopping', 'Spiciness']);
  assert.ok(brought.properties.includes('hasSpiciness') && brought.properties.includes('menuPrice') && brought.properties.includes('holds'));
  assert.equal(brought.individuals.length, big.individuals.length - 6, 'the six individuals both worlds have are one each (two bases, four toppings)');
  // A union is the bigger world's, over the classes the small world lacked too; a class's partners in sharing no member are both worlds'.
  assert.deepEqual(brought.widened, ['VegetarianTopping']);
  assert.equal(file.definitions.find((d) => d.ClassDefinitionId === 'VegetarianTopping').UnionOf, 'SauceTopping, CheeseTopping, VegetableTopping, HerbTopping, FruitTopping');
  assert.deepEqual(file.classes.find((c) => c.id === 'Pizza').disjointWith, ['PizzaBase', 'PizzaTopping', 'IceCream']);
  // What it can grow into next is what the bigger world can (nothing), and the file is a world file like any other.
  assert.equal(file.growsInto, undefined);
  assert.equal(readWorldFile(JSON.stringify(file)).id, 'pizza-bites');
  // Grown twice, the second growth has nothing to bring.
  assert.equal(bringsNothing(grown(file, big).brought), true);
});

test('a term the two worlds do not say the same of refuses the growth, and every difference is named', () => {
  const differs = (changeIt, pattern) => {
    const small = bites(); changeIt(small);
    assert.throws(() => grown(small, shop()), (e) => e instanceof GrowError && pattern.test(e.message) && e.differences.length >= 1, String(pattern));
  };
  differs((w) => { w.properties.find((p) => p.id === 'hasTopping').range = 'Food'; }, /cannot grow into Rocco's Rope Crust.*the range of hasTopping is Food here and PizzaTopping in Rocco's Rope Crust/);
  differs((w) => { w.properties.find((p) => p.id === 'bakeMinutes').datatype = 'number'; }, /the datatype of bakeMinutes is number here and integer/);
  differs((w) => { w.properties.find((p) => p.id === 'readyAt').formula = '=DATEADD({{wentInAt}}, 600, "seconds")'; }, /the formula of readyAt/);
  differs((w) => { w.properties.find((p) => p.id === 'hasBase').single = false; }, /hasBase has one current value in Rocco's Rope Crust and not here/);
  differs((w) => { w.classes.find((c) => c.id === 'MeatTopping').subClassOf = 'Food'; }, /the class MeatTopping is a kind of Food here and a kind of PizzaTopping/);
  differs((w) => { w.definitions.find((d) => d.ClassDefinitionId === 'CheesyPizza').SomeValuesFrom = 'MeatTopping'; }, /the class CheesyPizza says SomeValuesFrom MeatTopping here and CheeseTopping/);
  // (a union that is not the bigger world's over this world's classes: meat is no vegetarian topping there)
  differs((w) => { w.definitions.find((d) => d.ClassDefinitionId === 'VegetarianTopping').UnionOf = 'SauceTopping, CheeseTopping, MeatTopping'; }, /the class VegetarianTopping is a union of SauceTopping, CheeseTopping, MeatTopping here/);
  differs((w) => { w.individuals.push({ id: 'Spiciness', label: 'Spiciness' }); }, /Spiciness is an individual here and a class in Rocco's Rope Crust/);
  differs((w) => { w.type = 'Town'; }, /a world grows into a world of its own type/);
  // Two differences are both said.
  const two = bites();
  two.properties.find((p) => p.id === 'hasTopping').range = 'Food'; two.properties.find((p) => p.id === 'isFor').domain = 'Food';
  assert.throws(() => grown(two, shop()), (e) => e.differences.length === 2 && /2 terms are not the same/.test(e.message));
});

test('in the app: growing is one change that keeps what a person made, brings the bigger ontology, and Undo takes it back', { timeout: 600000 * SPEED_FACTOR }, async () => {
  const app = await startApp({ port: 44741, engine: 'typescript', env: { RULEBOOK_PATH: pizzaHub('pizza-bites') } });
  try {
    await change(app, { op: 'clock', running: false });
    // A person builds on the small world first: a pizza of their own with two toppings, a crust closed, a topping on another pizza.
    await change(app, { op: 'join', label: 'Test pizza' }, { op: 'state', subjectNamed: 'Test pizza', property: 'hasTopping', object: 'Mushroom' }, { op: 'state', subjectNamed: 'Test pizza', property: 'hasTopping', object: 'Mozzarella' });
    await change(app, { op: 'close', subject: 'PriyasPizza', property: 'hasTopping', on: true });
    const before = (await change(app, { op: 'state', subject: 'LeosPizza', property: 'hasTopping', object: 'Mushroom' })).view;
    const mine = before.individuals.find((i) => i.label === 'Test pizza').id;
    assert.deepEqual(before.growsInto, ['roccos-rope-crust']);
    const offers = (await app.api('GET', '/api/world/grows')).worlds;
    assert.equal(offers.length, 1);
    assert.equal(offers[0].label, "Rocco's Rope Crust");
    assert.ok(offers[0].brings.classes === 8 && offers[0].brings.individuals === 29 && offers[0].brings.facts > 100, JSON.stringify(offers[0].brings));
    const factsBefore = [...before.links.filter((l) => l.stated).map((l) => `${l.subject} ${l.property} ${l.object}`), ...before.isA.filter((m) => m.stated).map((m) => `${m.individual} isA ${m.class}`)];
    const editsBefore = await app.api('GET', '/api/edits');

    const answer = await change(app, { op: 'grow', into: 'roccos-rope-crust' });
    const after = answer.view;
    assert.equal(answer.grown.into.name, "Rocco's Rope Crust");
    assert.deepEqual([answer.grown.classes, answer.grown.individuals], [8, 29]);
    // Everybody is still here, first and in their order, and every fact that was stated still is.
    assert.deepEqual(after.individuals.slice(0, before.individuals.length).map((i) => [i.id, i.label]), before.individuals.map((i) => [i.id, i.label]));
    const factsAfter = new Set([...after.links.filter((l) => l.stated).map((l) => `${l.subject} ${l.property} ${l.object}`), ...after.isA.filter((m) => m.stated).map((m) => `${m.individual} isA ${m.class}`)]);
    for (const f of factsBefore) assert.ok(factsAfter.has(f), `still stated: ${f}`);
    for (const v of before.values.filter((x) => ['wentInAt', 'promisedBy', 'crustEdge', 'bakeMinutes'].includes(x.property))) assert.ok(after.values.some((x) => x.individual === v.individual && x.property === v.property && Date.parse(x.value) === Date.parse(v.value) || String(x.value) === String(v.value)), `${v.individual} ${v.property}`);
    assert.ok(after.closed.some((c) => c.individual === 'PriyasPizza' && c.property === 'hasTopping') && after.closed.some((c) => c.individual === 'SalsPizza'), 'the closures a person made stand');
    assert.equal(after.world.Label, 'Pizza Bites'); assert.equal(after.clock.instant, before.clock.instant, 'the world keeps its own clock');
    // The bigger world is here: its pizzas, its classes, its kinds of fact; and it says more of the pizzas that were there.
    assert.equal(after.individuals.length, before.individuals.length + 29);
    assert.ok(membersOf(after, 'Pizza').includes('Margherita') && membersOf(after, 'Pizza').includes(mine));
    for (const c of ['Spiciness', 'Country', 'IceCream', 'Oven', 'FishTopping']) assert.ok(after.classes.some((x) => x.id === c), `the class ${c}`);
    assert.ok(classesOf(after, 'PriyasPizza').includes('ThinAndCrispyPizza') && classesOf(after, 'LeosPizza').includes('DeepPanPizza'), 'the definitions the bigger world brings read the pizzas that were here');
    assert.ok(classesOf(after, 'PriyasPizza').includes('VegetarianPizza'), 'and a pizza a person closed is still vegetarian, under the wider union');
    assert.equal(Number(valueOf(after, 'PriyasPizza', 'menuPrice')), 5 + 1 + 1.5 + 1, 'a pizza made at home has a price once its toppings have one');
    assert.ok(stated(after, 'Pepperoni', 'hasSpiciness', 'Medium'), 'a topping both worlds have gets what the bigger world says of it');
    assert.deepEqual(after.checks, [], 'nothing contradicts');
    assert.deepEqual(after.growsInto, [], 'what it can grow into next is what the bigger world can');
    // It is ONE change: one more to undo than before, and Undo puts the world back as it was, with what the person made.
    const edits = await app.api('GET', '/api/edits');
    assert.equal(edits.undoCount, editsBefore.undoCount + 1);
    await app.api('POST', '/api/edits/undo');
    const back = await app.api('GET', '/api/world');
    assert.deepEqual(back.individuals.map((i) => i.id), before.individuals.map((i) => i.id));
    assert.deepEqual(back.classes.map((c) => c.id), before.classes.map((c) => c.id));
    assert.deepEqual(back.properties.map((p) => p.PropertyId), before.properties.map((p) => p.PropertyId));
    assert.deepEqual(back.isA.map((m) => `${m.individual} ${m.class}`).sort(), before.isA.map((m) => `${m.individual} ${m.class}`).sort());
    assert.deepEqual(back.growsInto, ['roccos-rope-crust']);
    await app.api('POST', '/api/edits/redo');
    assert.equal((await app.api('GET', '/api/world')).individuals.length, after.individuals.length, 'Redo grows it again');
    // Grown, the world's file says the whole of it, and has nowhere further to grow.
    await assert.rejects(change(app, { op: 'grow', into: 'roccos-rope-crust' }), /Rocco's Rope Crust has nothing this world lacks/);
    await assert.rejects(change(app, { op: 'grow', into: 'no-such-world' }), /There is no built-in world "no-such-world" to grow into/);
    await assert.rejects(change(app, { op: 'grow', into: 'roccos-rope-crust' }, { op: 'join', label: 'Somebody' }), /grows in a change of its own/);
  } finally { app.stop(); }
});

test('in the app: a world whose term differs is refused by name and left as it was, and so is a world of another type', { timeout: 600000 * SPEED_FACTOR }, async () => {
  // The same kitchen, with one term said differently: has topping reaches any food.
  const differing = await startApp({ port: 44742, engine: 'typescript', env: { RULEBOOK_PATH: pizzaHub('pizza-bites', (file) => { file.properties.find((p) => p.id === 'hasTopping').range = 'Food'; return file; }) } });
  try {
    await change(differing, { op: 'clock', running: false });
    const before = await differing.api('GET', '/api/world');
    const [offer] = (await differing.api('GET', '/api/world/grows')).worlds;
    assert.match(offer.refused, /the range of hasTopping is Food here and PizzaTopping in Rocco's Rope Crust/);
    assert.equal(offer.brings, undefined);
    await assert.rejects(change(differing, { op: 'grow', into: 'roccos-rope-crust' }), /Pizza Bites cannot grow into Rocco's Rope Crust: one term is not the same in both. the range of hasTopping is Food here and PizzaTopping in Rocco's Rope Crust/);
    const after = await differing.api('GET', '/api/world');
    assert.deepEqual([after.individuals.length, after.classes.length, after.properties.length, after.unsaved], [before.individuals.length, before.classes.length, before.properties.length, before.unsaved], 'nothing was merged');
    // No pizza in the platform's part: a town grows into a bigger town of the same terms (a built-in one), and into a world of another type it does not.
    await assert.rejects(change(differing, { op: 'grow', into: 'corner-kitchen' }), /Pizza Bites is a world of type Pizza and The Corner Kitchen of type Town: a world grows into a world of its own type/);
  } finally { differing.stop(); }
});

test('a world file says what it grows into, and goes out saying it', () => {
  assert.deepEqual(bites().growsInto, ['roccos-rope-crust']);
  assert.throws(() => readWorldFile(JSON.stringify({ ...bites(), growsInto: ['pizza-bites'] })), /says it grows into itself/);
  assert.throws(() => readWorldFile(JSON.stringify({ ...bites(), growsInto: ['Not An Id'] })), /a world it can grow into is named by its id/);
  // Laid over the build and read as its file again (the one mapping, both ways): it still says so; the shop, which grows into nothing, says nothing.
  const out = (id) => worldFile(new Workspace(pizzaHub(id)));
  assert.deepEqual(out('pizza-bites').growsInto, ['roccos-rope-crust']);
  assert.equal(out('roccos-rope-crust').growsInto, undefined);
});

test('on the page: the gear offers the growth with what it brings, one press grows the world, and the Pizzeria draws the bigger world over the same pizzas', { timeout: 600000 * SPEED_FACTOR }, async () => {
  const app = await startApp({ port: 44743, engine: 'typescript', env: { RULEBOOK_PATH: pizzaHub('pizza-bites') } });
  await change(app, { op: 'clock', running: false });
  const page = await openPage('http://127.0.0.1:44743/pizzeria/?backend=typescript', { timeoutMs: 60000 });
  try {
    await page.size(1400, 1200);
    await page.until('window.pizzeria?.plan() && document.querySelectorAll(".pizza").length === 3', 'the three pizzas');
    assert.equal(await page.run('document.querySelector("#rack").hidden && document.querySelector("#countries").hidden'), true, 'a kitchen with no spiciness and no countries shows no shelf for them');
    const bar = 'document.querySelector("#world-bar iframe").contentDocument';
    await page.until(`!!${bar}?.getElementById("props-open")`, 'the gear');
    await page.run(`${bar}.getElementById("props-open").click()`);
    await page.until(`!!${bar}.querySelector(".grow-box [data-grow]")`, 'the offer in the gear');
    const offer = await page.run(`${bar}.querySelector(".grow-box").innerText`);
    assert.match(offer, /This world can grow/);
    assert.match(offer, /Classes 8 · kinds of fact 13 · axioms 8 · classes worked out 8 · individuals 29 · facts \d+/);
    assert.match(offer, /Grow into Rocco's Rope Crust/);
    await shot(page, 'grow-offer.png', { width: 1400, height: 1200 });
    await page.run(`${bar}.querySelector(".grow-box [data-grow]").click()`);
    await page.until('document.querySelectorAll(".pizza").length === 11', 'the kitchen\'s three pizzas and the shop\'s eight (the one delivered below the counter)');
    assert.deepEqual(await page.run('[...document.querySelectorAll(".pizza")].slice(0, 3).map((p) => p.dataset.pizza)'), ['PriyasPizza', 'LeosPizza', 'SalsPizza'], 'the pizzas that were here come first');
    assert.equal(await page.run('!document.querySelector("#rack").hidden && !document.querySelector("#countries").hidden && document.querySelectorAll("#rack .level-jar").length === 3'), true, 'the spiciness levels and the countries have their shelves');
    // A price, and the badges of the bigger world's definitions, on the pizzas made at home (Leo's has no topping yet: the film's story, 2026-12-28).
    assert.equal(await page.run('!!document.querySelector("[data-pizza=PriyasPizza] .price")'), true, 'a price on a pizza made at home');
    const badgesOf = (id) => page.run(`[...document.querySelectorAll("[data-pizza=${id}] .badges .badge")].map((b) => b.textContent.trim())`);
    assert.ok((await badgesOf('PriyasPizza')).includes('Thin and crispy') && (await badgesOf('LeosPizza')).includes('Deep pan'), 'the new badges on the pizzas made at home');
    assert.equal(await page.run('document.querySelectorAll(".pie .rope").length'), 11, 'every pizza of Rocco\'s has his rope');
    await page.until(`!${bar}.querySelector(".grow-box")`, 'no offer left in the gear');
    // Sal's pizza went into the oven before the world had one, and nothing says the deck oven bakes it. The world is right, and the page says so: the deck
    // oven has nothing baking in it (the kitchen's clock says half past eleven, and the shop's Margherita and Four Cheese Twist were baked long before, so
    // they are in their boxes: 2026-12-28), and Sal's pizza stands in a strip of its own that says it is in no oven the world names.
    assert.equal(await page.run('document.querySelector("[data-oven=DeckOven] .room").textContent'), '0 of 4 baking');
    assert.deepEqual(await page.run('[...document.querySelectorAll("[data-oven=DeckOven] .in-oven")].map((c) => c.dataset.inOven).sort()'), []);
    assert.deepEqual(await page.run('[...document.querySelectorAll("#oven .no-oven .in-oven")].map((c) => c.dataset.inOven)'), ['SalsPizza']);
    assert.equal(await page.run('document.querySelector("#oven .no-oven h3").textContent.trim()'), 'In no oven the world names');
    assert.match(await page.run('document.querySelector("#oven .no-oven").title'), /nothing says which oven bakes/);
    await shot(page, 'grown-oven.png', { width: 1400, height: 1200 });
    // GESTURE: that pizza dropped on the deck oven says the missing fact, and the oven then counts it.
    assert.equal(await page.run('window.pizzeria.wouldSay("pizza", "SalsPizza", "[data-oven=DeckOven]")'), "Deck oven bakes Sal's pizza");
    await change(app, { op: 'state', subject: 'DeckOven', property: 'bakes', object: 'SalsPizza' });
    await page.until('document.querySelector("[data-oven=DeckOven] .in-oven[data-in-oven=SalsPizza]") && !document.querySelector("#oven .no-oven")', 'Sal\'s pizza in the deck oven, and no strip left');
    assert.equal(await page.run('document.querySelector("[data-oven=DeckOven] .room").textContent'), '1 of 4 baking');
    assert.equal(await page.run('window.pizzeria.wouldSay("pizza", "SalsPizza", "[data-oven=DeckOven]")'), null, 'said once: a second drop says nothing');
    await shot(page, 'grown-oven-said.png', { width: 1400, height: 1200 });
    assert.deepEqual(await page.errors(), []);
    await shot(page, 'grown.png', { width: 1400, height: 1200 });
    await page.size(360, 800);
    await page.until('document.documentElement.scrollWidth <= 360', 'one column on a phone');
    await shot(page, 'grown-phone.png', { width: 360, height: 800 });
  } finally { await page.close(); app.stop(); }
});
