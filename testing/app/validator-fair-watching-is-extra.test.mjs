import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { turnOps, turnLabel } from './fair-turn.mjs';
function familyFair() {
  const hubPath = path.join(tempDir('theo-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
// Owner, 2026-12-28, of the published Fair's validator: Theo is watching the Comet showed a red ≠ "hermit differs". The world works it out through a chain over
// isRiding, which is a chain through RidingTurn, a class its stage and clock define and OWL 2 DL cannot state: it is extra information (HermiT worked out nothing for it),
// not an error, and the line says what each side produced.
// Run: node --test testing/app/validator-fair-watching-is-extra.test.mjs        (port 44873)
test('Theo watching the Comet, through a chain HermiT cannot reach, is extra information with both sides said, never a difference', { timeout: 600000 }, async () => {
  const app = await startApp({ port: 44873, env: { RULEBOOK_PATH: familyFair() } });
  try {
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: '2026-12-20T15:00:00Z', running: false, speed: 1 }, ...turnOps('Nora', 'Comet', '2026-12-20T15:00:00Z'), ...turnOps('Max', 'Comet', '2026-12-20T15:00:01Z', turnLabel('Nora', 'Comet', '2026-12-20T15:00:00Z'))] });
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: '2026-12-20T15:00:12Z', running: false, speed: 1 }] });
    const r = await app.api('GET', '/api/validator?thing=Theo&check=1&fresh=1');
    const watching = r.lines.find((l) => l.id === 'link:Theo|isWatching|Comet');
    assert.deepEqual([watching.vouch.by, watching.vouch.why], ['engines', 'beyond-owl']);
    assert.deepEqual(watching.vouch.detail, { subject: 'Theo', property: 'is watching', world: ['The Comet'], hermit: [] });
    assert.equal(r.audit.counts.difference, 0);
    assert.equal(r.audit.state, 'good');
  } finally { app.stop(); }
});
