// Rosa goes for the brake pads, and the picture shows her going (owner, 2026-12-22, on the film "Rosa's Garage": "To the right of the parking lot we need a vendor
// which is where the brakes come from ... it needs to just animate the actual walking over to the vendor and back. Right now Ann is stressed, but randomly Rosa is just
// kind of sitting in the parking lot 20 feet away. It's pretty confusing. Rosa should be disconnected from the car before it goes out into the parking lot").
// The world has a parts supplier (Brake Supply, a Vendor) and a kind of fact, is fetching parts from; the catalog's widget Supplier binds both. The Garage draws the
// supplier to the right of the lot, and a mechanic the world says is fetching parts from it stands at its counter; a mechanic dropped on it is off the car, works at
// no garage and is fetching parts from it, each a fact of the world; dropped anywhere else they are no longer fetching. A person walks at a walking pace, so the way
// to the supplier is seen as a walk.
// Run: node --test testing/app/garage-supplier.test.mjs        (port 43475)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function world() {
  const hubPath = path.join(tempDir('anns-brakes-supplier-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'anns-brakes.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}

test('the supplier stands right of the lot; Rosa is put there, walks to its counter and back, and the facts follow', { timeout: 10 * 60 * 1000 }, async () => {
  const port = 43475, app = await startApp({ port, env: { RULEBOOK_PATH: world() } });
  const page = await openPage(`http://127.0.0.1:${port}/garage/`);
  try {
    await page.until('window.garage?.plan() && document.querySelector(".vendor-front")', 'the supplier is drawn');
    const box = async (sel) => page.run(`(() => { const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return { l: r.left, r: r.right }; })()`);
    const lot = await box('.lot'), vendor = await box('.vendor-front');
    assert.ok(vendor.l >= lot.r - 1, `the supplier is to the right of the lot (${vendor.l} >= ${lot.r})`);
    assert.equal(await page.run('window.garage.plan().vendors.map((v) => v.id).join()'), 'BrakeSupply');
    // the list of what is not drawn lies over the right of the picture: it never covers the supplier
    const aside = await page.run('(() => { const r = document.querySelector(".garage-carried"); if (!r || r.hidden) return null; const b = r.getBoundingClientRect(); return { l: b.left, r: b.right }; })()');
    if (aside) assert.ok(aside.l >= vendor.r - 1 || aside.r <= vendor.l + 1, `the list of what is not drawn (${aside.l}..${aside.r}) does not cover the supplier (${vendor.l}..${vendor.r})`);

    // The world opens at noon with Rosa out at the supplier: the garage reads closed, Ann is fuming. Put on the bench and then on the car, she fetches nothing.
    assert.equal(await page.run('window.garage.plan().mechanics.find((m) => m.id === "Rosa").fetching'), 'BrakeSupply', 'the story opens with Rosa at the supplier');
    await page.run('window.garage.put("Rosa", { bench: "RosasGarage" })');
    await page.run('window.garage.put("Rosa", { vehicle: "AnnsCar" })');
    await page.until('window.garage.plan().mechanics.find((m) => m.id === "Rosa").repairs === "AnnsCar"', 'Rosa is on the car');
    assert.equal(await page.run('window.garage.plan().mechanics.find((m) => m.id === "Rosa").fetching'), null);
    await page.until('(() => { const a = window.garage.at("Rosa"); return Math.hypot(a.tx - a.x, a.ty - a.y) < 1; })()', 'Rosa has walked back to the car', 30000);
    const home = await page.run('window.garage.at("Rosa")');

    // Dropped on the supplier: off the car, at no garage, fetching parts from it; the garage is CLOSED, Ann fuming.
    await page.run('window.garage.put("Rosa", { vendor: "BrakeSupply" })');
    const t = await app.api('GET', '/api/world');
    const has = (s, p, o) => t.links.some((l) => l.subject === s && l.property === p && l.object === o && l.stated);
    assert.ok(has('Rosa', 'isFetchingFrom', 'BrakeSupply'), 'Rosa is fetching parts from the supplier');
    assert.ok(!has('Rosa', 'isRepairing', 'AnnsCar'), 'Rosa is off the car');
    assert.ok(!has('Rosa', 'worksAt', 'RosasGarage'), 'Rosa works at no garage');
    await page.until('window.garage.plan().mechanics.find((m) => m.id === "Rosa").fetching === "BrakeSupply"', 'the plan has Rosa at the supplier');

    // She walks there: at a walking pace, never in one jump, and she arrives at its counter, beside the shop and not in the lot.
    const sample = async () => { await new Promise((r) => setTimeout(r, 500)); return page.run('window.garage.at("Rosa")'); };
    const s1 = await sample(), s2 = await sample();
    assert.ok(s1.tx - s1.x > 150, `half a second on, she is still far from the counter (${s1.tx - s1.x} to go)`);
    assert.ok(s2.x > s1.x + 40 && s2.x < s1.x + 170, `she walks on at a brisk walking pace, about 220 px a second (${s2.x - s1.x} in half a second)`);
    await page.until('(() => { const a = window.garage.at("Rosa"); return Math.hypot(a.tx - a.x, a.ty - a.y) < 1; })()', 'Rosa has walked to the supplier', 30000);
    const there = await page.run('window.garage.at("Rosa")');
    const svgX = await page.run(`(() => { const r = document.querySelector('.vendor-front').getBBox(); return { x: r.x, w: r.width }; })()`);
    assert.ok(there.x >= svgX.x && there.x <= svgX.x + svgX.w, `Rosa stands at the supplier's counter (${there.x} within ${svgX.x}..${svgX.x + svgX.w})`);

    // Brought back to the bench and put on the car: no longer fetching.
    await page.run('window.garage.put("Rosa", { bench: "RosasGarage" })');
    await page.run('window.garage.put("Rosa", { vehicle: "AnnsCar" })');
    const back = await app.api('GET', '/api/world');
    assert.ok(!back.links.some((l) => l.subject === 'Rosa' && l.property === 'isFetchingFrom'), 'Rosa is fetching nothing');
    assert.ok(back.links.some((l) => l.subject === 'Rosa' && l.property === 'isRepairing' && l.object === 'AnnsCar'));
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
