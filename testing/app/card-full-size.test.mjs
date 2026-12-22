// A card is drawn at full size whenever it fits, and scaled down only as much as it must be (film rehearsal, 2026-12-22: Ivy's card in the Family Fair at 1920 x 1080
// stood drawn at half size with its lower half empty). Cause: `fit` in street/scene/card.js measured the card's dialog `scrollHeight`, and the dialog fills its frame
// (height 100%), so once the frame was scaled up to 1/s tall the dialog's own height was the floor of the measure and every tick took the scale a little lower, to the
// 0.5 stop. It now measures the content (the dialog's children), which does not depend on the scale.
// Run: node --test testing/app/card-full-size.test.mjs        (port 43479)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function world() {
  const hubPath = path.join(tempDir('card-full-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'testing', 'fixtures', 'timed-rides.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([n, data]) => [n, { data }])) });
  return hubPath;
}

for (const [port, W, H, label, rides] of [[43479, 1920, 1080, 'at 1920 x 1080 (riding)', true], [43484, 1920, 1080, 'at 1920 x 1080 (queuing: it fits whole at full size)', false], [43482, 1400, 640, 'in a short window (1400 x 640)', true]]) test(`Ivy's card in the Family Fair ${label} is drawn at the scale it needs and no smaller, and is whole`, { timeout: 300000 }, async () => {
  const app = await startApp({ port, env: { RULEBOOK_PATH: world() } });
  if (rides) await app.api('POST', '/api/facts', { subject: 'Ivy', property: 'isRiding', object: 'The Comet' });      // (Ivy rides the Comet: her card has the most rows)
  const page = await openPage(`http://127.0.0.1:${port}/?stop=Fair`);
  try {
    const open = async (W, H) => {
      await page.size(W, H);
      await page.until(`location.href.startsWith('http') && document.readyState === 'complete'`, 'the page');
      await page.run(`localStorage.setItem('worlds.stops.split.Fair', JSON.stringify({ left: null, max: 'left' }))`);
      await page.run(`location.reload()`);
      await page.until(`(() => { const d = document.getElementById('stop-editor')?.contentDocument; return d && d.defaultView.fair?.plan() && d.querySelector('.ride .pencil'); })()`, 'the fair');
      await new Promise((r) => setTimeout(r, 2000));
      return page.run(`(async () => {
        const f = document.getElementById('stop-editor'), w = f.contentWindow;
        w.card.show('Ivy', w.document.querySelector('.ride[data-ride="Comet"] .pencil'));
        const pop = w.document.getElementById('card-pop'), cf = pop.querySelector('iframe');
        for (let k = 0; k < 60; k++) { await new Promise((x) => setTimeout(x, 200)); if (cf.contentDocument?.getElementById('person-pop')?.open) break; }
        await new Promise((x) => setTimeout(x, 3000));       // (many ticks of the card's fit: a scale that ratchets down shows here)
        const d = cf.contentDocument, dlg = d.getElementById('person-pop');
        const kids = [...dlg.children].filter((e) => e.getBoundingClientRect().height > 0);
        const content = Math.ceil(Math.max(...kids.map((e) => e.getBoundingClientRect().bottom)) - dlg.getBoundingClientRect().top + dlg.scrollTop);
        const fr = f.getBoundingClientRect();
        const visible = Math.min(innerHeight, fr.bottom) - Math.max(0, fr.top);
        return { scale: Number(cf.dataset.scale || 1), content, room: visible - 16, grip: 22, whole: dlg.scrollHeight <= dlg.clientHeight + 1, rows: dlg.querySelectorAll('.person .fact, .person li, .person label').length, transform: w.getComputedStyle(cf).transform };
      })()`);
    };
    const big = await open(W, H);
    const need = Math.min(1, (big.room - big.grip - 2) / (big.content + 2));
    console.log(label, JSON.stringify(big), need);
    assert.ok(big.content > 400, `Ivy's card has many rows ${JSON.stringify(big)}`);
    assert.ok(Math.abs(big.scale - need) < 0.03, `the card is drawn at the scale it needs (${need.toFixed(3)}), not smaller ${JSON.stringify(big)}`);
    if (!rides) assert.equal(big.scale, 1, `it fits: drawn at its own size ${JSON.stringify(big)}`);
    if (H >= 1000) assert.ok(big.scale >= 0.9, `at 1920 x 1080 the card is at (nearly) full size ${JSON.stringify(big)}`);
    else assert.ok(need < 1, `the short window really is too short for the card ${JSON.stringify(big)}`);
    assert.ok(big.whole, `the card is whole ${JSON.stringify(big)}`);
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
