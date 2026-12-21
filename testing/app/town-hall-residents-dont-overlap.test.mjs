// Town Hall: two residents of one ward stand far enough apart that their "represented by ..." labels do not overlap (Small Worlds films, 2026-12-21: Pia moved to
// the South Ward stood 84 units from Tomas and the two labels printed over each other).
// Run: node --test testing/app/town-hall-residents-dont-overlap.test.mjs        (port 43448)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { townRows } from '../../app/lib/townfile.mjs';
import { layTown } from '../../app/lib/laytown.mjs';
import { openPage } from './browser.mjs';

function townHall() {
  const hubPath = path.join(tempDir('hall-labels-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = townRows(fs.readFileSync(path.join(PROJECT, 'towns', 'town-hall.town.json'), 'utf8'), hubPath);
  layTown({ hubPath, town: Object.fromEntries(Object.entries(rows).map(([n, data]) => [n, { data }])) });
  return hubPath;
}

test('two residents in one ward: their "represented by" labels (and their pictures) do not overlap', { timeout: 300000 }, async () => {
  const port = 43448, app = await startApp({ port, env: { RULEBOOK_PATH: townHall() } });
  const page = await openPage(`http://127.0.0.1:${port}/v2/town-hall/`);
  try {
    await page.size(1500, 900);
    await page.until('window.townHall?.plan() && document.querySelectorAll(".person .rep").length >= 2', 'the residents');
    await app.api('POST', '/api/town/edit', { ops: [{ op: 'state', subject: 'Pia', property: 'livesInWard', object: 'SouthWard' }, { op: 'unstate', subject: 'Pia', property: 'livesInWard', object: 'NorthWard' }] });
    await page.until(`window.townHall.plan().residents.every((r) => r.ward === 'SouthWard')`, 'both residents in the South Ward');
    await page.until(`['Pia', 'Tomas'].every((id) => { const a = window.townHall.at(id); return a.x === a.tx && a.y === a.ty; })`, 'both have walked to their places');
    const labels = await page.run(`[...document.querySelectorAll('.person[data-person] .rep')].filter((t) => t.textContent).map((t) => { const r = t.getBoundingClientRect(); return { who: t.closest('.person').dataset.person, x: r.x, r: r.right, y: r.y, b: r.bottom }; })`);
    assert.ok(labels.length >= 2, 'both residents say who represents them');
    for (let i = 0; i < labels.length; i++) for (let j = i + 1; j < labels.length; j++) {
      const a = labels[i], b = labels[j];
      assert.ok(!(a.x < b.r && a.r > b.x && a.y < b.b && a.b > b.y), `${a.who}'s label ${JSON.stringify(a)} overlaps ${b.who}'s ${JSON.stringify(b)}`);
    }
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
