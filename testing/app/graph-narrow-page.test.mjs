// Found while filming the world builder at phone width (2027-01-01), in the graph of a world started from scratch, 560 to 600 px wide: the hint over somebody
// with no link ("Not linked to anyone yet: drag from the ring around one of them to somebody") was one line of the picture's text and was cut off at the right
// edge ("...to so"), and under What follows the line "Nothing is concluded yet. Switch a rule on." lost the left half of its first letter. The hint is laid
// in as many lines as the picture's width needs, with the row of unlinked things moved down under them; the line starts inside its list.
// Run: node --test testing/app/graph-narrow-page.test.mjs        (port 44939)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, PROJECT, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';
import { change } from './world.mjs';

const scratchHub = () => {
  const hubPath = path.join(tempDir('narrow-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'from-scratch.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
};

test('at phone width the hint over the unlinked is whole and clear of them, and "Nothing is concluded yet" keeps its first letter', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44939, engine: 'typescript', env: { RULEBOOK_PATH: scratchHub() } });
  const page = await openPage(`http://127.0.0.1:44939/graph.html?frame=graph&backend=typescript`);
  try {
    await change(app, { op: 'join', label: 'Bob' });
    for (const width of [560, 600, 1200]) {
      await page.size(width, 800);
      await page.reload();
      await page.until(`document.querySelector('#graph .bench text') && document.querySelector('#graph [data-node="Bob"]')`, `the graph at ${width}`);
      await new Promise((r) => setTimeout(r, 500));
      const hint = await page.run(`(() => { const svg = document.getElementById('graph').getBoundingClientRect(), t = document.querySelector('#graph .bench text').getBoundingClientRect(), bob = document.querySelector('#graph [data-node="Bob"]').getBoundingClientRect();
        return { left: t.left - svg.left, right: svg.right - t.right, under: bob.top - t.bottom, said: document.querySelector('#graph .bench text').textContent.replace(/\\s+/g, ' ').trim() }; })()`);
      assert.ok(hint.left >= 0 && hint.right >= 0, `${width}: the hint lies inside the picture (${JSON.stringify(hint)})`);
      assert.ok(hint.under >= -2, `${width}: and the unlinked stand under it (${JSON.stringify(hint)})`);
      assert.equal(hint.said, 'Not linked to anyone yet: drag from the ring around one of them to somebody', `${width}: every word of it`);
      const line = await page.run(`(() => { const li = document.querySelector('#inferences li.none'); if (!li) return null; const box = li.closest('.follows').getBoundingClientRect(), r = document.createRange(); r.selectNodeContents(li); const t = r.getBoundingClientRect(); return { inside: t.left - box.left, text: li.textContent }; })()`);
      assert.ok(line && line.inside >= 0, `${width}: "${line?.text}" starts inside its list (${JSON.stringify(line)})`);
    }
    assert.deepEqual((await page.errors()).filter((e) => !/favicon/.test(e)), []);
  } finally { await page.close(); app.stop(); }
});
