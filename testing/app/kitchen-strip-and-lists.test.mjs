// The Kitchen's delivery strip is a progress bar (owner, 2026-12-23, on the film "One Late Van": "the size/progress tells the story"): it fills as the clock
// nears the due time, a tick marks where it turns yellow, it is full and red once past due. And the lists of what is stated and what follows are wide enough
// that a line does not wrap, and a line lit by the film is plain to see (bold, a thick ring).
// Run: node --test testing/app/kitchen-strip-and-lists.test.mjs        (port 44073)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function cornerKitchen() {
  const hubPath = path.join(tempDir('kitchen-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'corner-kitchen.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}

test('the strip under a van grows as the due time nears, has a tick where it turns yellow, and is full and red once late; the lists are wide', { timeout: 240000 }, async () => {
  const app = await startApp({ port: 44073, env: { RULEBOOK_PATH: cornerKitchen() } });
  const page = await openPage('http://127.0.0.1:44073/kitchen/');
  await page.size(1500, 1000);
  const at = async (hhmm) => { await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: `2026-12-21T${hhmm}:00Z`, running: false }] }); await new Promise((r) => setTimeout(r, 3500)); };
  const strip = () => page.run(`(() => { const s = document.querySelector('.van[data-supplier=GreenAcre] .delivery-strip'); return { stage: s.dataset.stage, fill: Number(s.querySelector('.strip-fill').getAttribute('width')), tick: !!s.querySelector('.strip-tick') }; })()`);
  try {
    await page.until('window.kitchen?.plan() && document.querySelectorAll(".dish").length === 3', 'the dishes');
    await at('17:00'); const early = await strip();
    await at('17:20'); const later = await strip();
    await at('17:40'); const late = await strip();
    assert.ok(early.tick && later.tick, 'a tick where it turns yellow');
    assert.equal(early.stage, 'ahead'); assert.equal(late.stage, 'late');
    assert.ok(early.fill > 0 && early.fill < later.fill && later.fill < late.fill, `the bar fills: ${early.fill}, ${later.fill}, ${late.fill}`);
    assert.equal(late.fill, 176, 'full once late');
    await page.run(`window.kitchen.facts.open('stated'); true`);
    await page.until(`document.querySelectorAll('#facts-pop li.fact').length > 0`, 'the list');
    assert.ok(await page.run(`document.getElementById('facts-pop').getBoundingClientRect().width >= 400`), 'a list wide enough for a line');
  } finally { await page.close(); app.stop(); }
});
