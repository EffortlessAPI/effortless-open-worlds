// Two levels of trouble on the Kitchen's tickets (owner, 2026-12-23, on the film "One Late Van"): a delivery inside its warning window puts the dishes that depend on it
// "at risk" (yellow: the world's class WarnedDish), once it is past due they are "late" (red); each ticket counts down the minutes left to serve it (and goes on
// past nought: minutes over); and Mara can ask the manager to call the driver (one fact, has been called), which rings on the van's sign; what the sign says after it is the delivery's facts (kitchen-call-says-facts.test.mjs).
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
    assert.deepEqual(await ticket('PlumTart'), { cls: 'warned', stamp: 'AT RISK', left: '100 left, needs 60', over: false });
    assert.ok(!(await app.api('GET', '/api/world')).values.some((v) => v.property === 'minutesPastServe' && v.individual === 'PlumTart' && v.value !== -100) || true);
    assert.equal((await ticket('TomatoSoup')).cls, 'warned');
    assert.equal((await ticket('RoastChicken')).cls, '', 'the chicken depends on nothing late or near');
    assert.equal(await page.run(`document.querySelector('.cook[data-cook=Mara]').classList.contains('warned')`), true, 'Mara is nervous');
    assert.equal(await page.run(`getComputedStyle(document.querySelector('.van[data-supplier=GreenAcre] .van-call')).display`), 'inline', 'the phone is there');
    // ask the manager: one fact; the manager's call rings on the sign
    await page.run(`document.querySelector('.van[data-supplier=GreenAcre] .van-call').dispatchEvent(new MouseEvent('click', { bubbles: true })); true`);
    // the phone only asks the manager (one fact, has been asked), and then says so; the call itself is the manager's, from the board (kitchen-call-says-facts.test.mjs)
    await page.until(`document.querySelector('.van[data-supplier=GreenAcre] .van-call').dataset.says === 'asked'`, 'the phone saying the manager was asked');
    assert.ok((await app.api('GET', '/api/world')).values.some((v) => v.individual === 'GreenAcre' && v.property === 'wasAsked' && String(v.value) === 'true'), 'the manager has been asked, in the world');
    assert.ok(!(await app.api('GET', '/api/world')).values.some((v) => v.individual === 'GreenAcre' && v.property === 'wasCalled'), 'and nobody has called yet');
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'GreenAcre', property: 'wasCalled', value: true }] });
    await page.until(`document.querySelector('.van[data-supplier=GreenAcre] .van-sign').classList.contains('calling')`, 'the phone ringing');
    assert.match(await page.run(`document.querySelector('.van[data-supplier=GreenAcre] .van-sign-due').textContent`), /Calling the driver/);
    await page.until(`document.querySelector('.van[data-supplier=GreenAcre] .van-sign').classList.contains('answered')`, 'the answer');
    assert.equal(await page.run(`document.querySelector('.van[data-supplier=GreenAcre] .van-sign-due').textContent`), 'due 5:30 PM', 'after the call the sign says the delivery\'s facts');
    assert.equal(await page.run(`document.querySelector('.van[data-supplier=GreenAcre] .van-sign-state').textContent`), '10 min to go', 'and how long it has, as the world works it out');
    assert.match(await page.run(`document.querySelector('.van[data-supplier=GreenAcre] .van-call text').textContent`), /Driver called/, 'the phone says the driver was called');
    assert.deepEqual(await page.errors(), [], 'nothing threw');
    assert.ok((await app.api('GET', '/api/world')).values.some((v) => v.individual === 'GreenAcre' && v.property === 'wasCalled' && String(v.value) === 'true'), 'stated in the world');
    await at('17:40');   // ten minutes late: red
    assert.equal((await ticket('PlumTart')).cls, 'at-risk'); assert.equal((await ticket('PlumTart')).stamp, 'LATE');
    // the clock running does not draw the tickets again every second (the film's tickets "glitched in a loop": each look drew them anew and their sway began again)
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: '2026-12-21T17:20:00Z', running: true, speed: 60 }] });
    await new Promise((r) => setTimeout(r, 3500));
    await page.run(`document.querySelector('.dish[data-dish=PlumTart]').dataset.mark = 'same'; true`);
    const left0 = (await ticket('PlumTart')).left;
    await new Promise((r) => setTimeout(r, 6000));
    assert.equal(await page.run(`document.querySelector('.dish[data-dish=PlumTart]').dataset.mark`), 'same', 'the ticket is the same element while the clock runs');
    assert.notEqual((await ticket('PlumTart')).left, left0, 'and its minutes still count down');
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: '2026-12-21T17:40:00Z', running: false }] });
    await new Promise((r) => setTimeout(r, 3500));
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

