// The live site's console, 2026-12-28: "Cannot read properties of null (reading 'individuals')". The graph beside a picture hears whom the pointer
// is on (erb-hover) from the moment its script runs, and the world it looks them up in comes later.
// Run: node --test testing/app/graph-hover-before-world.test.mjs        (port 44864)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

test('somebody pointed at before the graph has the world is passed over, not an error', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44864 });
  const page = await openPage('http://127.0.0.1:44864/favicon.ico');
  try {
    await page.until(`location.port === '44864' && document.readyState === 'complete' && !!document.body`, 'a page of the app to stand around the graph');
    // a page around the graph that says erb-hover from the start, as the stop's page does when the pointer rests on somebody
    await page.run(`(() => { window.__errors = []; const f = document.createElement('iframe'); f.src = '/graph.html?frame=graph'; document.body.append(f);
      let watched = null;
      setInterval(() => { const w = f.contentWindow; if (!w || w.location.pathname !== '/graph.html') return;
        if (w !== watched) { watched = w; w.addEventListener('error', (e) => window.__errors.push(String(e.message))); }
        w.postMessage({ type: 'erb-hover', id: 'Max' }, location.origin); }, 1); return true; })()`);
    await page.until(`document.querySelector('iframe').contentDocument?.getElementById('headline')?.childElementCount`, 'the graph\'s world, drawn');
    assert.deepEqual(await page.run(`window.__errors.filter((m) => /individuals/.test(m)).slice(0, 2)`), []);
  } finally { await page.close(); app.stop(); }
});
