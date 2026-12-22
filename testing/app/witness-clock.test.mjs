// The explainer's witness computes at the world's look, never at the browser's clock (2026-12-20). The witness runs the world's tables' own
// generated TypeScript in the browser over the rows GET /api/tables/rows hands it; their NOW() was the instant the engine was pinned to for
// that look (instantOf in app/lib/tables-engine.mjs), and the witness's was the browser's clock, a second or so later: "seconds left" on a
// card's witness was off the value beside it. Now the rows come with that instant (`at`) and the page hands it to the explainer
// (setRows(rows, { now }): rulebook-to-explainer-dag gives it to the generated runtime as FORMULA_NOW, the conformance runs' own way).
//
//   * GET /api/tables/rows says the instant its rows were computed at while the world's clock runs, and none while it is stopped;
//   * in the browser, the witness's world now (Reasoning.WorldNow, the one line of clock arithmetic, which reads NOW()) is the engine's own,
//     even with the clock running a thousand times as fast, where a millisecond of the browser's clock is a second of the world's.
//     (This one needs rulebook-to-explainer-dag published with setRows(tables, { now }) and the project built, so the explainer it
//     serves has it: until then it fails, and says so.)
// Run: node --test testing/app/witness-clock.test.mjs        (ports 44085-44086)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function familyFair() {
  const hubPath = path.join(tempDir('witness-clock-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}

test('the tables\' rows say the instant they were computed at while the world\'s clock runs, and none while it is stopped', { timeout: 300000 }, async () => {
  const port = 44085, app = await startApp({ engine: 'typescript', port, env: { RULEBOOK_PATH: familyFair() } });
  try {
    // The world's clock keeps its own time when it is run (it reads the file's instant, 2026-12-20 14:00, from when the world was laid), so the
    // world is set to the outside instant here: a world's now is its own, never the wall clock's (changed 2026-12-22; this once leaned on
    // the Fair file's instant being "today").
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', running: true, speed: 1, at: new Date().toISOString() }] });
    const before = Date.now();
    const running = await app.api('GET', '/api/tables/rows');
    assert.ok(typeof running.at === 'string' && Math.abs(Date.parse(running.at) - before) < 5000, `the instant of the look: ${running.at}`);
    // The world's now in those rows is the clock's arithmetic at that instant (speed 1: the instant itself, give or take the second it was set in).
    const world = running.rows.Reasoning[0];
    assert.ok(Math.abs(Date.parse(world.WorldNow) - Date.parse(running.at)) <= 2000, `the world's now (${world.WorldNow}) at the look (${running.at})`);
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', running: false }] });
    assert.equal((await app.api('GET', '/api/tables/rows')).at, null, 'stopped: no instant outside the world is read');
  } finally { app.stop(); }
});

test('in the browser, the witness computes the world\'s now the engine computed, even at a thousand times as fast', { timeout: 300000 }, async () => {
  const port = 44086, app = await startApp({ engine: 'typescript', port, env: { RULEBOOK_PATH: familyFair() } });
  const page = await openPage(`http://127.0.0.1:${port}/v2/graph.html?frame=graph&backend=typescript`);
  try {
    const served = await (await fetch(`http://127.0.0.1:${port}/world-tables/explainer/rulebook-explainer-dag/witness.js`)).text();
    assert.ok(/FORMULA_NOW = String\(now\)/.test(served), 'the explainer served cannot be handed an instant (setRows(tables, { now })): publish rulebook-to-explainer-dag and build the project (tools/build.sh)');
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', running: true, speed: 1000 }] });
    await page.run('location.reload()');
    // The page has set the explainer up once its marks are enhanced; the explainer fetches its witness (witness.js) on first use, so it is asked for here.
    await page.until(`window.EffortlessExplainer && document.querySelector('[data-er-enhanced]')`, 'the explainer, set up by the page');
    await page.run('window.EffortlessExplainer.witnessReady().then(() => 1)');
    await page.until('window.EffortlessWitness', 'and its witness');
    // What the page handed the witness, and what the witness computed from it: the same world now.
    const seen = await page.run(`(async () => {
      const r = await (await fetch('/api/tables/rows', { headers: { 'X-ERB-Backend': 'typescript' } })).json();
      window.EffortlessExplainer.setRows(r.rows, { now: r.at });
      await window.EffortlessExplainer.witnessReady();
      const W = window.EffortlessWitness, key = W.rowsOf('Reasoning')[0].id;
      return { at: r.at, engine: r.rows.Reasoning[0].WorldNow, witness: String(W.valueOf('Reasoning', 'WorldNow', key)) };
    })()`);
    assert.ok(seen.at, 'the clock runs: the rows say their instant');
    assert.equal(Date.parse(seen.witness), Date.parse(seen.engine), `the witness's world now is the engine's: ${JSON.stringify(seen)}`);
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