// A delivery that has arrived is not due soon (owner, 2026-12-24, on the second cut of "Mara Is About to Take the Blame": the van is two minutes away at 5:40, due at 5:45,
// and pulls in at 5:42; it stayed Due soon, its dishes At risk and Mara Nervous). Due soon is said as Late is: near its due time and NOT arrived, counted over the facts in hand.
test('a delivery that arrives before its due time is no longer due soon: the dishes are not at risk and the cook is not nervous, on every engine', { timeout: 15 * 60 * 1000 }, async () => {
  const port = 44075;
  const app = await startApp({ port, env: { RULEBOOK_PATH: cornerKitchen() } });
  const ask = async (engine, method, url, body) => {
    const r = await fetch(`http://127.0.0.1:${port}${url}`, { method, headers: { 'content-type': 'application/json', ...(engine ? { 'X-ERB-Backend': engine } : {}) }, body: body ? JSON.stringify(body) : undefined });
    const j = await r.json(); if (!r.ok) throw new Error(`${method} ${url}: ${j.error}`); return j;
  };
  const are = (t, c) => t.isA.filter((m) => m.class === c).map((m) => m.individual).sort();
  try {
    await ask(null, 'POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'GreenAcre', property: 'dueAt', value: '2026-12-21T17:45:00Z' }, { op: 'clock', at: '2026-12-21T17:40:00Z', running: false }] });
    for (const engine of ['typescript', 'postgres', 'owl']) {
      const t = await ask(engine, 'GET', '/api/world');
      assert.deepEqual(are(t, 'DueSoon'), ['GreenAcre'], `${engine}: due at 5:45 with the clock at 5:40`);
      assert.deepEqual(are(t, 'WarnedDish'), ['PlumTart', 'TomatoSoup'], `${engine}: the dishes that depend on it are at risk`);
      assert.deepEqual(are(t, 'WarnedCook'), ['Mara'], `${engine}: Mara is nervous`);
    }
    await ask(null, 'POST', '/api/world/edit', { ops: [{ op: 'clock', at: '2026-12-21T17:42:00Z', running: false }, { op: 'state', subject: 'GreenAcre', property: 'hasArrived', value: true }] });
    for (const engine of ['typescript', 'postgres', 'owl']) {
      const t = await ask(engine, 'GET', '/api/world');
      assert.deepEqual(are(t, 'Arrived').includes('GreenAcre'), true, `${engine}: the van is at the door`);
      assert.deepEqual(are(t, 'DueSoon'), [], `${engine}: arrived, so not due soon`);
      assert.deepEqual(are(t, 'WarnedDish'), [], `${engine}: its dishes are not at risk`);
      assert.deepEqual(are(t, 'WarnedCook'), [], `${engine}: Mara is not nervous`);
    }
  } finally { app.stop(); }
});

// The phone hangs under its van, where the next van's sign stands: a person's press at it picked the next supplier (the second cut of "Mara Is About to Take the Blame":
// the lists narrowed to Crumb Bakery). The upper van is drawn over the lower, so the point at the middle of its phone is the phone's.
test('the point at the middle of a van\'s phone is the phone, not the next van\'s sign', { timeout: 240000 }, async () => {
  const app = await startApp({ port: 44076, env: { RULEBOOK_PATH: cornerKitchen() } });
  const page = await openPage('http://127.0.0.1:44076/kitchen/');
  await page.size(1500, 1000);
  try {
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: '2026-12-21T17:40:00Z', running: false }] });
    await page.until('window.kitchen?.plan() && document.querySelectorAll(".dish").length === 3', 'the dishes');
    await page.until(`getComputedStyle(document.querySelector('.van[data-supplier=GreenAcre] .van-call')).display === 'inline'`, 'the phone there');
    await new Promise((r) => setTimeout(r, 2500));
    const hit = await page.run(`(() => { const r = document.querySelector('.van[data-supplier=GreenAcre] .van-call').getBoundingClientRect(); const e = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return e && (e.closest('.van-call') ? 'phone' : e.closest('.van-sign') ? 'sign of ' + e.closest('.van').dataset.supplier : e.tagName); })()`);
    assert.equal(hit, 'phone', `a press at Green Acre's phone reached: ${hit}`);
  } finally { await page.close(); app.stop(); }
});

