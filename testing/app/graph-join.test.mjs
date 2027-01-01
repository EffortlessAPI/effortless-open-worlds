// The graph beside a stop has three buttons (owner, 2026-12-13): Clear graph (her page's own button: every fact off), Everyone leaves the world, and Move to the world, which
// opens the list of the portraits nobody wears yet (big, and not there until it is asked for); one click on a portrait adds a new individual wearing it. The
// portraits are rows of the rulebook's Portraits table, and the person is somebody new in the world, stated as the facts they are.
//
// Changed 2027-01-01: the + and an arrow dropped on empty canvas open Add a thing (add-thing.js; add-a-thing.test.mjs plays it through) in place of the grid of
// spare portraits. What is still held here: one of this world's pictures picked is worn by the newcomer, the newcomer is linked from where the
// arrow was drawn, the dialog lies inside the frame, and Everyone leaves the world asks first. What is different: a newcomer is named by the reader, and the
// link is said in the same Save, so no menu follows. And the same day (owner: "it should only show the ACTUAL people in the world ... there are like 25 'in
// this world' but there is currently only 1 actual 'thing'"): the pictures offered as this world's are the ones somebody in it wears, never the spare portraits.
//
// Run: node --test testing/app/graph-join.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { worldOf, holds, CARD, showCard } from './world.mjs';

const PORT = 43392;
const visible = (selector) => `(() => { const e = document.querySelector('${selector}'); if (!e) return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; })()`;
const centre = (selector) => `(() => { const r = document.querySelector('${selector}').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()`;

// The dialog is filled: a portrait of this world's own picked, a name typed.
const fill = (portrait, name) => `(() => { const d = document.getElementById('add-thing'); d.querySelector('[data-portrait-pick="${portrait}"]').click(); const n = d.querySelector('[data-at="name"]'); n.value = ${JSON.stringify(name)}; n.dispatchEvent(new Event('input', { bubbles: true })); return true; })()`;
const OFFERED = `[...document.querySelectorAll('#add-thing [data-portrait-pick]')].map((b) => b.dataset.portraitPick)`;

// An arrow drawn from somebody's ring and dropped on the empty canvas offers somebody new (owner, 2026-12-13), and they are linked from where it was drawn.
test('an arrow dropped on the empty canvas opens Add a thing (not the whole world), and the newcomer is linked from where it was drawn', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 1 });
  const page = await openPage(`http://127.0.0.1:${PORT + 1}/graph.html?frame=graph&backend=typescript`);
  try {
    await page.size(1300, 1100);
    await page.until(`document.querySelector('#graph [data-node="Martin"]')`, 'the graph');
    const view = await worldOf(app);
    const worn = new Set(view.individuals.map((r) => r.portrait).filter(Boolean));
    const unworn = view.portraits.filter((r) => !worn.has(r.PortraitId)).sort((a, b) => a.SortOrder - b.SortOrder).map((r) => r.PortraitId);
    const first = [...worn][0], name = 'Somebody Else';
    const [rx, ry] = await page.run(`(() => { const r = document.querySelector('#graph [data-link-from="Martin"]').getBoundingClientRect(); return [r.left + 1, r.top + r.height / 2]; })()`);
    const [tx, ty] = await page.run(`(() => { const r = document.getElementById('graph').getBoundingClientRect(); return [r.right - 30, r.top + 30]; })()`);
    assert.equal(await page.run(`document.elementFromPoint(${tx}, ${ty}).closest('[data-node]')`), null, 'the place it is dropped on is empty canvas');
    await page.drag(rx, ry, tx, ty);
    await page.until(`document.getElementById('add-thing')?.open`, 'the dialog');
    const offered = await page.run(OFFERED);
    assert.ok(unworn.length > 0, 'the world has portraits nobody wears');
    assert.deepEqual(offered.filter(Boolean).sort(), [...worn].sort(), 'the pictures worn in the world are offered, and no portrait nobody wears');
    const box = await page.run(`(() => { const r = document.getElementById('add-thing').getBoundingClientRect(); return [r.left, r.right, window.innerWidth]; })()`);
    assert.ok(box[0] >= 0 && box[1] <= box[2] + 1, `the dialog lies inside the frame (left ${box[0]}, right ${box[1]}, frame ${box[2]})`);
    await page.run(fill(first, name));
    assert.match(await page.run(`document.querySelector('#add-thing .at-sentence').textContent`), new RegExp(`Martin.*${name}`, 's'), 'the sentence names them both');
    await page.run(`(() => { const k = document.querySelector('#add-thing [data-at="kind"]'); k.value = 'isFriendOf'; k.dispatchEvent(new Event('change', { bubbles: true })); document.querySelector('#add-thing [data-at-save]').click(); return true; })()`);
    await page.until(`[...document.querySelectorAll('#graph [data-node]')].some((n) => n.textContent.includes(${JSON.stringify(name)}))`, `${name} joins`);
    const after = await worldOf(app), them = after.individuals.find((r) => r.label === name);
    assert.equal(them.portrait, first, 'wearing the portrait');
    assert.ok(holds(after, 'Martin', 'isFriendOf', them.id), 'and linked from Martin, where the arrow was drawn');
    await page.until(`!document.getElementById('add-thing')`, 'the dialog goes: it was for this one person');
  } finally { await page.close(); app.stop(); }
});

