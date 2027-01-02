// The Railway (app/public/railway/), a visualizer of a world of type Town: a line of stations in a valley drawn from GET /api/world, with the terms it
// draws bound by the platform's catalog (worlds/administration.world.json: the Railway's widgets). The Valley Line (worlds/valley-line.world.json) is the
// built-in world that shows it. What it holds: each piece of track is stated once, one way, and drawn once; the way back is the Symmetric rule's; which
// station can reach which is concluded (track is a subproperty of "can reach", which is transitive) and lit when a station is picked; whether a train can
// get where it heads is a chain (is at, then can reach); a click on a piece of track takes it up and the line splits, a drag from station to station lays
// one; and the page names no term of any world.
// Run: node --test testing/app/railway-visualizer.test.mjs        (ports 44041-44049)
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { widgetBindings } from '../../app/lib/catalog.mjs';
import { railwayPlan, mapOf, riverOf } from '../../app/public/railway/plan.js';
import { openPage, openListFor } from './browser.mjs';
import { shotsDir } from '../her-app/lib.mjs';

const SHOTS = shotsDir('railway');
const RAILWAY = path.join(PROJECT, 'app/public/railway');
const WIDGETS = ['RailStation', 'RailTrack', 'Reach', 'RailTrain', 'Signalling'];
// (the widgets of a railway whose engines and bridges are individuals of their own: railway-engines-and-bridges.test.mjs)
const RAILROAD = ['RailEngine', 'RailBridge', 'RailSignal', 'OnBoard'];
const box = (sel) => `(() => { const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`;
// A point of the map (its own measures) on the screen.
const onScreen = (x, y) => `(() => { const s = document.getElementById('railway'), p = s.createSVGPoint(); p.x = ${x}; p.y = ${y}; const q = p.matrixTransform(s.getScreenCTM()); return { x: q.x, y: q.y }; })()`;

