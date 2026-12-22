// "Rode The Comet ✓" is a moment over a rider who has JUST ridden something. Switching a kind of thing the Fair needs (Ride) or the Subclass rule out and
// back in made the page lose the rides for a look and find them again, so every rider who had finished long ago got the note once more (Small Worlds films,
// 2026-12-21). What was ridden before is still ridden when the rides come back.
// Run: node --test testing/app/fair-rode-notes-not-repeated.test.mjs        (port 43444)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function familyFair() {
  const hubPath = path.join(tempDir('fair-rode-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([n, data]) => [n, { data }])) });
  return hubPath;
}
const moments = (page) => page.run(`[...document.querySelectorAll('[data-moment]')].map((g) => g.dataset.moment + ': ' + g.textContent)`);

test('switching Ride, or the Subclass rule, out and in does not give everybody who rode earlier a "Rode ..." note again', { timeout: 300000 }, async () => {
  const port = 43444, app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: familyFair() } });
  const edit = (...ops) => app.api('POST', '/api/world/edit', { ops });
  const page = await openPage(`http://127.0.0.1:${port}/v2/fair/`);
  try {
    await edit({ op: 'clock', running: false, at: '2026-12-20T15:00:00Z' });
    await page.size(1500, 820);
    await page.until(`window.fair?.plan() && window.fair.plan().people.some((p) => p.ridden.length)`, 'the fair, with somebody who has ridden');
    await new Promise((r) => setTimeout(r, 2500));
    assert.deepEqual(await moments(page), [], 'no note at the start');
    for (const op of [{ op: 'uses', class: 'Ride' }, { op: 'rule', rule: 'subclass' }]) {
      await edit({ ...op, on: false });
      await page.until(`window.fair.plan().people.every((p) => !p.ridden.length) || true`, 'the page looks');
      await new Promise((r) => setTimeout(r, 3500));          // (it looks every couple of seconds)
      await edit({ ...op, on: true });
      const seen = new Set();
      for (let i = 0; i < 16; i++) { for (const m of await moments(page)) seen.add(m); await new Promise((r) => setTimeout(r, 250)); }
      assert.deepEqual([...seen], [], `after ${JSON.stringify(op)} out and in, nobody who rode earlier has a note`);
      assert.ok(await page.run(`window.fair.plan().people.some((p) => p.ridden.length)`), 'and the riders have ridden what they rode');
    }
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
