// A card is whole on the screen at the film's size (owner, 2026-12-22: "a card is always whole"): the Comet's card in the Family Fair at the stop page's 1800 x 979
// with the view given the whole page lies inside the visible frame AND shows its title and every row without being scrolled (the card scales to the room it has:
// street/scene/card.js `fit`). Until this date it was cut to the frame's height and scrolled inside itself, so its title or its last row was out of sight.
// Run: node --test testing/app/card-fits-whole.test.mjs        (port 43477)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function world() {
  const hubPath = path.join(tempDir('card-fits-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([n, data]) => [n, { data }])) });
  return hubPath;
}

for (const [port, W, H, label] of [[43477, 1800, 979, 'the film\'s size'], [43478, 1400, 640, 'a short window (the card is scaled to the room)']]) test(`the Comet's card is whole at ${label}: inside the frame, title and every row in view`, { timeout: 300000 }, async () => {
  const app = await startApp({ port, env: { RULEBOOK_PATH: world() } });
  const page = await openPage(`http://127.0.0.1:${port}/v2/?stop=Fair`);
  try {
    await page.size(W, H);
    await page.until(`location.href.startsWith('http') && document.readyState === 'complete'`, 'the page');
    await page.run(`localStorage.setItem('worlds.stops.split.Fair', JSON.stringify({ left: null, max: 'left' }))`);
    await page.run(`location.reload()`);
    await page.until(`(() => { const d = document.getElementById('stop-editor')?.contentDocument; return d && d.defaultView.fair?.plan() && d.querySelector('.ride .pencil'); })()`, 'the fair');
    await new Promise((r) => setTimeout(r, 2500));
    const r = await page.run(`(async () => {
      const f = document.getElementById('stop-editor'), w = f.contentWindow;
      w.document.querySelector('.ride[data-ride="Comet"] .pencil').dispatchEvent(new w.PointerEvent('pointerdown', { bubbles: true, button: 0 }));
      const pop = w.document.getElementById('card-pop'), cf = pop.querySelector('iframe');
      for (let k = 0; k < 60; k++) { await new Promise((x) => setTimeout(x, 200)); if (cf.contentDocument?.getElementById('person-pop')?.open) break; }
      await new Promise((x) => setTimeout(x, 1200));
      const c = pop.getBoundingClientRect(), fr = f.getBoundingClientRect();
      const vis = { right: Math.min(innerWidth, fr.right) - fr.left, bottom: Math.min(innerHeight, fr.bottom) - fr.top };
      const d = cf.contentDocument, dlg = d.getElementById('person-pop'), cr = cf.getBoundingClientRect();
      const q = (s) => d.querySelector(s);
      const title = dlg.querySelector('h2, h3, .pop-title, header, .person-name') || dlg.firstElementChild;
      const last = [...dlg.querySelectorAll('*')].filter((e) => e.getBoundingClientRect().height > 0).pop();
      const box = (e) => { const b = e.getBoundingClientRect(); return [Math.round(b.top), Math.round(b.bottom)]; };
      return { card: [Math.round(c.x), Math.round(c.y), Math.round(c.right), Math.round(c.bottom)], vis, frame: [Math.round(cr.top), Math.round(cr.bottom)], dlgScroll: [dlg.scrollHeight, dlg.clientHeight, dlg.scrollTop], docScroll: [d.documentElement.scrollHeight, d.documentElement.clientHeight], title: box(title), last: box(last) };
    })()`);
    assert.ok(r.card[0] >= 0 && r.card[1] >= 0 && r.card[2] <= r.vis.right + 0.5 && r.card[3] <= r.vis.bottom + 0.5, `the card is inside the frame ${JSON.stringify(r)}`);
    assert.ok(r.dlgScroll[0] <= r.dlgScroll[1] + 1 && r.docScroll[0] <= r.docScroll[1] + 1, `nothing of the card is scrolled out of sight ${JSON.stringify(r)}`);
    assert.ok(r.title[0] >= 0, `the title is in view ${JSON.stringify(r)}`);
    assert.ok(r.last[1] <= r.docScroll[1] + 1, `the last row is in view ${JSON.stringify(r)}`);
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