let app;
before(async () => {
  const hubPath = path.join(tempDir('railway-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds/valley-line.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  app = await startApp({ port: 44041, env: { RULEBOOK_PATH: hubPath } });
});
after(() => app?.stop());

test('the page names no term of any world: the catalog binds every one it draws', () => {
  const bindings = widgetBindings(JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds/administration.world.json'), 'utf8')));
  const terms = new Set(WIDGETS.flatMap((w) => Object.values(bindings[w].roles)));
  assert.deepEqual([...terms].sort(), ['Express', 'Freight', 'Junction', 'SignalBox', 'Station', 'Terminus', 'Train', 'canGetTo', 'canReach', 'controls', 'departsAt', 'hasLeft', 'headsTo', 'isAt', 'isOutOfServiceTo', 'isTrackTo', 'timeLeft']);
  const found = [];
  for (const file of fs.readdirSync(RAILWAY).filter((f) => f.endsWith('.js'))) fs.readFileSync(path.join(RAILWAY, file), 'utf8').split('\n').forEach((line, i) => {
    const code = line.replace(/^\s*\/\/.*$/, '').replace(/\s\/\/\s.*$/, '');
    for (const term of terms) if (new RegExp(`(['"\`])${term}\\1`).test(code)) found.push(`${file}:${i + 1} ${term}`);
  });
  assert.deepEqual(found, []);
});

test('The Valley Line: six stations and the track between them drawn once; a station picked lights what the world says it can reach; a track clicked away splits the line, a drag lays it again', { timeout: 300000 }, async () => {
  const world = await app.api('GET', '/api/world');
  // What the rules conclude, before anything is drawn: the way back of every piece of track, where every station can reach, which train can get where.
  const holds = (s, p, o) => world.links.find((l) => l.subject === s && l.property === p && l.object === o);
  assert.ok(holds('Ashford', 'isTrackTo', 'Millbrook') && !holds('Ashford', 'isTrackTo', 'Millbrook').stated && holds('Ashford', 'isTrackTo', 'Millbrook').rules.includes('symmetric'), 'the way back is concluded');
  assert.ok(holds('HollowEnd', 'canReach', 'Pinecrest')?.rules.includes('transitive'), 'Hollow End can reach Pinecrest, four pieces of track away, concluded');
  assert.ok(holds('ValleyFlyer', 'canGetTo', 'HollowEnd')?.rules.includes('chain'), 'the Valley Flyer can get to Hollow End, by the chain');
  assert.ok(world.isA.some((m) => m.individual === 'Ashford' && m.class === 'Station' && !m.stated && m.rules.includes('domain')), 'Ashford is a station because track goes there');

  const page = await openPage('http://127.0.0.1:44041/railway/', { timeoutMs: 30000 });
  try {
    await page.size(1500, 900);
    await page.until('window.railway?.plan() && document.querySelectorAll(".station").length === 6', 'the six stations');
    assert.deepEqual(await page.run('Object.fromEntries([...document.querySelectorAll(".station")].map((el) => [el.dataset.station, el.dataset.kind]))'),
      { Millbrook: 'terminus', Ashford: 'station', Riverside: 'junction', Stonebridge: 'station', HollowEnd: 'terminus', Pinecrest: 'terminus' },
      'each station as what it most specifically is (a Junction or a Terminus is a Station by the Subclass rule; Ashford by Domain and range)');
    assert.equal(await page.run('document.querySelector(".station[data-station=Ashford]").classList.contains("concluded")'), true, 'Ashford\'s board says it is only concluded a station');
    // A piece of track drawn once, though it holds both ways: five pieces, none of them one way.
    assert.equal(await page.run('document.querySelectorAll(".track").length'), 5);
    assert.equal(await page.run('document.querySelectorAll(".track[data-one-way=yes]").length'), 0, 'the Symmetric rule says the way back of every piece');
    assert.ok(await page.run('document.querySelectorAll(".bridge").length') >= 1, 'a bridge where the track crosses the river');
    assert.equal(await page.run('document.querySelectorAll(".signal-box").length'), 1, 'the signal box beside Riverside');
    assert.deepEqual(await page.run('window.railway.plan().carried.map((c) => c.id)'), ['Biscuit'], 'the station cat is carried');
    assert.ok(await page.run('[...document.querySelectorAll("#carried-kinds .carried-kind")].some((d) => d.dataset.kind === "napsAt")'), 'and so is napping');
    // Both trains can get where they head, so both run along the track.
    await page.until('window.railway.trainAt("ValleyFlyer")?.runs && window.railway.trainAt("OldBess")?.runs', 'both trains running');
    // Each runs the shortest way to where it heads, calling at the stations on the way and nowhere else (the Flyer does not go up the branch to Pinecrest).
    const routes = await page.run('Object.fromEntries(window.railway.plan().trains.map((t) => [t.id, t.route]))');
    assert.deepEqual(routes.ValleyFlyer, ['Millbrook', 'Ashford', 'Riverside', 'Stonebridge', 'HollowEnd']);
    assert.deepEqual(routes.OldBess, ['Stonebridge', 'Riverside', 'Pinecrest']);
    // The Valley Flyer runs the way there and back: one leg there and one back.
    assert.equal((await page.run('window.railway.trainAt("ValleyFlyer")')).legs, 2);
    const flyer = await page.run('window.railway.trainAt("ValleyFlyer")');
    await page.until(`window.railway.trainAt("ValleyFlyer").s > ${flyer.s + 20}`, 'the Valley Flyer on its way');
    assert.match(await page.run('document.querySelector(".train-tag:not(.cannot) .tag-where").textContent'), /^to /);
    // Double track: four rails to every piece, and a train runs on the line on its left, so going out and coming back it is on different lines.
    assert.equal(await page.run('document.querySelectorAll(".track .rail").length'), 4 * 5);
    const side = `(() => { const t = window.railway.trainAt("ValleyFlyer"), a = window.railway.stationAt("Millbrook"), b = window.railway.stationAt("Ashford");
      const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy); return ((t.x - a.x) * dy - (t.y - a.y) * dx) / len; })()`;
    await page.run('window.railway.place("ValleyFlyer", 0, 60)'); await page.run('window.railway.hold(true)'); await new Promise((r) => setTimeout(r, 300));
    const out = await page.run(side);
    await page.run(`window.railway.place("ValleyFlyer", 1, window.railway.trainAt("ValleyFlyer").len - 60)`); await new Promise((r) => setTimeout(r, 300));
    const back = await page.run(side);
    await page.run('window.railway.hold(false)');
    assert.ok(Math.abs(out) > 6 && Math.abs(back) > 6 && Math.sign(out) !== Math.sign(back), `out on one line, back on the other (${out.toFixed(1)}, ${back.toFixed(1)} from the middle)`);

    // A train running under a pointer that rests on the map opens no card: its pencil slides under the pointer, nobody pointed at it (owner, 2026-12-22,
    // the Valley Flyer film: Old Bess's card opened as she ran under the pointer). Pointed at while it stands, its card opens as before.
    const flyerPen = `(() => { const r = document.querySelector('.train[data-train="ValleyFlyer"] .pencil').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`;
    let ahead = null;
    for (let i = 0; i < 40 && !ahead; i++) {
      const a = await page.run(flyerPen); await new Promise((r) => setTimeout(r, 120)); const b = await page.run(flyerPen);
      const d = Math.hypot(b.x - a.x, b.y - a.y);
      if (d > 4) ahead = { x: b.x + (b.x - a.x) / d * 14, y: b.y + (b.y - a.y) / d * 14 };
    }
    assert.ok(ahead, 'the Valley Flyer moving');
    await page.hover(ahead.x, ahead.y);
    await new Promise((r) => setTimeout(r, 1500));
    assert.equal(await page.run('!!document.getElementById("card-pop") && !document.getElementById("card-pop").hidden'), false, 'no card opened by a train running under the pointer');
    // Nor by one that comes to a stop under it: the pointer rests where the Flyer's pencil will stand, and the Flyer is put there and held.
    await page.run('window.railway.hold(true)');
    const stand = await page.run('(() => { const t = window.railway.trainAt("ValleyFlyer"); return { leg: t.leg, s: t.s }; })()');
    await page.run(`window.railway.place("ValleyFlyer", ${stand.leg}, ${stand.s + 80})`); await new Promise((r) => setTimeout(r, 300));
    const there = await page.run(flyerPen);
    await page.run(`window.railway.place("ValleyFlyer", ${stand.leg}, ${stand.s})`); await new Promise((r) => setTimeout(r, 300));
    await page.hover(there.x, there.y); await new Promise((r) => setTimeout(r, 600));
    await page.run(`window.railway.place("ValleyFlyer", ${stand.leg}, ${stand.s + 80})`);
    await new Promise((r) => setTimeout(r, 1500));
    assert.equal(await page.run('!!document.getElementById("card-pop") && !document.getElementById("card-pop").hidden'), false, 'no card opened by a train that stopped under the pointer');
    // Pointed at while it stands, its card opens.
    await page.hover(there.x - 30, there.y - 30); await page.hover(there.x, there.y);
    await page.until('!!document.getElementById("card-pop") && !document.getElementById("card-pop").hidden', 'the card opened by pointing at the pencil');
    await page.run('window.railway.hold(false)');
    await page.run('document.querySelector("#card-pop .x, #card-pop [data-close], #card-pop button")?.click()');
    await page.hover(5, 895);

    // A click on Millbrook picks it: every station the world says it can reach lights up.
    const mill = await page.run(box('.station[data-station="Millbrook"] .board'));
    await page.click(mill.x, mill.y);
    await page.until('window.railway.picked() === "Millbrook"', 'Millbrook picked');
    const reach = (from) => world.links.filter((l) => l.property === 'canReach' && l.subject === from && l.object !== from).map((l) => l.object).sort();
    assert.deepEqual(await page.run('window.railway.lit()'), reach('Millbrook'));
    assert.deepEqual(reach('Millbrook'), ['Ashford', 'HollowEnd', 'Pinecrest', 'Riverside', 'Stonebridge']);
    assert.match(await page.run('document.getElementById("reach-head").textContent'), /^Millbrook can reach 5/);
    assert.match(await page.run('document.getElementById("reach-why").textContent'), /Transitive/);
    assert.equal(await page.run('document.querySelectorAll(".track.lit").length'), 5);
    await page.hover(5, 895);
    await new Promise((r) => setTimeout(r, 1200));
    fs.mkdirSync(SHOTS, { recursive: true });
    await page.shot(path.join(SHOTS, 'railway.png'), { width: 1500, height: 900 });

    // Pointing at Riverside draws its links between the things drawn (the LinksOnHover widget): the track stated, the track concluded back, the box.
    await page.run('window.railway.point("Riverside")');
    const related = await page.run('window.railway.related()');
    assert.ok(related.some((l) => l.s === 'Ashford' && l.o === 'Riverside' && l.state === 'stated'), 'track from Ashford, stated');
    assert.ok(related.some((l) => l.s === 'Riverside' && l.o === 'Ashford' && l.state === 'concluded'), 'track back to Ashford, concluded');
    assert.ok(related.some((l) => l.s === 'RiversideBox' && l.o === 'Riverside'), 'the signal box controls it');
    assert.ok(!related.some((l) => l.words === 'can reach'), 'where it can reach is lit, not drawn as lines');
    await page.shot(path.join(SHOTS, 'railway-hover.png'), { width: 1500, height: 900 });
    await page.run('window.railway.point(null)');

    // A click on the piece of track between Riverside and Stonebridge takes it up: the line splits, Millbrook reaches only its side, and both trains say they cannot reach.
    const [A, B] = await page.run('[window.railway.stationAt("Riverside"), window.railway.stationAt("Stonebridge")]');
    const cutAt = { x: (A.x + B.x) / 2 - (B.x - A.x) * 0.2, y: (A.y + B.y) / 2 - (B.y - A.y) * 0.2 }, mid = await page.run(onScreen(cutAt.x, cutAt.y));
    // (a train runs over it now and then: the trains are held still at a moment the track there is clear, and clicked then)
    await page.until(`window.railway.hold(document.elementFromPoint(${mid.x}, ${mid.y})?.classList.contains('track-hit'))`, 'the track clear of trains');
    await page.click(mid.x, mid.y);
    await page.run('window.railway.hold(false)');
    await page.until('document.querySelectorAll(".track").length === 4', 'the track taken up');
    let now = await app.api('GET', '/api/world');
    assert.ok(!now.links.some((l) => l.property === 'isTrackTo' && [l.subject, l.object].sort().join() === 'Riverside,Stonebridge'), 'neither way holds any more');
    await page.until('window.railway.lit().join() === "Ashford,Pinecrest,Riverside"', 'Millbrook reaches only its side of the line');
    assert.match(await page.run('document.getElementById("reach-head").textContent'), /^Millbrook can reach 3/);
    await page.until('document.querySelectorAll(".train-tag.cannot").length === 2', 'both trains say they cannot reach');
    assert.deepEqual(await page.run('[...document.querySelectorAll(".train-tag.cannot .tag-where")].map((t) => t.textContent).sort()'), ['no known way to Hollow End', 'no known way to Pinecrest'], 'an open world: no way is known, not that there is none');
    assert.equal(await page.run('window.railway.trainAt("ValleyFlyer").runs'), false, 'the Valley Flyer stands at Millbrook');
    assert.deepEqual(await page.run('window.railway.stationAt("Stonebridge")'), B, 'nothing moved: the line split where it was');
    await page.hover(5, 895);
    await new Promise((r) => setTimeout(r, 900));
    await page.shot(path.join(SHOTS, 'railway-split.png'), { width: 1500, height: 900 });

    // Dragged with the mouse from Riverside to Stonebridge, a piece of track is laid: stated one way, the way back concluded, the line whole again.
    const from = await page.run(box('.station[data-station="Riverside"] .board'));
    const to = await page.run(box('.station[data-station="Stonebridge"] .board'));
    await page.drag(from.x, from.y, to.x, to.y, { steps: 14 });
    await page.until('document.querySelectorAll(".track").length === 5', 'the track laid again');
    now = await app.api('GET', '/api/world');
    assert.ok(now.links.some((l) => l.subject === 'Riverside' && l.property === 'isTrackTo' && l.object === 'Stonebridge' && l.stated), 'stated in the world');
    assert.ok(now.links.some((l) => l.subject === 'Stonebridge' && l.property === 'isTrackTo' && l.object === 'Riverside' && !l.stated), 'the way back concluded');
    await page.until('window.railway.lit().length === 5 && !document.querySelector(".train-tag.cannot")', 'Millbrook reaches the whole line, and both trains can go');
    await page.hover(5, 895);

    // A fact changed elsewhere is drawn within seconds: with the Symmetric rule off the track holds only the way it is stated, and Hollow End reaches nothing.
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'rule', rule: 'symmetric', on: false }] });
    await page.until('document.querySelectorAll(".track[data-one-way=yes]").length === 5', 'every piece one way');
    await page.run('window.railway.pick("HollowEnd")');
    await page.until('window.railway.lit().length === 0 && /no other station/.test(document.getElementById("reach-head").textContent)', 'Hollow End reaches nothing');
    await page.run('window.railway.pick("Millbrook")');
    await page.until('window.railway.lit().join() === "Ashford,HollowEnd,Riverside,Stonebridge"', 'Millbrook reaches down the line only: Pinecrest\'s track is stated towards Riverside');
    await page.hover(5, 895);
    await new Promise((r) => setTimeout(r, 900));
    await page.shot(path.join(SHOTS, 'railway-one-way.png'), { width: 1500, height: 900 });
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'rule', rule: 'symmetric', on: true }] });
    await page.until('document.querySelectorAll(".track[data-one-way=yes]").length === 0', 'both ways again');

    // A click on a station's pencil opens the card the Street opens, for that station.
    const pen = await page.run(box('.station[data-station="Pinecrest"] .pencil'));
    await page.click(pen.x, pen.y);
    await page.until(`(() => { const pop = document.getElementById('card-pop'); const c = pop && !pop.hidden && pop.querySelector('iframe').contentDocument; return c && c.querySelector('#person-pop input.name')?.value === 'Pinecrest'; })()`, 'the card of Pinecrest');
    await page.shot(path.join(SHOTS, 'railway-card.png'), { width: 1500, height: 900 });
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); }
});

