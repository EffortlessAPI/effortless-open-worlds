// A pizza stands in an oven while the world says it is in one, baking or baked (2026-12-27, owner: "It needs to be taken out of the oven when it is
// baked"): a baked one is still in the oven, which says it is done and has a button that takes it out. One the world says is in a box lies in an open box,
// one out of the oven stands in neither. The frame is read from the world's classes (the OrderStages widget's), never from the page's own count of the
// seconds, and follows the world: a change of the clock or a move puts a pizza in the oven, marks it done, takes it out or boxes it. Held on Pizza Bites
// (Sal's pizza went in at 11:28 and takes six minutes) and on a phone's width, with screenshots (PIZZA_SHOTS names the folder).
// Run: node --test testing/app/pizzeria-oven-and-box.test.mjs        (ports 44761 and 44762)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, tempDir, SPEED_FACTOR } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { pizzaHub, classesOf } from './pizza-world.mjs';

const SHOTS = process.env.PIZZA_SHOTS || tempDir('pizzeria-oven-and-box-');
const shot = (page, name, size) => { fs.mkdirSync(SHOTS, { recursive: true }); return page.shot(path.join(SHOTS, name), size); };
const change = async (app, ...ops) => (await app.api('POST', '/api/world/edit', { ops })).view;
const at = (app, time) => change(app, { op: 'clock', running: false, at: `2026-12-26T${time}Z` });
const PIZZAS = ['LeosPizza', 'PriyasPizza', 'SalsPizza'];
// What each card shows: the frame it stands in (an oven, a box or none), and the drawing that is there.
const frames = (page) => page.run(`Object.fromEntries([...document.querySelectorAll('.pizza')].map((p) => [p.dataset.pizza, [p.querySelector('.plate').dataset.frame || null, !!p.querySelector('.plate .oven-frame'), !!p.querySelector('.plate .box-frame')]]))`);
const sees = (page, expected) => page.until(`(() => { const want = ${JSON.stringify(expected)}; return [...document.querySelectorAll('.pizza')].length === 3 && Object.entries(want).every(([id, f]) => { const p = document.querySelector('[data-pizza=' + id + '] .plate'); return p && (p.dataset.frame || 'none') === f && !!p.querySelector('.oven-frame') === (f === 'oven') && !!p.querySelector('.box-frame') === (f === 'box'); }); })()`, `the frames ${JSON.stringify(expected)}`);
const worldSays = (w) => Object.fromEntries(PIZZAS.map((id) => { const c = classesOf(w, id); return [id, c.includes('PizzaInTheOven') || c.includes('BakedPizza') ? 'oven' : c.includes('BoxedPizza') ? 'box' : 'none']; }));
const done = (page, id) => page.run(`!!document.querySelector('[data-pizza=${id}] .plate .oven-frame.done') && !!document.querySelector('[data-pizza=${id}] .plate .take-out-now')`);

