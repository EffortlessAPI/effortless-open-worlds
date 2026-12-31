// The Kitchen (app/public/kitchen/), a visualizer of a world of type Town: a restaurant kitchen drawn from GET /api/world, with the terms it draws bound by
// the platform's catalog (worlds/administration.world.json: the Kitchen's widgets). The Corner Kitchen (worlds/corner-kitchen.world.json) is the built-in world
// that shows it: what each cook needs and which suppliers each dish depends on are property chains, where an ingredient comes from is partly the Inverse
// rule's, and who is a cook, a dish or a supplier is the Subclass rule's.
// Run: node --test testing/app/kitchen-visualizer.test.mjs        (ports 44051-44059)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { kitchenPlan } from '../../app/public/kitchen/plan.js';
import { openPage } from './browser.mjs';

const SHOTS = process.env.KITCHEN_SHOTS || path.join(tempDir('kitchen-shots-'));
const shot = (page, name) => { fs.mkdirSync(SHOTS, { recursive: true }); return page.shot(path.join(SHOTS, name), { width: 1500, height: 900 }); };

// The Corner Kitchen, laid over a copy of the build's rulebook file: the rows a copy of the site is handed its world by.
function cornerKitchen() {
  const hubPath = path.join(tempDir('kitchen-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'corner-kitchen.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const plan = (page) => page.run('window.kitchen.plan()');
const dishOf = async (page, id) => (await plan(page)).dishes.find((d) => d.id === id);
const cookOf = async (page, id) => (await plan(page)).cooks.find((c) => c.id === id);
const centre = (page, selector) => page.run(`(() => { const r = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
const settled = (page, id) => page.until(`(() => { const a = window.kitchen.at(${JSON.stringify(id)}); return a && Math.abs(a.x - a.tx) < 1; })()`, `${id} where it belongs`);

test('The Corner Kitchen: each cook at a stove with what the chains say they need, each dish on the pass under its cook with the suppliers it depends on', { timeout: 240000 }, async () => {
  const app = await startApp({ port: 44051, env: { RULEBOOK_PATH: cornerKitchen() } });
  const page = await openPage('http://127.0.0.1:44051/kitchen/');
  try {
    await page.until('window.kitchen?.plan() && document.querySelectorAll(".dish").length === 3', 'the three dishes');
    // Subclass: a Chef and a Line cook are Cooks, a Soup and a Dessert are Dishes, a Farm and a Bakery are Suppliers: none of it is stated.
    assert.deepEqual(await page.run('[...document.querySelectorAll(".cook")].map((c) => [c.dataset.cook, c.dataset.kind]).sort()'), [['Mara', 'chef'], ['Theo', 'lineCook']]);
    assert.deepEqual(await page.run('[...document.querySelectorAll(".dish")].map((d) => [d.dataset.dish, d.dataset.kind]).sort()'), [['PlumTart', 'dessert'], ['RoastChicken', 'main'], ['TomatoSoup', 'soup']]);
    assert.deepEqual(await page.run('[...document.querySelectorAll(".van")].map((d) => [d.dataset.supplier, d.dataset.kind]).sort()'), [['CrumbBakery', 'bakery'], ['GreenAcre', 'farm'], ['HillFarm', 'farm']]);
    assert.equal(await page.run('document.querySelectorAll(".ingredient").length'), 6, 'the pantry holds the four ingredients and the two it has in stock');
    // Inverse: Mara's dishes are stated from hers (cooks) and the tickets say who cooks them by the Inverse rule: the stoves and the tickets agree.
    const p = await plan(page);
    assert.deepEqual(p.cooks.map((c) => [c.id, c.cooks.sort()]), [['Mara', ['PlumTart', 'RoastChicken', 'TomatoSoup']], ['Theo', []]]);
    assert.deepEqual(p.dishes.map((d) => [d.id, d.cookedBy]).sort(), [['PlumTart', ['Mara']], ['RoastChicken', ['Mara']], ['TomatoSoup', ['Mara']]]);
    assert.equal(await page.run('document.querySelectorAll("[data-pot]").length'), 3, 'a pot on a stove for each dish');
    // Chain: what a cook needs (cooks, then needs), what a dish depends on (needs, then comes from), whom a cook relies on (needs the ingredient, then comes from).
    assert.deepEqual((await cookOf(page, 'Mara')).needs.sort(), ['Chicken', 'Eggs', 'Pastry', 'Tomatoes']);
    assert.deepEqual((await cookOf(page, 'Theo')).needs, [], 'Theo cooks nothing yet');
    assert.deepEqual(await page.run('[...document.querySelectorAll("[data-rail=Theo] [data-needs]")].map((b) => b.dataset.needs).sort()'), [], 'nothing on the rail over Theo\'s stove');
    // The pastry comes from the bakery only by the Inverse rule (the bakery supplies it), so the tart depends on the bakery by the inverse and then the chain.
    assert.deepEqual((await dishOf(page, 'PlumTart')).dependsOn.sort(), ['CrumbBakery', 'GreenAcre']);
    assert.deepEqual(await page.run('[...document.querySelectorAll(".dish[data-dish=PlumTart] [data-depends]")].map((b) => b.dataset.depends).sort()'), ['CrumbBakery', 'GreenAcre']);
    assert.match(await page.run('[...document.querySelectorAll(".ingredient[data-ingredient=Pastry] .item-from")].map((t) => t.textContent).join(" ")'), /Crumb Bakery/);
    assert.deepEqual((await page.run('[...document.querySelectorAll(".van[data-supplier=GreenAcre] [data-crate]")].map((c) => c.dataset.crate).sort()')), ['Eggs', 'Tomatoes'], 'the farm\'s crates: what it supplies, by the Inverse rule');
    // Each dish is up on the pass under its cook's stove.
    for (const [dish, cook] of [['TomatoSoup', 'Mara'], ['PlumTart', 'Mara']]) {
      await settled(page, dish);
      const [at, stove] = [await page.run(`window.kitchen.at("${dish}")`), await page.run(`window.kitchen.stoveAt("${cook}")`)];
      assert.ok(at.x >= stove.x && at.x <= stove.x + stove.w, `${dish} under ${cook}'s stove`);
    }
    // Hover draws links among what is drawn: the tart's (stated needs, concluded depends on).
    await page.run('window.kitchen.point("PlumTart")');
    const related = await page.run('window.kitchen.related()');
    assert.ok(related.some((l) => l.s === 'PlumTart' && l.o === 'Pastry' && l.state === 'stated'), 'needs pastry, stated');
    assert.ok(related.some((l) => l.s === 'PlumTart' && l.o === 'CrumbBakery' && l.state === 'concluded'), 'depends on the bakery, concluded');
    await new Promise((r) => setTimeout(r, 400));
    await shot(page, 'kitchen-hover.png');
    await page.run('window.kitchen.point(null)');
    await new Promise((r) => setTimeout(r, 1200));
    await shot(page, 'kitchen.png');

    // The world's clock stands at 5:40 and Green Acre's van was due at 5:30: the world works out that it is ten minutes late (nobody says so), and what it puts at risk
    // (the tart and the soup that depend on it, Mara, who relies on it, the eggs and the tomatoes that come from it). Crumb Bakery, due at six, is not late.
    await page.until('!document.getElementById("late").hidden', 'the late banner');
    assert.deepEqual(await page.run('window.kitchen.lateNow()'), ['GreenAcre']);
    assert.deepEqual(await page.run('window.kitchen.atRisk()'), ['Eggs', 'Mara', 'PlumTart', 'TomatoSoup', 'Tomatoes']);
    assert.match(await page.run('document.querySelector("#late .late-row[data-supplier=GreenAcre] .late-words").textContent'), /Green Acre Farm.*5:30 PM.*10 minutes late.*Tomato soup.*Plum tart.*Mara/);
    assert.equal(await page.run('document.querySelector(".van[data-supplier=GreenAcre] .van-sign-due").textContent'), 'due 5:30 PM');
    assert.equal(await page.run('document.querySelector(".van[data-supplier=GreenAcre] .van-sign-state").textContent'), '10 min late');
    assert.equal(await page.run('document.querySelector(".van[data-supplier=CrumbBakery] .van-sign-state").textContent'), '20 min to go');
    await new Promise((r) => setTimeout(r, 600));
    await shot(page, 'kitchen-late.png');
    // A click on a van only picks it and draws its lines; it says nothing is late.
    const gv = await centre(page, '.van[data-supplier=GreenAcre] .van-body');
    await page.click(gv[0], gv[1]);
    assert.deepEqual(await page.run('window.kitchen.lateNow()'), ['GreenAcre']);
    await page.run('window.kitchen.pick(null)');
    // The van arrives: one fact, and the lateness and the risk are gone.
    await page.run('document.querySelector("#late .late-arrives").click()');
    await page.until('!window.kitchen.lateNow().length', 'nothing late');
    assert.deepEqual(await page.run('window.kitchen.atRisk()'), []);
    assert.ok((await app.api('GET', '/api/world')).values.some((v) => v.individual === 'GreenAcre' && v.property === 'hasArrived' && String(v.value) === 'true'), 'one stated fact: it has arrived');

    // A fact changed elsewhere is drawn again within seconds: the soup needs pastry too, so it depends on the bakery and Mara still does.
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'TomatoSoup', property: 'needs', object: 'Pastry' }] });
    await page.until('window.kitchen.plan().dishes.find((d) => d.id === "TomatoSoup").dependsOn.includes("CrumbBakery")', 'the soup depends on the bakery');
    assert.ok(await page.run('!!document.querySelector(".dish[data-dish=TomatoSoup] [data-chip=Pastry]")'));

    // Dragged with the mouse off the tart's ticket, the pastry is no longer needed by it: the tart depends on the farm alone; Mara still relies on the bakery (the soup).
    const chip = await centre(page, '.dish[data-dish=PlumTart] [data-chip=Pastry]');
    const bin = await centre(page, '.bin');
    await page.drag(chip[0], chip[1], bin[0], bin[1], { steps: 12 });
    await page.until('!window.kitchen.plan().dishes.find((d) => d.id === "PlumTart").needs.includes("Pastry")', 'the tart without pastry');
    assert.deepEqual((await dishOf(page, 'PlumTart')).dependsOn, ['GreenAcre']);
    let world = await app.api('GET', '/api/world');
    assert.ok(!world.links.some((l) => l.subject === 'PlumTart' && l.property === 'needs' && l.object === 'Pastry'), 'taken back in the world');

    // A cook dragged onto a dish does nothing: a dish is handed TO a cook, never the cook onto the dish.
    const theo = await centre(page, '.cook[data-cook=Theo] .ring');
    const soup = await centre(page, '.dish[data-dish=TomatoSoup] .plate image');
    await page.drag(theo[0], theo[1], soup[0], soup[1], { steps: 14 });
    await new Promise((r) => setTimeout(r, 800));
    assert.ok(!(await dishOf(page, 'TomatoSoup')).cookedBy.includes('Theo'), 'a cook dragged onto a dish does not take it');
    // The soup's TICKET dragged to Theo hands him the soup. It slides along the pass to his stove, and what he needs follows (pastry, by the chain).
    const ticket = await centre(page, '.dish[data-dish=TomatoSoup] .ticket .ticket-dish');
    await page.drag(ticket[0], ticket[1], theo[0], theo[1], { steps: 14 });
    await page.until('window.kitchen.plan().dishes.find((d) => d.id === "TomatoSoup").cookedBy.join() === "Theo"', 'the soup is Theo\'s');
    assert.ok((await cookOf(page, 'Theo')).needs.includes('Pastry'), 'Theo needs the pastry now');
    assert.ok(!(await cookOf(page, 'Mara')).cooks.includes('TomatoSoup'), 'and Mara no longer cooks the soup');
    world = await app.api('GET', '/api/world');
    assert.ok(world.links.some((l) => l.subject === 'Theo' && l.property === 'cooks' && l.object === 'TomatoSoup' && l.stated), 'stated in the world');
    await settled(page, 'TomatoSoup');
    const [at, stove] = [await page.run('window.kitchen.at("TomatoSoup")'), await page.run('window.kitchen.stoveAt("Theo")')];
    assert.ok(at.x >= stove.x && at.x <= stove.x + stove.w, 'the soup is under Theo\'s stove');

    // The dish itself (its plate), dragged to Mara, hands it back to her.
    const plate = await centre(page, '.dish[data-dish=TomatoSoup] .plate image'), mara = await centre(page, '.cook[data-cook=Mara] .ring');
    await page.drag(plate[0], plate[1], mara[0], mara[1], { steps: 14 });
    await page.until('window.kitchen.plan().dishes.find((d) => d.id === "TomatoSoup").cookedBy.join() === "Mara"', 'the soup is Mara\'s again');
    await page.drag(...(await centre(page, '.dish[data-dish=TomatoSoup] .ticket .ticket-dish')), theo[0], theo[1], { steps: 14 });
    await page.until('window.kitchen.plan().dishes.find((d) => d.id === "TomatoSoup").cookedBy.join() === "Theo"', 'the soup is Theo\'s again');
    await settled(page, 'TomatoSoup');
    // Dragged from the pantry onto the tart, the tomatoes are needed by it: stated.
    await settled(page, 'PlumTart');
    const tomatoes = await centre(page, '.ingredient[data-ingredient=Tomatoes] .jar');
    const tart = await centre(page, '.dish[data-dish=PlumTart] .plate image');
    await page.drag(tomatoes[0], tomatoes[1], tart[0], tart[1], { steps: 14 });
    await page.until('window.kitchen.plan().dishes.find((d) => d.id === "PlumTart").needs.includes("Tomatoes")', 'the tart needs tomatoes');
    await new Promise((r) => setTimeout(r, 1500));
    await shot(page, 'kitchen-after.png');
    assert.deepEqual(await page.errors(), []);
    // The same kitchen as the first stop's left side, beside the world's graph.
    const stop = await openPage('http://127.0.0.1:44051/?stop=street&visualizer=Kitchen');
    try {
      await stop.until(`(() => { const d = document.getElementById('stop-editor').contentDocument; return d && d.defaultView.kitchen?.plan()?.dishes.length === 3; })()`, 'the kitchen in the left frame');
      await new Promise((r) => setTimeout(r, 2500));
      await shot(stop, 'kitchen-in-stop.png');
      assert.deepEqual(await stop.errors(), []);
    } finally { await stop.close(); }
  } finally { await page.close(); app.stop(); }
});

