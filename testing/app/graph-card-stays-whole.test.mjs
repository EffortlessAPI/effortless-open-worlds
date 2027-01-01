// Owner, 2027-01-01, of a card in the graph beside a view whose picture fold ran off the foot of the frame: "The Graph editor popup cards often scroll off the
// bottom of the page. Let's make those movable and resizable. It should remember the size with a max width/height. Ultimately - it can never get clipped, but
// on a lot of screens it will be helpful to be able to make it bigger." The card was placed once, when it opened, and grew downwards afterwards. Now it is kept
// whole inside the window whenever its size or the window's changes, it is moved by its head and resized by its corner, and the size it was given is kept for
// the next card, never larger than the window has room for.
// Run: node --test testing/app/graph-card-stays-whole.test.mjs        (port 44938)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 44938;
const POP = `document.getElementById('person-pop')`;
const BOX = `(() => { const r = ${POP}.getBoundingClientRect(); return { left: Math.round(r.left), top: Math.round(r.top), right: Math.round(r.right), bottom: Math.round(r.bottom), w: Math.round(r.width), h: Math.round(r.height), W: innerWidth, H: innerHeight }; })()`;
const whole = (b) => b.left >= 0 && b.top >= 0 && b.right <= b.W && b.bottom <= b.H;
const open = async (page, who) => {
  await page.until(`document.querySelector('#graph [data-edit-person="${who}"]')`, `${who} in the graph`);
  await page.run(`(() => { document.querySelector('#graph [data-edit-person="${who}"]').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true })); return 1; })()`);
  await page.until(`${POP}?.open && !!${POP}.querySelector('.person[data-id="${who}"]')`, `${who}'s card`);
};
const settle = () => new Promise((r) => setTimeout(r, 400));

test('a card in the graph is whole in the window when it grows, is moved by its head, resized by its corner, and keeps the size it was given', { timeout: 300000 }, async () => {
  const app = await startApp({ port: PORT, engine: 'typescript' });
  const page = await openPage(`http://127.0.0.1:${PORT}/graph.html?frame=graph&backend=typescript`);
  try {
    await page.size(900, 640);
    // somebody low in the graph: the card opens beside them
    const who = await page.until(`(() => { const all = [...document.querySelectorAll('#graph [data-edit-person]')]; if (!all.length) return null; return all.sort((a, b) => b.getBoundingClientRect().top - a.getBoundingClientRect().top)[0].dataset.editPerson; })()`, 'the graph');
    await open(page, who);
    assert.ok(whole(await page.run(BOX)), 'whole when it opens');
    // it grows: the picture fold, with the library in it
    await page.run(`(() => { ${POP}.querySelector('details[data-chip$="|portrait"] > summary').click(); return 1; })()`);
    await page.until(`!!${POP}.querySelector('input[data-pp-search]')`, 'the chooser');
    await settle();
    let b = await page.run(BOX);
    assert.ok(whole(b), `whole after it grew (${JSON.stringify(b)})`);
    // moved by its head, and never out of the window
    const grip = await page.run(`(() => { const r = ${POP}.querySelector('.pop-grip').getBoundingClientRect(); return [r.left + 60, r.top + 6]; })()`);
    await page.drag(grip[0], grip[1], grip[0] - 120, grip[1] + 30, { steps: 6 });
    await settle();
    const moved = await page.run(BOX);
    assert.ok(Math.abs(moved.left - (b.left - 120)) <= 4 || moved.left === 8, `moved with the pointer (${b.left} -> ${moved.left})`);
    assert.ok(whole(moved));
    const grip2 = await page.run(`(() => { const r = ${POP}.querySelector('.pop-grip').getBoundingClientRect(); return [r.left + 60, r.top + 6]; })()`);
    await page.drag(grip2[0], grip2[1], 2000, 2000, { steps: 6 });
    await settle();
    assert.ok(whole(await page.run(BOX)), 'dragged past the corner, it stops at the window\'s edge');
    // resized by its corner: made wider, and the next card is as wide; the size is never more than the window has room for
    await page.run(`(() => { const p = ${POP}; p.style.left = '20px'; p.style.top = '20px'; return 1; })()`);
    await settle();
    b = await page.run(BOX);
    await page.drag(b.right - 5, b.bottom - 5, b.right + 175, b.bottom - 105, { steps: 8 });
    await settle();
    const sized = await page.run(BOX);
    assert.ok(sized.w >= b.w + 150 && sized.h <= b.h - 80, `the corner sizes it (${b.w}x${b.h} -> ${sized.w}x${sized.h})`);
    await page.run(`(() => { ${POP}.close(); return 1; })()`);
    await open(page, who);
    await settle();
    const again = await page.run(BOX);
    assert.deepEqual([again.w, again.h], [sized.w, sized.h], 'the next card has the size this one was given');
    await page.reload();
    await open(page, who);
    await settle();
    assert.equal((await page.run(BOX)).w, sized.w, 'and so does one after the page is loaded again');
    await page.size(420, 380);
    await settle();
    b = await page.run(BOX);
    assert.ok(whole(b) && b.w <= 420 - 16 && b.h <= 380 - 16, `in a smaller window it is no larger than the window has room for (${JSON.stringify(b)})`);
    assert.deepEqual((await page.errors()).filter((e) => !/favicon/.test(e)), []);
  } finally { await page.close(); app.stop(); }
});