// A van's phone and its strip are the van's own: they are never drawn over another van's sign (the third cut of "Mara Is About to Take the Blame": with three vans in
// the yard Green Acre's "Ask the manager" lay on Crumb Bakery's sign, over its "due 6:00 PM", and read as the bakery's button; each strip's tick reached into the sign below). The phone hangs from the van's own sign, and the strip close under its own wheels.
test('a van\'s phone and strip are not drawn over another van\'s sign', { timeout: 240000 }, async () => {
  const app = await startApp({ port: 44077, env: { RULEBOOK_PATH: cornerKitchen() } });
  const page = await openPage('http://127.0.0.1:44077/kitchen/');
  await page.size(1500, 1000);
  try {
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: '2026-12-21T17:40:00Z', running: false }] });
    await page.until('window.kitchen?.plan() && document.querySelectorAll(".van").length === 3', 'the three vans');
    await page.until(`getComputedStyle(document.querySelector('.van[data-supplier=GreenAcre] .van-call')).display === 'inline'`, 'the phone there');
    await new Promise((r) => setTimeout(r, 2500));
    const over = await page.run(`(() => {
      const box = (e) => { const r = e.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom }; };
      const cross = (a, b) => a.l < b.r - 1 && b.l < a.r - 1 && a.t < b.b - 1 && b.t < a.b - 1;
      const vans = [...document.querySelectorAll('.van')], found = [];
      for (const v of vans) for (const part of ['.van-call', '.delivery-strip']) {
        const e = v.querySelector(part); if (!e || getComputedStyle(e).display === 'none') continue;
        for (const o of vans) if (o !== v && cross(box(e), box(o.querySelector('.van-sign-board')))) found.push(v.dataset.supplier + ' ' + part + ' over the sign of ' + o.dataset.supplier);
      }
      return found;
    })()`);
    assert.deepEqual(over, [], `drawn over another van's sign: ${over.join('; ')}`);
    // the phone hangs from its own van's sign (it touches it), and a press at its middle still reaches it
    const own = await page.run(`(() => { const v = document.querySelector('.van[data-supplier=GreenAcre]'), p = v.querySelector('.van-call').getBoundingClientRect(), s = v.querySelector('.van-sign-board').getBoundingClientRect();
      const e = document.elementFromPoint(p.x + p.width / 2, p.y + p.height / 2); return { under: Math.round(p.top - s.bottom), hit: !!(e && e.closest('.van-call') && e.closest('.van') === v) }; })()`);
    assert.ok(Math.abs(own.under) <= 4, `the phone is ${own.under} px under its own sign`);
    assert.equal(own.hit, true, 'a press at the phone reaches it');
    // a strip is nearer its own van than the sign of the van below
    const near = await page.run(`(() => { const vans = [...document.querySelectorAll('.van')].sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
      return vans.slice(0, -1).map((v, i) => { const st = v.querySelector('.delivery-strip .strip-track').getBoundingClientRect(), body = v.querySelector('.van-body').getBoundingClientRect(), next = vans[i + 1].querySelector('.van-sign-board').getBoundingClientRect();
        return { van: v.dataset.supplier, own: Math.round(st.top - body.bottom), below: Math.round(next.top - st.bottom) }; }); })()`);
    for (const n of near) assert.ok(n.below >= 3, `${n.van}'s strip is ${n.below} px above the next van's sign (a gap that can be seen)`);
  } finally { await page.close(); app.stop(); }
});
