// The Street's sky follows the world's own clock (found filming the Family Fair video: the Street ran a day of its own, so its sky went to dusk and night within seconds
// while the world's clock read 15:08). A world that has a clock tells the Street the hour: the wall clock, the sky and the night are that hour's, stopped or running;
// a world with no clock, or a day taken in hand, keeps the street's own day.
// Run: node --test testing/app/street-sky-follows-world-clock.test.mjs        (port 43493)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function familyFair() {
  const hubPath = path.join(tempDir('street-sky-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}

test("the Street's sky and wall clock are the world's clock's hour: 15:08 stays afternoon, 21:30 is night", { timeout: 5 * 60 * 1000 }, async () => {
  const port = 43493, app = await startApp({ port, env: { RULEBOOK_PATH: familyFair() } });
  try {
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'view', id: 'Street', on: true }, { op: 'clock', at: '2026-12-20T15:08:00Z', running: false }] });
    const page = await openPage(`http://127.0.0.1:${port}/street/`);
    try {
      await page.size(1500, 1000);
      await page.until('window.street?.plan() && window.street.layout()', 'the street');
      const read = () => page.run(`({ time: document.getElementById('wall-clock').dataset.time, night: document.getElementById('street').classList.contains('night'), sky: document.getElementById('sky').getAttribute('fill') })`);
      // (the street's own day runs at 2x, a whole day in 30 s: give it plenty of time to leave the afternoon)
      await new Promise((r) => setTimeout(r, 6000));
      let r = await read();
      assert.match(r.time, /3:08 PM/, `the wall clock tells the world's 3:08 PM: ${r.time}`);
      assert.equal(r.night, false, 'it is not night');
      assert.equal(r.sky, 'rgb(142,203,255)', `the sky is the day's blue: ${r.sky}`);
      await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: '2026-12-20T21:30:00Z', running: false }] });
      await page.until(`document.getElementById('wall-clock').dataset.time.includes('9:30 PM')`, "the wall clock at the world's 9:30 PM");
      r = await read();
      assert.equal(r.night, true, 'at 21:30 it is night');
    } finally { await page.close(); }
  } finally { app.stop(); }
});