// The plus on the graph's bar (owner, 2026-12-13: "a plus in the top right corner that JUST brings up the list of remaining portraits to add someone to the canvas").
test('the plus on the graph bar offers the pictures worn in the world, and adds somebody wearing the one picked', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 4 });
  const page = await openPage(`http://127.0.0.1:${PORT + 4}/graph.html?frame=graph&backend=typescript`);
  try {
    await page.size(1300, 1000);
    await page.until(`document.querySelector('#graph [data-node="Martin"]') && document.getElementById('join-open')`, 'the graph and its plus');
    const view = await worldOf(app);
    const worn = new Set(view.individuals.map((r) => r.portrait).filter(Boolean));
    const unworn = view.portraits.filter((r) => !worn.has(r.PortraitId)).sort((a, b) => a.SortOrder - b.SortOrder).map((r) => r.PortraitId);
    assert.equal(await page.run(`!!document.getElementById('add-thing')`), false, 'closed until asked for');
    assert.equal(await page.run(`document.querySelector('#graph-bar').lastElementChild.dataset.pop`), 'help');
    await page.run(`document.getElementById('join-open').click()`);
    await page.until(`document.getElementById('add-thing')?.open`, 'the dialog');
    // (the chooser is the card's: the pictures worn in this world, for two may look alike)
    const offered = await page.run(OFFERED);
    assert.ok(unworn.length > 0, 'the world has portraits nobody wears');
    assert.deepEqual(offered.filter(Boolean).sort(), [...worn].sort(), 'the pictures worn in the world are offered, and no portrait nobody wears');
    const first = [...worn][0], name = 'Somebody New';
    await page.run(fill(first, name));
    await page.run(`document.querySelector('#add-thing [data-at-save]').click()`);
    await page.until(`[...document.querySelectorAll('#graph [data-node]')].some((n) => n.textContent.includes('${name}')) && !document.getElementById('add-thing')`, 'added, and the dialog goes');
    assert.equal((await worldOf(app)).individuals.find((r) => r.label === name)?.portrait, first);
  } finally { await page.close(); app.stop(); }
});

