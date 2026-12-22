// The Board follows the world (owner, 2026-12-21, of video 08: the Board drew a world once, when it opened, and a change made beside it showed only when it was
// opened again). A fact stated beside the Board, and a rule switched off, are on the Board within seconds, with the box that was picked still picked; and
// the Board has the world's bar (+ ⚙ ?) in its corner, as every other visualizer has.
// Run: node --test testing/app/board-follows-changes.test.mjs        (port 43450)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function world(file) {
  const hubPath = path.join(tempDir('board-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', file), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}

test('a fact stated and a rule switched beside the Board are on the Board without opening it again', { timeout: 240000 }, async () => {
  const port = 43450, app = await startApp({ port, env: { RULEBOOK_PATH: world('administration.world.json') } });
  const page = await openPage(`http://127.0.0.1:${port}/v2/board/`, { timeoutMs: 60000 });
  try {
    await page.size(1500, 900);
    await page.until(`document.querySelector('.box[data-id="Generations"]')`, 'the Board, drawn');
    await page.run(`document.querySelector('.box[data-id="Generations"]').dispatchEvent(new MouseEvent('click', { bubbles: true })), 1`);
    await page.until(`document.querySelector('#panel h2')?.textContent === 'Generations'`, 'Generations picked');
    const panel = `[...document.querySelectorAll('#panel li')].map((li) => li.textContent)`;
    assert.ok(!(await page.run(panel)).some((t) => /Board implements this/.test(t)), 'the Board implements no generations yet');
    // A fact stated beside the Board (as the graph's own form states it): its arrow and its line in the panel
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'Board', property: 'implements', object: 'Generations' }] });
    await page.until(`[...document.querySelectorAll('#panel li')].some((li) => li.textContent === 'Board implements this')`, 'the stated fact in the panel, without a reload');
    await page.until(`document.querySelector('path.arrow[data-subject="Board"][data-object="Generations"][data-property="implements"]')`, 'its arrow');
    assert.equal(await page.run(`window.board.picked()`), 'Generations', 'the box picked stays picked');
    // A rule switched off: what it concluded goes (the inverse: "is implemented by Board", concluded)
    await page.until(`[...document.querySelectorAll('#panel li.concluded')].some((li) => /is implemented by Board/.test(li.textContent))`, 'the inverse, concluded');
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'rule', rule: 'inverse', on: false }] });
    await page.until(`![...document.querySelectorAll('#panel li')].some((li) => /is implemented by/.test(li.textContent))`, 'the inverse\'s conclusions gone');
    // The world's bar is in the Board's corner
    await page.until(`document.querySelector('#world-bar iframe')`, 'the world\'s bar');
  } finally { await page.close(); app.stop(); }
});
