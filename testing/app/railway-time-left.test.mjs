// The Valley Flyer's time left, and room on the line (owner, 2026-12-22, take 7 of the Valley Flyer film):
//   at 3:45 "it's showing the countdown, maybe the most important part of the concluded facts, and the numbers are all over the map. We need one countdown
//   of 'time left' that actually moves in the right direction". The Follows list counted the world's minutes to go down as if they were seconds (the
//   shared countdown read every formula holding a seconds difference from NOW() as a count of seconds, even one divided into minutes), ten a second at the
//   clock's speed, and each look put them back up; the train's tag said something else again. Now the world works out ONE value, the seconds left
//   (time left), read as a clock reads it on the tag and in the list alike, and with the station clock it always makes the departure.
//   "The paths are all great - but they are too clumsy ... The train doesn't even have enough room to turn around ... make all of the tracks longer ...
//   make the trains just slightly smaller ... There is almost 3 inches off the tracks to the right, and 2" off the left side": the picture kept its
//   proportions inside a wider frame (bands of sky either side), and the line was laid inside a fixed width.
// Run: node --test testing/app/railway-time-left.test.mjs        (ports 44150, 44153)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir, shotsDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function dayOne(prefix) {
  const hubPath = path.join(tempDir(prefix), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds/valley-line-day-one.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const RULES = ['subclass', 'symmetric', 'domain', 'subproperty', 'transitive', 'chain', 'inverse'];
// "55:08" or "1:02:03" -> seconds
const seconds = (text) => String(text).split(':').reduce((a, b) => a * 60 + Number(b), 0);

test('a value worked out as seconds from now counts down as seconds; one divided into minutes is not counted as seconds', async () => {
  const { countsDown } = await import('../../app/public/street/scene/countdown.js');
  assert.equal(typeof countsDown, 'function', 'the shared countdown says which formulas count down');
  assert.ok(countsDown('=DATETIME_DIFF({{pollsCloseAt}}, NOW(), "seconds")'));
  assert.ok(countsDown('=IF(DATETIME_DIFF({{stageEndsAt}}, NOW(), "seconds") > 0, DATETIME_DIFF({{stageEndsAt}}, NOW(), "seconds"), 0)'));
  assert.ok(!countsDown('=IF(DATETIME_DIFF({{departsAt}}, NOW(), "seconds") > 0, ROUND(DATETIME_DIFF({{departsAt}}, NOW(), "seconds") / 60, 0), 0)'), 'minutes are not seconds');
  assert.ok(!countsDown('=DATETIME_DIFF(NOW(), {{departsAt}}, "seconds") >= 0'), 'a yes or no counts nothing');
});

test('the Valley Flyer\'s time left: one countdown, on its tag and in the Follows list, going down with the station clock and always making 9:40', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44150, env: { RULEBOOK_PATH: dayOne('railway-time-left-') } });
  const page = await openPage('http://127.0.0.1:44150/railway/', { timeoutMs: 30000 });
  try {
    await page.size(1500, 900);
    await app.api('POST', '/api/world/edit', { ops: [...RULES.map((rule) => ({ op: 'rule', rule, on: true })), { op: 'clock', at: '2026-12-21T08:15:00Z', running: true, speed: 10 }] });
    await page.until('window.railway?.plan()?.trains.find((t) => t.id === "ValleyFlyer")?.waits', 'the Flyer waiting for 9:40');
    await page.run('window.railway.pick("ValleyFlyer"); window.railway.facts.open("follows"); true');
    const LIST = '#facts-pop li.fact .count-down[data-key="ValleyFlyer|timeLeft"]';
    await page.until(`!!document.querySelector(${JSON.stringify(LIST)})`, 'the Flyer\'s time left in the Follows list, counting');
    const departs = Date.parse('2026-12-21T09:40:00Z');
    const samples = [];
    for (let i = 0; i < 30; i++) {
      samples.push(await page.run(`(() => {
        const tag = [...document.querySelectorAll('.train-tag')].find((t) => /Valley Flyer/.test(t.textContent))?.querySelector('.tag-where')?.textContent ?? '';
        return { tag, list: document.querySelector(${JSON.stringify(LIST)})?.textContent ?? '', now: window.railway.now() };
      })()`));
      await new Promise((r) => setTimeout(r, 200));
    }
    const tagLeft = samples.map((s) => { const m = /leaves in (\d+(?::\d{2}){1,2})\b/.exec(s.tag); assert.ok(m, `the tag says the time left as a clock reads it: "${s.tag}"`); return seconds(m[1]); });
    const listLeft = samples.map((s) => { assert.match(s.list, /^\d+(?::\d{2}){1,2}$/, `the list says it as a clock reads it: "${s.list}"`); return seconds(s.list); });
    samples.forEach((s, i) => {
      const byClock = (departs - Date.parse(s.now)) / 1000;
      assert.ok(Math.abs(byClock - tagLeft[i]) <= 3, `the station clock (${s.now}) and the tag's time left (${s.tag}) make 9:40`);
      assert.ok(Math.abs(listLeft[i] - tagLeft[i]) <= 4, `the list (${s.list}) and the tag (${s.tag}) say the same time left`);
    });
    for (let i = 1; i < samples.length; i++) {
      assert.ok(tagLeft[i] <= tagLeft[i - 1], `the tag's time left never goes up: ${tagLeft.join(', ')}`);
      assert.ok(listLeft[i] <= listLeft[i - 1], `the list's time left never goes up: ${listLeft.join(', ')}`);
    }
    const fell = tagLeft[0] - tagLeft.at(-1);
    assert.ok(fell > 30 && fell < 90, `at ten times, about ten seconds of time left go by each second (${fell} in six)`);
    assert.ok(tagLeft[0] > 80 * 60 && tagLeft[0] <= 85 * 60, `at 8:15, about 85 minutes left (${tagLeft[0]} s)`);
  } finally { await page.close(); await app.stop(); }
});

