// More has no "two ways through the same world" (owner, 2026-12-19: "The 'More' Button from like 3 days ago seems to be back. We retired the
// entire legacy talismans 2 sided coin concept last week."). The four-tab app was retired on 2026-12-17 (its pages redirect to the stops), but
// More still opened on two cards, the line of stops and "One world, four sides", the second a link to /v1/. They are gone; the rest of More stays.
//
// Run: node --test testing/app/more-has-no-two-apps.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43884;

test('More on a stop and on the versions page offers no second app and no link to /v1/', { timeout: 5 * 60 * 1000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  const page = await openPage(`http://127.0.0.1:${PORT}/?stop=street`);
  try {
    await page.size(1400, 900);
    // (a view's address is its visualizer's id since 2026-12-20: ?stop=street becomes ?stop=Street)
    for (const at of ['/?stop=Street', '/?stop=OntologyEditor', '/versions.html']) {
      // (goto waits for the new page itself: the first address is the one the page is already at, and the page being left has what this waits for)
      await page.goto(`http://127.0.0.1:${PORT}${at}`);
      await page.until(`(location.pathname + location.search).startsWith(${JSON.stringify(at)}) && document.getElementById('more-menu') && document.getElementById('blank')?.textContent.trim() !== ''`, `the header of ${at}, with its words`);
      await page.run(`document.getElementById('more-menu').open = true`);
      const seen = await page.run(`(() => { const m = document.getElementById('more-menu'); return {
        apps: !!m.querySelector('#apps, .apps, .app-cards, .app-card'),
        v1: [...m.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')).filter((h) => /^\\/v1(\\/|$)/.test(h)),
        words: m.textContent,
        engine: !!m.querySelector('#more-engine'), blank: !!m.querySelector('#blank'),
      }; })()`);
      assert.equal(seen.apps, false, `${at}: More holds no cards of the two apps`);
      assert.deepEqual(seen.v1, [], `${at}: More links to nothing under /v1/`);
      assert.doesNotMatch(seen.words, /Two ways through the same (world|world)|One (world|world), four sides|two sides of one coin/, `${at}: none of the two apps' words`);
      assert.ok(seen.engine && seen.blank, `${at}: the rest of More is still there (the engine, Start blank)`);
    }
  } finally { await page.close(); app.stop(); }
});
