// The Corner Kitchen's deliveries on the world's own clock (worlds/corner-kitchen.world.json; owner, 2026-12-21: "what made it late? When was it meant to get
// there?"). Nobody says a van is late: each van has a due time, the world has a clock, and the world works out how many seconds and minutes past its due time the
// clock is, which suppliers are late (past due and not arrived: closed world), which dishes that puts at risk (they depend on a late supplier) and which cooks
// worry (they rely on one). The Kitchen draws it: the due time and how late on the van, the wall clock, a banner with what is at risk and the button that says the
// van arrived (one fact, "has arrived"). A click on a van only picks it.
// Run: node --test testing/app/kitchen-delivery-clock.test.mjs        (ports 44058-44059)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function world() {
  const hubPath = path.join(tempDir('kitchen-clock-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'corner-kitchen.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const ask = async (port, engine, method, url, body) => {
  const r = await fetch(`http://127.0.0.1:${port}${url}`, { method, headers: { 'content-type': 'application/json', ...(engine ? { 'X-ERB-Backend': engine } : {}) }, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json();
  if (!r.ok) throw new Error(`${method} ${url} on ${engine || 'the running engine'}: ${j.error}`);
  return j;
};
const are = (t, c) => t.isA.filter((m) => m.class === c).map((m) => m.individual).sort();
const value = (t, id, p) => t.values.find((v) => v.individual === id && v.property === p)?.value ?? null;
const edit = (port, ...ops) => ask(port, null, 'POST', '/api/world/edit', { ops });
const ENGINES = ['typescript', 'postgres', 'owl'];

test('the world works out which van is late, how many minutes, and what it puts at risk, on every engine, and follows the clock and the arrival', { timeout: 15 * 60 * 1000 }, async () => {
  const port = 44058, app = await startApp({ port, env: { RULEBOOK_PATH: world() } });
  try {
    // 5:40: Green Acre (due 5:30) is ten minutes late, Crumb Bakery (due 6:00) has twenty minutes to go.
    for (const engine of ENGINES) {
      const t = await ask(port, engine, 'GET', '/api/world');
      assert.equal(Number(value(t, 'GreenAcre', 'secondsLate')), 600, `${engine}: ten minutes past 5:30`);
      assert.equal(Number(value(t, 'GreenAcre', 'minutesLate')), 10, engine);
      assert.equal(Number(value(t, 'CrumbBakery', 'secondsLate')), -1200, `${engine}: twenty minutes before 6:00`);
      assert.equal(Number(value(t, 'CrumbBakery', 'minutesLate')), 0, engine);
      assert.deepEqual(are(t, 'LateSupplier'), ['GreenAcre'], engine);
      assert.deepEqual(are(t, 'AtRiskDish'), ['PlumTart', 'TomatoSoup'], `${engine}: both depend on Green Acre`);
      assert.deepEqual(are(t, 'WorriedCook'), ['Mara'], `${engine}: Mara relies on it`);
    }
    // 6:10: both are late (forty and ten minutes).
    await edit(port, { op: 'clock', at: '2026-12-21T18:10:00Z' });
    for (const engine of ENGINES) {
      const t = await ask(port, engine, 'GET', '/api/world');
      assert.deepEqual([Number(value(t, 'GreenAcre', 'minutesLate')), Number(value(t, 'CrumbBakery', 'minutesLate'))], [40, 10], engine);
      assert.deepEqual(are(t, 'LateSupplier'), ['CrumbBakery', 'GreenAcre'], engine);
    }
    // Green Acre arrives: one fact. It is late no more; the bakery still is, and the tart depends on it (the pastry), the soup does not.
    await edit(port, { op: 'state', subject: 'GreenAcre', property: 'hasArrived', value: true });
    for (const engine of ENGINES) {
      const t = await ask(port, engine, 'GET', '/api/world');
      assert.deepEqual(are(t, 'LateSupplier'), ['CrumbBakery'], `${engine}: arrived is not late`);
      assert.deepEqual(are(t, 'AtRiskDish'), ['PlumTart'], `${engine}: the tart waits on the bakery's pastry`);
      assert.deepEqual(are(t, 'WorriedCook'), ['Mara'], engine);
    }
    // Wound back to 5:00 nothing is late. With the chain off the world cannot say what depends on what: a late van puts nothing at risk (not safe: unknown).
    await edit(port, { op: 'clock', at: '2026-12-21T17:00:00Z' });
    assert.deepEqual(are(await ask(port, null, 'GET', '/api/world'), 'LateSupplier'), []);
    await edit(port, { op: 'clock', at: '2026-12-21T18:10:00Z' }, { op: 'rule', rule: 'chain', on: false });
    for (const engine of ENGINES) {
      const t = await ask(port, engine, 'GET', '/api/world');
      assert.deepEqual(are(t, 'LateSupplier'), ['CrumbBakery'], engine);
      assert.deepEqual(are(t, 'AtRiskDish'), [], `${engine}: with the chain off no dish depends on anybody`);
    }
  } finally { app.stop(); }
});

test('the Kitchen draws the delivery: the wall clock, a van sign that says when it is due and how late, a banner, and the button that says it arrived', { timeout: 240000 }, async () => {
  const port = 44059, app = await startApp({ port, env: { RULEBOOK_PATH: world() } });
  const page = await openPage(`http://127.0.0.1:${port}/kitchen/`);
  try {
    await page.until('window.kitchen?.plan() && document.querySelectorAll(".van").length === 3 && !document.getElementById("late").hidden', 'the late banner');
    assert.equal(await page.run('document.querySelector("#wall-clock .wall-clock-digits").textContent'), '5:40 PM', 'the wall clock says the world\'s time');
    const sign = (id) => page.run(`[...document.querySelectorAll(".van[data-supplier=${id}] .van-sign text")].map((t) => t.textContent)`);
    assert.deepEqual(await sign('GreenAcre'), ['due 5:30 PM', '10 min late']);
    assert.deepEqual(await sign('CrumbBakery'), ['due 6:00 PM', '20 min to go']);
    assert.match(await page.run('document.querySelector("#late .late-words").textContent'), /due at 5:30 PM, is 10 minutes late\. At risk: Tomato soup, Plum tart/);
    // the clock moves on: 6:05 and the bakery is five minutes late too (two rows in the banner, each with its own button)
    await edit(port, { op: 'clock', at: '2026-12-21T18:05:00Z' });
    await page.until('document.querySelectorAll("#late .late-row").length === 2', 'both vans late');
    assert.deepEqual(await sign('CrumbBakery'), ['due 6:00 PM', '5 min late']);
    // The banner closes (the x at its corner) so it covers nothing being looked at, and comes back when the late vans change.
    await page.run('document.querySelector("#late .late-close").click()');
    assert.equal(await page.run('document.getElementById("late").hidden'), true, 'the banner is closed');
    await new Promise((r) => setTimeout(r, 3500));
    assert.equal(await page.run('document.getElementById("late").hidden'), true, 'and stays closed while the same vans are late');
    // a real pointer resting on a dish's plate draws its lines (the heat lamp over it takes no pointer: the tart could not be pointed at before)
    const plate = await page.run('(() => { const r = document.querySelector(".dish[data-dish=PlumTart] .plate image").getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()');
    await page.hover(plate[0], plate[1]);
    await page.until('window.kitchen.related().some((l) => l.s === "PlumTart")', 'the tart\'s lines');
    // calm: a pointed-at dish draws no lines while a film points at things before the lines are explained
    await page.run('window.kitchen.calm(true)');
    assert.equal(await page.run('getComputedStyle(document.getElementById("layer-links")).display'), 'none');
    await page.run('window.kitchen.calm(false)');
    assert.notEqual(await page.run('getComputedStyle(document.getElementById("layer-links")).display'), 'none');
    await page.hover(5, 5);
    // a click on a van is no statement of anything
    const box = await page.run('(() => { const r = document.querySelector(".van[data-supplier=CrumbBakery] .van-body").getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()');
    await page.click(box[0], box[1]);
    // (the two that are still out say so, since 2026-12-31: a dish's wait for a delivery is known only where the world says whether it has arrived)
    assert.deepEqual((await ask(port, null, 'GET', '/api/world')).values.filter((v) => v.property === 'hasArrived' && v.individual !== 'HillFarm').map((v) => [v.individual, v.value]).sort(), [['CrumbBakery', false], ['GreenAcre', false]], 'nobody arrived by a click on a van');
    // the button: Crumb Bakery arrives
    await page.run('document.querySelector("#late .late-row[data-supplier=CrumbBakery] .late-arrives").click()');
    await page.until('document.querySelectorAll("#late .late-row").length === 1', 'the bakery no longer late');
    assert.deepEqual(await sign('CrumbBakery'), ['due 6:00 PM', 'arrived']);
    // What the world holds and the kitchen does not draw (a kind switched out: Crumb Bakery and Theo) is listed over the kitchen's own wall, never over the yard where
    // the clock and the vans' signs are read (owner, 2026-12-21: the list covered the sign's due time)
    await edit(port, { op: 'uses', class: 'Bakery', on: false }, { op: 'uses', class: 'LineCook', on: false });
    await page.until('!document.getElementById("carried").hidden && document.querySelectorAll("#carried [data-unknown]").length === 2', 'the list of what is not drawn');
    const hit = await page.run(`(() => { const b = document.getElementById('carried').getBoundingClientRect(); const over = (sel) => [...document.querySelectorAll(sel)].some((e) => { const r = e.getBoundingClientRect(); return r.left < b.right && r.right > b.left && r.top < b.bottom && r.bottom > b.top; }); return ['.van', '.van-sign', '#wall-clock', '.ticket', '.dish .plate', '.ingredient'].filter(over); })()`);
    assert.deepEqual(hit, [], 'the list covers neither a sign, nor the clock, nor a ticket (' + hit + ')');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
