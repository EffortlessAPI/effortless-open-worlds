// HermiT can be asked at any point (owner, 2026-12-19: "Hermit should be included at ANY point (not just the owl page)"): every stop's band has the
// button, in plain sight, and its answer is in the tray under the band. Until then the question was only inside More. Since 2026-12-20 the stops are the
// world's views (GET /api/views) and the address names the view by its id (?stop=street becomes ?stop=Street), so the test walks the views.
//
// Run: node --test testing/app/hermit-anywhere.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43894;

test('every stop has Ask HermiT on its band, and the street\'s answers in the tray', { timeout: 10 * 60 * 1000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  const page = await openPage(`http://127.0.0.1:${PORT}/v2/?stop=street`);
  try {
    await page.size(1400, 900);
    await page.until(`document.getElementById('ask-hermit')?.textContent === 'Ask HermiT'`, 'the first stop, with its band');
    const stops = (await app.api('GET', '/api/views')).views.map((v) => v.id);
    assert.ok(stops.length >= 5, `the line of views: ${stops}`);
    for (const stop of stops) {
      await page.run(`location.assign(location.origin + '/v2/?stop=${stop}')`);
      await page.until(`new URLSearchParams(location.search).get('stop') === ${JSON.stringify(stop)} && document.getElementById('ask-hermit')?.textContent === 'Ask HermiT'`, `Ask HermiT on the band of ${stop}`);
      const seen = await page.run(`(() => { const b = document.getElementById('ask-hermit'), r = b.getBoundingClientRect(); return { w: r.width, h: r.height, top: r.top, inMore: !!b.closest('#more-menu') }; })()`);
      assert.ok(seen.w > 40 && seen.h > 10 && seen.top < 80 && !seen.inMore, `${stop}: in plain sight on the band: ${JSON.stringify(seen)}`);
    }
    await page.run(`location.assign(location.origin + '/v2/?stop=street')`);
    await page.until(`new URLSearchParams(location.search).get('stop') === 'Street' && document.getElementById('ask-hermit')?.textContent === 'Ask HermiT'`, 'the street stop');
    await page.run(`document.getElementById('ask-hermit').click()`);
    await page.until(`/HermiT/.test(document.getElementById('conformance').textContent) && !/^Asking|…$/.test(document.getElementById('conformance').textContent.trim())`, 'HermiT\'s answer in the tray');
    const said = await page.run(`document.getElementById('conformance').textContent`);
    assert.match(said, /HermiT, a description-logic reasoner, read this ontology as OWL|HermiT and this page differ|HermiT could not be asked/, said);
  } finally { await page.close(); app.stop(); }
});
