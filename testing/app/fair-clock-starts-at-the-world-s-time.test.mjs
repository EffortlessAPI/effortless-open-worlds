// A world whose clock runs begins at the time its file says (Small Worlds films, 2026-12-21: the Fair's clock, which its file starts at 14:00 and runs, read the
// wall clock's time of day, 20:06, in scene 1). The file's ClockSetAt is when its clock was last set, the day the file was written; a clock that runs from
// then has long since left 14:00. A running clock starts when the world is laid (worldRows), at the file's ClockInstant.
// Run: node --test testing/app/fair-clock-starts-at-the-world-s-time.test.mjs        (port 43443)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';

test('Family Fair, laid and looked at, says 14:00 on the 20th of December, running from there', { timeout: 300000 }, async () => {
  const hubPath = path.join(tempDir('fair-clock-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const file = fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8');
  const rows = worldRows(file, hubPath);
  const world = rows.Graphs[0];
  assert.equal(world.ClockIsRunning, true, 'the Fair\'s clock runs');
  assert.ok(Math.abs(Date.parse(world.ClockSetAt) - Date.now()) < 60000, `its clock was started when the world was laid, not ${world.ClockSetAt}`);
  assert.equal(JSON.parse(file).settings.ClockSetAt, '2026-12-20T14:00:00Z', 'the file itself is not changed by laying it');
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([n, data]) => [n, { data }])) });
  const port = 43443, app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: hubPath } });
  try {
    const { clock } = await app.api('GET', '/api/world');
    assert.equal(clock.running, true);
    const now = Date.parse(clock.now), start = Date.parse('2026-12-20T14:00:00Z');
    assert.ok(now >= start && now - start < 120000, `the world's now is 14:00 and a moment (it says ${clock.now}), not the wall clock's time of day`);
  } finally { app.stop(); }
});
