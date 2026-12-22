// A card is always whole on the visible page (Small Worlds film 10, second cut, owner 2026-12-21: "the pencil still brings up the profile card way off the page, and
// basically we can't see half of it"). The card is placed by placeCard in street/scene/card.js for every visualizer; here the Garage, at the film's size
// (the stop page 1800 x 979, the graph beside it), for every pencil of Ann's Brakes.
// Run: node --test testing/app/card-inside-frame.test.mjs        (port 43475)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function world() {
  const hubPath = path.join(tempDir('card-inside-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'anns-brakes.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([n, data]) => [n, { data }])) });
  return hubPath;
}

test('every pencil of the Garage opens a card that lies whole inside the visible page, at the film\'s size', { timeout: 600000 }, async () => {
  const port = 43475, app = await startApp({ port, env: { RULEBOOK_PATH: world() } });
  const page = await openPage(`http://127.0.0.1:${port}/v2/?stop=Garage`);
  try {
    await page.size(1800, 979);
    const inFrame = (js) => page.run(`(() => { const f = document.getElementById('stop-editor'); const w = f.contentWindow; return (${js})(w, f); })()`);
    await page.until(`(() => { const d = document.getElementById('stop-editor')?.contentDocument; return d && d.defaultView.garage?.plan() && d.querySelector('.pencil'); })()`, 'the garage and its pencils');
    await new Promise((r) => setTimeout(r, 1500));
    const ids = await inFrame(`(w) => [...w.document.querySelectorAll('.pencil')].map((p, i) => i)`);
    assert.ok(ids.length >= 4, `the garage has pencils (${ids.length})`);
    for (const i of ids) {
      const r = await inFrame(`async (w, f) => {
        const p = [...w.document.querySelectorAll('.pencil')][${i}];
        w.document.getElementById('card-pop') && (w.document.getElementById('card-pop').hidden = true);
        p.dispatchEvent(new w.PointerEvent('pointerdown', { bubbles: true, button: 0 }));
        await new Promise((r) => setTimeout(r, 300));
        const c = w.document.getElementById('card-pop').getBoundingClientRect(), fr = f.getBoundingClientRect();
        // the visible page: the frame's own window, clipped by the top window
        const top = { left: Math.max(0, fr.left), top: Math.max(0, fr.top), right: Math.min(innerWidth, fr.right), bottom: Math.min(innerHeight, fr.bottom) };
        return { card: { x: c.x, y: c.y, right: c.right, bottom: c.bottom }, inner: [w.innerWidth, w.innerHeight], visibleInFrame: { right: top.right - fr.left, bottom: top.bottom - fr.top } };
      }`);
      assert.ok(r.card.x >= 0 && r.card.y >= 0, `pencil ${i}: card starts on the page ${JSON.stringify(r)}`);
      assert.ok(r.card.right <= r.visibleInFrame.right + 0.5 && r.card.bottom <= r.visibleInFrame.bottom + 0.5, `pencil ${i}: card ends on the page ${JSON.stringify(r)}`);
    }
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
