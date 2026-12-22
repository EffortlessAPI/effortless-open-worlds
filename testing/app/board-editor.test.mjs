// The Board is an editor (owner, 2026-12-21: "the picture is the editor"). Each gesture is one change of the world, said as the facts it is through
// POST /api/world/edit, and the drop hint says the fact before the button is let go. Real drags in headless Chrome, on the tests' world:
//  - a box dragged onto another asks which kind of fact joins them (a menu), states the one chosen; the hint says the fact first;
//  - a fact stated already is offered to be taken back by the same gesture;
//  - an arrow clicked is picked and its cross takes the stated fact away; an arrow the world concluded has a cross that takes nothing;
//  - a box dragged onto the bin that shows while dragging leaves the world;
//  - a box of the Unknown lane (nothing is known of it) is dragged out of it onto a box and joined to it.
// Run: node --test testing/app/board-editor.test.mjs   (port 43441)
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

let app;
before(async () => { app = await startApp({ port: 43441 }); });
after(() => app?.stop());

const at = (sel) => `(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`;
const box = (id) => at(`.box[data-id="${id}"]`);
const open = async () => {
  const page = await openPage('http://127.0.0.1:43441/v2/board/index.html', { timeoutMs: 30000 });
  await page.size(1700, 900);
  await page.until('document.querySelectorAll(".box").length >= 8 && document.querySelectorAll("path.arrow").length > 0', 'the board');
  return page;
};
const links = async () => (await app.api('GET', '/api/world')).links;
const stated = async (s, p, o) => (await links()).some((l) => l.subject === s && l.property === p && l.object === o && l.stated);
const menuButton = (text) => `(() => { const b = [...document.querySelectorAll('#board-menu button')].find((x) => x.textContent.trim() === ${JSON.stringify(text)}); if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`;

test('a box dragged onto another asks which fact joins them, says it first, and states the one chosen', { timeout: 180000 }, async () => {
  const page = await open();
  try {
    assert.ok(!(await stated('Otto', 'isFriendOf', 'Tessa')));
    const from = await page.run(box('Otto')), to = await page.run(box('Tessa'));
    await page.drag(from.x, from.y, to.x, to.y, { hold: true });
    await page.until('document.querySelector(".box[data-id=Tessa]").classList.contains("drop-target")', 'Tessa lit as where the link will land');
    assert.match(await page.run('document.getElementById("drop-hint").textContent'), /^Let go to choose how Otto and Tessa are linked$/, 'the hint says what letting go does');
    assert.equal(await page.run('document.getElementById("rubber").hidden'), false, 'the link drawn follows the pointer');
    await page.click(to.x, to.y);
    await page.until('!document.getElementById("board-menu").hidden', 'the menu of the kinds of fact');
    assert.ok(await page.run(menuButton('Otto is friend of Tessa')), 'the menu offers the fact in words');
    const b = await page.run(menuButton('Otto is friend of Tessa'));
    await page.click(b.x, b.y);
    await page.until('document.getElementById("board-menu").hidden', 'the menu closed');
    await page.until('[...document.querySelectorAll("path.arrow")].some((p) => p.dataset.subject === "Otto" && p.dataset.object === "Tessa" && p.dataset.property === "isFriendOf")', 'the arrow drawn');
    assert.ok(await stated('Otto', 'isFriendOf', 'Tessa'), 'the world holds the fact');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); await app.api('POST', '/api/world/edit', { ops: [{ op: 'unstate', subject: 'Otto', property: 'isFriendOf', object: 'Tessa' }] }); }
});