test('the Railway is a tab of the first stop for a world of type Town', { timeout: 120000 }, async () => {
  const { type, visualizers } = await app.api('GET', '/api/visualizers');
  assert.equal(type, 'Town');
  const railway = visualizers.find((v) => v.id === 'Railway');
  assert.deepEqual([railway?.page, railway?.hosting, railway?.canShow], ['/railway/', 'in-page', true]);
  assert.deepEqual(Object.keys(railway.widgets).sort(), [...WIDGETS, ...RAILROAD, 'LinksOnHover', 'Unknowns'].sort());
  assert.equal(railway.widgets.Reach.roles.reaches, 'canReach', 'the terms are the catalog\'s');
  const page = await openPage('http://127.0.0.1:44041/?stop=street&visualizer=Railway', { timeoutMs: 30000 });
  try {
    await page.until(`document.querySelector('#steps .step[data-view=Railway]')`, 'the Railway tab');
    assert.equal(await page.run(`document.querySelector('#steps .step.here').dataset.view`), 'Railway');
    assert.match(await page.run(`document.getElementById('stop-editor').src`), /\/railway\//);
    await page.until(`(() => { const d = document.getElementById('stop-editor').contentDocument; return d && d.defaultView.railway?.plan() && d.querySelectorAll('.station').length === 6; })()`, 'the railway in the left frame');
    await page.size(1500, 900);
    await new Promise((r) => setTimeout(r, 800));
    await page.shot(path.join(SHOTS, 'railway-in-stop.png'), { width: 1500, height: 900 });
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); }
});

