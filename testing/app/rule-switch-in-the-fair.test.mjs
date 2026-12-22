// Switching Property chain off and on from the world's gear on the Fair leaves no failed fetch, and the picture follows the rule both ways (film rehearsal of the
// Family Fair, 2026-12-22: the page showed a red "Failed to fetch" and Theo, who watches the Big Wheel from its fence while Max rides it, by the chain, did not walk
// back to the fence when the rule came back on).
// Run: node --test testing/app/rule-switch-in-the-fair.test.mjs        (port 43483)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';
import { ridingAt } from './fair-turn.mjs';

function world() {
  const hubPath = path.join(tempDir('rule-fair-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([n, data]) => [n, { data }])) });
  return hubPath;
}

test('Property chain off and on from the Fair\'s gear: no failed fetch, and Theo is at the Big Wheel\'s fence only while the rule is on', { timeout: 300000 }, async () => {
  const port = 43483, app = await startApp({ port, env: { RULEBOOK_PATH: world() } });
  const page = await openPage(`http://127.0.0.1:${port}/?stop=Fair`);
  try {
    // (Max on the Big Wheel: a turn whose check is over, with the clock stopped so he stays on)
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: '2026-12-20T15:00:00Z', running: false }, ...ridingAt('Max', 'BigWheel', '2026-12-20T15:00:00Z')] });
    await page.size(1920, 1080);
    await page.until(`location.href.startsWith('http') && document.readyState === 'complete'`, 'the page');
    await page.run(`localStorage.setItem('worlds.stops.split.Fair', JSON.stringify({ left: null, max: 'left' }))`);
    await page.run(`location.reload()`);
    const fair = `document.getElementById('stop-editor').contentWindow`;
    await page.until(`(() => { const w = ${fair}; return w.fair?.plan() && w.document.querySelector('#world-bar iframe')?.contentDocument?.getElementById('props-open'); })()`, 'the fair and its gear');
    // (the fetches of every frame of the page are counted: a request that fails is a fetch that rejects)
    await page.run(`(() => { window.__failed = []; for (const w of [window, ${fair}, ${fair}.document.querySelector('#world-bar iframe').contentWindow]) { const f = w.fetch.bind(w); w.fetch = (...a) => f(...a).catch((e) => { window.__failed.push(String(a[0]) + ': ' + e.message); throw e; }); } return 1; })()`);
    const watchers = () => page.run(`(() => { const r = ${fair}.fair.plan().rides.find((x) => x.id === 'BigWheel'); return r.watchers; })()`);
    const bannerText = () => page.run(`(document.querySelector('#stop-error, .stop-error, [data-stop-error]')?.textContent ?? '')`);
    const gear = (js) => page.run(`(() => { const d = ${fair}.document.querySelector('#world-bar iframe').contentDocument; ${js} })()`);
    await page.until(`${fair}.fair.plan().rides.find((x) => x.id === 'BigWheel').watchers.includes('Theo')`, 'Theo at the fence of the Big Wheel, with the rule on');
    await gear(`d.getElementById('props-open').click();`);
    await page.until(`${fair}.document.querySelector('#world-bar iframe').contentDocument.querySelector('#props-pop [data-picks-mode="advanced"]')`, 'the gear\'s Advanced');
    await gear(`d.querySelector('#props-pop [data-picks-mode="advanced"]').click();`);      // (the Ontology half: its rule switches)
    await page.until(`(() => { const d = ${fair}.document.querySelector('#world-bar iframe').contentDocument; return d.querySelector('#props-pop input[data-pick="rule:chain"]'); })()`, 'the chain rule in the gear');
    const tick = (on) => gear(`const b = d.querySelector('#props-pop input[data-pick="rule:chain"]'); if (b.checked !== ${on}) b.click(); return b.checked;`);
    assert.equal(await tick(false), false);
    await page.until(`!${fair}.fair.plan().rides.find((x) => x.id === 'BigWheel').watchers.includes('Theo')`, 'Theo no longer watching, with the rule off');
    assert.ok(!(await app.api('GET', '/api/world')).links.some((l) => l.property === 'isWatching' && l.subject === 'Theo'), 'GET /api/world: Theo is not watching with the rule off');
    await new Promise((r) => setTimeout(r, 1500));
    assert.equal(await tick(true), true);
    await page.until(`${fair}.fair.plan().rides.find((x) => x.id === 'BigWheel').watchers.includes('Theo')`, 'Theo watching again, with the rule on');
    assert.ok((await app.api('GET', '/api/world')).links.some((l) => l.property === 'isWatching' && l.subject === 'Theo' && l.object === 'BigWheel'), 'GET /api/world: Theo is watching with the rule on');
    await new Promise((r) => setTimeout(r, 3000));
    assert.deepEqual(await page.run(`window.__failed`), [], 'no fetch failed');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
