// The Control room (app/public/control-room/): a railway's trains as a split-flap departure board, the next one out at the top, drawn from the same answer and by the same plan.js as the
// Railway's map. Whether a train may go and why it must not is the world's to say: the reason under it is the name of the class the world puts it in. A lever holds a train, its bridge is
// pressed to send it over the other one, and each is one change of the world that every other page sees.
// Run: node --test testing/app/control-room.test.mjs        (port 44720)
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir, shotsDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { widgetBindings } from '../../app/lib/catalog.mjs';
import { change } from './world.mjs';
import { openPage } from './browser.mjs';

const PORT = 44720;
let app, page;
before(async () => {
  const hubPath = path.join(tempDir('control-room-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds/railroad-open-world.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  app = await startApp({ port: PORT, env: { RULEBOOK_PATH: hubPath } });
  page = await openPage(`http://127.0.0.1:${PORT}/control-room/`, { timeoutMs: 30000 });
  await page.size(1500, 900);
  await page.until('document.querySelectorAll("#board article").length === 4', 'the four trains');
});
after(async () => { await page?.close(); await app?.stop(); });
const row = (id) => page.run(`(() => { const r = document.querySelector('article[data-train="${id}"]'), says = (s) => r.querySelector(s)?.getAttribute('aria-label') ?? ''; return { state: r.dataset.state, held: r.dataset.held, time: says('.time'), name: says('.name'), left: says('.left'), word: says('.word'), why: r.querySelector('.why').textContent, over: r.querySelector('[data-over]')?.dataset.over, engines: [...r.querySelectorAll('[data-engine]')].map((e) => e.dataset.engine).join() }; })()`);
const order = () => page.run('[...document.querySelectorAll("#board article")].map((a) => a.dataset.train).join()');
const press = (id, what) => page.run(`document.querySelector('article[data-train="${id}"] ${what}').click()`);
const until = (id, state) => page.until(`document.querySelector('article[data-train="${id}"]').dataset.state === ${JSON.stringify(state)}`, `${id} ${state}`);

test('the page names no term of the railroad: the catalog binds every one it draws', () => {
  const catalog = JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds/administration.world.json'), 'utf8')), bindings = widgetBindings(catalog);
  const widgets = catalog.facts.filter(([s, p]) => s === 'ControlRoom' && p === 'implements').map((f) => f[2]), terms = new Set(widgets.flatMap((w) => Object.values(bindings[w].roles)));
  assert.ok(terms.has('Barred') && terms.has('isOnHold') && terms.has('goesOver'), [...terms].join(', '));
  const code = fs.readFileSync(path.join(PROJECT, 'app/public/control-room/control-room.js'), 'utf8').split('\n').filter((l) => !/^\s*\/\//.test(l)).join('\n');
  assert.deepEqual([...terms].filter((t) => new RegExp(`(['"\`])${t}\\1`).test(code)), []);
});

test('8:41: the next train out is at the top, with what moves it, the bridge it goes over and how long it has', async () => {
  assert.equal(await order(), 'BeachTrain,OldBess,MilkTrain,ValleyFlyer');
  const beach = await row('BeachTrain');
  assert.deepEqual({ ...beach, left: null }, { state: 'clear', held: 'no', time: '9:00', name: 'Beach train', left: null, word: 'Clear', why: '', over: 'RiverBridge', engines: 'Linnet,Samson' });
  assert.match(beach.left, /^(19:00|18:\d\d)$/);
  // the flaps come to rest on what they say
  await page.until(`[...document.querySelectorAll('article[data-train="OldBess"] .name .flap')].map((f) => f.textContent).join('').trim() === 'OLD BESS'`, 'the letters at rest');
  const dir = shotsDir('control-room'); fs.mkdirSync(dir, { recursive: true }); await page.shot(path.join(dir, 'morning.png'), { width: 1500, height: 900 });
});

test('at every width a row keeps inside the board, and nothing in it lies over anything else', async () => {
  for (const width of [1500, 1340, 1280, 1190, 1100, 860, 810, 700, 390]) {
    await page.size(width, 900);
    // (the room a part takes is what is in it, which can be wider than its cell; the edge is the board's, which a row can run past)
    const faults = await page.run(`(() => { const out = new Set(), edge = document.getElementById('board').getBoundingClientRect().right;
      const takes = (e) => [e, ...e.querySelectorAll('*')].map((c) => c.getBoundingClientRect()).filter((r) => r.width).reduce((a, r) => ({ l: Math.min(a.l, r.left), r: Math.max(a.r, r.right), t: Math.min(a.t, r.top), b: Math.max(a.b, r.bottom) }), { l: 1e9, r: -1e9, t: 1e9, b: -1e9 });
      for (const row of document.querySelectorAll('#board article')) { const parts = ['.time', '.names', '.to', '.engines', '.over', '.wait', '.word', '.lever'].map((s) => [s, takes(row.querySelector(s))]).filter(([, r]) => r.r > r.l);
        if (row.getBoundingClientRect().right > edge) out.add('a row past the edge');
        parts.forEach(([s, a], i) => { if (a.r > edge) out.add(s + ' past the edge'); for (const [u, c] of parts.slice(i + 1)) if (Math.min(a.r, c.r) - Math.max(a.l, c.l) > 1 && Math.min(a.b, c.b) - Math.max(a.t, c.t) > 1) out.add(s + ' over ' + u); }); }
      return [...out].join(', '); })()`);
    assert.equal(faults, '', `${width} wide`);
  }
  await page.size(1500, 900);
});

test('the lever holds a train and lets it go, and the world says so', async () => {
  await press('MilkTrain', '.lever'); await until('MilkTrain', 'held');
  assert.equal(await page.run(`document.querySelector('article[data-train="MilkTrain"] .lever').getAttribute('aria-checked')`), 'true');
  assert.ok((await app.api('GET', '/api/world')).values.some((v) => v.individual === 'MilkTrain' && v.property === 'isOnHold'));
  await press('MilkTrain', '.lever'); await until('MilkTrain', 'clear');
});

test('a train the world says must not go is red, with the world\'s own name for why; sent over the other bridge it is clear', async () => {
  await change(app, { op: 'state', subject: 'RiverBridge', property: 'takesEnginesUpTo', value: '55' });
  await until('MilkTrain', 'barred');
  const milk = await row('MilkTrain'), world = await app.api('GET', '/api/world');
  const mine = new Set(world.isA.filter((m) => m.individual === 'MilkTrain').map((m) => m.class));
  assert.equal(milk.word, 'Must not go');
  assert.ok(milk.why && world.classes.some((c) => mine.has(c.id) && c.label === milk.why), `"${milk.why}" is a class the milk train is in`);
  assert.equal((await row('OldBess')).state, 'clear', 'a light engine still goes');
  await press('MilkTrain', '.lever'); await page.until(`document.querySelector('article[data-train="MilkTrain"]').dataset.held === 'yes'`, 'held as well');
  assert.equal((await row('MilkTrain')).state, 'barred', 'on hold or not, it must not go');
  await page.shot(path.join(shotsDir('control-room'), 'must-not-go.png'), { width: 1500, height: 900 });
  await press('MilkTrain', '.lever'); await press('MilkTrain', '[data-over]'); await until('MilkTrain', 'clear');
  assert.equal((await row('MilkTrain')).over, 'OldViaduct');
});

test('the clock goes past nine: the train that has gone leaves the top of the board', async () => {
  const day = (await app.api('GET', '/api/world')).clock.now.slice(0, 10);
  await change(app, { op: 'clock', at: `${day}T09:01:00Z` });
  await until('BeachTrain', 'gone'); assert.equal(await order(), 'OldBess,MilkTrain,ValleyFlyer,BeachTrain');
  assert.equal((await row('OldBess')).left, '9:00');
  assert.deepEqual(await page.errors(), []);
});