// An edge drawn with the right button (owner, 2026-12-13: "When right clicking to add a new edge, when dropping it does not immediately show the menu ...
// not until at least 1 mouse move after that"): the browser asks the page for its own context menu as soon as the right button goes down, and a page that
// leaves it alone gets the browser's menu, which takes the mouse until it is dismissed, so the menu of the link to be made was not seen until the mouse moved.
// The graph's own pointer is the page's: the browser's menu is never wanted over it.
test('an edge drawn with the right button leaves the browser\'s own menu out of it, and its menu is there at the drop', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 2 });
  const page = await openPage(`http://127.0.0.1:${PORT + 2}/graph.html?frame=graph&backend=typescript`);
  try {
    await page.size(1300, 1100);
    await page.until(`document.querySelector('#graph [data-node="Martin"]')`, 'the graph');
    await page.run(`window.__contextmenu = []; document.addEventListener('contextmenu', (e) => window.__contextmenu.push(e.defaultPrevented)); true`);
    const [rx, ry] = await page.run(`(() => { const r = document.querySelector('#graph [data-link-from="Martin"]').getBoundingClientRect(); return [r.left + 1, r.top + r.height / 2]; })()`);
    const [tx, ty] = await page.run(`(() => { const r = document.querySelector('#graph [data-node="Otto"]').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()`);
    await page.drag(rx, ry, tx, ty, { button: 'right' });
    assert.equal(await page.run(visible('#link-menu')), true, 'the menu of the link is there when the button is let go');
    const asked = await page.run('window.__contextmenu');
    assert.ok(asked.length > 0 && asked.every(Boolean), `the browser's own menu was asked for (${asked.length} time(s)) and every time refused (${JSON.stringify(asked)})`);
  } finally { await page.close(); app.stop(); }
});

// The object of a fact stated on a card (owner, 2026-12-13: "the dropdown when setting an object should assume that it is an individual if it matches one of
// the named portraits in the rulebook"): the suggestions offer the portraits nobody wears, and a name that is one of them is that individual, wearing it.
test('a name typed as the object of a fact that is a portrait nobody wears is that individual, wearing the portrait', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 3 });
  const page = await openPage(`http://127.0.0.1:${PORT + 3}${CARD}`);
  try {
    await page.size(1300, 1100);
    await showCard(page, 'Martin');
    await page.until(`document.querySelector('.person[data-id="Martin"] form[data-add]')`, 'Martin\'s card');
    const view = await worldOf(app);
    const worn = new Set(view.individuals.map((r) => r.portrait).filter(Boolean));
    const waiting = view.portraits.filter((r) => !worn.has(r.PortraitId)).map((r) => r.PortraitId.replace(/([a-z0-9])([A-Z])/g, '$1 $2'));
    assert.ok(waiting.includes('Greg'), 'the seed has a portrait nobody wears: Greg');
    const offered = await page.run(`[...document.querySelectorAll('#names option')].map((o) => o.value)`);
    for (const w of waiting) assert.ok(offered.includes(w), `${w} is offered as an object`);
    await page.run(`(() => { const f = document.querySelector('.person[data-id="Martin"] form[data-add]'); f.querySelector('select').value = 'isFriendOf'; f.querySelector('input[type="text"]').value = 'greg'; f.requestSubmit(); return true; })()`);
    await page.until(`document.querySelector('#graph [data-node="Greg"]') || document.querySelector('.person[data-id="Martin"] [data-unstate*="Greg"]')`, 'Greg is in the world');
    const after = await worldOf(app);
    const greg = after.individuals.find((r) => r.label === 'Greg');
    assert.ok(greg, 'Greg is an individual of the world');
    assert.equal(greg.portrait, 'Greg', 'wearing his portrait');
    assert.ok(holds(after, 'Martin', 'isFriendOf', greg.id), 'and Martin is his friend');
  } finally { await page.close(); app.stop(); }
});

