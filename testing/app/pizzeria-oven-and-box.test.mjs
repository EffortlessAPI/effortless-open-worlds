// A pizza the world says is baking stands in an oven, one it says is baked lies in an open box, any other is in neither. The frame is read from the world's
// two classes (the PizzaOven widget's baking and baked), never from the page's own count of the seconds, and follows the world: a change of the clock
// or of the oven puts a pizza in the oven, in the box or out of both. Held on Pizza Bites (Sal's pizza went in at 11:28 and takes six minutes) and on a
// phone's width, with screenshots (PIZZA_SHOTS names the folder).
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
const worldSays = (w) => Object.fromEntries(PIZZAS.map((id) => { const c = classesOf(w, id); return [id, c.includes('PizzaInTheOven') ? 'oven' : c.includes('BakedPizza') ? 'box' : 'none']; }));

test('the page draws the oven round a baking pizza and the box round a baked one, as the world says, and the frame follows the world', { timeout: 600000 * SPEED_FACTOR }, async () => {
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
    // 11:40: the world says baked, and the pizza lies in the box.
    w = await at(app, '11:40:00');
    assert.equal(worldSays(w).SalsPizza, 'box');
    await sees(page, { LeosPizza: 'none', PriyasPizza: 'none', SalsPizza: 'box' });
    await shot(page, 'box.png', { width: 1400, height: 1200 });
    // Back at 11:30 it is in the oven again; taken out, it is in neither.
    await at(app, '11:30:00');
    await sees(page, { LeosPizza: 'none', PriyasPizza: 'none', SalsPizza: 'oven' });
    await page.run('document.querySelector("[data-take-out=SalsPizza]").click()');
    await sees(page, { LeosPizza: 'none', PriyasPizza: 'none', SalsPizza: 'none' });
    // Put Leo's pizza in the oven (the button): it stands in the oven the moment the world says it is baking.
    await page.run('document.querySelector("[data-bake-now=LeosPizza]").click()');
    await sees(page, { LeosPizza: 'oven', PriyasPizza: 'none', SalsPizza: 'none' });
    assert.deepEqual(await page.errors(), []);
    assert.deepEqual(Object.values(await frames(page)).map((f) => f[0]).filter(Boolean), ['oven']);
  } finally { await page.close(); app.stop(); }
});

test('the countdown reaching zero between two looks does not put the pizza in the box: only the world saying baked does', { timeout: 600000 * SPEED_FACTOR }, async () => {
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
    // The page's own count passes zero while the world has not looked again: the card still stands in the oven.
    const frame = await page.run('document.querySelector("[data-pizza=SalsPizza] .plate").dataset.frame');
    assert.equal(frame, 'oven');
    await change(app, { op: 'clock', running: false, at: '2026-12-26T11:40:00Z' });
    await sees(page, { LeosPizza: 'none', PriyasPizza: 'none', SalsPizza: 'box' });
    await page.run('document.querySelector("[data-pizza=SalsPizza]").scrollIntoView()');
    await shot(page, 'phone-box.png', { width: 360, height: 800 });
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