test('the page draws the oven round a baking pizza and round a baked one (done, to be taken out), the box round a boxed one, as the world says, and the frame follows the world', { timeout: 600000 * SPEED_FACTOR }, async () => {
  const app = await startApp({ port: 44761, engine: 'typescript', env: { RULEBOOK_PATH: pizzaHub('pizza-bites') } });
  let w = await at(app, '11:30:00');
  const page = await openPage('http://127.0.0.1:44761/pizzeria/?backend=typescript', { timeoutMs: 40000 });
  try {
    await page.size(1400, 1200);
    await page.until('window.pizzeria?.plan() && document.querySelectorAll(".pizza").length === 3', 'the three pizzas');
    // 11:30: Sal's pizza went in at 11:28 and has until 11:34: baking, in the oven; the other two are on the counter, in neither.
    assert.deepEqual(worldSays(w), { LeosPizza: 'none', PriyasPizza: 'none', SalsPizza: 'oven' });
    await sees(page, worldSays(w));
    assert.ok(await page.run('document.querySelectorAll(".plate .oven-frame").length === 1 && document.querySelectorAll(".plate .box-frame").length === 0'));
    await shot(page, 'oven.png', { width: 1400, height: 1200 });
    assert.equal(await done(page, 'SalsPizza'), false, 'baking: not done yet');
    // 11:40: the world says baked, and the pizza is still in the oven, which says it is done and offers to take it out.
    w = await at(app, '11:40:00');
    assert.equal(worldSays(w).SalsPizza, 'oven');
    assert.ok(classesOf(w, 'SalsPizza').includes('BakedPizza'));
    await sees(page, { LeosPizza: 'none', PriyasPizza: 'none', SalsPizza: 'oven' });
    await page.until(`document.querySelector('[data-pizza=SalsPizza] .plate .take-out-now')`, 'the oven says it is done');
    assert.equal(await done(page, 'SalsPizza'), true);
    await page.run('document.querySelector("[data-pizza=SalsPizza]").scrollIntoView({ block: "start" })');
    await shot(page, 'baked-in-oven.png', { width: 1400, height: 1200 });
    // Back at 11:30 it is baking again; taken out early, it is out of the oven, in neither; into a box, it lies in the box.
    await at(app, '11:30:00');
    await sees(page, { LeosPizza: 'none', PriyasPizza: 'none', SalsPizza: 'oven' });
    await page.run('document.querySelector("[data-take-out=SalsPizza]").click()');
    await sees(page, { LeosPizza: 'none', PriyasPizza: 'none', SalsPizza: 'none' });
    await page.run('document.querySelector("[data-pizza=SalsPizza] [data-move=boxed]").click()');
    await sees(page, { LeosPizza: 'none', PriyasPizza: 'none', SalsPizza: 'box' });
    await shot(page, 'box.png', { width: 1400, height: 1200 });
    // Put Leo's pizza in the oven (the button): it stands in the oven the moment the world says it is baking.
    await page.run('document.querySelector("[data-bake-now=LeosPizza]").click()');
    await sees(page, { LeosPizza: 'oven', PriyasPizza: 'none', SalsPizza: 'box' });
    assert.deepEqual(await page.errors(), []);
    assert.deepEqual(Object.values(await frames(page)).map((f) => f[0]).filter(Boolean).sort(), ['box', 'oven']);
  } finally { await page.close(); app.stop(); }
});

test('the countdown reaching zero between two looks does not mark the pizza done: only the world saying baked does', { timeout: 600000 * SPEED_FACTOR }, async () => {
  const app = await startApp({ port: 44762, engine: 'typescript', env: { RULEBOOK_PATH: pizzaHub('pizza-bites') } });
  // The world's clock is running, and stands 3 seconds before Sal's pizza is ready (11:34:00).
  await change(app, { op: 'clock', running: false, at: '2026-12-26T11:33:57Z' });
  const page = await openPage('http://127.0.0.1:44762/pizzeria/?backend=typescript', { timeoutMs: 40000 });
  try {
    await page.size(360, 800);
    await page.until('window.pizzeria?.plan() && document.querySelectorAll(".pizza").length === 3', 'the three pizzas');
    await sees(page, { LeosPizza: 'none', PriyasPizza: 'none', SalsPizza: 'oven' });
    assert.ok(await page.run('document.documentElement.scrollWidth') <= 360, 'the page is no wider than the phone');
    assert.ok(await page.run('[...document.querySelectorAll(".plate .frame")].every((f) => f.getBoundingClientRect().left >= 0 && f.getBoundingClientRect().right <= 360)'), 'the frame is inside the phone');
    await shot(page, 'phone-oven.png', { width: 360, height: 800 });
    // The page's own count passes zero while the world has not looked again: the card still stands in the oven, not done.
    const frame = await page.run('document.querySelector("[data-pizza=SalsPizza] .plate").dataset.frame');
    assert.equal(frame, 'oven');
    assert.equal(await done(page, 'SalsPizza'), false);
    await change(app, { op: 'clock', running: false, at: '2026-12-26T11:40:00Z' });
    await page.until(`document.querySelector('[data-pizza=SalsPizza] .plate .take-out-now')`, 'the oven says it is done');
    assert.equal(await done(page, 'SalsPizza'), true);
    await page.run('document.querySelector("[data-pizza=SalsPizza]").scrollIntoView()');
    await shot(page, 'phone-baked.png', { width: 360, height: 800 });
    assert.ok(await page.run('document.documentElement.scrollWidth') <= 360, 'the page is no wider than the phone, the oven\'s button too');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
