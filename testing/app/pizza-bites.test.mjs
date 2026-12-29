// Pizza Bites (worlds/pizza-bites.world.json): Rocco's kitchen half an hour before lunch, the small world of the Pizza series. Held here, on the world's own
// answer (GET /api/world) and on the page:
//   - the world as it opens: who each pizza is for, what the world works out of each, the one in the oven;
//   - the vegetarian lesson: not known until the crust is closed; a topping stated on a closed pizza leaves it closed and turns it not vegetarian (and wrong
//     for its guest); taken off, it is vegetarian again;
//   - the promise, on the world's clock with nothing touched: a pizza in the oven turns baked; one on the counter cannot make its time once its last moment
//     to go in has passed; a thinner base swapped in brings it back; in the oven it is on time or late by when it is ready;
//   - Leo's pizza is the film's (owner, 2026-12-28: "have leos pizza not started ... we change it to thin crust and THEN BUILD the pizza"): it opens on its
//     deep pan with no topping, its crust open, a pizza by the domain of its base and not known to be vegetarian or not; at 11:48 it turns too late, the base
//     is changed before anything is on it, and only then are its toppings stated and its crust closed, and it goes into the oven on time;
//   - the rope crust is drawn exactly on the pizzas the world says have it, its ends loose while the crust is open and knotted once it is closed, and pressing
//     the gap closes the crust; at a phone's width the page is one column;
//   - the world's OWL says vegetarian with "only" over the union, and a closure as the toppings stated.
// The three engines and HermiT are held to this world in pizza-bites-engines-and-hermit.test.mjs.
// Run: node --test testing/app/pizza-bites.test.mjs        (ports 44751 to 44753)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, tempDir, SPEED_FACTOR } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { pizzaHub, pizzaFile, classesOf, membersOf, valueOf } from './pizza-world.mjs';
import { ropeStrands } from '../../app/public/pizzeria/plan.js';

const SHOTS = process.env.PIZZA_SHOTS || tempDir('pizza-bites-shots-');
const shot = (page, name, size) => { fs.mkdirSync(SHOTS, { recursive: true }); return page.shot(path.join(SHOTS, name), size); };
const change = async (app, ...ops) => (await app.api('POST', '/api/world/edit', { ops })).view;
const at = (app, time) => change(app, { op: 'clock', running: false, at: `2026-12-26T${time}Z` });
const instant = (v) => new Date(Date.parse(String(v).replace(' ', 'T'))).toISOString();
const is = (world, id, cls) => classesOf(world, id).includes(cls);

