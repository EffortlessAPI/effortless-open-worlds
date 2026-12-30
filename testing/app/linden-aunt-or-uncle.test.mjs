// The Linden family's own rule (Small Worlds film 06, owner 2026-12-23): a brother or sister of someone's parent is the child's aunt or uncle.
// Hugo is Ella's son, Finn is Ella's brother, and the tree says only that Gus is Finn's brother: so Finn is Hugo's uncle and Gus is not
// (yet) concluded to be. When the family states that Gus is Ella's brother too, the rule concludes it, on every engine.
// The world does NOT conclude brothers from a shared parent: that rule would make every person their own brother, and no rule concludes a self link (CLAUDE.md).
//
// Run: node --test testing/app/linden-aunt-or-uncle.test.mjs        (port 44171)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { holds, linksOf } from './world.mjs';

function linden() {
  const hubPath = path.join(tempDir('linden-uncle-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'linden-family.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const ENGINES = ['typescript', 'postgres', 'owl'];

test('Finn is Hugo\'s aunt or uncle through Ella; Gus is once the family states he is Ella\'s brother; no engine concludes a self link', { timeout: 600000 }, async () => {
  const app = await startApp({ port: 44171, env: { RULEBOOK_PATH: linden() } });
  try {
    for (const engine of ENGINES) {
      const t = await app.api('GET', `/api/world?backend=${engine}`);
      assert.ok(t.properties.some((p) => p.PropertyId === 'isAuntOrUncleOf'), `${engine}: the world has the property`);
      assert.ok(t.values.some((v) => v.individual === 'Hugo' && v.property === 'bornIn' && Number(v.value) === 2014), `${engine}: Hugo is twelve in the world's own year, 2026 (the film says so)`);
      assert.ok(holds(t, 'Finn', 'isAuntOrUncleOf', 'Hugo'), `${engine}: Finn, Ella's brother, is Hugo's aunt or uncle`);
      assert.ok(!holds(t, 'Gus', 'isAuntOrUncleOf', 'Hugo'), `${engine}: Gus is not, while the tree says only that he is Finn's brother`);
    }
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'Gus', property: 'isSiblingOf', object: 'Ella' }] });
    for (const engine of ENGINES) {
      const t = await app.api('GET', `/api/world?backend=${engine}`);
      assert.ok(holds(t, 'Gus', 'isAuntOrUncleOf', 'Hugo'), `${engine}: with Gus stated Ella's brother, he is Hugo's aunt or uncle (${linksOf(t, 'isAuntOrUncleOf')})`);
      assert.deepEqual(t.links.filter((l) => l.subject === l.object), [], `${engine}: no thing is linked to itself`);
    }
  } finally { app.stop(); }
});

// Hugo's great grandmother is spelled Aida on every page and in every line the world says (owner, 2026-12-30: "It's AIDa - not ada"); her id stays Ada,
// which the world's facts, the tests and the films pinned before this date name her by.
test('the Linden grandmother is Aida in the world\'s words, and Ada only as her id', () => {
  const world = JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds', 'linden-family.world.json'), 'utf8'));
  const her = world.individuals.find((i) => i.id === 'Ada');
  assert.equal(her.label, 'Aida');
  assert.equal(her.name, 'Aida Linden');
});
