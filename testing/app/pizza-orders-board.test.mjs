// The Orders board (owner, 2026-12-27: "an admin dashboard that lets us see/manage all of those. So - we need to be able to manage the thing at any state"):
// a visualizer of the catalog, named in the Pizza worlds' views, with a lane for each stage the world works out and every pizza a card in the lane of its
// class, with how long it has been there. Four lanes since 2026-12-28 (owner: "The 'take it out of the oven' step is not necessary anymore"): Preparing,
// Baking, In a box (baked: the world puts it there when its time is up) and Delivered. A card dragged onto any lane (on, or back) is one change of the
// world, said before the drop; the Move menu does the same on a phone. The board follows the world's clock and the world's changes from other pages. And the
// Pizzeria shows the same stages: an oven round a pizza baking, a box round one baked, and the delivered ones moved down into a section of their own. Held
// on Rocco's shop (a pizza in every stage at 10:30), with screenshots (PIZZA_SHOTS names the folder).
// Run: node --test testing/app/pizza-orders-board.test.mjs        (ports 44791-44793)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, tempDir, SPEED_FACTOR } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { pizzaHub, membersOf, pizzaFile } from './pizza-world.mjs';

const SHOTS = process.env.PIZZA_SHOTS || tempDir('pizza-orders-board-');
const shot = (page, name, size) => { fs.mkdirSync(SHOTS, { recursive: true }); return page.shot(path.join(SHOTS, name), size); };
const edit = async (app, ...ops) => (await app.api('POST', '/api/world/edit', { ops })).view;
const at = (time) => `2026-12-26T${time}Z`;
const STAGE_CLASS = { preparing: 'PreparingPizza', baking: 'PizzaInTheOven', boxed: 'BakedPizza', delivered: 'DeliveredPizza' };
const stageOf = (w, id) => Object.entries(STAGE_CLASS).filter(([, c]) => membersOf(w, c).includes(id)).map(([s]) => s).join('+') || 'none';
// What the board shows: each lane's cards, by pizza.
const lanes = (page) => page.run(`Object.fromEntries([...document.querySelectorAll('.lane')].map((l) => [l.dataset.stage, [...l.querySelectorAll('.order')].map((c) => c.dataset.order).sort()]))`);
const boardSays = (page, want, what) => page.until(`(() => { const w = ${JSON.stringify(want)}; const l = Object.fromEntries([...document.querySelectorAll('.lane')].map((x) => [x.dataset.stage, [...x.querySelectorAll('.order')].map((c) => c.dataset.order).sort().join(',')])); return Object.entries(w).every(([k, v]) => l[k] === [...v].sort().join(',')); })()`, what);
const ovenTag = (page) => page.run('document.querySelector(".lane[data-stage=baking] .oven-tag")?.textContent ?? null');
const centre = (page, selector) => page.run(`(() => { const r = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + Math.min(r.height / 2, 30)]; })()`);

test('the Orders board is a visualizer of the catalog, named in the Pizza worlds\' views, that the Pizzeria links to', async () => {
  const catalog = JSON.parse(fs.readFileSync(path.join(path.dirname(new URL(import.meta.url).pathname), '..', '..', 'worlds', 'administration.world.json'), 'utf8'));
  const says = (s, p, o) => catalog.facts.some((f) => f[0] === s && f[1] === p && f[2] === o);
  assert.ok(says('Orders', 'isA', 'Visualizer') && says('Orders', 'hasPage', '/orders/') && says('Orders', 'shows', 'Pizza'));
  assert.ok(says('Orders', 'implements', 'OrderStages') && says('Pizzeria', 'implements', 'OrderStages'), 'the board and the Pizzeria read the stages through one widget');
  for (const id of ['pizza-bites', 'roccos-rope-crust']) assert.ok(pizzaFile(id).views.includes('Orders'), `${id} shows the Orders board`);
});

