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
// The picture given the whole page: the button on its side, pressed once the page has made it a button. The view's own page is put in its frame first
// and draws while the page around it is still reading its words; the button is in the page from the start and does nothing until the page's script
// reaches it, which is when it gets its title. Until 2026-12-25 the tests pressed it as soon as the stations (or the depot) were drawn: on a busy
// machine and on GitHub's runner that was before the button worked, and the picture never had the whole page.
async function wholePage(page) {
  await page.until(`!!document.querySelector('#stop-left .max')?.title`, 'the button that gives a side the whole page, working');
  await page.run(`if (document.body.dataset.max !== 'left') document.querySelector('#stop-left .max').click(); true`);
  await page.until(`document.body.dataset.max === 'left'`, 'the picture given the whole page');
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

test('the Valley Flyer\'s time left: one countdown, on its tag and in the Follows list, going down with the station clock and always making 9:00', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44150, env: { RULEBOOK_PATH: dayOne('railway-time-left-') } });
  const page = await openPage('http://127.0.0.1:44150/railway/', { timeoutMs: 30000 });
  try {
    await page.size(1500, 900);
    await app.api('POST', '/api/world/edit', { ops: [...RULES.map((rule) => ({ op: 'rule', rule, on: true })), { op: 'clock', at: '2026-12-21T08:15:00Z', running: true, speed: 10 }] });
    await page.until('window.railway?.plan()?.trains.find((t) => t.id === "ValleyFlyer")?.waits', 'the Flyer waiting for 9:00');
    await page.run('window.railway.pick("ValleyFlyer"); window.railway.facts.open("follows"); true');
    const LIST = '#facts-pop li.fact .count-down[data-key="ValleyFlyer|timeLeft"]';
    await page.until(`!!document.querySelector(${JSON.stringify(LIST)})`, 'the Flyer\'s time left in the Follows list, counting');
    const departs = Date.parse('2026-12-21T09:00:00Z');
    const samples = [];
    for (let i = 0; i < 30; i++) {
      samples.push(await page.run(`(() => {
        const tag = [...document.querySelectorAll('.train-tag')].find((t) => /Valley Flyer/.test(t.textContent))?.querySelector('.tag-where')?.textContent ?? '';
        return { tag, list: document.querySelector(${JSON.stringify(LIST)})?.textContent ?? '', now: window.railway.now() };
      })()`));
      await new Promise((r) => setTimeout(r, 200));
    }
    // (the tag says it in whole minutes, no seconds: owner, 2026-12-25; the list beside keeps the clock's m:ss)
    const tagLeft = samples.map((s) => { const m = /leaves in (\d+)m\b/.exec(s.tag); assert.ok(m, `the tag says the time left in minutes: "${s.tag}"`); return Number(m[1]) * 60; });
    const listLeft = samples.map((s) => { assert.match(s.list, /^\d+(?::\d{2}){1,2}$/, `the list says it as a clock reads it: "${s.list}"`); return seconds(s.list); });
    samples.forEach((s, i) => {
      const byClock = (departs - Date.parse(s.now)) / 1000;
      assert.ok(Math.abs(byClock - tagLeft[i]) <= 60, `the station clock (${s.now}) and the tag's time left (${s.tag}) make 9:00`);
      assert.ok(Math.abs(listLeft[i] - tagLeft[i]) <= 60, `the list (${s.list}) and the tag (${s.tag}) say the same time left`);
    });
    for (let i = 1; i < samples.length; i++) {
      assert.ok(tagLeft[i] <= tagLeft[i - 1], `the tag's time left never goes up: ${tagLeft.join(', ')}`);
      assert.ok(listLeft[i] <= listLeft[i - 1], `the list's time left never goes up: ${listLeft.join(', ')}`);
    }
    const fell = listLeft[0] - listLeft.at(-1);
    assert.ok(fell > 30 && fell < 90, `at ten times, about ten seconds of time left go by each second (${fell} in six)`);
    assert.ok(tagLeft[0] > 40 * 60 && tagLeft[0] <= 45 * 60, `at 8:15, about 45 minutes left (${tagLeft[0]} s)`);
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
    await wholePage(page);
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

test('the depot stands in the meadow clear of every station and the river, and the tag of the train in it is inside the picture (the frame of the film)', { timeout: 300000 }, async () => {
  // (the line spread across the picture put Hollow End at the right edge, where the depot stood: its shed on Hollow End's platform, its track across
  // the river, and Old Bess's tag under the picture's foot)
  const app = await startApp({ port: 44155, env: { RULEBOOK_PATH: dayOne('railway-depot-') } });
  const page = await openPage('http://127.0.0.1:44155/?stop=Railway', { timeoutMs: 30000 });
  try {
    await page.size(1800, 979);
    await app.api('POST', '/api/world/edit', { ops: [...RULES.map((rule) => ({ op: 'rule', rule, on: true })), { op: 'unstate', subject: 'Millbrook', property: 'isTrackTo', object: 'HollowEnd' }] });
    await page.until(`document.getElementById('stop-editor')?.contentDocument?.querySelector('.depot .depot-shed')`, 'the depot drawn', 30000);
    await wholePage(page);
    await new Promise((r) => setTimeout(r, 2500));
    // (measured in the drawing's own units: a station's house, lamp and platform stand within 70 of it either way, from 140 above it to 30 below)
    const at = await page.run(`(() => {
      const d = document.getElementById('stop-editor').contentDocument, w = d.defaultView, svg = d.getElementById('railway'), toSvg = svg.getScreenCTM().inverse();
      const box = (el) => { const b = el.getBBox(), m = toSvg.multiply(el.getScreenCTM()), ps = [[b.x, b.y], [b.x + b.width, b.y + b.height]].map(([x, y]) => new DOMPoint(x, y).matrixTransform(m));
        return { l: Math.min(ps[0].x, ps[1].x), r: Math.max(ps[0].x, ps[1].x), t: Math.min(ps[0].y, ps[1].y), b: Math.max(ps[0].y, ps[1].y) }; };
      const track = d.querySelector('.depot .depot-track'), depot = [box(track), box(d.querySelector('.depot .depot-shed'))];
      const stations = [...d.querySelectorAll('.station')].map((s) => { const p = w.railway.stationAt(s.dataset.station); return { id: s.dataset.station, box: { l: p.x - 70, r: p.x + 70, t: p.y - 140, b: p.y + 30 } }; });
      const rivers = [...d.querySelectorAll('.river path, .river polygon, .river ellipse')], m = toSvg.multiply(track.getScreenCTM()), len = track.getTotalLength(), wet = [];
      for (let k = 0; k <= len; k += 4) { const q = track.getPointAtLength(k), at = new DOMPoint(q.x, q.y).matrixTransform(m);
        if (rivers.some((r) => r.isPointInFill(at) || r.isPointInStroke(at))) wet.push(Math.round(at.x)); }
      const tag = [...d.querySelectorAll('.train-tag')].find((t) => /Old Bess/.test(t.textContent));
      const foot = document.getElementById('stop-editor').getBoundingClientRect().top + svg.getBoundingClientRect().bottom;
      return { height: svg.viewBox.baseVal.height, depot, stations, wet, tag: tag && box(tag), foot, window: innerHeight };
    })()`);
    const meets = (a, b) => a.l < b.r && b.l < a.r && a.t < b.b && b.t < a.b;
    for (const part of at.depot) for (const s of at.stations) assert.ok(!meets(part, s.box), `the depot is clear of ${s.id} (${JSON.stringify(part)} against ${JSON.stringify(s.box)})`);
    assert.deepEqual(at.wet, [], 'the depot\'s track crosses no river');
    // (the stop's page scrolls its header off: unscrolled, as the film shows it, its frame runs past the window's foot, and the picture must not)
    assert.ok(at.foot <= at.window + 1, `the picture's foot is on the screen (${Math.round(at.foot)} of ${at.window})`);
    assert.ok(at.tag && at.tag.b <= at.height, `Old Bess's tag in the depot is inside the picture (${JSON.stringify(at.tag)}, the picture's foot at ${at.height})`);
  } finally { await page.close(); await app.stop(); }
});

test('beside the Railway, the graph\'s list of what follows and the notes under the picture say the time left as a clock reads it, the list counting it down', { timeout: 300000 }, async () => {
  // (take 8's first scene: with the graph beside the picture, its list said "Valley Flyer time left 5523" and the notes "time left 5533": seconds, standing still)
  const app = await startApp({ port: 44156, env: { RULEBOOK_PATH: dayOne('railway-time-left-graph-') } });
  const page = await openPage('http://127.0.0.1:44156/?stop=Railway', { timeoutMs: 30000 });
  try {
    // The graph beside the picture hears the world a second and a half after it asked, as on a busy runner. The stop's page has a second graph, the hidden
    // panel of versions (#stop-panel, graph.html?frame=world), which counts the same value on looks of its own. Until 2026-12-27 the test read the first
    // frame that had the value: the panel's while the graph beside had not drawn yet, then the graph beside's, a count of its own a second behind, so the
    // reading went up (the nightly of f402c29: 2690, 2688, 2690). The list read is the graph beside's, and with its looks late it is held to count down.
    await page.inEveryPage(`(() => { if (!/frame=graph/.test(location.search)) return; const real = window.fetch;
      window.fetch = async (what, ...rest) => { const r = await real.call(window, what, ...rest); if (/\\/api\\/world$/.test(new URL(what?.url ?? what, location.href).pathname)) await new Promise((ok) => setTimeout(ok, 1500)); return r; }; })()`);
    await page.goto('http://127.0.0.1:44156/?stop=Railway');
    await page.size(1800, 979);
    await app.api('POST', '/api/world/edit', { ops: [...RULES.map((rule) => ({ op: 'rule', rule, on: true })), { op: 'clock', at: '2026-12-21T08:15:00Z', running: true, speed: 10 }] });
    if (await page.run(`document.body.dataset.max === 'left'`)) await page.run(`document.querySelector('#stop-left .max').click(); true`);
    const LIST = `document.getElementById('stop-world').contentDocument?.querySelector('li[data-derived="timeLeft"] .count-down')`;
    await page.until(`!!(${LIST})`, 'the time left counting in the graph\'s list beside the picture', 40000);
    const seen = [];
    for (let i = 0; i < 15; i++) { const t = await page.run(`(${LIST})?.textContent ?? ''`); assert.match(t, /^\d+(?::\d{2}){1,2}$/, `the list says it as a clock reads it: "${t}"`); seen.push(seconds(t)); await new Promise((r) => setTimeout(r, 200)); }
    assert.ok(seen.at(-1) < seen[0] && seen.every((v, i) => !i || v <= seen[i - 1]), `it counts down, never up: ${seen.join(', ')}`);
    const note = await page.run(`[...document.getElementById('stop-editor').contentDocument.querySelectorAll('main *, #under *')].map((el) => el.textContent).find((t) => /^\\s*time left /.test(t ?? '')) ?? [...document.getElementById('stop-editor').contentDocument.querySelectorAll('main li, main span, main div, #under li, #under small')].map((el) => el.textContent).find((t) => /time left/.test(t) && t.length < 60) ?? ''`);
    assert.match(note, /time left \d+(?::\d{2}){1,2}/, `the notes under the picture say it as a clock reads it: "${note}"`);
  } finally { await page.close(); await app.stop(); }
});

test('the station clock is never drawn without its time: drawn again (a change of the world, a new size), it tells the time at once', { timeout: 300000 }, async () => {
  // (take 8: a frame of the film caught the clock's plate empty just after the picture was drawn again: its digits were written at the next frame)
  const app = await startApp({ port: 44157, env: { RULEBOOK_PATH: dayOne('railway-clock-drawn-') } });
  const page = await openPage('http://127.0.0.1:44157/railway/', { timeoutMs: 30000 });
  try {
    await page.size(1500, 900);
    await page.until('!!document.querySelector("#station-clock .station-clock-digits")?.textContent', 'the station clock');
    await page.run(`window.__emptyClock = []; new MutationObserver((ms) => { for (const m of ms) for (const n of m.addedNodes) for (const d of [n, ...(n.querySelectorAll?.('.station-clock-digits') ?? [])]) if (d.classList?.contains('station-clock-digits') && !d.textContent) window.__emptyClock.push(Date.now()); }).observe(document.getElementById('railway'), { childList: true, subtree: true }); true`);
    for (let i = 0; i < 3; i++) { await page.run(`window.dispatchEvent(new Event('resize')); true`); await new Promise((r) => setTimeout(r, 900)); }
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'rule', rule: 'symmetric', on: true }] });
    await page.until('document.querySelectorAll(".track[data-one-way=yes]").length === 0', 'drawn again for the change');
    assert.deepEqual(await page.run('window.__emptyClock'), [], 'every time the clock was drawn, it told the time');
  } finally { await page.close(); await app.stop(); }
});

