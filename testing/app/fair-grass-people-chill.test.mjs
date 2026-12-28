// Owner, 2026-12-28, of the published Fair: "The customers should just walk down to the grass when they get off a ride, and then chill. We don't need to create the illusion of
// a big crowd." Whoever is on the green walks to one spot of their group's and stays there: nobody strolls to a new spot every few seconds.
// Run: node --test testing/app/fair-grass-people-chill.test.mjs        (port 44876)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function familyFair() {
  const hubPath = path.join(tempDir('fair-chill-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
test('people on the grass stand where they walked to and stay there', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44876, env: { RULEBOOK_PATH: familyFair() } });
  const page = await openPage('http://127.0.0.1:44876/fair/', { timeoutMs: 60000 });
  try {
    await page.size(1500, 820);
    await page.until('window.fair?.plan() && document.querySelectorAll(".ride").length === 3 && window.fair.at("Max")', 'the fair');
    const spots = () => page.run(`window.fair.plan().people.filter((p) => p.where === 'green').map((p) => { const a = window.fair.at(p.id); return [p.id, a.tx, a.ty]; })`);
    await new Promise((r) => setTimeout(r, 2000));
    const first = await spots();
    assert.ok(first.length >= 3, `several people are on the green (${first.length})`);
    for (let k = 0; k < 4; k++) {
      await new Promise((r) => setTimeout(r, 4000));
      const later = await spots();
      for (const [id, x, y] of first) {
        const now = later.find((q) => q[0] === id);
        assert.ok(now && Math.hypot(now[1] - x, now[2] - y) < 0.5, `${id} stays where they walked to (${Math.round(x)}, ${Math.round(y)}; now ${now ? `${Math.round(now[1])}, ${Math.round(now[2])}` : 'not on the green'})`);
      }
    }
  } finally { await page.close(); app.stop(); }
});