test('a lane for each stage, a card for each pizza in the lane the world says, a drag to any lane is one change, and the board follows the clock', { timeout: 600000 * SPEED_FACTOR }, async () => {
  const app = await startApp({ port: 44791, engine: 'typescript', env: { RULEBOOK_PATH: pizzaHub('roccos-rope-crust') } });
  const page = await openPage('http://127.0.0.1:44791/orders/?backend=typescript', { timeoutMs: 60000 });
  try {
    await page.size(1500, 900);
    await page.until('window.orders?.plan() && document.querySelectorAll(".lane").length === 4', 'four lanes');
    assert.deepEqual(await lanes(page), { preparing: ['BareRope', 'GardenKnot', 'Lasso'], baking: ['Margherita'], boxed: ['FourCheeseTwist', 'Mooring', 'SundayGravy'], delivered: ['TugOfWar'] });
    // The lanes' names are the world's own labels of its classes, and each card says how long it has been in its stage, the world's value.
    assert.deepEqual(await page.run('[...document.querySelectorAll(".lane h2 span")].map((h) => h.textContent)'), ['Preparing', 'Baking', 'In a box', 'Delivered']);
    assert.equal(await page.run('document.querySelector("[data-since=FourCheeseTwist]").textContent'), 'In its box for 4:00');
    assert.equal(await page.run('document.body.textContent.includes("take it out")'), false, 'nothing to take out');
    // The oven counts only what bakes in it: the Margherita.
    assert.match(await ovenTag(page), /1 of 4/);
    assert.equal(await page.run('document.querySelector("[data-since=Margherita]").textContent'), 'In for 3:00, 3:00 to go');
    assert.equal(await page.run('document.querySelector("[data-since=TugOfWar]").textContent'), 'Delivered 9:00 ago');
    assert.equal(await page.run('document.querySelectorAll(".order img").length'), 8, 'every card wears its pizza\'s portrait');
    await shot(page, 'orders-board.png', { width: 1500, height: 900 });
    // DRAG the Lasso from Preparing onto In a box: the hint says the move first, and the drop is one change. It went in when it would be baked by now, and
    // is baked: in its box, not in the oven.
    assert.equal(await page.run('window.orders.wouldSay("Lasso", "boxed")'), 'Move The Lasso to In a box');
    const [x1, y1] = await centre(page, '[data-order=Lasso] .what'), [x2, y2] = await centre(page, '.lane[data-stage=boxed]');
    await page.drag(x1, y1, x2, y2 + 60, { steps: 12 });
    await boardSays(page, { preparing: ['BareRope', 'GardenKnot'], boxed: ['FourCheeseTwist', 'Lasso', 'Mooring', 'SundayGravy'] }, 'the Lasso in the In a box lane');
    let w = await app.api('GET', '/api/world');
    assert.equal(stageOf(w, 'Lasso'), 'boxed');
    assert.match(await ovenTag(page), /1 of 4/, 'a baked pizza is not counted in the oven');
    // DRAG the Tug of War from Delivered all the way back to Preparing: every moment of it taken back.
    const [x3, y3] = await centre(page, '[data-order=TugOfWar] .what'), [x4, y4] = await centre(page, '.lane[data-stage=preparing]');
    await page.drag(x3, y3, x4, y4 + 60, { steps: 12 });
    await boardSays(page, { preparing: ['BareRope', 'GardenKnot', 'TugOfWar'], delivered: [] }, 'the Tug of War back in Preparing');
    w = await app.api('GET', '/api/world');
    assert.equal(stageOf(w, 'TugOfWar'), 'preparing');
    assert.ok(!w.values.some((v) => v.individual === 'TugOfWar' && ['wentInAt', 'deliveredAt'].includes(v.property)));
    // Dropped on the lane it is in already, nothing is said.
    assert.equal(await page.run('window.orders.wouldSay("Mooring", "boxed")'), 'The Mooring is in this stage already');
    // The world's clock moves on to 10:34: the Margherita's six minutes are up, and its card moves to In a box without anybody touching it. The oven is empty.
    await edit(app, { op: 'clock', running: false, at: at('10:34:00') });
    await boardSays(page, { baking: [], boxed: ['FourCheeseTwist', 'Lasso', 'Margherita', 'Mooring', 'SundayGravy'] }, 'the Margherita in its box at 10:34');
    await page.until('/0 of 4/.test(document.querySelector(".lane[data-stage=baking] .oven-tag")?.textContent ?? "")', 'the oven counts nothing');
    // A change made elsewhere (the Pizzeria, the graph) is on the board at its next look: the Mooring said to have gone into the oven at 10:33.
    await edit(app, { op: 'unstate', subject: 'Mooring', property: 'wentInAt', value: at('10:12:00') }, { op: 'state', subject: 'Mooring', property: 'wentInAt', value: at('10:33:00') });
    await boardSays(page, { baking: ['Mooring'], boxed: ['FourCheeseTwist', 'Lasso', 'Margherita', 'SundayGravy'] }, 'the Mooring back in the oven');
    await shot(page, 'orders-board-moved.png', { width: 1500, height: 900 });
    // A moment said out of order puts a pizza in two stages: its card stands apart, under the lanes, with the world's check.
    await edit(app, { op: 'state', subject: 'GardenKnot', property: 'deliveredAt', value: at('10:33:00') });
    await page.until('document.querySelector("#apart [data-order=GardenKnot].clash")', 'the Garden Knot apart, in red');
    await shot(page, 'orders-board-two-stages.png', { width: 1500, height: 900 });
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('on a phone the lanes stand one under another, and a card\'s Move menu moves it to any stage', { timeout: 600000 * SPEED_FACTOR }, async () => {
  const app = await startApp({ port: 44792, engine: 'typescript', env: { RULEBOOK_PATH: pizzaHub('roccos-rope-crust') } });
  const page = await openPage('http://127.0.0.1:44792/orders/?backend=typescript', { timeoutMs: 60000 });
  try {
    await page.size(360, 800);
    await page.until('window.orders?.plan() && document.querySelectorAll(".lane").length === 4', 'four lanes');
    assert.ok(await page.run('document.documentElement.scrollWidth') <= 360, 'the board is no wider than the phone');
    assert.ok(await page.run('(() => { const l = [...document.querySelectorAll(".lane")].map((x) => x.getBoundingClientRect()); return l.every((r, i) => i === 0 || r.top >= l[i - 1].bottom - 1); })()'), 'one lane under another');
    await shot(page, 'orders-phone.png', { width: 360, height: 800 });
    // The Mooring, in its box: its menu lists every stage, the one it is in greyed; Delivered is picked.
    await page.run('document.querySelector("[data-order=Mooring] .move").click()');
    await page.until('document.querySelectorAll(".choose button").length === 4', 'the four stages');
    assert.deepEqual(await page.run('[...document.querySelectorAll(".choose button")].map((b) => [b.querySelector("span:not(.face)").textContent, b.classList.contains("already")])'),
      [['Preparing', false], ['Baking', false], ['In a box', true], ['Delivered', false]]);
    await shot(page, 'orders-phone-menu.png', { width: 360, height: 800 });
    await page.run('[...document.querySelectorAll(".choose button")].find((b) => b.querySelector("span:not(.face)").textContent === "Delivered").click()');
    await boardSays(page, { boxed: ['FourCheeseTwist', 'SundayGravy'], delivered: ['Mooring', 'TugOfWar'] }, 'the Mooring delivered');
    assert.equal(stageOf(await app.api('GET', '/api/world'), 'Mooring'), 'delivered');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('the Pizzeria: an oven round a pizza baking, a box round one baked, nothing to take out; the delivered ones moved down', { timeout: 600000 * SPEED_FACTOR }, async () => {
  const app = await startApp({ port: 44793, engine: 'typescript', env: { RULEBOOK_PATH: pizzaHub('roccos-rope-crust') } });
  const page = await openPage('http://127.0.0.1:44793/pizzeria/?backend=typescript', { timeoutMs: 60000 });
  const frameOf = (id) => page.run(`(() => { const p = document.querySelector('[data-pizza=${id}] .plate'); return p ? (p.dataset.frame || 'none') + (p.querySelector('.oven-frame.done') ? ' done' : '') : null; })()`);
  const where = (id) => page.run(`document.querySelector('#delivered [data-pizza=${id}]') ? 'delivered' : document.querySelector('#counter [data-pizza=${id}]') ? 'counter' : 'nowhere'`);
  try {
    await page.size(1400, 1100);
    await page.until('window.pizzeria?.plan() && document.querySelectorAll(".pizza").length === 8', 'the shop\'s eight pizzas');
    assert.deepEqual(await Promise.all(['Lasso', 'Margherita', 'FourCheeseTwist', 'Mooring', 'SundayGravy'].map(frameOf)), ['none', 'oven', 'box', 'box', 'box']);
    // A baked pizza is in its box: nothing on the page offers to take one out.
    assert.equal(await page.run('document.querySelectorAll(".take-out-now, [data-take-out], [data-move=out], [data-move=boxed]").length'), 0);
    // The delivered one is not on the counter: it is in the Delivered section below it, closed until it is opened.
    assert.equal(await where('TugOfWar'), 'delivered');
    assert.equal(await page.run('document.querySelector("#delivered details").open'), false);
    assert.match(await page.run('document.querySelector("#delivered summary").textContent'), /Delivered \(1\)/);
    // The way to the Orders board, beside the counter's heading: the catalog's visualizer, by its label.
    await page.until('!document.querySelector("#to-board").hidden', 'the way to the board');
    assert.equal(await page.run('document.querySelector("#to-board").textContent'), 'Orders →');
    await page.run('document.querySelector("[data-pizza=Margherita]").scrollIntoView({ block: "start" })');
    await shot(page, 'pizzeria-stages.png', { width: 1400, height: 1100 });
    // The clock moves on to 10:34: the Margherita's time is up, and it is in its box with nothing touched.
    await edit(app, { op: 'clock', running: false, at: at('10:34:00') });
    await page.until('document.querySelector("[data-pizza=Margherita] .plate")?.dataset.frame === "box"', 'the Margherita in its box');
    await page.run('document.querySelector("[data-pizza=FourCheeseTwist]").scrollIntoView({ block: "start" })');
    await shot(page, 'pizzeria-boxed.png', { width: 1400, height: 1100 });
    // DELIVERED, from its box: it moves down.
    await page.run('document.querySelector("[data-pizza=FourCheeseTwist] [data-move=delivered]").click()');
    await page.until('document.querySelector("#delivered [data-pizza=FourCheeseTwist]") && !document.querySelector("#counter [data-pizza=FourCheeseTwist]")', 'the Four Cheese Twist moved down');
    assert.match(await page.run('document.querySelector("#delivered summary").textContent'), /Delivered \(2\)/);
    let w = await app.api('GET', '/api/world');
    assert.equal(stageOf(w, 'FourCheeseTwist'), 'delivered');
    await page.run('document.querySelector("#delivered summary").click()');
    await page.until('document.querySelector("#delivered details").open', 'the Delivered section opened');
    await page.run('document.querySelector("#delivered").scrollIntoView({ block: "start" })');
    await shot(page, 'pizzeria-delivered.png', { width: 1400, height: 1100 });
    // BACK: the Tug of War's Stage menu, from the Delivered section, sends it back to the oven; the section stays open as the page is drawn again.
    await page.run('document.querySelector("#delivered [data-pizza=TugOfWar] [data-stage-menu]").click()');
    await page.until('document.querySelectorAll(".choose button").length === 4', 'the four stages');
    await page.run('[...document.querySelectorAll(".choose button")].find((b) => b.querySelector("span:not(.face)").textContent === "Baking").click()');
    await page.until('document.querySelector("#counter [data-pizza=TugOfWar] .plate")?.dataset.frame === "oven"', 'the Tug of War back in the oven');
    w = await app.api('GET', '/api/world');
    assert.equal(stageOf(w, 'TugOfWar'), 'baking');
    assert.equal(await page.run('document.querySelector("#delivered details").open'), true);
    // On a phone, the page is one column and nothing sticks out.
    await page.size(360, 800);
    await page.until('document.documentElement.scrollWidth <= 360', 'one column on a phone');
    await page.run('document.querySelector("[data-pizza=Margherita]").scrollIntoView({ block: "start" })');
    await shot(page, 'pizzeria-phone.png', { width: 360, height: 800 });
    assert.deepEqual(await page.errors(), []);
    // The board link goes to the board (a page of its own here; in a stop, the stop's view).
    await page.size(1400, 1100);
    await page.run('document.querySelector("#to-board").click()');
    await page.until('location.pathname === "/orders/" && window.orders?.plan()', 'the Orders board');
  } finally { await page.close(); app.stop(); }
});
