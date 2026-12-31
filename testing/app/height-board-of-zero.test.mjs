// A height sign that says 0 read "max null cm": 0 was taken for no minimum at all (seen on the live site, 2026-12-31).
// Run: node --test testing/app/height-board-of-zero.test.mjs        (port 44895)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { askedWorld } from '../../app/lib/asked-world.mjs';
import { openPage } from './browser.mjs';

test('a sign with a minimum of 0 says 0 cm', { timeout: 300000 }, async () => {
  const hubPath = path.join(tempDir('sign-zero-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const asked = [...['Comet', 'CometBoard', 'TheFairground'].map((id) => ['only', id]), ['CometBoard.minHeight', '0'], ['world.ClockIsRunning', 'false']];
  const file = askedWorld(JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8')), new URLSearchParams(asked).toString());
  const rows = worldRows(JSON.stringify(file), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  const app = await startApp({ port: 44895, env: { RULEBOOK_PATH: hubPath } });
  const page = await openPage('http://127.0.0.1:44895/fair/', { timeoutMs: 60000 });
  try {
    await page.until('window.fair?.plan() && document.querySelector(\'.height-board[data-board="Comet"] text.cm\')', 'the Comet and its sign');
    const said = await page.run(`document.querySelector('.height-board[data-board="Comet"] text.cm').textContent`);
    assert.ok(/\b0\b/.test(said) && !/null|max/i.test(said), `the sign says "${said}"`);
  } finally { await page.close(); app.stop(); }
});