test('a train\'s tag says what holds now: a way lost and found again with the clock stopped, it says the time left again, not "no known way"', { timeout: 300000 }, async () => {
  // (take 8's scene 9 opened with the Flyer's tag saying "no known way to Hollow End" on a tag no longer red: the count it showed before the way was lost was
  // the same number, so the tag kept the words of the moment between)
  const app = await startApp({ port: 44158, env: { RULEBOOK_PATH: dayOne('railway-tag-now-') } });
  const edit = (...ops) => app.api('POST', '/api/world/edit', { ops });
  const page = await openPage('http://127.0.0.1:44158/railway/', { timeoutMs: 30000 });
  const tag = () => page.run(`[...document.querySelectorAll('.train-tag')].find((t) => /Valley Flyer/.test(t.textContent))?.querySelector('.tag-where')?.textContent ?? ''`);
  try {
    await page.size(1500, 900);
    await edit(...RULES.map((rule) => ({ op: 'rule', rule, on: true })), { op: 'clock', at: '2026-12-21T08:42:00Z', running: false });
    await page.until(`/leaves in 18m/.test([...document.querySelectorAll('.train-tag')].find((t) => /Valley Flyer/.test(t.textContent))?.textContent ?? '')`, 'the Flyer leaving in 18 minutes');
    await edit({ op: 'unstate', subject: 'Millbrook', property: 'isTrackTo', object: 'HollowEnd' });
    await page.until(`/no known way/.test([...document.querySelectorAll('.train-tag')].find((t) => /Valley Flyer/.test(t.textContent))?.textContent ?? '')`, 'no known way, the track taken up');
    await edit({ op: 'state', subject: 'Millbrook', property: 'isTrackTo', object: 'HollowEnd' });
    await page.until('window.railway.plan().trains.find((t) => t.id === "ValleyFlyer").canGet', 'a way again');
    await new Promise((r) => setTimeout(r, 600));
    assert.match(await tag(), /leaves in 18m/, 'the tag says the time left again');
  } finally { await page.close(); await app.stop(); }
});