test('the rules visibly matter: with Subclass off nothing is a cook or a dish; with the chain off no dish depends on anybody', { timeout: 180000 }, async () => {
  const app = await startApp({ port: 44052, env: { RULEBOOK_PATH: cornerKitchen() } });
  const page = await openPage('http://127.0.0.1:44052/kitchen/');
  try {
    await page.until('window.kitchen?.plan()?.dishes.length === 3', 'the dishes');
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'rule', rule: 'chain', on: false }] });
    await page.until('window.kitchen.plan().dishes.every((d) => !d.dependsOn.length)', 'no dish depends on a supplier');
    assert.ok(await page.run('window.kitchen.plan().cooks.every((c) => !c.needs.length)'), 'and no cook needs an ingredient');
    assert.ok(await page.run('[...document.querySelectorAll(".ticket .ticket-none")].length === 3'), 'each ticket says no supplier is known');
    assert.equal(await page.run('document.querySelectorAll(".thing.stepback").length'), 0, 'a late van dims nothing: what is at risk is marked, the rest stays readable');
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'rule', rule: 'chain', on: true }, { op: 'rule', rule: 'subclass', on: false }] });
    await page.until('window.kitchen.plan().dishes.length === 0 && window.kitchen.plan().cooks.length === 0', 'no dishes and no cooks');
    assert.ok(await page.run('window.kitchen.plan().carried.some((c) => c.id === "Mara")'), 'Mara is carried: nothing concludes she is a cook');
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'rule', rule: 'subclass', on: true }, { op: 'rule', rule: 'inverse', on: false }] });
    await page.until('window.kitchen.plan().dishes.length === 3 && !window.kitchen.plan().dishes.find((d) => d.id === "PlumTart").cookedBy.length', 'the tickets without their cooks');
    assert.deepEqual((await dishOf(page, 'PlumTart')).cookedBy, [], 'Mara\'s tart has no cook on its ticket: she is stated to cook it, from her end');
    assert.deepEqual((await dishOf(page, 'PlumTart')).dependsOn, ['GreenAcre'], 'and no bakery: the pastry comes from it only by the inverse');
    await new Promise((r) => setTimeout(r, 1500));
    await shot(page, 'kitchen-no-inverse.png');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('a world with no kitchen opens, says so in words, and lists everything it carries', { timeout: 120000 }, async () => {
  const app = await startApp({ port: 44053 });
  const page = await openPage('http://127.0.0.1:44053/kitchen/');
  try {
    const world = await app.api('GET', '/api/world');
    await page.until('window.kitchen?.plan() && !document.getElementById("note").hidden', 'the note');
    assert.match(await page.run('document.getElementById("note").textContent'), new RegExp(`^${world.world.Label} has no kitchen`));
    assert.equal(await page.run('document.querySelectorAll(".dish, .cook, .ingredient, .van").length'), 0, 'nothing drawn as what it is not');
    assert.equal(await page.run('document.querySelectorAll("#carried-things [data-unknown]").length'), world.individuals.length, 'every individual is listed as carried');
    assert.ok(await page.run('document.querySelectorAll("#carried-kinds .carried-kind").length') > 0, 'and its kinds of fact');
    await shot(page, 'kitchen-none.png');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('the Kitchen is one + away on a world of type Town, and a tab once installed', { timeout: 120000 }, async () => {
  const app = await startApp({ port: 44054 });
  // (the tests' world names no views, and its type suggests the Street and the forms: the Kitchen is one + away, and installed here; owner, 2026-12-20)
  assert.ok((await app.api('GET', '/api/views')).available.some((v) => v.id === 'Kitchen'), 'the + offers the Kitchen');
  await app.api('POST', '/api/world/edit', { ops: [{ op: 'view', id: 'Kitchen', on: true, at: 1 }] });
  const page = await openPage('http://127.0.0.1:44054/?stop=street&visualizer=Kitchen');
  try {
    const { type, visualizers } = await app.api('GET', '/api/visualizers');
    assert.equal(type, 'Town');
    const kitchen = visualizers.find((v) => v.id === 'Kitchen');
    assert.deepEqual([kitchen?.page, kitchen?.hosting, kitchen?.canShow], ['/kitchen/', 'in-page', true]);
    assert.ok(['Stove', 'Pass', 'Pantry', 'DeliveryDoor', 'DeliveryClock', 'Unknowns', 'LinksOnHover'].every((w) => kitchen.implements.includes(w)));
    assert.equal(kitchen.widgets.Stove.roles.needsIngredient, 'needsIngredient', 'the terms are the catalog\'s');
    await page.until(`document.querySelector('#steps .step[data-view=Kitchen]')`, 'the Kitchen tab');
    assert.equal(await page.run(`document.querySelector('#steps .step.here').dataset.view`), 'Kitchen');
    assert.match(await page.run(`document.getElementById('stop-editor').src`), /\/kitchen\//);
    await page.until(`(() => { const d = document.getElementById('stop-editor').contentDocument; return d && d.defaultView.kitchen?.plan(); })()`, 'the kitchen in the left frame');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('the plan reads only the terms the catalog binds: other terms, other drawing', () => {
  const view = {
    individuals: [{ id: 'Ann', label: 'Ann' }, { id: 'Stew', label: 'Stew' }, { id: 'Salt', label: 'Salt' }, { id: 'Mine', label: 'Mine' }, { id: 'Cat', label: 'Cat' }],
    isA: [{ individual: 'Ann', class: 'Baker' }, { individual: 'Stew', class: 'Plate' }, { individual: 'Salt', class: 'Spice' }, { individual: 'Mine', class: 'Source' }],
    links: [{ subject: 'Ann', property: 'makes', object: 'Stew' }, { subject: 'Stew', property: 'uses', object: 'Salt' }, { subject: 'Stew', property: 'relies', object: 'Mine' },
      { subject: 'Cat', property: 'likes', object: 'Stew', words: 'likes' }],
    values: [],
  };
  const roles = (r) => ({ roles: r });
  const bindings = { Stove: roles({ cook: 'Baker', chef: 'Boss', lineCook: 'Hand', cooks: 'makes', station: 'at', needsIngredient: 'wants', reliesOn: 'trusts' }),
    Pass: roles({ dish: 'Plate', soup: 'Broth', main: 'Big', dessert: 'Sweet', table: 'for', cookedBy: 'madeBy', needs: 'uses', dependsOn: 'relies', served: 'by', done: 'ate', minutesPast: 'mpast', takes: 'takes', secondsPast: 'spast', pastServe: 'past', least: 'atLeast' }),
    Pantry: roles({ ingredient: 'Spice', comesFrom: 'from', stock: 'Held', standsInFor: 'swaps' }), DeliveryDoor: roles({ supplier: 'Source', farm: 'Field', bakery: 'Oven', supplies: 'gives' }),
    DeliveryClock: roles({ due: 'due', arrived: 'here', secondsLate: 'secs', minutesLate: 'mins', pastDue: 'past', window: 'span', soon: 'Near', departed: 'Gone', nearDue: 'closing', hasLeft: 'gone', called: 'phoned', late: 'Tardy', atRisk: 'Shaky', worried: 'Anxious', warned: 'Heads', nervous: 'Edgy', asked: 'Quizzed' }) };
  view.isA.push({ individual: 'Mine', class: 'Tardy' }, { individual: 'Stew', class: 'Shaky' });
  const plan = kitchenPlan(view, bindings);
  assert.deepEqual(plan.cooks.map((c) => [c.id, c.kind, c.cooks]), [['Ann', 'cook', ['Stew']]]);
  assert.deepEqual(plan.dishes.map((d) => [d.id, d.kind, d.needs, d.dependsOn, d.cookedBy]), [['Stew', 'dish', ['Salt'], ['Mine'], []]]);
  assert.deepEqual(plan.stoveOf, { Stew: null }, 'a dish no cook is named on the ticket of waits at the end of the pass');
  assert.deepEqual(kitchenPlan({ ...view, isA: view.isA.filter((m) => m.class !== 'Tardy' && m.class !== 'Shaky') }, bindings).risks, {}, 'nothing is late unless the world says so');
  assert.deepEqual(plan.risks.Mine, { dishes: ['Stew'], cooks: [], ingredients: [] }, 'what a late supplier puts at risk is the world\'s: the classes it says');
  assert.deepEqual(plan.carried.map((c) => c.id), ['Cat']);
  assert.deepEqual(plan.carriedKinds, [{ property: 'likes', words: 'likes', count: 1 }]);
  assert.throws(() => kitchenPlan(view, { ...bindings, Pantry: roles({}) }), /role ingredient of the widget Pantry/);
});

// The lines the world draws (a ticket depends on a supplier, a cook relies on one, a supplier supplies an ingredient, a dish needs one, a dish is cooked by a
// cook) only read when the picture keeps its parts apart (owner, 2026-12-21: the arrows all went over each other): tickets across the top, the staff along
// the bottom, the pantry in the middle, the vans down the right from the top, never below the pantry.
test('the layout keeps the lines readable: tickets on top, staff at the bottom, the pantry in the middle, the vans down the right from the top', { timeout: 120000 }, async () => {
  const app = await startApp({ port: 44055, env: { RULEBOOK_PATH: cornerKitchen() } });
  const page = await openPage('http://127.0.0.1:44055/kitchen/');
  try {
    await page.until('window.kitchen?.plan() && document.querySelectorAll(".dish").length === 3', 'the dishes');
    await page.until('document.querySelectorAll(".van").length === 3', 'the vans');
    const box = (selector) => page.run(`(() => { const r = [...document.querySelectorAll(${JSON.stringify(selector)})].map((e) => e.getBoundingClientRect()); return { top: Math.min(...r.map((x) => x.top)), bottom: Math.max(...r.map((x) => x.bottom)), left: Math.min(...r.map((x) => x.left)), right: Math.max(...r.map((x) => x.right)) }; })()`);
    const [tickets, cooks, stoves, pantry, vans, door] = await Promise.all([box('.ticket'), box('.cook'), box('.stove'), box('.ingredient'), box('.van'), box('.bin')]);
    const [dishes, jars] = await Promise.all([box('.dish .plate'), box('.ingredient .jar')]);
    assert.ok(tickets.bottom <= dishes.top + 40, 'the tickets hang over the dishes, at the top');
    assert.ok(dishes.bottom < jars.top && tickets.bottom < jars.top, 'the pass, with its tickets, is above the pantry');
    assert.ok(jars.bottom < stoves.bottom && jars.top < cooks.top, 'the pantry is above the staff');
    assert.ok(cooks.top > dishes.bottom, 'the staff are below the pass');
    assert.ok(stoves.top >= dishes.bottom - 5, 'the stoves are below the pass');
    // the vans: right of the pantry, the first at the top right, and none below the pantry's shelves
    assert.ok(vans.left > pantry.right, 'the vans are to the right of the pantry');
    assert.ok(vans.bottom <= door.bottom + 60 && vans.bottom < cooks.top, 'the vans stop at the middle, never at the bottom right');
    const first = await page.run('(() => { const v = [...document.querySelectorAll(".van")].map((e) => e.getBoundingClientRect().top); return Math.min(...v); })()');
    assert.ok(first < jars.top, 'the first van is at the top right, above the pantry\'s shelves');
    // the picture is wide enough to fit under the stop's header at the film's size (1800 x 979): at most 2.1 times wider than tall is too tall
    const [vw, vh] = await page.run('document.getElementById("kitchen").getAttribute("viewBox").split(" ").slice(2).map(Number)');
    assert.ok(vw / vh >= 2.15, `the picture is ${vw} x ${vh}`);
    // a late van's banner stands in the empty band between the pass and the stoves: over no ticket, no cook, no van
    await page.until('!document.getElementById("late").hidden', 'the late banner');
    const hit = await page.run(`(() => { const b = document.getElementById('late').getBoundingClientRect(); const over = (sel) => [...document.querySelectorAll(sel)].some((e) => { const r = e.getBoundingClientRect(); return r.left < b.right && r.right > b.left && r.top < b.bottom && r.bottom > b.top; }); return ['.ticket', '.cook', '.van', '.dish .plate', '.ingredient'].filter(over); })()`);
    assert.deepEqual(hit, [], 'the banner covers nothing the story names');
    // the supplier's lines come in from the right and the staff's from below: the tickets' lines to a van never pass below the pantry
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
