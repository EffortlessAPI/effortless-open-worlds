// A card opens where it covers least of the scene (Small Worlds films, 2026-12-21: Rosa's card opened to the right of her and covered Bay 1 and Bay 2, the very
// things it says something about). One place decides it, placeCard in street/scene/card.js, for every visualizer's card.
// Run: node --test testing/app/card-covers-least.test.mjs        (port 43442)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function garage() {
  const hubPath = path.join(tempDir('card-covers-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'rosas-garage.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([n, data]) => [n, { data }])) });
  return hubPath;
}
const meets = (a, b) => a.x < b.right && a.right > b.x && a.y < b.bottom && a.bottom > b.y;

test('Rosa\'s card covers neither Bay 1 nor Bay 2, nor Rosa', { timeout: 300000 }, async () => {
  const port = 43442, app = await startApp({ port, env: { RULEBOOK_PATH: garage() } });
  const page = await openPage(`http://127.0.0.1:${port}/v2/garage/`);
  try {
    await page.size(1500, 816);
    await page.until('window.garage?.plan() && document.querySelector(".person[data-person=Rosa] .pencil")', 'Rosa and her pencil');
    await new Promise((r) => setTimeout(r, 1500));
    await page.run(`document.querySelector('.person[data-person=Rosa] .pencil').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, button: 0 }))`);
    await page.until(`document.getElementById('card-pop') && !document.getElementById('card-pop').hidden`, 'the card');
    const r = await page.run(`(() => { const box = (el) => { const b = el.getBoundingClientRect(); return { x: b.x, y: b.y, right: b.right, bottom: b.bottom }; };
      return { card: box(document.getElementById('card-pop')), rosa: box(document.querySelector('.person[data-person=Rosa]')), bays: [...document.querySelectorAll('[data-bay]')].map((b) => [b.dataset.bay, box(b)]) }; })()`);
    assert.ok(r.bays.length >= 2, 'the garage has its bays');
    for (const [id, b] of r.bays) assert.ok(!meets(r.card, b), `the card ${JSON.stringify(r.card)} covers ${id} ${JSON.stringify(b)}`);
    assert.ok(!meets(r.card, r.rosa), 'and not Rosa herself');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
