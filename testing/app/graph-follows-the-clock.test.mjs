// The graph follows the world's clock (found 2026-12-20, beside the Fair: Ivy stayed "On the ride" and "Still riding" on the graph a minute after her
// ride had ended, while the Fair's own notes said it had). With the clock running and a value the world works out reading NOW(), what follows changes
// with no fact changing; the graph looked again only when a fact changed. It now looks again on the clock's cadence while the clock runs (graph.js ticking).
// And a ride that is over has 0 seconds left, never fewer (worlds/family-fair.world.json secondsLeft).
// Run: node --test testing/app/graph-follows-the-clock.test.mjs        (port 44127)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';
import { asOnceStated } from './fair-as-once-stated.mjs';

test('beside the Fair, the graph drops "Still riding" when the ride ends by the world\'s clock, with no fact changed', { timeout: 180000 }, async () => {
  const hubPath = path.join(tempDir('graph-clock-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(asOnceStated(fs.readFileSync(path.join(PROJECT, 'testing', 'fixtures', 'timed-rides.world.json'), 'utf8')), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  const port = 44127, app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: hubPath } });
  const page = await openPage(`http://127.0.0.1:${port}/graph.html?frame=graph&backend=typescript`);
  try {
    await page.size(1300, 1000);
    await page.until(`!!document.querySelector('#graph [data-node="Ivy"]')`, 'the graph');
    // The clock runs ten times as fast; Ivy starts on the Big Wheel (30 s, so 3 s outside) now.
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', running: true, speed: 10 }] });
    const now = (await app.api('GET', '/api/world')).clock.now;
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'unstate', subject: 'Ivy', property: 'isRiding', object: 'Comet' }, { op: 'state', subject: 'Ivy', property: 'isRiding', object: 'BigWheel' },
      { op: 'state', subject: 'Ivy', property: 'startedRidingAt', value: now }] });
    const stillRiding = `[...document.querySelectorAll('#defined li')].some((li) => li.textContent.includes('Ivy') && /Still riding/i.test(li.textContent))`;
    await page.run(`(() => { window.postMessage({ type: 'erb-look', force: true }, location.origin); return 1; })()`);
    await page.until(stillRiding, 'Ivy is still riding, on the graph');
    // Nothing more is said: the world's clock alone ends the ride, and the graph follows it.
    await page.until(`!(${stillRiding})`, 'the ride over, the graph no longer says she is still riding', 15000);
    const world = await app.api('GET', '/api/world');
    const left = Number(world.values.find((v) => v.individual === 'Ivy' && v.property === 'secondsLeft')?.value);
    assert.equal(left, 0, 'a ride that is over has 0 seconds left, never fewer');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
