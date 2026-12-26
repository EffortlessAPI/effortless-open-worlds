// A view looks again when the world changes on another page, not only on its timer (found by the frame-by-frame review of the films, 2026-12-24: in the
// garage a fact stated from another page showed up to 2.5 s late). Inside one page of the editor a frame that changed the world tells the page around it
// (erb-changed) and the other frames look at once (erb-look); between two pages of one browser there was nothing, so a view opened on a page of its own
// waited for its next look. app/public/world-changes.js is the one way now: the page that changed the world tells the browser's other pages, and each looks.
// Here the garage is a page of its own, and the editor's page of the same world (in a frame of the test's making, which is another page to the browser)
// changes the bay of Ann's car right after the garage's own look, when its next one is 2.5 s away: the garage has the car in the second bay within a second.
// Run: node --test testing/app/world-changes-across-pages.test.mjs        (port 44203)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function world() {
  const hubPath = path.join(tempDir('world-changes-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'anns-brakes.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}

test('a change made on another page of the browser is on the garage within a second, well before its timer', { timeout: 10 * 60 * 1000 }, async () => {
  const port = 44203, app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: world() } });
  const page = await openPage(`http://127.0.0.1:${port}/garage/`, { timeoutMs: 30000 });
  try {
    await page.size(1500, 900);
    await page.until(`window.garage?.plan() && window.garage.at('AnnsCar')`, 'the garage, with its car');
    // The other page: the editor's page of this world, its Workflow view on the left.
    await page.run(`(() => { const f = document.createElement('iframe'); f.id = 'other-page'; f.src = '/?stop=Workflow'; f.style.cssText = 'position:fixed;left:0;bottom:0;width:900px;height:500px;opacity:0.01;pointer-events:none'; document.body.append(f); return true; })()`);
    const OTHER = `document.getElementById('other-page').contentWindow`;
    await page.until(`!!${OTHER}.document.getElementById('stop-editor')?.contentWindow?.document.querySelector('main')`, 'the editor\'s page, with its view', 60000);
    await new Promise((r) => setTimeout(r, 3000));
    const bayOf = `window.garage.plan().vehicles.find((v) => v.id === 'AnnsCar').bay`;
    for (const [from, to] of [['Bay1', 'Bay2'], ['Bay2', 'Bay1'], ['Bay1', 'Bay2']]) {
      assert.equal(await page.run(bayOf), from);
      // Right after one of the garage's own looks (its next is 2.5 s away), the view on the other page states the car's bay and says so as every view does.
      const took = await page.run(`(async () => {
        const looks = () => performance.getEntriesByType('resource').filter((e) => /\\/api\\/world$/.test(new URL(e.name).pathname)).length;
        const before = looks();
        while (looks() === before) await new Promise((r) => setTimeout(r, 20));
        await new Promise((r) => setTimeout(r, 150));
        const view = ${OTHER}.document.getElementById('stop-editor').contentWindow;
        const res = await view.fetch('/api/world/edit', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ops: [{ op: 'unstate', subject: 'AnnsCar', property: 'isParkedIn', object: '${from}' }, { op: 'state', subject: 'AnnsCar', property: 'isParkedIn', object: '${to}' }] }) });
        if (!res.ok) throw new Error((await res.json()).error);
        const start = performance.now();
        view.parent.postMessage({ type: 'erb-changed', reload: true }, location.origin);
        while (${bayOf} !== '${to}') { if (performance.now() - start > 6000) return -1; await new Promise((r) => setTimeout(r, 20)); }
        return Math.round(performance.now() - start);
      })()`);
      assert.ok(took >= 0 && took < 1000, `the garage had the car in ${to} ${took} ms after the other page said the world changed (under 1000)`);
    }
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
