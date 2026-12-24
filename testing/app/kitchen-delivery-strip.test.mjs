// The Kitchen's deliveries as a small state machine on the world's clock (owner, 2026-12-22): a strip under each van is green while the delivery is on its way,
// yellow inside its warning window (the world's own value, dueSoonMinutes), red once past due, and a van that has left is gone. A farm comes in a pickup truck,
// a bakery in a box van. Red means at risk wherever it is true (the badge and the ingredient on the ticket), and the red AT RISK tag opens the ticket's card.
// Run: node --test testing/app/kitchen-delivery-strip.test.mjs        (port 44060)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function world() {
  const hubPath = path.join(tempDir('kitchen-strip-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'corner-kitchen.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const edit = async (port, ...ops) => { const r = await fetch(`http://127.0.0.1:${port}/api/world/edit`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ops }) }); if (!r.ok) throw new Error((await r.json()).error); };
const stage = (page, id) => page.run(`document.querySelector('.van[data-supplier=${id}]').dataset.stage`);

test('each delivery shows its state on a strip: on its way, due soon, past due, arrived, left', { timeout: 240000 }, async () => {
  const port = 44060, app = await startApp({ port, env: { RULEBOOK_PATH: world() } });
  const page = await openPage(`http://127.0.0.1:${port}/kitchen/`);
  try {
    await page.until('window.kitchen?.plan() && document.querySelectorAll(".van").length === 3', 'the vans');
    // 5:40: Green Acre is past due, the bakery (due 6:00, window 15 minutes) is on its way, Hill Farm has arrived
    assert.equal(await stage(page, 'GreenAcre'), 'late');
    assert.equal(await stage(page, 'CrumbBakery'), 'ahead');
    assert.equal(await stage(page, 'HillFarm'), 'arrived');
    const fill = (id) => page.run(`Number(document.querySelector('.van[data-supplier=${id}] .strip-fill').getAttribute('width'))`);
    assert.equal(await fill('GreenAcre'), 176, 'past due is a full red strip');
    const before = await fill('CrumbBakery');
    // 5:50: inside the bakery's warning window the strip is yellow and fuller
    await edit(port, { op: 'clock', at: '2026-12-21T17:50:00Z' });
    await page.until('document.querySelector(".van[data-supplier=CrumbBakery]").dataset.stage === "soon"', 'the bakery due soon');
    assert.ok(await fill('CrumbBakery') > before, 'the strip fills as the time passes');
    // the window is the world's own value: 5 minutes, and at 5:50 the bakery is on its way again
    await edit(port, { op: 'state', subject: 'CrumbBakery', property: 'dueSoonMinutes', value: 5 });
    await page.until('document.querySelector(".van[data-supplier=CrumbBakery]").dataset.stage === "ahead"', 'the window changed');
    // 6:10: past due
    await edit(port, { op: 'clock', at: '2026-12-21T18:10:00Z' });
    await page.until('document.querySelector(".van[data-supplier=CrumbBakery]").dataset.stage === "late"', 'the bakery late');
    // a van that has left is gone from the door
    await edit(port, { op: 'state', subject: 'HillFarm', property: 'hasLeft', value: true });
    await page.until('document.querySelector(".van[data-supplier=HillFarm]").dataset.stage === "left"', 'Hill Farm left');
    assert.equal(await page.run('getComputedStyle(document.querySelector(".van[data-supplier=HillFarm]")).display'), 'none');
  } finally { await page.close?.(); app.stop(); }
});

test('a farm comes in a pickup truck and a bakery in a box van; red marks the badge and ingredient that bring the risk; the AT RISK tag opens the ticket\'s card', { timeout: 240000 }, async () => {
  const port = 44061, app = await startApp({ port, env: { RULEBOOK_PATH: world() } });
  const page = await openPage(`http://127.0.0.1:${port}/kitchen/`);
  try {
    await page.until('window.kitchen?.plan() && document.querySelectorAll(".van").length === 3 && document.querySelector(".dish[data-dish=PlumTart] .stamp")', 'the tickets');
    assert.equal(await page.run('document.querySelectorAll(".van[data-kind=farm] .van-body path[d^=\\"M-24 -54\\"]").length'), 2, 'both farms are pickups with a slatted bed');
    assert.equal(await page.run('document.querySelectorAll(".van[data-kind=bakery] .van-body path[d^=\\"M-24 -54\\"]").length'), 0, 'the bakery is a box van');
    assert.equal(await page.run('document.querySelectorAll(".dish[data-dish=PlumTart] [data-depends=GreenAcre].at-risk").length'), 1, 'the badge that brings the risk is red');
    assert.equal(await page.run('document.querySelectorAll(".dish[data-dish=PlumTart] [data-chip=Eggs].at-risk").length'), 1, 'and so is the egg');
    assert.equal(await page.run('document.querySelectorAll(".dish[data-dish=RoastChicken] .at-risk, .dish[data-dish=RoastChicken].at-risk").length'), 0, 'the chicken has no red');
    // the tag opens the ticket's card
    const at = await page.run('(() => { const r = document.querySelector(".dish[data-dish=PlumTart] .stamp").getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()');
    await page.click(at[0], at[1]);
    await page.until('(() => { const p = document.querySelector("#card-pop"); return !!p && !p.hidden && p.getBoundingClientRect().width > 50; })()', 'the card beside the tag');
  } finally { await page.close?.(); app.stop(); }
});