test('the file: twelve individuals, every pizza for somebody and promised for noon, and every term a term of the shop under the same id', () => {
  const bites = pizzaFile('pizza-bites'), shop = pizzaFile('roccos-rope-crust');
  assert.equal(bites.individuals.length, 12, 'the most a world reasons step by step');
  assert.deepEqual(bites.individuals.map((i) => i.id), ['PriyasPizza', 'LeosPizza', 'SalsPizza', 'Priya', 'Leo', 'Sal', 'ThinCrust', 'DeepPan', 'TomatoSauce', 'Mozzarella', 'Mushroom', 'Pepperoni']);
  for (const pizza of ['PriyasPizza', 'LeosPizza', 'SalsPizza']) {
    assert.ok(bites.facts.some(([s, p, o]) => s === pizza && p === 'promisedBy' && o === '2026-12-26T12:00:00Z'), `${pizza} is promised for noon`);
    assert.ok(bites.facts.some(([s, p]) => s === pizza && p === 'isFor'), `${pizza} is for somebody`);
    assert.ok(bites.facts.some(([s, p, o]) => s === pizza && p === 'crustEdge' && o === 'rope'), `${pizza} has the rope crust`);
  }
  // Leo's pizza is not started: its base and its rope, no topping yet, and nothing closed.
  assert.deepEqual(bites.facts.filter(([s]) => s === 'LeosPizza').map(([, p, o]) => `${p} ${o}`), ['hasBase DeepPan', 'crustEdge rope', 'isFor Leo', 'promisedBy 2026-12-26T12:00:00Z']);
  assert.ok(!bites.closed.some(([s]) => s === 'LeosPizza'));
  // One ontology, two sizes: a term here is the shop's term (the same id, so the same pizza# address), and says the same.
  const same = (a, b, fields) => fields.every((f) => JSON.stringify(a[f] ?? null) === JSON.stringify(b[f] ?? null));
  for (const c of bites.classes) { const t = shop.classes.find((x) => x.id === c.id); assert.ok(t && same(c, t, ['label', 'subClassOf']), `the class ${c.id}`); }
  for (const p of bites.properties) { const t = shop.properties.find((x) => x.id === p.id); assert.ok(t && same(p, t, ['label', 'kind', 'datatype', 'single', 'domain', 'range', 'formula', 'working']), `the kind of fact ${p.id}`); }
  for (const d of bites.definitions) { const t = shop.definitions.find((x) => x.ClassDefinitionId === d.ClassDefinitionId); assert.ok(t && same(d, t, Object.keys(t).filter((k) => !['UnionOf', 'Meaning'].includes(k))), `the class ${d.ClassDefinitionId}`); }
  for (const i of bites.individuals.filter((x) => shop.individuals.some((y) => y.id === x.id))) assert.deepEqual(i, shop.individuals.find((y) => y.id === i.id), `${i.id} is the same individual in both`);
  assert.equal(shop.individuals.length, 35);
  assert.ok(shop.individuals.filter((i) => shop.facts.some(([s, p, o]) => s === i.id && p === 'crustEdge' && o === 'rope')).length === 8, 'every pizza of the shop has the rope crust');
});

