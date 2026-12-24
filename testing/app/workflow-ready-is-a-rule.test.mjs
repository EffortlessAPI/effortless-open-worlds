// The Workflow decides nothing about facts (2026-12-23): which step is ready, waiting or done is the world's own conclusion, the classes Done, Ready and
// Waiting of the world's definitions (ClassDefinitions DoneStep, ReadyStep, WaitingStep), which the catalog binds to the Workflow's step card; the page
// draws the class a step is of, on whichever engine the request names. Held here: (a) the board equals the world's class memberships on each of the
// three engines; (b) when the world's definition of ready is changed (ReadyStep no longer excludes the waiting steps) the board follows the world, and
// when the definition is taken away the board states no ready or waiting state, and computes none; (c) a step "waiting for" lists the steps before it
// that the world says are not done; (d) the page's code holds no rule of its own (no `every(...)` over what is done).
// Run: node --test testing/app/workflow-ready-is-a-rule.test.mjs   (port 44024)
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';
import { are } from './world.mjs';

const PORT = 44024, ENGINES = ['typescript', 'postgres', 'owl'];
let app;
before(async () => {
  const hubPath = path.join(tempDir('workflow-ready-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds/brake-job.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  app = await startApp({ port: PORT, env: { RULEBOOK_PATH: hubPath } });
});
after(() => app?.stop());

const ask = async (engine, method, url, body) => {
  const r = await fetch(`http://127.0.0.1:${PORT}${url}`, { method, headers: { 'content-type': 'application/json', ...(engine ? { 'X-ERB-Backend': engine } : {}) }, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json();
  if (!r.ok) throw new Error(`${method} ${url} on ${engine || 'the running engine'}: ${j.error}`);
  return j;
};
const edit = (...ops) => ask(null, 'POST', '/api/world/edit', { ops });
// What the world says each step is, from its classes alone (done wins: a step ticked too early is drawn done, as it always was).
const worldSays = (t) => {
  const done = new Set(are(t, 'DoneStep')), ready = new Set(are(t, 'ReadyStep')), waiting = new Set(are(t, 'WaitingStep'));
  return Object.fromEntries(are(t, 'Step').map((id) => [id, done.has(id) ? 'done' : ready.has(id) ? 'ready' : waiting.has(id) ? 'waiting' : 'open']));
};
const board = (page) => page.run('Object.fromEntries([...document.querySelectorAll(".step")].map((el) => [el.dataset.step, el.dataset.state || "open"]))');
const onBoard = async (engine, expected) => {
  const page = await openPage(`http://127.0.0.1:${PORT}/workflow/?backend=${engine}`, { timeoutMs: 60000 });
  try {
    await page.size(1500, 900);
    await page.until('document.querySelectorAll(".step").length === 6', `${engine}: six steps`);
    await page.until(`JSON.stringify(Object.entries(Object.fromEntries([...document.querySelectorAll(".step")].map((el) => [el.dataset.step, el.dataset.state || "open"]))).sort()) === ${JSON.stringify(JSON.stringify(Object.entries(expected).sort()))}`, `${engine}: the board draws ${JSON.stringify(expected)}`, 60000);
    // A waiting step names the steps before it that the world says are not done (the done ones are not named): Replace pads waits for Order pads alone.
    const status = (id) => page.run(`document.querySelector('.step[data-step="${id}"] .status').textContent`);
    if (expected.ReplacePads === 'waiting' && expected.OrderPads === 'ready') {
      assert.equal(await status('ReplacePads'), 'Waiting for Order pads', `${engine}: what Replace pads waits for`);
      assert.equal(await status('OrderPads'), 'Ready', `${engine}: Order pads`);
    }
    return await board(page);
  } finally { await page.close(); }
};

test('each step is drawn as the class the world puts it in, on each of the three engines (the world concludes ready: it is no code of the page)', { timeout: 20 * 60 * 1000 }, async () => {
  for (const engine of ENGINES) {
    const t = await ask(engine, 'GET', '/api/world');
    const says = worldSays(t);
    assert.deepEqual(says, { CarComesIn: 'done', Inspect: 'done', OrderPads: 'ready', ReplacePads: 'waiting', TestDrive: 'waiting', Invoice: 'waiting' }, `${engine}: the world's own conclusion`);
    assert.deepEqual(await onBoard(engine, says), says, `${engine}: the board`);
  }
});

test('when the world\'s definition of ready changes the board follows the world; taken away, the board says no ready and no waiting, and works out neither', { timeout: 20 * 60 * 1000 }, async () => {
  try {
    // Ready no longer leaves out the steps something before is not done: the world now puts every step not done in Ready.
    await edit({ op: 'change', table: 'ClassDefinitions', key: 'ReadyStep', values: { NotIn: 'DoneStep' } });
    const t = await ask('typescript', 'GET', '/api/world');
    assert.deepEqual(are(t, 'ReadyStep'), ['Invoice', 'OrderPads', 'ReplacePads', 'TestDrive'], 'the world: every step not done is ready by the new definition');
    const says = worldSays(t);
    assert.equal(says.ReplacePads, 'ready');
    assert.deepEqual(await onBoard('typescript', says), says, 'the board follows the new definition (the page would still have worked out "waiting")');
    // Taken away: the world concludes no ready, and the board shows what the world still concludes (done, waiting) and no ready state of its own.
    await edit({ op: 'remove', table: 'ClassDefinitions', key: 'ReadyStep' });
    const gone = await ask('typescript', 'GET', '/api/world');
    assert.deepEqual(are(gone, 'ReadyStep'), []);
    const open = worldSays(gone);
    assert.equal(open.OrderPads, 'open', 'nothing before Order pads is open and it is not done: no definition says it is ready, so the world puts it in neither');
    assert.deepEqual(await onBoard('typescript', open), open, 'the board draws no ready state of its own (the page would have worked out "ready")');
  } finally { /* the temporary world is discarded with the app */ }
});

test('the page holds no rule about facts: no step is worked out ready or waiting in its code', () => {
  const read = fs.readFileSync(path.join(PROJECT, 'app/public/workflow/read.js'), 'utf8').split('\n').filter((l) => !/^\s*\/\//.test(l)).join('\n');
  assert.doesNotMatch(read, /\.every\([^\n]*done/, 'read.js asks nothing of every earlier step: whether it is done');
});
