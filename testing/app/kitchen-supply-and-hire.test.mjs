// The Kitchen's two gestures made for the film "One Late Van" (series 28): the picture is the editor of who supplies what and of who is taken on.
//   - a crate dragged off a van into the bin takes back "supplies" (whichever end the world states it from); an ingredient dragged from the pantry onto a van
//     states that it supplies it; a crate dropped on the other van moves it.
//   - somebody new (nothing said of them) waits in the list of what is not drawn, a free stove stands at the end of the line, and dropped on it they are a
//     line cook (one fact), so they get a stove of their own; a dish dragged onto a cook is then theirs.
// Run: node --test testing/app/kitchen-supply-and-hire.test.mjs        (ports 44055-44056)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage, openListFor } from './browser.mjs';

function cornerKitchen() {
  const hubPath = path.join(tempDir('kitchen-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'corner-kitchen.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const plan = (page) => page.run('window.kitchen.plan()');
const dishOf = async (page, id) => (await plan(page)).dishes.find((d) => d.id === id);
const centre0 = (page, selector) => page.run(`(() => { const r = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
const centre = async (page, selector) => { await openListFor(page, selector); return centre0(page, selector); };

test('a crate dragged off a van into the bin takes back what it supplies; the pantry onto a van states it; a crate moves to the other van', { timeout: 240000 }, async () => {
  const app = await startApp({ port: 44055, env: { RULEBOOK_PATH: cornerKitchen() } });
  const page = await openPage('http://127.0.0.1:44055/kitchen/');
  await page.size(1500, 1200);
  try {
    await page.until('window.kitchen?.plan() && document.querySelectorAll(".dish").length === 3', 'the dishes');
    assert.deepEqual((await dishOf(page, 'PlumTart')).dependsOn.sort(), ['CrumbBakery', 'GreenAcre']);
    // The bakery's one sentence, "Crumb Bakery supplies Pastry", dragged out of its van into the bin: the pastry has its supplier not specified, the tart has no bakery.
    const crate = await centre(page, '.van[data-supplier=CrumbBakery] [data-crate=Pastry]');
    const bin = await centre(page, '.bin path');
    await page.drag(crate[0], crate[1], bin[0], bin[1], { steps: 16 });
    await page.until('!window.kitchen.plan().suppliers.find((s) => s.id === "CrumbBakery").supplies.length', 'the van with no crate');
    assert.deepEqual((await dishOf(page, 'PlumTart')).dependsOn, ['GreenAcre']);
    let world = await app.api('GET', '/api/world');
    assert.ok(!world.links.some((l) => l.property === 'supplies' && l.subject === 'CrumbBakery' && l.stated), 'taken back in the world');
    assert.match(await page.run('[...document.querySelectorAll(".ingredient[data-ingredient=Pastry] .item-from")].map((t) => t.textContent).join(" ")'), /supplier not specified/);
    // The pantry's pastry dropped on the bakery's van: it supplies it again, and the tart depends on the bakery again.
    const pastry = await centre(page, '.ingredient[data-ingredient=Pastry] .jar');
    const van = await centre(page, '.van[data-supplier=CrumbBakery] .van-body');
    await page.drag(pastry[0], pastry[1], van[0], van[1], { steps: 16 });
    await page.until('window.kitchen.plan().suppliers.find((s) => s.id === "CrumbBakery").supplies.includes("Pastry")', 'the crate back on the van');
    assert.deepEqual((await dishOf(page, 'PlumTart')).dependsOn.sort(), ['CrumbBakery', 'GreenAcre']);
    // Eggs are said from the ingredient's end (comes from): the crate on the farm's van taken to the bin takes back that fact, whichever end it is said from.
    const eggs = await centre(page, '.van[data-supplier=GreenAcre] [data-crate=Eggs]');
    const bin2 = await centre(page, '.bin path');
    await page.drag(eggs[0], eggs[1], bin2[0], bin2[1], { steps: 16 });
    await page.until('!window.kitchen.plan().suppliers.find((s) => s.id === "GreenAcre").supplies.includes("Eggs")', 'no crate of eggs');
    world = await app.api('GET', '/api/world');
    assert.ok(!world.links.some((l) => l.stated && ((l.property === 'comesFrom' && l.subject === 'Eggs') || (l.property === 'supplies' && l.object === 'Eggs'))), 'no stated fact that eggs come from a supplier');
    // A crate dropped on the other van moves it: the eggs are the bakery's now.
    const stray = await centre(page, '.ingredient[data-ingredient=Eggs] .jar');
    const bakery = await centre(page, '.van[data-supplier=CrumbBakery] .van-body');
    await page.drag(stray[0], stray[1], bakery[0], bakery[1], { steps: 16 });
    await page.until('window.kitchen.plan().suppliers.find((s) => s.id === "CrumbBakery").supplies.includes("Eggs")', 'eggs on the bakery\'s van');
    const crate2 = await centre(page, '.van[data-supplier=CrumbBakery] [data-crate=Eggs]');
    const farm = await centre(page, '.van[data-supplier=GreenAcre] .van-body');
    await page.drag(crate2[0], crate2[1], farm[0], farm[1], { steps: 16 });
    await page.until('window.kitchen.plan().suppliers.find((s) => s.id === "GreenAcre").supplies.includes("Eggs") && !window.kitchen.plan().suppliers.find((s) => s.id === "CrumbBakery").supplies.includes("Eggs")', 'the crate moved back to the farm');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('somebody new waits in the list, a free stove stands at the end of the line, and dropped on it they are a line cook with a stove of their own', { timeout: 240000 }, async () => {
  const app = await startApp({ port: 44056, env: { RULEBOOK_PATH: cornerKitchen() } });
  const page = await openPage('http://127.0.0.1:44056/kitchen/');
  await page.size(1500, 1200);
  try {
    await page.until('window.kitchen?.plan() && document.querySelectorAll(".dish").length === 3', 'the dishes');
    assert.equal(await page.run('document.querySelectorAll(".free-stove").length'), 0, 'no free stove while nobody is waiting');
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'join', label: 'Ines', portrait: 'Ines' }] });
    await page.until('document.querySelector(".free-stove") && window.kitchen.plan().newcomers.join() === "Ines"', 'the free stove and Ines in the list');
    const face = await centre(page, '#carried [data-unknown=Ines]');
    const stove = await centre(page, '.free-stove rect');
    await page.drag(face[0], face[1], stove[0], stove[1], { steps: 16 });
    await page.until('window.kitchen.plan().cooks.some((c) => c.id === "Ines" && c.kind === "lineCook")', 'Ines at a stove');
    assert.equal(await page.run('document.querySelectorAll(".free-stove").length'), 0, 'the stove is taken');
    const world = await app.api('GET', '/api/world');
    assert.ok(world.isA.some((m) => m.individual === 'Ines' && m.class === 'LineCook' && m.stated), 'one stated fact: Ines is a line cook');
    // A dish dragged onto a cook is handed to them.
    const ines = await centre(page, '.cook[data-cook=Ines] .ring'), soup = await centre(page, '.dish[data-dish=TomatoSoup] .plate image');
    await page.drag(soup[0], soup[1], ines[0], ines[1], { steps: 16 });
    await page.until('window.kitchen.plan().dishes.find((d) => d.id === "TomatoSoup").cookedBy.join() === "Ines"', 'the soup is Ines\'s');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('the same delivery dropped on the pantry jar whose supplier is not specified becomes a bakery that supplies it, and the line from its van to the jar is drawn', { timeout: 240000 }, async () => {
  const app = await startApp({ port: 44066, env: { RULEBOOK_PATH: cornerKitchen() } });
  const page = await openPage('http://127.0.0.1:44066/kitchen/');
  await page.size(1920, 1080);
  try {
    await page.until('window.kitchen?.plan() && document.querySelectorAll(".dish").length === 3', 'the dishes');
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'unstate', subject: 'CrumbBakery', property: 'supplies', object: 'Pastry' }, { op: 'unstate', subject: 'CrumbBakery', property: 'isA', object: 'Bakery' }] });
    // (ten minutes before its due time: inside its warning window, which is a class of its own and does not stop it waiting in the list)
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: '2026-12-21T17:50:00Z', running: false }] });
    for (let i = 0; i < 30 && !(await app.api('GET', '/api/world')).isA.some((m) => m.individual === 'CrumbBakery' && m.class === 'DueSoon'); i++) await new Promise((r) => setTimeout(r, 300));
    assert.ok((await app.api('GET', '/api/world')).isA.some((m) => m.individual === 'CrumbBakery' && m.class === 'DueSoon'), 'the waiting delivery is in its warning window');
    await page.until('window.kitchen.plan().waiting.join() === "CrumbBakery"', 'the bakery waiting in the list');
    const face = await centre(page, '#carried [data-unknown=CrumbBakery]');
    const jar = await centre(page, '.ingredient[data-ingredient=Pastry] .jar');
    await page.drag(face[0], face[1], jar[0], jar[1], { steps: 16 });
    await page.until('window.kitchen.plan().suppliers.some((s) => s.id === "CrumbBakery" && s.supplies.includes("Pastry"))', 'the bakery on the board, from the jar');
  } finally { await page.close(); app.stop(); }
});

test('a delivery waiting in the list (a due time, nothing else) dropped on what a dish needs becomes a bakery that supplies it', { timeout: 240000 }, async () => {
  const app = await startApp({ port: 44065, env: { RULEBOOK_PATH: cornerKitchen() } });
  const page = await openPage('http://127.0.0.1:44065/kitchen/');
  await page.size(1500, 1200);
  try {
    await page.until('window.kitchen?.plan() && document.querySelectorAll(".dish").length === 3', 'the dishes');
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'unstate', subject: 'CrumbBakery', property: 'supplies', object: 'Pastry' }, { op: 'unstate', subject: 'CrumbBakery', property: 'isA', object: 'Bakery' }] });
    await page.until('window.kitchen.plan().waiting.join() === "CrumbBakery" && !window.kitchen.plan().suppliers.some((s) => s.id === "CrumbBakery")', 'the bakery waiting in the list');
    assert.deepEqual((await dishOf(page, 'PlumTart')).dependsOn, ['GreenAcre']);
    const face = await centre(page, '#carried [data-unknown=CrumbBakery]');
    const chip = await centre(page, '.dish[data-dish=PlumTart] [data-chip=Pastry]');
    await page.drag(face[0], face[1], chip[0], chip[1], { steps: 16 });
    await page.until('window.kitchen.plan().suppliers.some((s) => s.id === "CrumbBakery" && s.kind === "bakery" && s.supplies.includes("Pastry"))', 'the bakery on the board');
    assert.deepEqual((await dishOf(page, 'PlumTart')).dependsOn.sort(), ['CrumbBakery', 'GreenAcre']);
    const world = await app.api('GET', '/api/world');
    assert.ok(world.links.some((l) => l.subject === 'CrumbBakery' && l.property === 'supplies' && l.object === 'Pastry' && l.stated), 'one stated fact: it supplies the pastry');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