test('the whole frame is the picture, the line laid across all of it, and every piece of track long enough for a train to turn round on (the triangle of take 7)', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44153, env: { RULEBOOK_PATH: dayOne('railway-room-') } });
  const edit = (...ops) => app.api('POST', '/api/world/edit', { ops });
  const page = await openPage('http://127.0.0.1:44153/?stop=Railway', { timeoutMs: 30000 });
  const inFrame = (expr) => page.run(`(() => { const w = document.getElementById('stop-editor')?.contentWindow; const d = w?.document; if (!d?.querySelector('.station')) return null; return (${expr}); })()`);
  const stations = (n) => page.until(`document.getElementById('stop-editor')?.contentDocument?.querySelectorAll('.station').length === ${n}`, `${n} stations`, 30000);
  const look = () => page.run(`document.getElementById('stop-editor').contentWindow.postMessage({ type: 'erb-look' }, location.origin); true`);
  try {
    // the film's stage: the app at 1800 x 979, the picture given the whole page
    await page.size(1800, 979);
    await edit(...RULES.map((rule) => ({ op: 'rule', rule, on: true })), { op: 'unstate', subject: 'Millbrook', property: 'isTrackTo', object: 'HollowEnd' });
    await stations(2);
    await page.run(`document.querySelector('#stop-left .max').click(); true`);
    await page.until(`document.body.dataset.max === 'left'`, 'the picture given the whole page');
    // grown as the film grows it, a station at a time, the map looking in between
    for (const ops of [
      [{ op: 'join', label: 'Ashford', portrait: 'Ashford' }], [{ op: 'state', subject: 'Millbrook', property: 'isTrackTo', object: 'Ashford' }],
      [{ op: 'state', subject: 'Ashford', property: 'isTrackTo', object: 'HollowEnd' }],
      [{ op: 'join', label: 'Pinecrest', portrait: 'Pinecrest' }], [{ op: 'state', subject: 'Ashford', property: 'isTrackTo', object: 'Pinecrest' }],
      [{ op: 'state', subject: 'OldBess', property: 'isAt', object: 'Pinecrest' }],
      [{ op: 'unstate', subject: 'Ashford', property: 'isTrackTo', object: 'HollowEnd' }, { op: 'state', subject: 'Ashford', property: 'isOutOfServiceTo', object: 'HollowEnd' }],
      [{ op: 'state', subject: 'Pinecrest', property: 'isTrackTo', object: 'HollowEnd' }],
    ]) { await edit(...ops); await look(); await new Promise((r) => setTimeout(r, 700)); }
    await stations(4);
    await new Promise((r) => setTimeout(r, 1500));
    const at = await inFrame(`(() => {
      const s = d.getElementById('railway'), r = s.getBoundingClientRect(), v = s.viewBox.baseVal, f = document.getElementById('stop-editor').getBoundingClientRect();
      const xs = ['Millbrook', 'Ashford', 'Pinecrest', 'HollowEnd'].map((id) => w.railway.stationAt(id).x);
      const tracks = [...d.querySelectorAll('.track[data-closed="no"] .ballast')].map((p) => ({ key: p.closest('.track').dataset.track, len: p.getTotalLength() }));
      // (a train's length along the track, from the front of its engine to the end of its last car, in the drawing's own units)
      const trains = [...d.querySelectorAll('.train')].map((t) => ({ id: t.dataset.train, len: w.railway.trainAt(t.dataset.train)?.length }));
      return { box: { w: r.width, h: r.height }, frame: { w: f.width, h: f.height }, view: { w: v.width, h: v.height }, xs, tracks, trains };
    })()`);
    const aspect = at.box.w / at.box.h, drawn = at.view.w / at.view.h;
    assert.ok(Math.abs(aspect - drawn) / aspect < 0.02, `the drawing has the shape of the frame it fills, no bands either side (frame ${aspect.toFixed(3)}, drawing ${drawn.toFixed(3)})`);
    assert.ok(at.box.w >= at.frame.w - 4, `the picture is as wide as its frame (${Math.round(at.box.w)} of ${Math.round(at.frame.w)})`);
    const [left, right] = [Math.min(...at.xs), Math.max(...at.xs)];
    assert.ok(left <= at.view.w * 0.14, `the line begins near the left edge (${Math.round(left)} of ${Math.round(at.view.w)})`);
    assert.ok(right >= at.view.w * 0.86, `and ends near the right edge (${Math.round(right)} of ${Math.round(at.view.w)})`);
    const longest = Math.max(...at.trains.map((t) => t.len));
    assert.ok(longest > 0, `every train has a length (${JSON.stringify(at.trains)})`);
    for (const t of at.tracks) assert.ok(t.len >= 2.4 * longest, `the track ${t.key} is long enough to turn a train round on (${Math.round(t.len)}, the longest train ${Math.round(longest)})`);
    await page.shot(path.join(shotsDir('railway'), 'railway-room.png'), { width: 1800, height: 979 });
  } finally { await page.close(); await app.stop(); }
});
