// A pencil is its own size at every moment, and a drop opens no card (2027-01-01, met filming: after a drop near the height board a pencil as large as a rider's ring flashed
// for half a second, and a drop right beside the board opened the card of whoever was being measured). The ring over a rider set the radius of every circle in it, the
// pencil's too (street/scene/countdown.js); and a pencil that came up under the pointer as it let go took the drag for pointing at it (street/scene/pencil.js). Pointed at
// or pressed, it opens its card as before.
// Run: node --test testing/app/fair-pencil-keeps-its-size.test.mjs        (port 45130)
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fairByHand } from './fair-by-hand.mjs';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const centre = (page, sel) => page.run(`(() => { const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
const PENCIL = '.countdown[data-countdown="Nora"] .pencil';
const open = (page) => page.run(`(() => { const c = document.getElementById('card-pop'); return !!c && !c.hidden; })()`);

test('let go right beside whoever is being measured: no card opens, and no pencil is ever larger than a pencil; pointed at, it opens the card', { timeout: 10 * 60 * 1000 }, async () => {
  const fair = await fairByHand(45130, {}), { page } = fair, wrong = [];
  try {
    // Nora stands at the board, being measured; the clock is stopped, so she stays there.
    await page.run(`window.fair.moveTo('Nora', { ride: 'Ferry' })`);
    await page.until(`window.fair.plan().people.find((p) => p.id === 'Nora').where === 'check' && document.querySelector('${PENCIL}')`, 'Nora at the height board, her ring with its pencil');
    await page.run(`(() => { window.__most = 0; const tick = () => { for (const c of document.querySelectorAll('#fair .scene-pencil circle')) { const r = c.getBoundingClientRect(), k = document.getElementById('fair').getScreenCTM().a; window.__most = Math.max(window.__most, r.width / k / 2); } requestAnimationFrame(tick); }; tick(); })()`);
    for (const [dx, dy] of [[0, 0], [5, 3], [-5, 4]]) {
      const from = await centre(page, '.person[data-person="Max"] .ring'), to = await centre(page, PENCIL);
      // (Max is let go on the pencil of whoever is measured, with the quick last move a hand makes, and the hand shakes a little after)
      await page.drag(...from, to[0] + dx, to[1] + dy, { steps: 6 });
      await page.hover(to[0] + dx + 1, to[1] + dy); await page.hover(to[0] + dx, to[1] + dy + 1);
      await wait(900);
      if (dx === 0 && process.env.SHOTS_DIR) await page.shot(path.join(process.env.SHOTS_DIR, 'pencil-after-a-drop.png'), { width: 1400, height: 1000 });
      if (await open(page)) wrong.push(`a drop ${dx}, ${dy} from the pencil opened a card`);
      await page.hover(5, 5);
      await page.run(`window.fair.moveTo('Max', { green: true })`);
      await page.until(`window.fair.plan().people.find((p) => p.id === 'Max').where === 'green'`, 'Max on the green again');
      await wait(300);
    }
    const most = await page.run('window.__most');
    if (most > 12) wrong.push(`a pencil was drawn with a radius of ${most.toFixed(1)}, where a pencil's is 10`);
    assert.deepEqual(wrong, []);
    // and pointed at, a pencil still opens its card
    const nora = await centre(page, '.person[data-person="Nora"] .ring'), pen = await centre(page, PENCIL);
    await page.hover(...nora); await wait(300);
    for (let k = 1; k <= 8; k++) await page.hover(nora[0] + ((pen[0] - nora[0]) * k) / 8, nora[1] + ((pen[1] - nora[1]) * k) / 8);
    await page.until(`(() => { const c = document.getElementById('card-pop'); return !!c && !c.hidden; })()`, "the card of Nora's turn, its pencil pointed at");
    assert.deepEqual((await page.errors()).filter((e) => !/favicon/.test(e)), []);
  } finally { await fair.stop(); }
});
