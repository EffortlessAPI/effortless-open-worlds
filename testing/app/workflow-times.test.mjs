// The Workflow keeps its steps in step with each other (owner, 2026-12-24, Small Worlds 10: "make the workflow not just a series of transitive steps, but also
// steps that keep in sync with each other automatically ... its actual duration can be concluded once it is marked complete, and can immediately update the
// expected time, and the next two cards can show new expected start times because the previous step took longer"). The world concludes it (the formulas of
// worlds/anns-brakes.world.json: actual and over minutes, the steps' expected starts, the job's expected ready time and how far behind its quote); the page
// words it, and the tick states the instant it was ticked (a fact).
// Run: node --test testing/app/workflow-times.test.mjs        (port 43477)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function world() {
  const hubPath = path.join(tempDir('workflow-times-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'anns-brakes.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}

test('ticking the step that ran over writes its finish, and the Workflow says what it took and when the steps after it are now expected', { timeout: 10 * 60 * 1000 }, async () => {
  const port = 43477, app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: world() } });
  const page = await openPage(`http://127.0.0.1:${port}/workflow/`);
  const text = (sel) => page.run(`document.querySelector(${JSON.stringify(sel)})?.textContent ?? null`);
  try {
    await page.size(1500, 900);
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: '2026-12-21T12:00:00Z', running: false }] });
    await page.until(`document.querySelector('[data-schedule=SourceParts]') && /past its estimate|over its estimate/.test(document.querySelector('[data-schedule=SourceParts]')?.textContent ?? '')`, 'source parts running over its estimate, in red');
    assert.match(await text('[data-schedule=SourceParts]'), /running 55 min over its estimate/);
    assert.match(await text('[data-schedule=PerformRepairs]'), /expected to start at 12:00 PM \(55 min behind its plan\)/, 'repairs are expected from now, 55 behind');
    assert.match(await text('[data-schedule=Pay]'), /12:35 PM/);
    assert.match(await text('#progress-job'), /still running/);
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: '2026-12-21T12:20:00Z', running: false }] });
    await page.run(`document.querySelector('[data-tick=SourceParts]').click(); true`);
    await page.until(`document.querySelector('.step[data-step=SourceParts]')?.dataset.state === 'done'`, 'source parts ticked');
    await page.until(`/took 80 min/.test(document.querySelector('[data-schedule=SourceParts]')?.textContent ?? '')`, 'what it took');
    assert.match(await text('[data-schedule=SourceParts]'), /took 80 min, 75 over its estimate/);
    assert.match(await text('[data-schedule=PerformRepairs]'), /12:20 PM/);
    assert.match(await text('[data-schedule=Pay]'), /12:55 PM/);
    assert.match(await text('#progress-job'), /ready around 1:00 PM, 75 minutes behind its quote/);
    // the tick is a fact: the step says when it was finished (the world's clock), and the next step when it started
    const w = await app.api('GET', '/api/world');
    const val = (id, p) => w.values.find((v) => v.individual === id && v.property === p)?.value;
    assert.equal(new Date(val('SourceParts', 'finishedAt')).toISOString(), '2026-12-21T12:20:00.000Z');
    assert.equal(new Date(val('PerformRepairs', 'startedAt')).toISOString(), '2026-12-21T12:20:00.000Z');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
