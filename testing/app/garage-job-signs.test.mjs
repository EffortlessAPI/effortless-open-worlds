// Ann's Brakes, the signs on a job (film 10): a car whose steps are all done is ready to go, so nobody has left it unattended; one that is ready but has no plate
// wears a red MISSING PLATE sign (PlateHold: ready to go, and no plate yet) until it has one; the job's ring says when the world expects it ready.
// Run: node --test testing/app/garage-job-signs.test.mjs        (ports 44162-44163)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage, FRAMES_HELD } from './browser.mjs';

function world() {
  const hubPath = path.join(tempDir('garage-signs-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'anns-brakes.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const ask = async (port, engine, url) => (await fetch(`http://127.0.0.1:${port}${url}`, { headers: engine ? { 'X-ERB-Backend': engine } : {} })).json();
const are = (t, c) => t.isA.filter((m) => m.class === c).map((m) => m.individual).sort();
const edit = (app, ...ops) => app.api('POST', '/api/world/edit', { ops });
const allDone = ['SourceParts', 'PerformRepairs', 'Pay'].map((subject) => ({ op: 'state', subject, property: 'isDone', value: true }));
const ENGINES = ['typescript', 'postgres', 'owl'];

test('a car nobody repairs is Unattended until it is ready to go, and ready without a plate is a PlateHold, on every engine', { timeout: 20 * 60 * 1000 }, async () => {
  const port = 44162, app = await startApp({ port, env: { RULEBOOK_PATH: world() } });
  try {
    for (const engine of ENGINES) {
      const t = await ask(port, engine, '/api/world');
      assert.deepEqual(are(t, 'Unattended'), ['AnnsCar'], `${engine}: nobody repairs it and it is not ready`);
      assert.deepEqual(are(t, 'LeftWaiting'), ['AnnsCar'], engine);
      assert.deepEqual(are(t, 'PlateHold'), [], engine);
    }
    await edit(app, ...allDone);
    for (const engine of ENGINES) {
      const t = await ask(port, engine, '/api/world');
      assert.deepEqual(are(t, 'ReadyToGo'), ['AnnsCar'], engine);
      assert.deepEqual(are(t, 'Unattended'), [], `${engine}: a finished car is not unattended`);
      assert.deepEqual(are(t, 'LeftWaiting'), [], engine);
      assert.deepEqual(are(t, 'Fuming'), [], engine);
      assert.deepEqual(are(t, 'PlateHold'), ['AnnsCar'], `${engine}: ready and no plate`);
      assert.equal(t.definitions.find((d) => d.ClassDefinitionId === 'MissingPlate').Label, 'No plate yet');
    }
    await edit(app, { op: 'state', subject: 'AnnsCar', property: 'hasPlate', value: '7KQ 214' });
    for (const engine of ENGINES) assert.deepEqual(are(await ask(port, engine, '/api/world'), 'PlateHold'), [], `${engine}: with a plate it is not held`);
  } finally { app.stop(); }
});

const twelve = (iso) => { const d = new Date(iso); const h = d.getUTCHours(), m = String(d.getUTCMinutes()).padStart(2, '0'); return `${h % 12 || 12}:${m} ${h < 12 ? 'AM' : 'PM'}`; };

test('the Garage signs a ready car with no plate MISSING PLATE, then READY TO GO with one; a car not ready shows neither; the ring says when it is expected ready', { timeout: 15 * 60 * 1000 }, async () => {
  const port = 44163, app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: world() } });
  const page = await openPage(`http://127.0.0.1:${port}/garage/`);
  const sign = () => page.run(`(() => { const s = document.querySelector('[data-vehicle="AnnsCar"] .job-sign'); return s ? [s.dataset.sign, s.querySelector('text').textContent] : null; })()`);
  try {
    await page.size(1500, 900);
    await page.until(`window.garage?.plan() && window.garage.job('AnnsCar')?.ring`, 'the garage, with the car\'s ring');
    assert.equal(await sign(), null, 'not ready, no plate: neither sign');
    // the ring's label says what the world says (its expectedReadyAt), and stays while the car is not ready
    const t = await ask(port, null, '/api/world');
    const expected = t.values.find((v) => v.individual === 'AnnsCar' && v.property === 'expectedReadyAt').value;
    assert.equal(await page.run(`document.querySelector('[data-job-ready="AnnsCar"]').textContent`), `ready about ${twelve(expected)}`);
    assert.equal(await page.run(`getComputedStyle(document.querySelector('[data-job-ready="AnnsCar"]')).pointerEvents`), 'none', 'the label never takes a click meant for the car\'s pencil under it');
    assert.equal(await page.run(`!!document.querySelector('[data-job="AnnsCar"] [data-job-ready="AnnsCar"]')`), true, 'it is in the ring\'s own group, so it goes where the ring goes');
    // The look that draws the sign takes the ring away with it, not a frame of the scene's later: with the page's frames held (a slow runner draws few
    // between two steps of a test; the quick run of 8f3c4c2 read the ring still there), the sign and the ring are one world's
    await page.run(FRAMES_HELD);
    await edit(app, ...allDone);
    await page.until(`document.querySelector('[data-vehicle="AnnsCar"] .job-sign')?.dataset.sign === 'missing-plate'`, 'MISSING PLATE');
    assert.deepEqual(await sign(), ['missing-plate', 'MISSING PLATE']);
    assert.equal(await page.run(`document.querySelector('[data-job-ready="AnnsCar"]') === null`), true, 'ready: the ring and its label are gone');
    assert.equal(await page.run(`document.querySelector('[data-job="AnnsCar"]') === null`), true, 'the ring too');
    await page.run(`window.__frames.go()`);
    await edit(app, { op: 'state', subject: 'AnnsCar', property: 'hasPlate', value: '7KQ 214' });
    await page.until(`document.querySelector('[data-vehicle="AnnsCar"] .job-sign')?.dataset.sign === 'ready'`, 'READY TO GO');
    assert.deepEqual(await sign(), ['ready', 'READY TO GO']);
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
