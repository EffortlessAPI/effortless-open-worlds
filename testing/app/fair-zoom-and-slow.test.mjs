// Owner, 2026-12-28, of the Fair: "allow us to click on a ride, and to zoom into that ride as a square - so that we are not always looking at the
// whole fair. And then the people can all go to the bottom of that screen and stop moving around." and "the ride needs to really slow down before
// each loop around so that we can click on the edit page if we want/need to."
// Run: node --test testing/app/fair-zoom-and-slow.test.mjs        (ports 44861-44862)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir, shotsDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function familyFair() {
  const hubPath = path.join(tempDir('fair-zoom-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'testing', 'fixtures', 'family-fair-whole-family.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const viewBox = `document.getElementById('fair').getAttribute('viewBox').split(' ').map(Number)`;
const running = (app) => app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: '2026-12-20T15:00:00Z', running: true, speed: 1 }] });
const READY = 'window.fair?.plan() && document.querySelectorAll(".ride").length === 3 && window.fair.at("Max") && window.fair.at("Leo")';

test('a click on a ride shows it alone in a square, the others standing still along the bottom; “Back to the fair” in its top left shows the whole fair again', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44861, env: { RULEBOOK_PATH: familyFair() } });
  await running(app);
  const page = await openPage('http://127.0.0.1:44861/fair/');
  try {
    await page.size(1500, 820);
    await page.until(READY, 'the fair');
    const whole = await page.run(viewBox);
    const at = await page.run(`(() => { const r = document.querySelector('.ride[data-ride="Comet"] .drop-zone').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
    await page.click(at[0], at[1]);
    await page.until(`(() => { const v = ${viewBox}; return v[2] === v[3]; })()`, 'a square view');
    const [x, , side] = await page.run(viewBox), ride = await page.run(`window.fair.rideAt('Comet')`);
    assert.ok(x <= ride.x && x + side >= ride.x + ride.w, `the whole Comet is in it (${x}..${x + side}, the ride ${ride.x}..${ride.x + ride.w})`);
    const box = await page.run(`(() => { const r = document.getElementById('fair').getBoundingClientRect(); return [r.width, r.height, r.bottom]; })()`);
    assert.ok(Math.abs(box[0] - box[1]) < 3 && box[2] <= 822, `the picture is a square that fits the window (${box})`);
    await page.shot(path.join(shotsDir('fair-zoom-and-slow'), 'zoom.png'), { width: 1500, height: 820 });
    const people = () => page.run(`window.fair.plan().people.map((p) => ({ id: p.id, ...window.fair.at(p.id) }))`);
    await sleep(500);
    const before = await people();
    await sleep(8000);
    const after = await people();
    for (const p of after) {
      assert.ok(p.y > 500 && p.x > x + side / 2 && p.x < x + side, `${p.id} stands along the bottom of the square's right half (${Math.round(p.x)}, ${Math.round(p.y)})`);
      const was = before.find((q) => q.id === p.id);
      assert.ok(Math.hypot(p.x - was.x, p.y - was.y) < 0.5, `${p.id} stands still`);
    }
    const close = await page.run(`(() => { const r = document.getElementById('unzoom').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
    assert.equal(await page.run(`document.elementFromPoint(${close[0]}, ${close[1]})?.id`), 'unzoom', 'nothing lies over the button');
    assert.match(await page.run(`document.getElementById('unzoom').textContent`), /Back to the fair/);
    const pic = await page.run(`(() => { const r = document.getElementById('fair').getBoundingClientRect(); return [r.x, r.y]; })()`);
    assert.ok(close[0] - pic[0] < 120 && close[1] - pic[1] < 50, `it sits up in the sky, at the picture's top left (${close}, picture ${pic})`);
    await page.click(close[0], close[1]);
    await page.run(`(() => { window.__shot = 1; })()`);
    await page.until(`(${viewBox}).join() === ${JSON.stringify(whole.join())}`, 'the whole fair again');
    assert.equal(await page.run(`document.getElementById('unzoom').hidden`), true);
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('the Comet crawls through its station before each run round, slow enough to press a pencil, then runs fast again', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44862, env: { RULEBOOK_PATH: familyFair() } });
  await running(app);
  const page = await openPage('http://127.0.0.1:44862/fair/');
  try {
    await page.size(1500, 820);
    await page.until(READY, 'the fair');
    // where the front car is, every quarter second for two laps and more
    const car = `(() => { const m = /translate\\(([-\\d.]+) ([-\\d.]+)\\)/.exec(document.querySelector('.coaster-car').getAttribute('transform')); return [Number(m[1]), Number(m[2]), performance.now()]; })()`;
    const seen = [];
    for (let k = 0; k < 120; k++) { seen.push(await page.run(car)); await sleep(250); }
    const speeds = seen.slice(1).map((p, i) => Math.hypot(p[0] - seen[i][0], p[1] - seen[i][1]) / ((p[2] - seen[i][2]) / 1000));
    // the longest run of slow samples, in seconds
    let slow = 0, longest = 0;
    speeds.forEach((v, i) => { slow = v < 25 ? slow + (seen[i + 1][2] - seen[i][2]) / 1000 : 0; longest = Math.max(longest, slow); });
    assert.ok(longest >= 4, `it crawls for four seconds or more (the longest crawl was ${longest.toFixed(1)} s)`);
    assert.ok(speeds.some((v) => v > 90), 'and it still runs');
  } finally { await page.close(); app.stop(); }
});