test('the same gesture over a fact stated already offers to take it back', { timeout: 180000 }, async () => {
  const page = await open();
  try {
    assert.ok(await stated('Donny', 'isFriendOf', 'Dax'));
    const from = await page.run(box('Donny')), to = await page.run(box('Dax'));
    await page.drag(from.x, from.y, to.x, to.y, { hold: true });
    await page.until('document.querySelector(".box[data-id=Dax]").classList.contains("drop-target")', 'Dax lit');
    await page.click(to.x, to.y);
    await page.until('!document.getElementById("board-menu").hidden', 'the menu');
    const b = await page.run(menuButton('Take back: Donny is friend of Dax'));
    assert.ok(b, 'the menu offers to take the stated fact back');
    await page.click(b.x, b.y);
    await page.until('!document.querySelector("path.arrow[data-subject=Donny][data-object=Dax][data-property=isFriendOf]")', 'the arrow gone');
    assert.ok(!(await stated('Donny', 'isFriendOf', 'Dax')));
  } finally { await page.close(); await app.api('POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'Donny', property: 'isFriendOf', object: 'Dax' }] }); }
});

test('an arrow clicked is picked and its cross takes a stated fact away; a concluded arrow has a cross that takes nothing', { timeout: 180000 }, async () => {
  const page = await open();
  try {
    const sel = 'path.arrow-hit[data-key="Martin|isParentOf|Donny"]';
    const mid = `(() => { const p = document.querySelector(${JSON.stringify(sel)}); const m = p.getPointAtLength(p.getTotalLength() / 2), c = document.querySelector('svg#board').getScreenCTM(); return { x: m.x * c.a + c.e, y: m.y * c.d + c.f }; })()`;
    assert.equal(await page.run('document.querySelector(".arrow-x")'), null, 'no cross before an arrow is picked');
    const m = await page.run(mid);
    await page.click(m.x, m.y);
    await page.until('document.querySelector(".arrow-x:not(.concluded)")', 'the cross of the picked stated arrow');
    const x = await page.run(at('.arrow-x'));
    await page.click(x.x, x.y);
    await page.until('!document.querySelector("path.arrow[data-subject=Martin][data-object=Donny][data-property=isParentOf]")', 'the arrow taken away');
    assert.ok(!(await stated('Martin', 'isParentOf', 'Donny')), 'the world no longer holds the fact');
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'Martin', property: 'isParentOf', object: 'Donny' }] });
    await page.run('window.board.look()');
    // a concluded fact: its cross is drawn differently and does nothing
    const world = await app.api('GET', '/api/world');
    const c = world.links.find((l) => l.concluded && !l.stated);
    assert.ok(c, 'the world has a concluded link');
    // (a concluded arrow often lies over its stated mirror: take one whose middle is its own)
    const cm = await page.run(`(() => { const c = document.querySelector('svg#board').getScreenCTM(); for (const p of document.querySelectorAll('path.arrow.concluded')) {
      const hit = document.querySelector('path.arrow-hit[data-key="' + p.dataset.subject + '|' + p.dataset.property + '|' + p.dataset.object + '"]'), m = hit.getPointAtLength(hit.getTotalLength() / 2), pt = { x: m.x * c.a + c.e, y: m.y * c.d + c.f };
      if (document.elementFromPoint(pt.x, pt.y) === hit) return pt; } return null; })()`);
    assert.ok(cm, 'a concluded arrow can be pointed at');
    await page.click(cm.x, cm.y);
    await page.until('document.querySelector(".arrow-x.concluded")', 'a cross that says the fact follows from others');
    const before = (await app.api('GET', '/api/world')).totals.CountOfStatedFacts;
    const cx = await page.run(at('.arrow-x.concluded'));
    await page.click(cx.x, cx.y);
    await new Promise((r) => setTimeout(r, 600));
    assert.equal((await app.api('GET', '/api/world')).totals.CountOfStatedFacts, before, 'nothing was taken away');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); }
});

test('a box of the Unknown lane is dragged out of it onto a box and joined to it', { timeout: 180000 }, async () => {
  await app.api('POST', '/api/world/edit', { ops: [{ op: 'join', label: 'Zed' }] });
  const page = await open();
  try {
    const zed = (await app.api('GET', '/api/world')).individuals.find((i) => i.label === 'Zed').id;
    await page.until(`document.querySelector('.box[data-id="${zed}"]')`, 'Zed drawn');
    assert.ok(await page.run(`!!document.querySelector('.lane-title[data-lane="unknown"]')`), 'Zed is in the Unknown lane');
    const from = await page.run(box(zed)), to = await page.run(box('Otto'));
    await page.drag(from.x, from.y, to.x, to.y, { hold: true });
    await page.until('document.querySelector(".box[data-id=Otto]").classList.contains("drop-target")', 'Otto lit');
    await page.click(to.x, to.y);
    await page.until('!document.getElementById("board-menu").hidden', 'the menu');
    const b = await page.run(menuButton(`${zed} is friend of Otto`) );
    assert.ok(b, 'the menu offers the fact');
    await page.click(b.x, b.y);
    await page.until(`document.querySelector('path.arrow[data-subject="${zed}"][data-object="Otto"][data-property="isFriendOf"]')`, 'the arrow');
    assert.ok(await stated(zed, 'isFriendOf', 'Otto'));
  } finally { await page.close(); }
});

test('a box dragged onto the bin leaves the world', { timeout: 180000 }, async () => {
  const page = await open();
  try {
    assert.equal(await page.run('document.getElementById("bin").hidden'), true, 'the bin shows only while dragging');
    const from = await page.run(box('Dax'));
    await page.drag(from.x, from.y, from.x - 40, from.y + 40, { hold: true });
    await page.until('!document.getElementById("bin").hidden', 'the bin shows');
    const bin = await page.run(at('#bin'));
    await page.drag(from.x, from.y, bin.x, bin.y, { hold: true });
    await page.until('document.getElementById("bin").classList.contains("drop-target")', 'the bin lit');
    assert.match(await page.run('document.getElementById("drop-hint").textContent'), /^Let go to take Dax out of the world$/);
    await page.click(bin.x, bin.y);
    await page.until('!document.querySelector(".box[data-id=Dax]")', 'Dax gone from the board');
    assert.ok(!(await app.api('GET', '/api/world')).individuals.some((i) => i.id === 'Dax'), 'Dax left the world');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); }
});
