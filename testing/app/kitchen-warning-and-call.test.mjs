// Two levels of trouble on the Kitchen's tickets (owner, 2026-12-23, on the film "One Late Van"): a delivery inside its warning window puts the dishes that depend on it
// "at risk" (yellow: the world's class WarnedDish), once it is past due they are "late" (red); each ticket counts down the minutes left to serve it (and goes on
// past nought: minutes over); and Mara can ask the manager to call the driver (one fact, has been called), which rings on the van's sign and is answered there.
// Run: node --test testing/app/kitchen-warning-and-call.test.mjs        (port 44074)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function cornerKitchen() {
  const hubPath = path.join(tempDir('kitchen-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'corner-kitchen.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}

test('at risk is yellow inside the warning window and late is red after it; tickets count down; the manager is asked and the call is answered on the van', { timeout: 240000 }, async () => {
  const app = await startApp({ port: 44074, env: { RULEBOOK_PATH: cornerKitchen() } });
  const page = await openPage('http://127.0.0.1:44074/kitchen/');
  await page.size(1500, 1000);
  const at = async (hhmm) => { await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: `2026-12-21T${hhmm}:00Z`, running: false }] }); await new Promise((r) => setTimeout(r, 3500)); };
  const ticket = (id) => page.run(`(() => { const d = document.querySelector('.dish[data-dish=${id}]'); return { cls: [...d.classList].filter((c) => ['warned', 'at-risk'].includes(c)).join(), stamp: d.querySelector('.stamp text').textContent, left: d.querySelector('.ticket-left').textContent, over: d.querySelector('.ticket-left').classList.contains('over') }; })()`);
  try {
    await page.until('window.kitchen?.plan() && document.querySelectorAll(".dish").length === 3', 'the dishes');
    await at('17:20');   // Green Acre is due at 5:30 and its window is 15 minutes: inside it, not late
    assert.deepEqual(await ticket('PlumTart'), { cls: 'warned', stamp: 'AT RISK', left: '100 min left', over: false });
    assert.equal((await ticket('TomatoSoup')).cls, 'warned');
    assert.equal((await ticket('RoastChicken')).cls, '', 'the chicken depends on nothing late or near');
    assert.equal(await page.run(`document.querySelector('.cook[data-cook=Mara]').classList.contains('warned')`), true, 'Mara is nervous');
    assert.equal(await page.run(`getComputedStyle(document.querySelector('.van[data-supplier=GreenAcre] .van-call')).display`), 'inline', 'the phone is there');
    // ask the manager: one fact, and the sign rings, then the driver answers
    await page.run(`document.querySelector('.van[data-supplier=GreenAcre] .van-call').dispatchEvent(new MouseEvent('click', { bubbles: true })); true`);
    await page.until(`document.querySelector('.van[data-supplier=GreenAcre] .van-sign').classList.contains('calling')`, 'the phone ringing');
    assert.match(await page.run(`document.querySelector('.van[data-supplier=GreenAcre] .van-sign-due').textContent`), /Calling the driver/);
    await page.until(`document.querySelector('.van[data-supplier=GreenAcre] .van-sign').classList.contains('answered')`, 'the answer');
    assert.match(await page.run(`document.querySelector('.van[data-supplier=GreenAcre] .van-sign-due').textContent`), /around the corner/);
    assert.equal(await page.run(`document.querySelector('.van[data-supplier=GreenAcre] .van-sign-state').textContent`), 'just a few minutes late', 'and says how late');
    assert.deepEqual(await page.errors(), [], 'nothing threw');
    assert.ok((await app.api('GET', '/api/world')).values.some((v) => v.individual === 'GreenAcre' && v.property === 'wasCalled' && String(v.value) === 'true'), 'stated in the world');
    await at('17:40');   // ten minutes late: red
    assert.equal((await ticket('PlumTart')).cls, 'at-risk'); assert.equal((await ticket('PlumTart')).stamp, 'LATE');
    // a dish that has been served is out: its ticket says so, and stops counting
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'RoastChicken', property: 'wasServed', value: true }] });
    await new Promise((r) => setTimeout(r, 3500));
    assert.equal((await ticket('RoastChicken')).left, 'served');
    assert.equal(await page.run(`document.querySelector('.dish[data-dish=RoastChicken]').classList.contains('served')`), true);
    await at('19:05');   // five minutes past the table's time
    const over = await ticket('PlumTart');
    assert.equal(over.left, '5 min over'); assert.equal(over.over, true);
  } finally { await page.close(); app.stop(); }
});
