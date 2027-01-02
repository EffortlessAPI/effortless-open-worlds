// From filming the School view in a world built by hand (2027-01-01): in the popup "Add several at once" no tick stayed and the button went on saying "Add 0". The
// popup is drawn in the outermost page of the site, the stop's page, whose body says which view it shows (data-view, stops.js). The popup took the nearest [data-view]
// of whatever was pressed for a view's heading, found the page's body, and drew its list again before the tick was counted. It looks inside itself only.
// Run: node --test testing/app/terms-pick-in-a-stop.test.mjs        (port 45060)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { change, hubOf, worldSays } from './world.mjs';

const PORT = 45060, POP = `document.getElementById('terms-pick')`, OK = `${POP}.querySelector('.tp-ok')`;
const centre = (el) => `(() => { const e = ${el}; e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`;

test('in a stop, a term ticked in "Add several at once" stays ticked, is counted, and is added', { timeout: 300000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: { RULEBOOK_PATH: hubOf('from-scratch') } });
  try {
    await change(app, { op: 'view', id: 'Street', on: true });          // (the one view of this world that draws terms: the popup has no headings of views)
    const page = await openPage(`http://127.0.0.1:${PORT}/?stop=Street&backend=typescript`, { timeoutMs: 60000 });
    try {
      await page.size(1400, 900);
      const several = `document.getElementById('stop-editor')?.contentDocument?.querySelector('#view-terms .vt-several')`;
      await page.until(several, 'the list under the picture');
      assert.equal(await page.run(`document.body.dataset.view`), 'Street', 'the page around the popup says which view it shows');
      await page.run(`(() => { ${several}.click(); return 1; })()`);
      await page.until(`${POP}?.open && ${POP}.querySelector('input[data-term="hasFavoriteColor"]:not([disabled])')`, 'the popup, in the stop\'s page');
      assert.equal(await page.run(`${POP}.querySelectorAll('[data-view]').length`), 0, 'no headings');
      for (const id of ['hasFavoriteColor', 'School']) await page.click(...await page.run(centre(`${POP}.querySelector('input[data-term="${id}"]')`)));
      const said = await page.run(`({ ticked: ['hasFavoriteColor', 'School'].filter((id) => ${POP}.querySelector('input[data-term="' + id + '"]').checked), ok: ${OK}.textContent, off: ${OK}.disabled })`);
      assert.deepEqual(said.ticked, ['hasFavoriteColor', 'School'], 'both ticks stay');
      assert.ok(!said.off && Number(/\d+/.exec(said.ok)[0]) >= 2, `and are counted (${said.ok})`);
      await page.click(...await page.run(centre(OK)));
      await worldSays(app, (t) => t.properties.some((p) => p.PropertyId === 'hasFavoriteColor') && t.classes.some((c) => c.id === 'School'), 'both are in the world', 30000);
      await page.until(`!${POP}`, 'the popup goes');
      assert.deepEqual((await page.errors()).filter((e) => !/favicon/.test(e)), []);
    } finally { await page.close(); }
  } finally { app.stop(); }
});
