// A moment is shown as a person reads it wherever a page says a fact (found by the frame-by-frame review of the films, 2026-12-24: "The app shows raw
// values in lists and cards: 2026-12-21T17:30:00+00:00 ... The voice says half past five"). The world's clock, the cards and the pictures already wrote a
// moment as a 12-hour time of day (app/public/time-words.js); the lists did not: the words under a picture (widgets/notes.js), the lists of the counts at
// its top (scene/factsbar.js) and the lists and the lines beside the world's graph (graph.js) wrote the instant as it is stored.
// Held on the Corner Kitchen (three deliveries with a due time, three dishes with a serving time): the Kitchen on a page of its own with each of its lists
// open, and the editor's pages of the Kitchen and of the graph. No page shows a stored instant, and each says half past five as 5:30:00 PM.
// (A page that IS the stored text is not here: the database's tables, the OWL and LinkML texts, a file.)
// Run: node --test testing/app/moments-as-a-person-reads-them.test.mjs        (port 44204)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function cornerKitchen() {
  const hubPath = path.join(tempDir('moments-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'corner-kitchen.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
// Every text a person can read on the page and in its frames (what is drawn and what a hover says), with where it is.
const READ = `(() => { const out = []; const walk = (w, name) => { let d; try { d = w.document; } catch { return; } if (!d?.body) return;
  out.push([name, d.body.innerText + ' ' + [...d.querySelectorAll('[title]')].map((e) => e.getAttribute('title')).join(' ')]);
  for (const f of d.querySelectorAll('iframe')) walk(f.contentWindow, name + ' > ' + (f.id || 'frame')); }; walk(window, 'page'); return out; })()`;
const stored = (texts) => texts.flatMap(([where, t]) => [...t.matchAll(/\d{4}-\d\d-\d\d[T ]\d\d:\d\d/g)].map((m) => `${where}: ...${t.slice(Math.max(0, m.index - 40), m.index + 26).replace(/\s+/g, ' ')}`));

test('no list, line or note of the Corner Kitchen shows a moment as it is stored: each says the time of day', { timeout: 10 * 60 * 1000 }, async () => {
  const port = 44204, app = await startApp({ port, env: { RULEBOOK_PATH: cornerKitchen() } });
  await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: '2026-12-21T17:40:00Z', running: false }] });
  const page = await openPage(`http://127.0.0.1:${port}/kitchen/`, { timeoutMs: 30000 });
  try {
    await page.size(1800, 1000);
    await page.until('window.kitchen?.plan() && document.querySelectorAll(".dish").length === 3', 'the Kitchen');
    await new Promise((r) => setTimeout(r, 3000));
    // The Kitchen on a page of its own: the words under the picture, then each list of the counts at its top.
    let texts = await page.run(READ);
    assert.deepEqual(stored(texts), [], 'the Kitchen and the words under it');
    assert.match(texts[0][1], /is due at 5:30:00 PM/, 'the words under the picture say when Green Acre is due, as a time of day');
    for (const list of ['stated', 'follows']) {
      await page.run(`window.kitchen.facts.open(${JSON.stringify(list)})`);
      await page.until('!!document.querySelector(".facts-pop li.fact")', `the ${list} list`);
      texts = await page.run(READ);
      assert.deepEqual(stored(texts), [], `the Kitchen's ${list} list`);
      if (list === 'stated') assert.match(await page.run('document.querySelector(".facts-pop").innerText'), /Green Acre Farm is due at 5:30:00 PM/);
    }
    // The editor's pages: the Kitchen beside the world's graph and its lists, and the graph on the left with whoever is picked.
    for (const stop of ['Kitchen', 'Graph']) {
      await page.goto(`http://127.0.0.1:${port}/?stop=${stop}`);
      await page.until(`[...document.querySelectorAll('iframe')].some((f) => { try { return /Green Acre Farm/.test(f.contentWindow.document.body.innerText) && /is due at/.test(f.contentWindow.document.body.innerText); } catch { return false; } })`, `the ${stop} view with the graph's lists`, 60000);
      await new Promise((r) => setTimeout(r, 3000));
      texts = await page.run(READ);
      assert.deepEqual(stored(texts), [], `the editor's page of the ${stop} view`);
      assert.ok(texts.some(([, t]) => /Green Acre Farm\s*is due at\s*5:30:00 PM/.test(t)), `the graph's stated list beside the ${stop} view says 5:30:00 PM`);
    }
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
