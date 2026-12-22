// A card is whole inside the visible frame wherever its person stands (Hugo at the foot of the Family Tree, the Lindens' left edge), and it is draggable by its
// grip: it follows the pointer, stays inside the frame, stays where it is put through a redraw, `card.moveTo` and `card.show(id, el, { at })` place it for a
// film, and a new card opens at its auto place again (owner, 2026-12-22, Platform film: "The cards are still getting cut off ... they should be draggable").
// Run: node --test testing/app/card-draggable.test.mjs        (port 43476)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { keepInside } from '../../app/public/v2/street/scene/card.js';
import { openPage } from './browser.mjs';

function world() {
  const hubPath = path.join(tempDir('card-drag-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'linden-family.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([n, data]) => [n, { data }])) });
  return hubPath;
}

test('keepInside holds a card whole at every edge', () => {
  const box = { x0: 0, y0: 0, x1: 900, y1: 700 };
  assert.deepEqual(keepInside(-50, -50, 360, 540, box), { x: 8, y: 8 });
  assert.deepEqual(keepInside(2000, 2000, 360, 540, box), { x: 900 - 360 - 8, y: 700 - 540 - 8 });
  assert.deepEqual(keepInside(100, 50, 360, 540, box), { x: 100, y: 50 });
});

test('the Family Tree: every pencil opens a whole card; a card is dragged by its grip, stays put, and is placed by a film', { timeout: 600000 }, async () => {
  const port = 43476, app = await startApp({ port, env: { RULEBOOK_PATH: world() } });
  const page = await openPage(`http://127.0.0.1:${port}/v2/?stop=FamilyTree`);
  try {
    await page.size(1800, 979);
    const inFrame = (js) => page.run(`(() => { const f = document.getElementById('stop-editor'); const w = f.contentWindow; return (${js})(w, f); })()`);
    await page.until(`(() => { const d = document.getElementById('stop-editor')?.contentDocument; return d && d.defaultView.familyTree?.plan() && d.querySelector('.pencil'); })()`, 'the tree and its pencils');
    await new Promise((r) => setTimeout(r, 2000));
    const count = await inFrame(`(w) => w.document.querySelectorAll('.pencil').length`);
    assert.ok(count >= 9, `the tree has its pencils (${count})`);
    const box = `(w, f) => { const c = w.document.getElementById('card-pop').getBoundingClientRect(), fr = f.getBoundingClientRect();
      return { x: c.x, y: c.y, right: c.right, bottom: c.bottom, vr: Math.min(innerWidth, fr.right) - fr.left, vb: Math.min(innerHeight, fr.bottom) - fr.top, fx: fr.left, fy: fr.top }; }`;
    for (let i = 0; i < count; i++) {
      const r = await inFrame(`async (w, f) => {
        const p = [...w.document.querySelectorAll('.pencil')][${i}];
        w.document.getElementById('card-pop') && (w.document.getElementById('card-pop').hidden = true);
        p.dispatchEvent(new w.PointerEvent('pointerdown', { bubbles: true, button: 0 }));
        await new Promise((r) => setTimeout(r, 300));
        return (${box})(w, f); }`);
      assert.ok(r.x >= 0 && r.y >= 0 && r.right <= r.vr + 0.5 && r.bottom <= r.vb + 0.5, `pencil ${i}: card whole ${JSON.stringify(r)}`);
    }
    // The last card is open: drag it by its grip.
    await new Promise((r) => setTimeout(r, 1200));      // (the card is as tall as what it shows, which it has once its page has drawn: street/scene/card.js `fit`)
    const g = await inFrame(`(w, f) => { const r = w.document.querySelector('#card-pop .card-grip').getBoundingClientRect(), fr = f.getBoundingClientRect(); return { x: fr.left + r.x + r.width / 2, y: fr.top + r.y + r.height / 2 }; }`);
    const before = await inFrame(box);
    await page.drag(g.x, g.y, g.x - 300, g.y - 30);
    const after = await inFrame(box);
    assert.ok(Math.abs(after.x - Math.max(8, before.x - 300)) <= 2 && Math.abs(after.y - Math.max(8, before.y - 30)) <= 2, `follows the pointer ${JSON.stringify([before, after])}`);
    // Dragged far out of the frame: kept whole inside it.
    const g2 = await inFrame(`(w, f) => { const r = w.document.querySelector('#card-pop .card-grip').getBoundingClientRect(), fr = f.getBoundingClientRect(); return { x: fr.left + r.x + r.width / 2, y: fr.top + r.y + r.height / 2 }; }`);
    await page.drag(g2.x, g2.y, -400, -400);
    const corner = await inFrame(box);
    assert.ok(corner.x >= 7.5 && corner.y >= 7.5, `held inside at the top left ${JSON.stringify(corner)}`);
    // It stays where it was put through a redraw, and the same pencil pressed again does not take it back.
    await inFrame(`(w) => w.card.lookAgain()`);
    await new Promise((r) => setTimeout(r, 800));
    const still = await inFrame(box);
    assert.equal(Math.round(still.x), Math.round(corner.x)); assert.equal(Math.round(still.y), Math.round(corner.y));
    // A film places it.
    assert.equal(await inFrame(`(w) => w.card.moveTo(500, 120)`), true);
    const moved = await inFrame(box);
    assert.equal(Math.round(moved.x), 500); assert.equal(Math.round(moved.y), 120);
    await inFrame(`(w) => w.card.moveTo(-99999, 99999)`);
    const clamped = await inFrame(box);
    assert.ok(clamped.x >= 7.5 && clamped.bottom <= clamped.vb + 0.5, `moveTo stays inside ${JSON.stringify(clamped)}`);
    // A side of the frame, by a story's choice.
    const side = await inFrame(`async (w) => { const p = [...w.document.querySelectorAll('.pencil')][0]; w.card.show('Hugo', p, { at: 'left' }); await new Promise((r) => setTimeout(r, 200)); return 1; }`);
    const left = await inFrame(box);
    assert.ok(left.x <= 9 && left.right <= left.vr, `at left ${JSON.stringify(left)}`);
    await inFrame(`async (w) => { const p = [...w.document.querySelectorAll('.pencil')][0]; w.card.show('Hugo', p, { at: 'right' }); await new Promise((r) => setTimeout(r, 200)); }`);
    const right = await inFrame(box);
    assert.ok(right.right <= right.vr + 0.5 && right.right >= right.vr - 9, `at right ${JSON.stringify(right)}`);
    // Closed and opened again for another: its auto place, not where the last was put.
    await inFrame(`(w) => w.card.hide()`);
    const auto = await inFrame(`async (w, f) => { const p = [...w.document.querySelectorAll('.pencil')][3]; p.dispatchEvent(new w.PointerEvent('pointerdown', { bubbles: true, button: 0 })); await new Promise((r) => setTimeout(r, 300)); return (${box})(w, f); }`);
    assert.ok(Math.round(auto.x) !== Math.round(right.x) || Math.round(auto.y) !== Math.round(right.y), 'a new card opens at its auto place, not where the last was put');
    assert.ok(auto.right <= auto.vr + 0.5);
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