test('given the whole page in a stop, the picture fits the frame: nothing of it is below the frame\'s foot', { timeout: 120000 }, async () => {
  // (owner, 2026-12-22, of the film: "most of the first 5m (at least) should be with the picture full screen". Maximised, the picture was sized by its width
  // alone, so on a wide screen it ran taller than the frame and its foot (the trains' tags, the depot) was cut off.)
  // (the day-one world: two stations, so the narrowest map, the tallest for its width)
  const hubPath = path.join(tempDir('railway-fit-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds/valley-line-day-one.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  const fit = await startApp({ port: 44044, env: { RULEBOOK_PATH: hubPath } });
  const page = await openPage('http://127.0.0.1:44044/?stop=Railway', { timeoutMs: 30000 });
  try {
    await page.size(1800, 979);
    const inside = () => page.run(`(() => { const f = document.getElementById('stop-editor'), d = f.contentDocument, s = d?.getElementById('railway'); if (!s || !d.querySelector('.station')) return null; const r = s.getBoundingClientRect(); return { bottom: Math.round(r.bottom), height: f.clientHeight, width: Math.round(r.width) }; })()`);
    await page.until(`(${inside.toString().length} && (() => { const d = document.getElementById('stop-editor').contentDocument; return !!d?.querySelector('.station'); })())`, 'the Railway drawn in the stop');
    // (pressed once the page has made it a button, which is when it gets its title: railway-time-left.test.mjs wholePage says why)
    await page.until(`!!document.querySelector('#stop-left .max')?.title`, 'the button that gives a side the whole page, working');
    await page.run(`document.querySelector('#stop-left .max').click(); true`);
    await page.until(`document.body.dataset.max === 'left'`, 'the picture given the whole page');
    await new Promise((r) => setTimeout(r, 800));
    const at = await inside();
    assert.ok(at && at.bottom <= at.height, `the picture's foot is inside the frame (${JSON.stringify(at)})`);
    assert.ok(at.width > 1200, `and it is wide (${at.width} px)`);
  } finally { await page.close(); fit.stop(); }
});

test('a world with no railway opens, says so in words, and lists everything it carries', { timeout: 120000 }, async () => {
  const other = await startApp({ port: 44042 });
  const page = await openPage('http://127.0.0.1:44042/railway/', { timeoutMs: 30000 });
  try {
    const world = await other.api('GET', '/api/world');
    await page.until('window.railway?.plan() && !document.getElementById("note").hidden', 'the note');
    assert.match(await page.run('document.getElementById("note").textContent'), new RegExp(`^${world.world.Label} has no railway`));
    assert.equal(await page.run('document.querySelectorAll(".station, .train, .track").length'), 0, 'nothing drawn as what it is not');
    assert.equal(await page.run('document.querySelectorAll("#carried-things [data-unknown]").length'), world.individuals.length, 'every individual is listed as carried');
    assert.ok(await page.run('document.querySelectorAll("#carried-kinds .carried-kind").length') > 0, 'and its kinds of fact');
    await page.size(1500, 900);
    await page.shot(path.join(SHOTS, 'railway-none.png'), { width: 1500, height: 900 });
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); other.stop(); }
});

test('the plan reads only the terms the catalog binds: other terms, other drawing; and a station keeps its place when the line splits', () => {
  const view = {
    individuals: ['A', 'B', 'C', 'Tram', 'Dog'].map((id) => ({ id, label: id })),
    isA: [{ individual: 'A', class: 'Halt', stated: true }, { individual: 'B', class: 'Halt', stated: false, rules: ['domain'] }, { individual: 'C', class: 'Halt', stated: false },
      { individual: 'C', class: 'End' }, { individual: 'Tram', class: 'Car' }],
    links: [{ subject: 'A', property: 'rail', object: 'B', stated: true }, { subject: 'B', property: 'rail', object: 'C', stated: true }, { subject: 'C', property: 'rail', object: 'B', stated: false, rules: ['symmetric'] },
      { subject: 'A', property: 'gets', object: 'C', stated: false, rules: ['transitive'] }, { subject: 'Tram', property: 'standsAt', object: 'A', stated: true },
      { subject: 'Tram', property: 'goesTo', object: 'C', stated: true }, { subject: 'Tram', property: 'arrives', object: 'C', stated: false }, { subject: 'Dog', property: 'likes', object: 'Tram', words: 'likes' }],
    values: [],
  };
  const roles = (r) => ({ roles: r });
  const bindings = { RailStation: roles({ station: 'Halt', junction: 'Fork', terminus: 'End' }), RailTrack: roles({ track: 'rail' }), Reach: roles({ reaches: 'gets' }),
    RailTrain: roles({ train: 'Car', express: 'Fast', freight: 'Goods', at: 'standsAt', heads: 'goesTo', gets: 'arrives', departs: 'leaves', left: 'gone', wait: 'mins' }), Signalling: roles({ box: 'Hut', runs: 'runs' }) };
  const plan = railwayPlan(view, bindings);
  assert.deepEqual(plan.stations.map((s) => [s.id, s.kind, s.stated]), [['A', 'station', true], ['B', 'station', false], ['C', 'terminus', false]]);
  assert.deepEqual(plan.tracks.map((t) => [t.key, t.oneWay]), [['A|B', true], ['B|C', false]], 'a piece of track once; one way when only one way holds');
  assert.deepEqual(plan.reach.A, ['C'], 'where a station can reach is the world\'s, read as it is (A reaches B too, but the world does not say so here)');
  assert.deepEqual(plan.trains.map((t) => [t.id, t.at, t.headsTo, t.canGet, t.route]), [['Tram', 'A', 'C', true, ['A', 'B', 'C']]]);
  assert.deepEqual(plan.carried.map((c) => c.id), ['Dog']);
  assert.deepEqual(plan.carriedKinds, [{ property: 'likes', words: 'likes', count: 1 }]);
  // The map: a column a piece of track; once placed, taking the middle piece up moves nobody.
  const place = mapOf(plan);
  assert.deepEqual([place.A.col, place.B.col, place.C.col], [2, 1, 0], 'the line begins at its terminus');
  const split = railwayPlan({ ...view, links: view.links.filter((l) => l.property !== 'rail' || l.subject === 'A') }, bindings);
  assert.deepEqual(mapOf(split, place), place);
  assert.throws(() => railwayPlan(view, { ...bindings, Reach: roles({}) }), /role reaches of the widget Reach/);
});

test('a train runs the shortest way over the track to where it heads, calling only at the stations on the way (owner, 2026-12-22: Old Bess up and down the mountain, never to Millbrook)', () => {
  // A Y: A - B - C, and a branch B - D. The train stands at A and heads to C; the world says it can get to B, C and D.
  const stations = ['A', 'B', 'C', 'D'];
  const view = {
    individuals: [...stations, 'T'].map((id) => ({ id, label: id })),
    isA: [...stations.map((id) => ({ individual: id, class: 'Halt', stated: true })), { individual: 'T', class: 'Car', stated: true }],
    links: [['A', 'B'], ['B', 'C'], ['B', 'D']].flatMap(([a, b]) => [{ subject: a, property: 'rail', object: b, stated: true }, { subject: b, property: 'rail', object: a, stated: false, rules: ['symmetric'] }])
      .concat([{ subject: 'T', property: 'standsAt', object: 'A', stated: true }, { subject: 'T', property: 'goesTo', object: 'C', stated: true }],
        ['B', 'C', 'D'].map((o) => ({ subject: 'T', property: 'arrives', object: o, stated: false, rules: ['chain'] }))),
    values: [],
  };
  const roles = (r) => ({ roles: r });
  const bindings = { RailStation: roles({ station: 'Halt', junction: 'Fork', terminus: 'End' }), RailTrack: roles({ track: 'rail' }), Reach: roles({ reaches: 'gets' }),
    RailTrain: roles({ train: 'Car', express: 'Fast', freight: 'Goods', at: 'standsAt', heads: 'goesTo', gets: 'arrives', departs: 'leaves', left: 'gone', wait: 'mins' }), Signalling: roles({ box: 'Hut', runs: 'runs' }) };
  assert.deepEqual(railwayPlan(view, bindings).trains[0].route, ['A', 'B', 'C'], 'straight to C: D is a station it can get to, and not on its way');
  // A triangle B - C - D with A off B: from D to C the train takes the one piece of track down, not the way round by B.
  const tri = { ...view, links: [...view.links.filter((l) => l.property !== 'standsAt'), { subject: 'D', property: 'rail', object: 'C', stated: true }, { subject: 'C', property: 'rail', object: 'D', stated: false, rules: ['symmetric'] },
    { subject: 'T', property: 'standsAt', object: 'D', stated: true }] };
  assert.deepEqual(railwayPlan(tri, bindings).trains[0].route, ['D', 'C']);
});

test('a station laid into the line goes between the two it joins, and the river stays where it was first drawn', () => {
  const roles = (r) => ({ roles: r });
  const bindings = { RailStation: roles({ station: 'Halt', junction: 'Fork', terminus: 'End' }), RailTrack: roles({ track: 'rail' }), Reach: roles({ reaches: 'gets' }),
    RailTrain: roles({ train: 'Car', express: 'Fast', freight: 'Goods', at: 'standsAt', heads: 'goesTo', gets: 'arrives', departs: 'leaves', left: 'gone', wait: 'mins' }), Signalling: roles({ box: 'Hut', runs: 'runs' }) };
  const world = (ids, rails) => railwayPlan({ individuals: ids.map((id) => ({ id, label: id })), isA: ids.map((id) => ({ individual: id, class: 'Halt', stated: true })),
    links: rails.flatMap(([a, b]) => [{ subject: a, property: 'rail', object: b, stated: true }, { subject: b, property: 'rail', object: a, stated: false, rules: ['symmetric'] }]), values: [] }, bindings);
  // Day one: Millbrook (M) and Hollow End (H), one stretch, the river between them.
  const one = world(['M', 'H'], [['M', 'H']]), first = mapOf(one), river = riverOf(one, first);
  assert.deepEqual([first.M.col, first.H.col], [0, 1]);
  assert.deepEqual(river, { gap: 0, right: 'H' }, 'the river between the two, beside Hollow End');
  // The stretch taken up and Ashford (A) laid into it: A goes between them, and Hollow End moves one column along, the river with it.
  const two = world(['M', 'H', 'A'], [['M', 'A'], ['A', 'H']]), second = mapOf(two, first);
  assert.deepEqual([second.M, second.A, second.H], [{ col: 0, row: 0 }, { col: 1, row: 0 }, { col: 2, row: 0 }], 'Ashford in the middle of the line, nobody on top of anybody');
  assert.deepEqual(riverOf(two, second, river.right), { gap: 1, right: 'H' }, 'the river still just before Hollow End: Ashford is laid on the near side of it');
  // A branch up to Pinecrest (P) from Ashford: drawn fresh, the river would move out of the branch's way; kept, it stays where it was.
  const three = world(['M', 'H', 'A', 'P'], [['M', 'A'], ['A', 'H'], ['P', 'A']]), third = mapOf(three, second);
  assert.deepEqual(third.P, { col: 1, row: 1 }, 'the branch a row up into the hills, over the gap between Ashford and Hollow End (owner, 2026-12-22: "1, 2, up and over, and then down and over further")');
  assert.deepEqual(riverOf(three, third), { gap: 0, right: 'A' }, '(drawn fresh, the river goes where no branch crosses it)');
  assert.deepEqual(riverOf(three, third, 'H'), { gap: 1, right: 'H' }, 'kept, it stays beside Hollow End');
  // Or with the stretch taken up first and the new track laid out of Millbrook alone: it goes next to Millbrook, Hollow End one column along.
  const out = world(['M', 'H', 'A'], [['M', 'A']]), outPlace = mapOf(out, first);
  assert.deepEqual([outPlace.M, outPlace.A, outPlace.H], [{ col: 0, row: 0 }, { col: 1, row: 0 }, { col: 2, row: 0 }], 'track laid out of a station puts the new one next to it');
  // Track between two placed stations that already have track between them is no insertion: a branch is laid as before.
  assert.deepEqual(mapOf(world(['M', 'H', 'A'], [['M', 'H'], ['M', 'A'], ['A', 'H']]), first).A, { col: 0, row: 1 }, 'a triangle: up over the gap between the two it joins');
});

test('The Valley Line, day one: grown one rule and one station at a time, a train that waits for its departure by the world\'s clock, a junction and the ends of the line by definition', { timeout: 300000 }, async () => {
  const hubPath = path.join(tempDir('railway-day-one-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds/valley-line-day-one.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  const day = await startApp({ port: 44043, env: { RULEBOOK_PATH: hubPath } });
  const edit = (...ops) => day.api('POST', '/api/world/edit', { ops });
  const page = await openPage('http://127.0.0.1:44043/railway/', { timeoutMs: 30000 });
  const plan = (expr) => page.run(`(() => { const p = window.railway.plan(); return ${expr}; })()`);
  try {
    await page.size(1500, 900);
    await page.until('window.railway?.plan() && document.querySelectorAll(".station").length === 2', 'the two stations of day one');
    // Every rule off: the stretch is one way, both stations are the end of a line by definition, and the trains are not known to be trains.
    assert.deepEqual(await plan('p.stations.map((s) => [s.id, s.kind])'), [['Millbrook', 'terminus'], ['HollowEnd', 'terminus']], 'a station with track to one station at most is a terminus');
    assert.equal(await page.run('document.querySelectorAll(".track[data-one-way=yes]").length'), 1);
    assert.deepEqual(await plan('p.carried.map((c) => c.id)'), ['ValleyFlyer', 'OldBess'], 'an express and a freight train are no trains while Subclass is off');
    assert.ok(await page.run('[...document.querySelectorAll(".bridge")].some((b) => b.dataset.track.split("|").sort().join() === "HollowEnd,Millbrook")'), 'the stretch crosses the river on a bridge');

    await edit({ op: 'rule', rule: 'symmetric', on: true }, { op: 'rule', rule: 'subclass', on: true });
    await page.until('document.querySelectorAll(".track[data-one-way=yes]").length === 0 && document.querySelectorAll(".train").length === 2', 'both ways, and two trains');
    assert.equal(await plan('p.trains.find((t) => t.id === "OldBess").at'), null, 'Old Bess is at no station: the depot');
    await page.until('[...document.querySelectorAll(".train-tag")].find((t) => /Old Bess/.test(t.textContent))?.transform.baseVal.numberOfItems > 0', 'Old Bess drawn in the depot');
    const inside = await page.run(`(() => { const s = document.getElementById('railway'), v = s.viewBox.baseVal, tag = [...document.querySelectorAll('.train-tag')].find((t) => /Old Bess/.test(t.textContent)), b = tag.getBBox(), m = tag.transform.baseVal.consolidate().matrix; return { bottom: m.f + b.y + b.height, height: v.height }; })()`);
    assert.ok(inside.bottom <= inside.height, `Old Bess's tag in the depot is inside the picture (${inside.bottom} of ${inside.height})`);
    // (owner, 2026-12-22, a still of the film: "Old Bess is not on the line. it's like off the tracks, and it's facing the wrong way if it is going to
    // drive out of there at some point") She stands on the depot's own track, every wagon of her, clear of the shed, her engine at the open end: facing out.
    const depot = await page.run(`(() => {
      const r = (el) => { const b = el.getBoundingClientRect(); return { left: b.left, right: b.right, top: b.top, bottom: b.bottom, cx: b.left + b.width / 2 }; };
      const d = document.querySelector('.depot'), bess = document.querySelector('.train[data-train="OldBess"]');
      return { track: r(d.querySelector('.depot-track')), shed: r(d.querySelector('.depot-shed')), loco: r(bess.querySelector('.loco')), cars: [...bess.querySelectorAll('.car')].map(r) };
    })()`);
    for (const [what, b] of [['her engine', depot.loco], ...depot.cars.map((c, i) => [`wagon ${i + 1}`, c])]) {
      assert.ok(b.left >= depot.track.left - 2 && b.right <= depot.shed.left + 2, `Old Bess, ${what}: stands on the depot's track, clear of the shed (${Math.round(b.left)}..${Math.round(b.right)} on ${Math.round(depot.track.left)}..${Math.round(depot.shed.left)})`);
      // (the track's box is its centre line: the ballast is 20 wide around it)
      assert.ok(Math.abs(b.bottom - depot.track.top) <= 10, `Old Bess, ${what}: wheels on the rails (${Math.round(b.bottom)}, the rails at ${Math.round(depot.track.top)})`);
    }
    assert.ok(depot.cars.every((c) => depot.loco.cx < c.cx), 'her engine is at the open end of the depot, ahead of her wagons: she faces the line, the way out');
    // The station's clock (owner, 2026-12-22: "the town needs a train station clock somewhere on the screen so that the time is measured against that"): the
    // world's own clock, in the picture, saying the time as the trains' tags say it.
    const clockSays = () => page.run('document.querySelector("#station-clock .station-clock-digits")?.textContent ?? null');
    assert.equal(await clockSays(), '8:42 AM', 'the station clock says the world\'s time, on a 12-hour clock');
    const face = await page.run(`(() => { const s = document.getElementById('railway').getBoundingClientRect(), c = document.querySelector('#station-clock .station-clock-face').getBoundingClientRect(); return { inside: c.left >= s.left && c.right <= s.right && c.top >= s.top && c.bottom <= s.bottom, size: c.width }; })()`);
    assert.ok(face.inside && face.size >= 40, `the clock's face is in the picture and big enough to read (${JSON.stringify(face)})`);
    assert.match(await page.run('[...document.querySelectorAll(".train-tag.cannot .tag-where")].map((t) => t.textContent).join()'), /no known way to Hollow End/, 'track is not reach while Subproperty is off');

    // Track is a kind of reach, and a train gets where its station reaches: it can go, and the world says it has not left yet (8:42 by its clock).
    await edit({ op: 'rule', rule: 'subproperty', on: true }, { op: 'rule', rule: 'chain', on: true });
    await page.until('window.railway.plan().trains.find((t) => t.id === "ValleyFlyer").canGet', 'the Valley Flyer can get to Hollow End');
    const flyer = await plan('p.trains.find((t) => t.id === "ValleyFlyer")');
    assert.deepEqual([flyer.left, flyer.waits, flyer.secondsLeft], [false, true, 18 * 60], 'it waits: 18 minutes left by the world\'s clock');
    await new Promise((r) => setTimeout(r, 2500));
    assert.equal((await page.run('window.railway.trainAt("ValleyFlyer")')).runs, false, 'it stands at its platform');
    // Standing at the end of the line, the whole train is on the track: its coaches between the buffers and the way out, none past the buffers on the grass
    // (the same as Old Bess in the depot, owner 2026-12-22: "not on the line ... like off the tracks").
    const atEnd = await page.run(`(() => {
      const r = (el) => { const b = el.getBoundingClientRect(); return { left: b.left, right: b.right }; };
      return { buffers: r(document.querySelector('.station[data-station="Millbrook"] .buffers')), loco: r(document.querySelector('.train[data-train="ValleyFlyer"] .loco')),
        cars: [...document.querySelectorAll('.train[data-train="ValleyFlyer"] .car')].map(r) };
    })()`);
    for (const [what, b] of [['its engine', atEnd.loco], ...atEnd.cars.map((c, i) => [`coach ${i + 1}`, c])]) {
      assert.ok(b.left >= atEnd.buffers.left - 2, `the Valley Flyer, ${what}: on the track, not past Millbrook's buffers (${Math.round(b.left)} against the buffers at ${Math.round(atEnd.buffers.left)})`);
    }
    const tag = await page.run('[...document.querySelectorAll(".train-tag")].find((t) => /Valley Flyer/.test(t.textContent)).textContent');
    assert.match(tag, /dep\. 9:00 AM/, 'the departure said as the clock says it, on 12 hours');
    assert.match(tag, /leaves in 18m/, 'the time left said in minutes, with no seconds');
    await edit({ op: 'clock', at: '2026-12-21T09:00:05Z' });
    await page.until('window.railway.trainAt("ValleyFlyer")?.runs', 'at 9:00 the world says it has left, and it runs');
    await page.until('document.querySelector("#station-clock .station-clock-digits")?.textContent === "9:00 AM"', 'the station clock at 9:00 AM');
    await edit({ op: 'clock', at: '2026-12-21T08:42:00Z' });
    await page.until('!window.railway.trainAt("ValleyFlyer")?.runs || window.railway.plan().trains.find((t) => t.id === "ValleyFlyer").waits', 'wound back, it waits again');

    // Every change from here on is a gesture on the picture, one fact each (the picture is the editor). The menu a drag opens, and a choice in it:
    const menuHas = (text) => page.until(`!document.getElementById('rail-menu').hidden && [...document.querySelectorAll('#rail-menu button')].some((b) => b.textContent.trim() === ${JSON.stringify(text)})`, `the menu offers ${text}`);
    const choose = async (text) => {
      await menuHas(text);
      const at = await page.run(`(() => { const b = [...document.querySelectorAll('#rail-menu button')].find((x) => x.textContent.trim() === ${JSON.stringify(text)}); const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
      await page.click(at.x, at.y);
      await page.until('document.getElementById("rail-menu").hidden', 'the menu closed');
    };
    const drag = async (fromSel, to) => {
      await page.size(1500, 1150);              // (the whole map on screen: the depot is at its foot)
      await openListFor(page, fromSel);
      const a = await page.run(box(fromSel)); const b = typeof to === 'string' ? await page.run(box(to)) : await to(); await page.drag(a.x, a.y, b.x, b.y, { steps: 14 });
    };
    const ground = async (station, dx, y) => { const p = await page.run(`window.railway.stationAt(${JSON.stringify(station)})`); return page.run(onScreen(p.x + dx, y)); };

    // Ashford: the old stretch taken up, then new track dragged out of Millbrook onto open ground, and Ashford picked for its far end. The world knows
    // Millbrook has track to Ashford and nothing of what Ashford is: it waits in the list, until Domain and range makes it a station, next to Millbrook.
    const [M0, H0] = await page.run('[window.railway.stationAt("Millbrook"), window.railway.stationAt("HollowEnd")]');
    await page.run('window.railway.cut("Millbrook", "HollowEnd")');
    await page.until('document.querySelectorAll(".track").length === 0', 'the old stretch taken up');
    await drag('.station[data-station="Millbrook"] .board', () => ground('Millbrook', 115, 600));
    await choose('Ashford');
    let now = await day.api('GET', '/api/world');
    assert.ok(now.links.some((l) => l.subject === 'Millbrook' && l.property === 'isTrackTo' && l.object === 'Ashford' && l.stated), 'the new track is one stated fact');
    assert.equal(now.individuals.find((i) => i.id === 'Ashford')?.portrait, 'Ashford', 'Ashford came in wearing its portrait');
    await page.until('window.railway.plan().carried.some((c) => c.id === "Ashford")', 'Ashford, not known to be a station, carried');
    await edit({ op: 'rule', rule: 'domain', on: true });
    await page.until('document.querySelector(".station[data-station=Ashford]")', 'Ashford a station by Domain and range');
    // Ashford to Hollow End, by a drag: the world has two kinds of fact between stations, so it asks which.
    await drag('.station[data-station="Ashford"] .board', '.station[data-station="HollowEnd"] .board');
    await menuHas('Ashford is cut off from Hollow End');
    await choose('Ashford has track to Hollow End');
    await page.until('document.querySelectorAll(".track").length === 2', 'the line through Ashford');
    const [M1, A1, H1] = await page.run('["Millbrook", "Ashford", "HollowEnd"].map((s) => window.railway.stationAt(s))');
    assert.deepEqual(M1, M0, 'Millbrook stays where it was');
    assert.ok(M1.x < A1.x && A1.x < H1.x && A1.y === M1.y && H1.y === M1.y, 'Ashford between Millbrook and Hollow End, on the line');
    assert.equal(H1.x, H0.x, 'Hollow End stays at the right of the picture: the line is spread across it, and Ashford goes in between (owner, 2026-12-22)');
    assert.ok(await page.run('[...document.querySelectorAll(".bridge")].some((b) => b.dataset.track.split("|").sort().join() === "Ashford,HollowEnd")'), 'the river kept beside Hollow End: the bridge is between Ashford and Hollow End');
    assert.equal(await plan('p.trains.find((t) => t.id === "ValleyFlyer").canGet'), false, 'reach does not carry over Ashford yet');
    await edit({ op: 'rule', rule: 'transitive', on: true });
    await page.until('window.railway.plan().trains.find((t) => t.id === "ValleyFlyer").canGet', 'by Transitive');

    // Pinecrest, dragged out of Ashford onto the hillside: Ashford is a junction by definition (three pieces of track). Old Bess dragged out of the depot
    // onto Pinecrest is at Pinecrest, and runs, with no departure.
    await drag('.station[data-station="Ashford"] .board', () => ground('Ashford', 150, 330));
    await choose('Pinecrest');
    await page.until('window.railway.plan().stations.find((s) => s.id === "Ashford")?.kind === "junction"', 'Ashford a junction, concluded from its three pieces of track');
    assert.deepEqual(await page.run('["Millbrook", "Ashford", "HollowEnd"].map((s) => window.railway.stationAt(s))'), [M1, A1, H1], 'the branch moved nothing');
    const P1 = await page.run('window.railway.stationAt("Pinecrest")');
    assert.ok(A1.x < P1.x && P1.x < H1.x && P1.y < A1.y, 'Pinecrest up over the gap between Ashford and Hollow End: track from it down to Hollow End will close a triangle');
    assert.ok(await page.run('[...document.querySelectorAll(".bridge")].some((b) => b.dataset.track.split("|").sort().join() === "Ashford,HollowEnd")'), 'and the bridge stays where it was');
    await drag('.train[data-train="OldBess"] .loco', '.station[data-station="Pinecrest"] .board');
    await page.until('window.railway.trainAt("OldBess")?.runs', 'Old Bess runs: a train with no departure goes when it can');
    assert.deepEqual(await plan('p.trains.find((t) => t.id === "OldBess").route'), ['Pinecrest', 'Ashford', 'HollowEnd'], 'down the hill and over to Hollow End, never to Millbrook');
    now = await day.api('GET', '/api/world');
    assert.deepEqual(now.links.filter((l) => l.subject === 'OldBess' && l.property === 'isAt' && l.stated).map((l) => l.object), ['Pinecrest'], 'one stated fact: where she is');

    // The signal box, from the list at the side dropped on Ashford: the fact said from the station's end. Drawn beside Ashford once Inverse says it controls it.
    await edit({ op: 'join', label: 'Ashford Box' });   // (the world no longer lists the box among those it could take in: one is made from its name)
    await page.until('document.querySelector("#carried [data-unknown=AshfordBox]")', 'the box in the list');
    await drag('#carried [data-unknown="AshfordBox"]', '.station[data-station="Ashford"] .board');
    await menuHas('Ashford Box controls Ashford');
    await choose('Ashford is worked from Ashford Box');
    assert.equal(await page.run('document.querySelectorAll(".signal-box").length'), 0, 'not drawn while the world does not say it controls a station');
    await edit({ op: 'rule', rule: 'inverse', on: true });
    await page.until('document.querySelectorAll(".signal-box").length === 1', 'the box beside Ashford, by Inverse');

    // The signal box's one fact, lit alone (the shared links widget's light, as the Fair and the family tree have it): the box controls Ashford, by Inverse.
    assert.deepEqual(await page.run(`window.railway.lightLinks([['AshfordBox', 'controls', 'Ashford']])`), [{ s: 'AshfordBox', o: 'Ashford', words: 'controls', state: 'concluded' }]);
    assert.deepEqual(await page.run('window.railway.related().map((l) => `${l.s}|${l.o}|${l.state}`)'), ['AshfordBox|Ashford|concluded']);
    await page.run('window.railway.lightLinks([])');

    // The bridge closed (owner, 2026-12-22: "let's have it mark the track in between as being OUT OF SERVICE rather than deleting it entirely"): a click on
    // the piece of track asks what it now is, since this world has track out of service as a kind of fact of its own. The track stays on the map, barred,
    // over its bridge; it is no track a train can run on, so Ashford is no junction any more and neither train can get to Hollow End.
    const clickTrack = async (a, b) => {
      const [P, Q] = await page.run(`[window.railway.stationAt(${JSON.stringify(a)}), window.railway.stationAt(${JSON.stringify(b)})]`);
      const at = await page.run(onScreen(P.x + (Q.x - P.x) * 0.5, P.y + (Q.y - P.y) * 0.5));   // (half way: near a station a hill track comes in along the same platform)
      await page.until(`window.railway.hold(document.elementFromPoint(${at.x}, ${at.y})?.classList.contains('track-hit'))`, 'the track clear of trains');
      await page.click(at.x, at.y);
      await page.run('window.railway.hold(false)');
    };
    await page.size(1500, 1150);
    await clickTrack('Ashford', 'HollowEnd');
    await menuHas('Take back: Ashford has track to Hollow End');
    await choose('Ashford has track out of service to Hollow End');
    await page.until('window.railway.plan().stations.find((s) => s.id === "Ashford").kind === "station" && document.querySelectorAll(".train-tag.cannot").length === 2', 'no junction, both trains stuck');
    now = await day.api('GET', '/api/world');
    assert.ok(!now.links.some((l) => l.property === 'isTrackTo' && [l.subject, l.object].sort().join() === 'Ashford,HollowEnd'), 'no track in service between Ashford and Hollow End');
    assert.deepEqual(now.links.filter((l) => l.property === 'isOutOfServiceTo' && l.stated).map((l) => [l.subject, l.object]), [['Ashford', 'HollowEnd']], 'one stated fact: the track is out of service');
    assert.equal(await page.run('document.querySelectorAll(".track[data-closed=yes]").length'), 1, 'the closed track is still drawn');
    assert.ok(await page.run('!!document.querySelector(".track[data-closed=yes] .out-of-service")'), 'with its OUT OF SERVICE board');
    assert.ok(await page.run('[...document.querySelectorAll(".bridge")].some((b) => b.dataset.track.split("|").sort().join() === "Ashford,HollowEnd")'), 'over its bridge, which stays');
    assert.deepEqual(await page.run('["Millbrook", "Ashford", "HollowEnd"].map((s) => window.railway.stationAt(s))'), [M1, A1, H1], 'nothing moved');
    await drag('.station[data-station="Millbrook"] .board', '.station[data-station="HollowEnd"] .board');
    await choose('Millbrook is cut off from Hollow End');
    await edit({ op: 'rule', rule: 'disjoint', on: true });
    assert.equal((await day.api('GET', '/api/world')).totals.CountOfContradictions, 0, 'the notice agrees with the world');
    await drag('.station[data-station="Pinecrest"] .board', '.station[data-station="HollowEnd"] .board');
    await choose('Pinecrest has track to Hollow End');
    await page.until('window.railway.plan().trains.every((t) => t.canGet)', 'both trains can get to Hollow End again, the long way');
    const after = await day.api('GET', '/api/world');
    assert.equal(after.totals.CountOfContradictions, 1, 'the notice clashes with what the world concluded');
    assert.deepEqual(await plan('p.stations.filter((s) => s.kind === "terminus").map((s) => s.id).sort()'), ['HollowEnd', 'Millbrook'], 'Pinecrest is the end of a line no longer');
    assert.deepEqual(await page.run('["Millbrook", "Ashford", "HollowEnd"].map((s) => window.railway.stationAt(s))'), [M1, A1, H1], 'nothing moved');
    // The same drag takes the notice back: the world consistent again.
    await drag('.station[data-station="Millbrook"] .board', '.station[data-station="HollowEnd"] .board');
    await choose('Take back: Millbrook is cut off from Hollow End');
    assert.equal((await day.api('GET', '/api/world')).totals.CountOfContradictions, 0, 'the notice taken back on the picture');
    // A closed piece of track lit by nobody's reach, and back in service with a click: the same menu says what it is now.
    await page.run('window.railway.pick("Millbrook")');
    await page.until('window.railway.lit().includes("HollowEnd")', 'Millbrook reaches Hollow End the long way');
    assert.equal(await page.run('document.querySelectorAll(".track.lit[data-closed=yes]").length'), 0, 'the closed track is not lit: no reach runs over it');
    await page.run('window.railway.pick(null)');
    await clickTrack('Ashford', 'HollowEnd');
    await menuHas('Take back: Ashford has track out of service to Hollow End');
    await choose('Ashford has track to Hollow End');
    await page.until('document.querySelectorAll(".track[data-closed=yes]").length === 0 && window.railway.plan().stations.find((s) => s.id === "Ashford").kind === "junction"', 'back in service: Ashford a junction again');
    // Old Bess turns round at Pinecrest, the top of the triangle, where track goes on beside her to Ashford: setting out again she stands with her whole
    // length on the track she leaves by, never hanging off past the station up the hill (owner, 2026-12-22: the trains crashing, the triangle).
    assert.deepEqual(await plan('p.trains.find((t) => t.id === "OldBess").route'), ['Pinecrest', 'HollowEnd'], 'straight down the spur');
    await page.run('window.railway.hold(true)'); await page.run('window.railway.place("OldBess", 0, 0)'); await new Promise((r) => setTimeout(r, 300));
    const off = await page.run(`(() => { const way = document.querySelector('.track[data-a="HollowEnd"][data-b="Pinecrest"] .ballast, .track[data-a="Pinecrest"][data-b="HollowEnd"] .ballast');
      return [...document.querySelectorAll('.train[data-train="OldBess"] .car')].map((c) => { const m = /translate\\(([-\\d.]+) ([-\\d.]+)\\)/.exec(c.getAttribute('transform'));
        return way.isPointInStroke(new DOMPoint(+m[1], +m[2])); }); })()`);
    await page.run('window.railway.hold(false)');
    assert.ok(off.length === 3 && off.every(Boolean), `every wagon on the spur's track, none behind Pinecrest (${off.join(', ')})`);
    // The spur comes into Hollow End along its platform, level, and never through its house.
    const through = await page.run(`(() => { const way = document.querySelector('.track[data-a="HollowEnd"][data-b="Pinecrest"] .ballast, .track[data-a="Pinecrest"][data-b="HollowEnd"] .ballast');
      const h = document.querySelector('.station[data-station="HollowEnd"] .house rect:nth-of-type(3)').getBBox(), p = window.railway.stationAt('HollowEnd');
      let hits = 0; for (let x = h.x; x <= h.x + h.width; x += 4) for (let y = h.y; y <= h.y + h.height; y += 4) if (way.isPointInStroke(new DOMPoint(p.x + x, p.y - 24 + y))) hits++; return hits; })()`);
    assert.equal(through, 0, 'no track runs through Hollow End\'s house');
    await page.hover(5, 895);
    fs.mkdirSync(SHOTS, { recursive: true });
    await page.shot(path.join(SHOTS, 'railway-day-one.png'), { width: 1500, height: 900 });
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); day.stop(); }
});
