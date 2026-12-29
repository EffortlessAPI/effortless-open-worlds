// A rider's open card counts down every second (owner, 2026-12-22: "THE MOST IMPORTANT THING ... the timing when someone is riding a ride. Having the UI show the
// card for that person, with all of the values worked out, including how long they still have... counting down"). The page looks at the world every 2 seconds while
// its clock runs, and a value that reads NOW() ("seconds left on the ride") would step by two; between looks the shared countdown (street/scene/countdown.js, the
// Fair's ring's too) moves it on, a second at a time, and when it reaches zero the next look says the ride has ended.
// The looks come at the worst moment here, as on GitHub's 2-core runner (run 52332832597, "10,9,8,6,5"): the look the card counts from reaches the page late, so the
// count runs over a second behind the world, and the next look comes just as the count has stepped. The page stepped it again at once, and the second between
// was on the card for a few hundredths of a second.
// Run: node --test testing/app/card-counts-down.test.mjs        (port 44103)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { worldOf, CARD, showCard } from './world.mjs';
import { openPage } from './browser.mjs';
import { looksOnAStep, countsStood } from './count-looks.mjs';

function familyFair() {
  const hubPath = path.join(tempDir('card-counts-down-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'testing', 'fixtures', 'timed-rides.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const SECONDS = '#person-pop .person[data-id="Leo"] [data-derived="secondsLeft"] .count-down';
const ON = '#person-pop .person[data-id="Leo"] [data-derived="rideIsOn"]';

test('a rider\'s open card shows the seconds left going down one at a time with the clock running, and the ride ended once they run out', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44103, engine: 'typescript', env: { RULEBOOK_PATH: familyFair() } });
  const page = await openPage(`http://127.0.0.1:44103${CARD}`);
  try {
    await page.size(420, 900);
    // The Comet lasts 12 seconds here; Leo is on it from the world's now, with the clock running at its own speed.
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', running: true, speed: 1 }] });
    const now = (await worldOf(app)).clock.now;
    await app.api('POST', '/api/world/edit', { ops: [
      { op: 'unstate', subject: 'Comet', property: 'rideSeconds', value: 30 }, { op: 'state', subject: 'Comet', property: 'rideSeconds', value: 12 },
      { op: 'unstate', subject: 'Leo', property: 'isQueuingFor', object: 'Comet' }, { op: 'state', subject: 'Leo', property: 'isRiding', object: 'Comet' },
      { op: 'state', subject: 'Leo', property: 'startedRidingAt', value: now }] });
    await page.inEveryPage(looksOnAStep(SECONDS));
    await page.reload();
    await new Promise((r) => setTimeout(r, 1000));
    await showCard(page, 'Leo');
    await page.until(`!!document.querySelector(${JSON.stringify(SECONDS)})`, 'Leo\'s seconds left on his card, as a count');
    const yes = await page.run(`document.querySelector(${JSON.stringify(ON)}).textContent`);
    // Sampled every 100 ms for 5 seconds: the number goes down by ONE each time it changes (a look every 2 s alone would step it by two), and changes at least
    // 3 times in 5 seconds (it moves between looks, a second at a time).
    // A step is held only where the page was read on both sides of it within a second: a page (or a test) held up for longer than a second, as GitHub's
    // runner sometimes is, cannot have shown the second in between, and that is no step of two (the runner read 11,10,9,8,6,5).
    const seen = [];          // [value, when it was first read, when it was last read]
    for (let i = 0; i < 50; i++) {
      const [secs, text] = await page.run(`(() => { const el = document.querySelector(${JSON.stringify(SECONDS)}); return [el?.dataset.seconds ?? null, el?.textContent ?? null]; })()`);
      const v = Number(secs), at = Date.now();
      assert.match(String(text), /^\d+:\d{2}$/, `the seconds left read as a clock reads them (${text})`);
      if (!seen.length || seen.at(-1)[0] !== v) seen.push([v, at, at]); else seen.at(-1)[2] = at;
      await new Promise((r) => setTimeout(r, 100));
    }
    const said = seen.map(([v, first], i) => (i && first - seen[i - 1][2] >= 1000 ? `(${first - seen[i - 1][2]} ms unread) ${v}` : String(v))).join(',');
    assert.ok(seen.length >= 4, `the number changed at least three times in five seconds: ${said}`);
    for (let i = 1; i < seen.length; i++) {
      if (seen[i][1] - seen[i - 1][2] >= 1000) assert.ok(seen[i - 1][0] > seen[i][0], `it goes down: ${said}`);
      else assert.equal(seen[i - 1][0] - seen[i][0], 1, `it goes down one at a time: ${said}`);
    }
    const stood = await countsStood(page);
    assert.deepEqual(stood.short, [], `each second is on the card for a while (count: ms) ${stood.said}`);
    // Out of seconds: the ride has ended, said by the world at the next look.
    await page.until(`document.querySelector(${JSON.stringify(SECONDS)})?.dataset.seconds === '0'`, 'zero seconds left');
    await page.until(`document.querySelector(${JSON.stringify(ON)})?.textContent !== ${JSON.stringify(yes)}`, 'the card says the ride is over');
  } finally { await page.close(); await app.stop(); }
});
