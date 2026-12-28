// A seconds-left value in the Follows list counts down every second between looks, on the same shared countdown as a card and a ride's ring (street/scene/countdown.js;
// owner, 2026-12-22: the Comet's timing "should make a pretty concise list of the key elements"): with the rider picked, the list is a few lines, one of them the seconds
// left, going down one at a time while the clock runs.
// The looks come at the worst moment, as in card-counts-down.test.mjs (count-looks.mjs): one heard late, the next just as the count has stepped.
// Run: node --test testing/app/facts-list-counts-down.test.mjs        (port 44104)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { worldOf } from './world.mjs';
import { openPage } from './browser.mjs';
import { looksOnAStep, countsStood } from './count-looks.mjs';

function familyFair() {
  const hubPath = path.join(tempDir('facts-counts-down-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'testing', 'fixtures', 'timed-rides.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const SECONDS = '#facts-pop li.fact .count-down[data-key="Leo|secondsLeft"]';

test('the seconds left in a rider\'s Follows list go down one at a time with the clock running', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44104, engine: 'typescript', env: { RULEBOOK_PATH: familyFair() } });
  const page = await openPage('http://127.0.0.1:44104/fair/');
  try {
    await page.size(1500, 900);
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', running: true, speed: 1 }] });
    const now = (await worldOf(app)).clock.now;
    await app.api('POST', '/api/world/edit', { ops: [
      { op: 'unstate', subject: 'Comet', property: 'rideSeconds', value: 30 }, { op: 'state', subject: 'Comet', property: 'rideSeconds', value: 12 },
      { op: 'unstate', subject: 'Leo', property: 'isQueuingFor', object: 'Comet' }, { op: 'state', subject: 'Leo', property: 'isRiding', object: 'Comet' },
      { op: 'state', subject: 'Leo', property: 'startedRidingAt', value: now }] });
    await page.inEveryPage(looksOnAStep(SECONDS));
    await page.reload();
    await page.until(`window.fair?.facts && document.querySelectorAll('#world-facts .fact-count').length === 3`, 'the fair with its counts');
    await page.run(`window.fair.pick('Leo'); window.fair.facts.open('follows'); true`);
    await page.until(`!!document.querySelector(${JSON.stringify(SECONDS)})`, 'Leo\'s seconds left in the list, as a count');
    // Leo picked: a short list, every line naming him.
    const lines = await page.run(`[...document.querySelectorAll('#facts-pop li.fact')].map((li) => li.dataset.fact)`);
    assert.ok(lines.length > 0 && lines.length < 12 && lines.every((k) => k.split('|').includes('Leo')), `a short list of Leo's own conclusions: ${lines}`);
    const seen = [];
    for (let i = 0; i < 50; i++) {
      const [secs, text] = await page.run(`(() => { const el = document.querySelector(${JSON.stringify(SECONDS)}); return [el?.dataset.seconds ?? null, el?.textContent ?? null]; })()`);
      const v = Number(secs);
      assert.match(String(text), /^\d+:\d{2}$/, `the seconds left read as a clock reads them (${text})`);
      if (!seen.length || seen.at(-1) !== v) seen.push(v);
      await new Promise((r) => setTimeout(r, 100));
    }
    assert.ok(seen.length >= 4, `the number changed at least three times in five seconds: ${seen}`);
    for (let i = 1; i < seen.length; i++) assert.equal(seen[i - 1] - seen[i], 1, `it goes down one at a time: ${seen}`);
    const stood = await countsStood(page);
    assert.deepEqual(stood.short, [], `each second is in the list for a while (count: ms) ${stood.said}`);
  } finally { await page.close(); await app.stop(); }
});
