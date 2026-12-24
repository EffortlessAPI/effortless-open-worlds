// A Town Hall maximized in its stop (the stop's own maximize: the whole editor width) is drawn whole: the foot of the picture, the shops and the sidewalk tables, is not cut off
// by the frame, however wide the frame is (the Town Hall film, 2026-12-22: the hall maximized to 1900 px was 1010 px tall in a frame 770 px tall, and the businesses were cut off).
// Run: node --test testing/app/town-hall-fits-its-frame.test.mjs        (port 44121)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function townHall() {
  const hubPath = path.join(tempDir('hall-fits-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'town-hall.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}

test('a maximized Town Hall fits its frame: the picture is no taller than the frame it is in', { timeout: 120000 }, async () => {
  const app = await startApp({ port: 44121, env: { RULEBOOK_PATH: townHall() } });
  const page = await openPage('http://127.0.0.1:44121/?stop=TownHall');
  try {
    await page.size(1920, 1080);
    await page.until(`location.href.startsWith('http') && document.readyState === 'complete'`, 'the page');
    await page.run(`localStorage.setItem('worlds.stops.split.TownHall', JSON.stringify({ left: 70, max: 'left' }))`);
    await page.reload();
    await page.until(`(() => { const w = document.getElementById('stop-editor')?.contentWindow; return w?.townHall?.plan() && w.document.querySelector('.business'); })()`, 'the Town Hall in its frame');
    await new Promise((r) => setTimeout(r, 800));
    const m = await page.run(`(() => { const f = document.getElementById('stop-editor'), h = f.contentDocument.getElementById('hall').getBoundingClientRect(), s = f.contentDocument.querySelector('.business').getBoundingClientRect(); return { frame: f.getBoundingClientRect().height, hall: h.height, wide: h.width, shopBottom: s.bottom }; })()`);
    assert.ok(m.wide > 1000, `the hall is maximized (${m.wide} px wide)`);
    assert.ok(m.hall <= m.frame, `the picture (${Math.round(m.hall)} px) fits the frame (${Math.round(m.frame)} px)`);
    assert.ok(m.shopBottom <= m.frame, 'and the shops at its foot are in view');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