// Everyone leaves the world, from what the plus opens (owner, 2026-12-15: "This popup should have a link to make everyone leave the world (and should confirm that action
// before completing it)"): the first click only asks, Cancel leaves the world as it was, and Yes takes everybody out.
test('what the plus opens ends with Everyone leaves the world, which asks first and only Yes empties the world', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 5 });
  const page = await openPage(`http://127.0.0.1:${PORT + 5}/graph.html?frame=graph&backend=typescript`);
  const people = async () => (await worldOf(app)).individuals.length;
  try {
    await page.size(1300, 1000);
    await page.until(`document.querySelector('#graph [data-node="Martin"]') && document.getElementById('join-open')`, 'the graph and its plus');
    const before = await people();
    assert.ok(before > 0);
    await page.run(`document.getElementById('join-open').click()`);
    await page.until(`document.getElementById('add-thing')?.open && document.getElementById('join-leave-all')`, 'the dialog, with Everyone leaves the world at its foot');
    await page.run(`document.getElementById('join-leave-all').click()`);
    await page.until(`document.getElementById('join-leave-yes') && document.getElementById('join-leave-no')`, 'it asks first');
    assert.equal(await page.run(`document.getElementById('add-thing').open`), true, 'the dialog stays open while it asks');
    assert.equal(await people(), before, 'asking takes nobody out');
    await page.run(`document.getElementById('join-leave-no').click()`);
    await page.until(`document.getElementById('join-leave-all') && !document.getElementById('join-leave-yes')`, 'Cancel goes back to the link');
    assert.equal(await people(), before, 'Cancel takes nobody out');
    await page.run(`document.getElementById('join-leave-all').click()`);
    await page.until(`document.getElementById('join-leave-yes')`, 'asked again');
    await page.run(`document.getElementById('join-leave-yes').click()`);
    const until = Date.now() + 15000;
    while (await people() && Date.now() < until) await new Promise((r) => setTimeout(r, 200));
    assert.equal(await people(), 0, 'Yes takes everybody out of the world');
    await page.until(`!document.getElementById('add-thing')`, 'and the dialog goes');
  } finally { await page.close(); app.stop(); }
});

// ... and from the settings (the gear's list too; owner, 2026-12-18: "Everyone should be able to leave the world from the settings page as well as the add people
// pop up"): the same ask, the same Cancel, the same Yes.
test('the settings\' list ends with Everyone leaves the world as well, which asks first and only Yes empties the world', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 6 });
  const page = await openPage(`http://127.0.0.1:${PORT + 6}/graph.html?frame=graph&backend=typescript`);
  const people = async () => (await worldOf(app)).individuals.length;
  try {
    await page.size(1300, 1000);
    await page.until(`document.querySelector('#graph [data-node="Martin"]') && document.getElementById('props-open')`, 'the graph and its gear');
    const before = await people();
    assert.ok(before > 0);
    await page.run(`document.getElementById('props-open').click()`);
    await page.until(`!document.getElementById('props-pop').hidden && document.getElementById('props-leave-all')`, 'the settings, with Everyone leaves the world at the foot');
    await page.run(`document.getElementById('props-leave-all').click()`);
    await page.until(`document.getElementById('props-leave-yes') && document.getElementById('props-leave-no')`, 'it asks first');
    assert.equal(await page.run(`document.getElementById('props-pop').hidden`), false, 'the settings stay open while it asks');
    assert.equal(await people(), before, 'asking takes nobody out');
    await page.run(`document.getElementById('props-leave-no').click()`);
    await page.until(`document.getElementById('props-leave-all') && !document.getElementById('props-leave-yes')`, 'Cancel goes back to the link');
    assert.equal(await people(), before, 'Cancel takes nobody out');
    await page.run(`document.getElementById('props-leave-all').click()`);
    await page.until(`document.getElementById('props-leave-yes')`, 'asked again');
    await page.run(`document.getElementById('props-leave-yes').click()`);
    const until = Date.now() + 15000;
    while (await people() && Date.now() < until) await new Promise((r) => setTimeout(r, 200));
    assert.equal(await people(), 0, 'Yes takes everybody out of the world');
    await page.until(`!document.getElementById('props-leave-all')`, 'and with nobody in the world there is nobody to send away');
  } finally { await page.close(); app.stop(); }
});
