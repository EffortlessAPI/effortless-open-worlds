// Owner, 2026-12-31, of a fair's graph: "We can't select a node in the graph ... it only keeps that selection for about 2 seconds before going back to this
// view where you can see everything." What the graph picks is told to the view beside it, which picks the same one. A view that does not DRAW the thing (a
// fair draws no height board and no turn of its own) took it for one gone from the world the next time it drew, let it go, and told the graph, which let go
// too. A pick the page around made is kept whether or not this view draws it; only what was picked in the view itself is let go when it is drawn no more.
// Run: node --test testing/app/graph-pick-stays-beside-a-view.test.mjs        (port 44903)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

const PORT = 44903, BOARD = 'CometBoard', RIDE = 'Comet';
function fair() {
  const hubPath = path.join(tempDir('graph-pick-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'starter-fair.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}

test('a thing picked on the graph beside the Fair stays picked while the fair draws itself again, whether or not the fair draws it', { timeout: 5 * 60 * 1000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: { RULEBOOK_PATH: fair() } });
  const page = await openPage(`http://127.0.0.1:${PORT}/?stop=Fair`, { timeoutMs: 60000 });
  const world = `document.getElementById('stop-world').contentDocument`;
  const enter = (id) => page.run(`(() => { const g = ${world}.querySelector('#graph [data-node="${id}"]'); g.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); return true; })()`);
  const picked = () => page.run(`${world}.querySelector('#graph [data-node].sel')?.getAttribute('data-node') ?? null`);
  try {
    await page.size(1700, 1000);
    await page.until(`${world}?.querySelector('#graph [data-node="${BOARD}"]') && ${world}.querySelector('#graph [data-node="${RIDE}"]')`, 'the graph beside the fair');
    // the clock runs, as a fair's does: the fair looks at the world and draws itself again every second
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', running: true, speed: 1 }] });
    // and somebody is in line, so there is something that moves to draw: a turn of Max's on the Comet (a turn is not drawn as a thing of its own either)
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'join', label: 'Max turn 1' }, { op: 'state', subjectNamed: 'Max turn 1', property: 'isA', object: 'Turn' },
      { op: 'state', subjectNamed: 'Max turn 1', property: 'isTurnOf', object: 'Max' }, { op: 'state', subjectNamed: 'Max turn 1', property: 'isTurnOn', object: RIDE },
      { op: 'state', subjectNamed: 'Max turn 1', property: 'joinedLineAt', value: '2026-12-20T09:00:00Z' }] });
    await page.until(`${world}.querySelector('#graph [data-node="Maxturn1"]')`, 'the turn on the graph');
    await new Promise((r) => setTimeout(r, 2500));
    for (const id of [BOARD, 'Maxturn1', 'class:Turn', RIDE]) {
      await enter(id);
      await page.until(`${world}.querySelector('#graph [data-node="${id}"].sel')`, `${id} picked on the graph`);
      await new Promise((r) => setTimeout(r, 5000));
      assert.equal(await picked(), id, `${id} is still picked five seconds on`);
      await enter(id);                                         // let go, by the same press
      await page.until(`!${world}.querySelector('#graph [data-node].sel')`, 'let go');
    }
  } finally { await page.close(); app.stop(); }
});