test('the story on the world\'s answer: vegetarian with the closure, baked, cannot make noon, back on time with a thinner base, late in the oven', { timeout: 600000 * SPEED_FACTOR }, async () => {
  const app = await startApp({ port: 44751, engine: 'typescript', env: { RULEBOOK_PATH: pizzaHub('pizza-bites') } });
  try {
    // As it opens, at 11:30 by its own clock.
    let w = await at(app, '11:30:00');
    assert.deepEqual(membersOf(w, 'Pizza'), ['LeosPizza', 'PriyasPizza', 'SalsPizza']);
    assert.deepEqual(membersOf(w, 'RoccosPizza'), ['LeosPizza', 'PriyasPizza', 'SalsPizza'], 'each has the rope crust, so the world works out that each is Rocco\'s');
    assert.deepEqual(membersOf(w, 'Guest'), ['Leo', 'Priya', 'Sal'], 'only Priya is stated to be a guest (a vegetarian one): the other two are, because a pizza is for them');
    assert.deepEqual(membersOf(w, 'VegetarianGuest'), ['Priya']);
    assert.deepEqual(w.links.filter((l) => l.property === 'isFor').map((l) => [l.subject, l.object]).sort(), [['LeosPizza', 'Leo'], ['PriyasPizza', 'Priya'], ['SalsPizza', 'Sal']]);
    assert.ok(is(w, 'PriyasPizza', 'CheesyPizza') && is(w, 'PriyasPizza', 'InterestingPizza'));
    assert.ok(!is(w, 'PriyasPizza', 'VegetarianPizza') && !is(w, 'PriyasPizza', 'NonVegetarianPizza'), 'no meat on it, its crust open: neither vegetarian nor not');
    assert.ok(is(w, 'SalsPizza', 'NonVegetarianPizza') && is(w, 'SalsPizza', 'MeatyPizza'));
    // Leo's pizza has no topping yet: a pizza by the domain of its base, Rocco's by its rope, and nothing said of what is on it.
    assert.deepEqual(w.links.filter((l) => l.subject === 'LeosPizza' && l.property === 'hasTopping'), []);
    assert.ok(is(w, 'LeosPizza', 'Pizza') && is(w, 'LeosPizza', 'RoccosPizza') && is(w, 'LeosPizza', 'PreparingPizza'));
    for (const c of ['VegetarianPizza', 'NonVegetarianPizza', 'MeatyPizza', 'CheesyPizza', 'InterestingPizza']) assert.ok(!is(w, 'LeosPizza', c), `Leo's pizza is not known to be ${c}`);
    assert.ok(!is(w, 'SalsPizza', 'CheesyPizza') && !is(w, 'SalsPizza', 'InterestingPizza'), 'Sal takes his without cheese: two toppings');
    assert.deepEqual(w.closed, [{ individual: 'SalsPizza', property: 'hasTopping' }]);
    assert.ok(is(w, 'SalsPizza', 'PizzaInTheOven') && is(w, 'SalsPizza', 'OnTimePizza'));
    assert.equal(instant(valueOf(w, 'SalsPizza', 'readyAt')), '2026-12-26T11:34:00.000Z', 'in at 11:28 on a thin base: six minutes');
    assert.equal(instant(valueOf(w, 'LeosPizza', 'mustGoInBy')), '2026-12-26T11:48:00.000Z', 'a deep pan bakes twelve minutes');
    assert.equal(instant(valueOf(w, 'PriyasPizza', 'mustGoInBy')), '2026-12-26T11:54:00.000Z');
    assert.deepEqual(w.checks, []);

    // The closure. Closed, Priya's pizza is vegetarian. Pepperoni stated on it: the closure is over the toppings stated, so it stays closed and is no
    // longer vegetarian; it is for a vegetarian guest, so the world calls it wrong for her. Taken off, it is vegetarian again.
    w = await change(app, { op: 'close', subject: 'PriyasPizza', property: 'hasTopping', on: true });
    assert.ok(is(w, 'PriyasPizza', 'VegetarianPizza') && !is(w, 'PriyasPizza', 'WrongForItsGuest'));
    w = await change(app, { op: 'state', subject: 'PriyasPizza', property: 'hasTopping', object: 'Pepperoni' });
    assert.ok(w.closed.some((c) => c.individual === 'PriyasPizza'), 'still closed');
    assert.ok(!is(w, 'PriyasPizza', 'VegetarianPizza') && is(w, 'PriyasPizza', 'NonVegetarianPizza') && is(w, 'PriyasPizza', 'WrongForItsGuest'));
    assert.deepEqual(w.checks, [], 'a stated topping contradicts no closure');
    w = await change(app, { op: 'unstate', subject: 'PriyasPizza', property: 'hasTopping', object: 'Pepperoni' });
    assert.ok(is(w, 'PriyasPizza', 'VegetarianPizza') && !is(w, 'PriyasPizza', 'NonVegetarianPizza') && !is(w, 'PriyasPizza', 'WrongForItsGuest'));

    // The clock alone: Sal's pizza is baked once its time is up.
    w = await at(app, '11:33:59');
    assert.ok(is(w, 'SalsPizza', 'PizzaInTheOven') && !is(w, 'SalsPizza', 'BakedPizza'));
    w = await at(app, '11:34:01');
    assert.ok(is(w, 'SalsPizza', 'BakedPizza') && !is(w, 'SalsPizza', 'PizzaInTheOven') && is(w, 'SalsPizza', 'OnTimePizza'));

    // The clock alone: Leo's deep pan cannot make noon once 11:48 has passed. Priya's thin one still can.
    w = await at(app, '11:47:59');
    assert.ok(!is(w, 'LeosPizza', 'TooLatePizza') && !is(w, 'LeosPizza', 'PastItsStart'));
    w = await at(app, '11:48:01');
    assert.ok(is(w, 'LeosPizza', 'TooLatePizza'), 'nothing was touched: the clock passed the last moment it could go in');
    assert.ok(!is(w, 'PriyasPizza', 'TooLatePizza') && !is(w, 'SalsPizza', 'TooLatePizza'), 'a pizza that is baked is past its start and is not too late');

    // A thinner base in place of the deep pan, before anything is on it (a pizza has one base: the later saying is the one that counts), and it can make
    // noon again.
    w = await at(app, '11:48:30');
    w = await change(app, { op: 'state', subject: 'LeosPizza', property: 'hasBase', object: 'ThinCrust' });
    assert.deepEqual(w.links.filter((l) => l.subject === 'LeosPizza' && l.property === 'hasBase').map((l) => l.object), ['ThinCrust']);
    assert.equal(instant(valueOf(w, 'LeosPizza', 'mustGoInBy')), '2026-12-26T11:54:00.000Z');
    assert.ok(!is(w, 'LeosPizza', 'TooLatePizza'));
    // THEN the pizza is built: tomato sauce, mozzarella, pepperoni, and the knot. One meat topping: not vegetarian; it is Leo's, who is no vegetarian guest.
    for (const t of ['TomatoSauce', 'Mozzarella', 'Pepperoni']) w = await change(app, { op: 'state', subject: 'LeosPizza', property: 'hasTopping', object: t });
    w = await change(app, { op: 'close', subject: 'LeosPizza', property: 'hasTopping', on: true });
    assert.ok(['NonVegetarianPizza', 'MeatyPizza', 'CheesyPizza', 'InterestingPizza', 'RoccosPizza'].every((c) => is(w, 'LeosPizza', c)) && !is(w, 'LeosPizza', 'WrongForItsGuest'));
    // In at 11:50, ready at 11:56: on time, with four minutes to spare.
    w = await change(app, { op: 'state', subject: 'LeosPizza', property: 'wentInAt', value: '2026-12-26T11:50:00Z' });
    assert.equal(instant(valueOf(w, 'LeosPizza', 'readyAt')), '2026-12-26T11:56:00.000Z');
    assert.ok(is(w, 'LeosPizza', 'OnTimePizza') && !is(w, 'LeosPizza', 'LatePizza'));
    assert.equal(Number(valueOf(w, 'LeosPizza', 'secondsLate')), -240);
    // A pizza that goes in too late is late by when it is ready: in at 11:55, ready at 12:01.
    w = await change(app, { op: 'state', subject: 'PriyasPizza', property: 'wentInAt', value: '2026-12-26T11:55:00Z' });
    assert.ok(is(w, 'PriyasPizza', 'LatePizza') && !is(w, 'PriyasPizza', 'OnTimePizza') && !is(w, 'PriyasPizza', 'TooLatePizza'));
    assert.equal(Number(valueOf(w, 'PriyasPizza', 'secondsLate')), 60);

    // The world's OWL (the OWL view's file): vegetarian is "only" over the union, and a closure is the toppings stated.
    const ttl = await (await fetch('http://127.0.0.1:44751/api/owl/ontology.ttl')).text();
    assert.match(ttl, /pizza:VegetarianPizza a owl:Class/);
    assert.match(ttl, /owl:allValuesFrom pizza:VegetarianTopping/);
    assert.match(ttl, /owl:unionOf \( pizza:SauceTopping pizza:CheeseTopping pizza:VegetableTopping \)/);
    assert.match(ttl, /owl:oneOf \( pizza:Mozzarella pizza:Mushroom pizza:TomatoSauce \)|owl:oneOf \( pizza:TomatoSauce pizza:Mozzarella pizza:Mushroom \)/, 'Priya\'s closure: has topping only the three stated');
  } finally { app.stop(); }
});

