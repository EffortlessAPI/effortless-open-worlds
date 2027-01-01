// The Railway drawing a world whose engines and bridges are individuals of their own (worlds/railroad-open-world.world.json): each engine in the paint and at the size the
// world says, one at the front of a train and one at its back; a bridge as long in its crack as its inches, with the sign of what it takes; and a signal beside each train
// that shows what the world concludes of it. The picture is the editor here too: a press on a signal holds a train, an engine let go on another train swaps the two.
// Run: node --test testing/app/railway-engines-and-bridges.test.mjs        (port 44170)
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir, shotsDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { widgetBindings } from '../../app/lib/catalog.mjs';
import { engineArt } from '../../app/public/railway/engine.js';
import { change } from './world.mjs';
import { openPage } from './browser.mjs';

const PORT = 44170, URL = `http://127.0.0.1:${PORT}/railway/`, WIDGETS = ['RailEngine', 'RailBridge', 'RailSignal', 'OnBoard'];
let app, page;
before(async () => {
  const hubPath = path.join(tempDir('railway-engines-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds/railroad-open-world.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  app = await startApp({ port: PORT, env: { RULEBOOK_PATH: hubPath } });
  page = await openPage(URL, { timeoutMs: 30000 });
  await page.size(1500, 1100);
  await page.until('window.railway?.plan() && document.querySelectorAll(".train .engine").length === 5', 'the five engines');
});
after(async () => { await page?.close(); await app?.stop(); });
const train = (id) => page.run(`(() => { const t = window.railway.plan().trains.find((x) => x.id === ${JSON.stringify(id)}); return { front: t.front?.id ?? null, back: t.back?.id ?? null, barred: t.barred, held: t.held }; })()`);
const signal = (id) => page.run(`document.querySelector('.signal[data-signal="${id}"]')?.dataset.shows ?? null`);
const box = (sel) => page.run(`(() => { const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width }; })()`);

test('the page names no term of the railroad: the catalog binds every one it draws', () => {
  const bindings = widgetBindings(JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds/administration.world.json'), 'utf8')));
  const terms = new Set(WIDGETS.flatMap((w) => Object.values(bindings[w].roles))), found = [], dir = path.join(PROJECT, 'app/public/railway');
  assert.ok(terms.has('Barred') && terms.has('isPushedBy') && terms.has('crackInches'), [...terms].join(', '));
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.js'))) fs.readFileSync(path.join(dir, file), 'utf8').split('\n').forEach((line, i) => {
    const code = line.replace(/^\s*\/\/.*$/, '').replace(/\s\/\/\s.*$/, '');
    for (const term of terms) if (new RegExp(`(['"\`])${term}\\1`).test(code)) found.push(`${file}:${i + 1} ${term}`);
  });
  assert.deepEqual(found, []);
});

test('a heavy engine is drawn bigger than a light one, in its own paint; an engine with neither is drawn all the same', () => {
  const small = engineArt({ paint: '#3f9b6c', tons: 38 }), big = engineArt({ paint: '#39434f', tons: 90 }), plain = engineArt();
  assert.ok(big.front + big.back > 1.4 * (small.front + small.back), `${big.front + big.back} over ${small.front + small.back}`);
  assert.ok(small.svg.includes('#3f9b6c') && big.svg.includes('#39434f'));
  assert.ok(plain.front > 0 && plain.svg.includes('wheel'));
});

test('8:41: an engine at each end of the beach train, the bridge cracked and no sign on it, each signal at go', async () => {
  assert.deepEqual(await train('BeachTrain'), { front: 'Linnet', back: 'Samson', barred: false, held: false });
  for (const id of ['BeachTrain', 'MilkTrain', 'OldBess', 'ValleyFlyer']) assert.equal(await signal(id), 'go', id);
  assert.ok((await box('[data-engine="Samson"]')).w > 1.4 * (await box('[data-engine="Linnet"]')).w, 'the big engine is the big one');
  assert.deepEqual(await page.run('[...document.querySelectorAll(".bridge.iron")].map((b) => b.dataset.bridge).sort()'), ['OldViaduct', 'RiverBridge']);
  assert.equal(await page.run('document.querySelector(\'.bridge[data-bridge="RiverBridge"] .crack\').dataset.inches'), '4');
  assert.equal(await page.run('document.querySelectorAll(".bridge-takes, .bridge[data-bridge=OldViaduct] .crack").length'), 0);
  // each train goes round by the bridge the world says it goes over
  assert.deepEqual(await page.run('window.railway.plan().trains.find((t) => t.id === "MilkTrain").route'), ['Hightop', 'Riverside', 'Saltmouth']);
  assert.ok(await page.run('document.querySelectorAll(\'.train[data-train="BeachTrain"] .child\').length') > 0, 'faces at the windows');
  const dir = shotsDir('railway'); fs.mkdirSync(dir, { recursive: true }); await page.shot(path.join(dir, 'railroad.png'), { width: 1500, height: 1100 });
});

// The arm above the lamps is the person's: up while nobody holds the train, level once somebody does, whatever the lamps say of it.
const arm = (id) => page.run(`document.querySelector('.signal[data-signal="${id}"] .arm').getAttribute('transform').match(/rotate\\((-?\\d+)/)[1]`);
test('a press on a signal holds the train, and another lets it go', async () => {
  assert.equal(await arm('OldBess'), '-58');
  const at = await box('.signal[data-signal="OldBess"]');
  await page.click(at.x, at.y);
  await page.until('window.railway.plan().trains.find((t) => t.id === "OldBess").held', 'Old Bess on hold');
  assert.equal(await signal('OldBess'), 'stop');
  assert.equal(await arm('OldBess'), '0', 'its arm has dropped');
  assert.ok((await app.api('GET', '/api/world')).values.some((v) => v.individual === 'OldBess' && v.property === 'isOnHold'), 'the world says so');
  const again = await box('.signal[data-signal="OldBess"]');
  await page.click(again.x, again.y);
  await page.until('!window.railway.plan().trains.find((t) => t.id === "OldBess").held', 'Old Bess let go');
  assert.equal(await signal('OldBess'), 'go');
});

test('the bridge is given what it takes: the sign is hung, the trains it is too little for stand at red, and two engines change places by a drag', async () => {
  await change(app, { op: 'state', subject: 'RiverBridge', property: 'takesEnginesUpTo', value: '55' },
    { op: 'add', table: 'PropertyAxioms', values: { PropertyAxiomId: 'subproperty:isPushedBy~isMovedBy', Kind: 'subproperty', Property: 'isPushedBy', First: 'isMovedBy' } });
  await page.until('document.querySelector(".bridge-takes")?.dataset.tons === "55" && window.railway.plan().trains.find((t) => t.id === "BeachTrain").barred', 'the sign, and the beach train at red');
  assert.equal(await signal('BeachTrain'), 'stop'); assert.equal(await signal('OldBess'), 'go');
  assert.match(await page.run('[...document.querySelectorAll(".train-tag.barred .tag-where")].map((t) => t.textContent).join("|")'), /^Must not go(\|Must not go)*$/);
  const from = await box('[data-engine="Samson"]'), to = await box('[data-engine="Tansy"]');
  await page.drag(from.x, from.y - 8, to.x, to.y);
  await page.until('window.railway.plan().trains.find((t) => t.id === "OldBess").front?.id === "Samson"', 'Samson on Old Bess');
  assert.deepEqual(await train('BeachTrain'), { front: 'Linnet', back: 'Tansy', barred: false, held: false });
  assert.equal(await signal('OldBess'), 'stop'); assert.equal(await signal('BeachTrain'), 'go');
  assert.deepEqual(await page.errors(), []);
});
