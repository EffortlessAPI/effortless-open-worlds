// What a call says on a van's sign is facts of the world (the frame-by-frame review of the films, 2026-12-24, on "Who was really late": Mara asks for the
// driver to be called, the film's words quote the driver, and the van's sign shows no answer). Two things were wrong. Asking showed nothing: the phone was put
// away and the sign said what it said before. And once the manager had called, the sign read "Right around the corner, just a few minutes late" whatever the
// world said: words of the page's own, for a van that could be forty minutes late or have no due time at all.
// Now the phone that hangs from the van's sign says what the world says of the call (the manager has been asked; the driver has been called), and the sign
// under it goes on saying the delivery's facts: when it is due and how late it is. What a driver answers is the due time somebody then states, and the sign
// says it at the next look.
// And the Manager's desk says "On track" only where the world's clock has something to say of every delivery a dish depends on; of a dish whose supplier
// has no due time it says "Not known" (open world: nothing says it is on track).
// Run: node --test testing/app/kitchen-call-says-facts.test.mjs        (ports 44207, 44208)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function cornerKitchen() {
  const hubPath = path.join(tempDir('kitchen-call-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'corner-kitchen.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const VAN = `document.querySelector('.van[data-supplier=GreenAcre]')`;
const sign = `(() => { const v = ${VAN}, c = v.querySelector('.van-call'); return { due: v.querySelector('.van-sign-due').textContent, state: v.querySelector('.van-sign-state').textContent,
  phone: getComputedStyle(c).display === 'none' ? null : c.querySelector('text').textContent.replace(/^\\S+\\s/, ''), says: c.dataset.says || null }; })()`;

test('asking the manager and the manager\'s call are said on the van\'s phone, and the sign says the delivery\'s facts, the due time the driver gave among them', { timeout: 240000 }, async () => {
  const app = await startApp({ port: 44207, env: { RULEBOOK_PATH: cornerKitchen() } });
  const edit = (...ops) => app.api('POST', '/api/world/edit', { ops });
  const page = await openPage('http://127.0.0.1:44207/kitchen/');
  try {
    await page.size(1500, 1000);
    await edit({ op: 'clock', at: '2026-12-21T17:40:00Z', running: false });       // Green Acre was due at 5:30: ten minutes late
    await page.until('window.kitchen?.plan() && document.querySelectorAll(".dish").length === 3', 'the dishes');
    await page.until(`${VAN}.querySelector('.van-sign-state').textContent === '10 min late'`, 'the van, late');
    assert.deepEqual(await page.run(sign), { due: 'due 5:30 PM', state: '10 min late', phone: 'Ask the manager', says: 'ask' });
    // Mara asks: one fact, and the phone says so where she pressed.
    await page.run(`${VAN}.querySelector('.van-call').dispatchEvent(new MouseEvent('click', { bubbles: true })); true`);
    await page.until(`${VAN}.querySelector('.van-call').dataset.says === 'asked'`, 'the phone saying the manager was asked');
    assert.deepEqual(await page.run(sign), { due: 'due 5:30 PM', state: '10 min late', phone: 'Manager asked', says: 'asked' }, 'asked: the phone says so, the sign keeps the facts');
    assert.ok((await app.api('GET', '/api/world')).values.some((v) => v.individual === 'GreenAcre' && v.property === 'wasAsked' && String(v.value) === 'true'), 'asked, in the world');
    // The manager calls: it rings on the sign, then the phone says the driver was called and the sign says the facts again, never words of its own.
    await edit({ op: 'state', subject: 'GreenAcre', property: 'wasCalled', value: true });
    await page.until(`${VAN}.querySelector('.van-sign').classList.contains('calling')`, 'the phone ringing');
    await page.until(`${VAN}.querySelector('.van-sign').classList.contains('answered')`, 'the call over');
    assert.deepEqual(await page.run(sign), { due: 'due 5:30 PM', state: '10 min late', phone: 'Driver called', says: 'called' }, 'called: the sign says what the world says of the delivery');
    // What the driver answered is the due time the manager then states: the sign says it.
    await edit({ op: 'state', subject: 'GreenAcre', property: 'dueAt', value: '2026-12-21T17:55:00Z' });
    await page.until(`${VAN}.querySelector('.van-sign-due').textContent === 'due 5:55 PM'`, 'the new due time on the sign');
    assert.deepEqual(await page.run(sign), { due: 'due 5:55 PM', state: '15 min to go', phone: 'Driver called', says: 'called' });
    assert.doesNotMatch(await page.run('document.body.innerText'), /around the corner|few minutes late/, 'no answer of the page\'s own');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('the Manager\'s desk: a call is answered by the delivery\'s facts, and a dish is on track only where every delivery it depends on has a time', { timeout: 240000 }, async () => {
  const app = await startApp({ port: 44208, env: { RULEBOOK_PATH: cornerKitchen() } });
  const edit = (...ops) => app.api('POST', '/api/world/edit', { ops });
  const page = await openPage('http://127.0.0.1:44208/manager/');
  const status = (dish) => page.run(`document.querySelector('tr[data-dish=${dish}] .status').textContent`);
  try {
    await page.size(1500, 1000);
    await edit({ op: 'clock', at: '2026-12-21T17:00:00Z', running: false });       // five o'clock: nothing is near its time
    await page.until('document.querySelectorAll("tr[data-dish]").length === 3', 'the tickets');
    await page.until(`document.querySelector('tr[data-dish=PlumTart]').className.split(' ')[0] === 'ok'`, 'nothing at risk at five');
    assert.deepEqual([await status('RoastChicken'), await status('TomatoSoup'), await status('PlumTart')], ['On track', 'On track', 'On track'], 'every delivery has a due time or is in');
    // Crumb Bakery's due time is taken back: nothing says when the pastry comes, so nothing says the tart is on track.
    await edit({ op: 'unstate', subject: 'CrumbBakery', property: 'dueAt', value: '2026-12-21T18:00:00Z' });
    await page.until(`document.querySelector('tr[data-dish=PlumTart] .status').textContent !== 'On track'`, 'the tart, no longer said to be on track');
    assert.deepEqual([await status('RoastChicken'), await status('TomatoSoup'), await status('PlumTart')], ['On track', 'On track', 'Not known']);
    assert.equal(await page.run(`document.querySelector('tr[data-dish=PlumTart]').className.split(' ')[0]`), 'unknown', 'and its row is not drawn as on track');
    // A call: it rings on the row, and after it the row says the delivery's facts, with no answer of the page's own.
    await edit({ op: 'clock', at: '2026-12-21T17:40:00Z', running: false });
    await page.until('!document.querySelector("[data-call=GreenAcre]").disabled && /10 min late/.test(document.querySelector(".delivery[data-delivery=GreenAcre] .said").textContent)', 'Green Acre, late');
    await page.run('document.querySelector("[data-call=GreenAcre]").click()');
    await page.until('/Calling the driver/.test(document.querySelector(".delivery[data-delivery=GreenAcre]").textContent)', 'the call ringing on the row');
    await page.until('!/Calling the driver/.test(document.querySelector(".delivery[data-delivery=GreenAcre]").textContent)', 'the call over', 8000);
    const row = await page.run('document.querySelector(".delivery[data-delivery=GreenAcre]").innerText');
    assert.match(row, /10 min late/); assert.match(row, /Called/);
    assert.doesNotMatch(row, /around the corner|few minutes late/, 'no answer of the page\'s own');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