test('the rope is laid once round, evenly, with its two ends either side of the gap', () => {
  const open = ropeStrands(90, 15, { gapAt: 52, gap: 50 }), tied = ropeStrands(90, 15, { gapAt: 52, gap: 15 });
  const angle = (s) => ((Math.atan2(s.y, s.x) * 180) / Math.PI + 360) % 360;
  for (const [strands, gap] of [[open, 50], [tied, 15]]) {
    assert.ok(strands.length >= 30);
    for (const s of strands) { const off = Math.abs(((angle(s) - 52 + 540) % 360) - 180); assert.ok(off >= gap / 2, `no strand in the gap (${angle(s).toFixed(0)})`); assert.ok(Math.abs(Math.hypot(s.x, s.y) - 90) < 0.2); }
    const steps = strands.slice(1).map((s, i) => (angle(s) - angle(strands[i]) + 360) % 360);
    assert.ok(Math.max(...steps) - Math.min(...steps) < 0.5, 'evenly');
  }
  assert.ok(tied.length > open.length, 'a tied rope goes further round');
});

test('on the page: the rope is on the pizzas the world says have it, loose at its ends while the crust is open and knotted once closed; the ticket says the promise', { timeout: 600000 * SPEED_FACTOR }, async () => {
  const app = await startApp({ port: 44752, engine: 'typescript', env: { RULEBOOK_PATH: pizzaHub('pizza-bites') } });
  await at(app, '11:30:00');
  const page = await openPage('http://127.0.0.1:44752/pizzeria/?backend=typescript', { timeoutMs: 40000 });
  try {
    await page.size(1400, 1200);
    await page.until('window.pizzeria?.plan() && document.querySelectorAll(".pizza").length === 3', 'the three pizzas');
    assert.deepEqual(await page.errors(), []);
    const roped = () => page.run('[...document.querySelectorAll(".pizza")].filter((p) => p.querySelector(".pie .rope")).map((p) => p.dataset.pizza)');
    const world = () => app.api('GET', '/api/world');
    assert.deepEqual(await roped(), membersOf(await world(), 'RoccosPizza').sort((a, b) => ['PriyasPizza', 'LeosPizza', 'SalsPizza'].indexOf(a) - ['PriyasPizza', 'LeosPizza', 'SalsPizza'].indexOf(b)), 'the rope is drawn exactly on the pizzas the world calls Rocco\'s');
    assert.equal(await page.run('document.querySelectorAll(".pie .rope .strand").length > 100 && !document.querySelector(".pie .crust")'), true, 'a rope of many strands, in place of the plain crust');
    // The ends are the closure: a gap to press on an open crust, a knot on a closed one.
    const ends = (id) => page.run(`(() => { const r = document.querySelector('[data-pizza=${id}] .pie .rope'); return [r.classList.contains('open') ? 'open' : 'tied', !!r.querySelector('.tie-here'), !!r.querySelector('.knot'), r.querySelectorAll('.strand.loose').length]; })()`);
    assert.deepEqual(await ends('PriyasPizza'), ['open', true, false, 6]);
    assert.deepEqual(await ends('SalsPizza'), ['tied', false, true, 0]);
    // The tickets: whose it is, the promise, and where the pizza stands against it.
    const ticket = (id) => page.run(`document.querySelector('[data-pizza=${id}] .ticket').innerText.replace(/\\s+/g, ' ').trim()`);
    assert.match(await ticket('PriyasPizza'), /^For Priya .*Promised for 12:00 PM Must go in by 11:54 AM, 24:00 left$/);
    assert.match(await ticket('LeosPizza'), /^For Leo Promised for 12:00 PM Must go in by 11:48 AM, 18:00 left$/);
    assert.match(await ticket('SalsPizza'), /^For Grandpa Sal Promised for 12:00 PM Ready at 11:34 AM, 26 min to spare/);
    assert.equal(await page.run('document.querySelector("[data-pizza=SalsPizza] .ticket").classList.contains("on-time") && document.querySelector("[data-pizza=LeosPizza] .ticket").classList.contains("waiting")'), true);
    assert.deepEqual(await page.run('[...document.querySelectorAll("#table .guest")].map((g) => [g.dataset.guest, !!g.querySelector(".veg-mark")])'), [['Priya', true], ['Leo', false], ['Sal', false]]);
    assert.deepEqual(await page.run('[...document.querySelectorAll("[data-pizza=PriyasPizza] .badges .badge")].map((b) => b.textContent.replace(/[^A-Za-z\' ]/g, "").trim())'), ["Rocco's", 'Cheesy', 'Interesting']);
    // Leo's pizza is not started: its deep pan and its rope, nothing on it, the page says so, and whether it is vegetarian is not known.
    assert.equal(await page.run('document.querySelectorAll("[data-pizza=LeosPizza] .pie [data-piece]").length'), 0, 'no topping drawn on Leo\'s pizza');
    assert.equal(await page.run('!!document.querySelector("[data-pizza=LeosPizza] .toppings .none-yet") && !!document.querySelector("[data-pizza=LeosPizza] .badge.unknown-veg")'), true);
    assert.equal(await page.run('document.querySelector("#carried").hidden'), true, 'nothing of the world is left undrawn');
    // The words under the picture say no working and no "false" (the card's two rulings, in the shared notes: visualizer-notes.test.mjs).
    const notes = await page.run('document.querySelector(".world-notes").innerText');
    assert.match(notes, /Priya's pizza/);
    assert.doesNotMatch(notes, /false|seconds past|this many seconds|-\d/, 'no "false", no helper seconds, no negative number');
    assert.match(notes, /must go into the oven by 11:54(:00)? AM/, 'what a reader can use is still there');
    await shot(page, 'pizza-bites.png', { width: 1400, height: 1200 });

    // GESTURE: the gap pressed. One change: the crust is closed, the rope is tied, and the world calls the pizza vegetarian.
    await page.run('document.querySelector("[data-pizza=PriyasPizza] .tie-here").dispatchEvent(new MouseEvent("click", { bubbles: true }))');
    await page.until('document.querySelector("[data-pizza=PriyasPizza] .pie .rope.tied .knot") && document.querySelector("[data-pizza=PriyasPizza] .badge.veg")', 'the knot and the leaf');
    assert.ok((await world()).closed.some((c) => c.individual === 'PriyasPizza' && c.property === 'hasTopping'));
    // The knot pressed unties it, and vegetarian is not known again.
    await page.run('document.querySelector("[data-pizza=PriyasPizza] .knot").dispatchEvent(new MouseEvent("click", { bubbles: true }))');
    await page.until('document.querySelector("[data-pizza=PriyasPizza] .pie .rope.open") && document.querySelector("[data-pizza=PriyasPizza] .badge.unknown-veg")', 'the loose ends again');
    await page.run('document.querySelector("[data-close=PriyasPizza]").click()');
    await page.until('document.querySelector("[data-pizza=PriyasPizza] .badge.veg")', 'closed by the button, the phone\'s way');

    // GESTURE: a crust untwisted. The fact that made the pizza Rocco's is taken back: the world no longer calls it one, and it is drawn with a plain crust.
    await page.run('document.querySelector("[data-untwist=LeosPizza]").click()');
    await page.until('!document.querySelector("[data-pizza=LeosPizza] .pie .rope") && document.querySelector("[data-pizza=LeosPizza] .pie .crust")', 'a plain crust on Leo\'s pizza');
    assert.deepEqual(membersOf(await world(), 'RoccosPizza'), ['PriyasPizza', 'SalsPizza']);
    assert.deepEqual(await roped(), ['PriyasPizza', 'SalsPizza']);
    assert.equal(await page.run('[...document.querySelectorAll("[data-pizza=LeosPizza] .badges .badge")].some((b) => b.textContent.trim() === "Rocco\'s")'), false);
    await page.run('document.querySelector("[data-twist=LeosPizza]").click()');
    await page.until('document.querySelector("[data-pizza=LeosPizza] .pie .rope")', 'the rope again');
    // With the Domain and range rule off nobody is a pizza, so nobody is Rocco's, and the page draws no rope of its own.
    await change(app, { op: 'rule', rule: 'domain', on: false });
    await page.until('document.querySelectorAll(".pizza").length === 0', 'no pizza without the rule');
    assert.equal(await page.run('document.querySelectorAll(".pie .rope").length'), 0);
    await change(app, { op: 'rule', rule: 'domain', on: true });
    await page.until('document.querySelectorAll(".pie .rope").length === 3', 'the three ropes again');

    // The clock passes 11:48 with nothing touched: Leo's ticket turns red.
    await at(app, '11:48:05');
    await page.until('document.querySelector("[data-pizza=LeosPizza] .ticket.late")', 'Leo\'s ticket in red');
    assert.match(await ticket('LeosPizza'), /Cannot make 12:00 PM: it had to go in by 11:48 AM/);
    // GESTURE: a base dropped on a pizza that has one takes its place (the list beside the button, a phone's way): thin, and Leo can make noon again.
    assert.equal(await page.run('window.pizzeria.wouldSay("base", "ThinCrust", "[data-pizza=LeosPizza]")'), "Leo's pizza has base Thin crust");
    await change(app, { op: 'state', subject: 'LeosPizza', property: 'hasBase', object: 'ThinCrust' });
    await page.until('document.querySelector("[data-pizza=LeosPizza] .ticket.waiting")', 'Leo\'s ticket waiting again');
    assert.match(await ticket('LeosPizza'), /Must go in by 11:54 AM/);
    // THEN the pizza is built: each topping stated is drawn on it, and the badge turns to not vegetarian.
    for (const t of ['TomatoSauce', 'Mozzarella', 'Pepperoni']) await change(app, { op: 'state', subject: 'LeosPizza', property: 'hasTopping', object: t });
    await page.until('new Set([...document.querySelectorAll("[data-pizza=LeosPizza] .pie [data-piece]")].map((e) => e.dataset.piece)).size === 3 && document.querySelector("[data-pizza=LeosPizza] .badge.nonveg")', 'the three toppings on Leo\'s pizza');
    assert.deepEqual(await page.errors(), []);
    await shot(page, 'pizza-bites-later.png', { width: 1400, height: 1200 });
  } finally { await page.close(); app.stop(); }
});

test('at a phone\'s width (360 px) the kitchen is one column, nothing runs off its side, and the rope is still a rope', { timeout: 300000 * SPEED_FACTOR }, async () => {
  const app = await startApp({ port: 44753, engine: 'typescript', env: { RULEBOOK_PATH: pizzaHub('pizza-bites') } });
  await at(app, '11:30:00');
  const page = await openPage('http://127.0.0.1:44753/pizzeria/?backend=typescript', { timeoutMs: 40000 });
  try {
    await page.size(360, 800);
    await page.until('window.pizzeria?.plan() && document.querySelectorAll(".pizza").length === 3', 'the three pizzas');
    assert.ok(await page.run('document.documentElement.scrollWidth') <= 360, 'the page is no wider than the phone');
    assert.equal(await page.run('new Set([...document.querySelectorAll(".pizza")].map((p) => Math.round(p.getBoundingClientRect().left))).size'), 1, 'one column');
    assert.ok(await page.run('[...document.querySelectorAll(".ticket, .oven-room, #table .chip")].every((el) => el.getBoundingClientRect().right <= 360)'));
    assert.ok(await page.run('document.querySelector("[data-pizza=PriyasPizza] .pie").getBoundingClientRect().width') >= 220, 'the pizza is big enough to read its rope');
    assert.ok(await page.run('document.querySelector("[data-pizza=PriyasPizza] .tie-here").getBoundingClientRect().width') >= 24, 'and its gap is big enough for a thumb');
    assert.deepEqual(await page.errors(), []);
    await shot(page, 'pizza-bites-phone.png', { width: 360, height: 800 });
  } finally { await page.close(); app.stop(); }
});
