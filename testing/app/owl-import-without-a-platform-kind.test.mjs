// Owner, 2026-12-30, taking kinds of fact and classes out of the Corner Kitchen's OWL and importing it: "ontology-to-rulebook: The definition of EmptyBuilding names the
// property attends, which the ontology does not have", and the whole world failed. A kind of fact or class of the platform's that the file leaves out is taken out of
// the world's ontology (switched out, as a world that does not hold it has it), never deleted: the definitions the platform keeps over it (an empty building, a big
// school) stay valid, and the world still answers.
// Run: node --test testing/app/owl-import-without-a-platform-kind.test.mjs        (port 44894)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';

test('an OWL file without attends, or without Student, is imported, and the world still answers', { timeout: 300000 }, async () => {
  const hubPath = path.join(tempDir('owl-without-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'corner-kitchen.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  const app = await startApp({ port: 44894, env: { RULEBOOK_PATH: hubPath } });
  const base = 'http://127.0.0.1:44894';
  try {
    const ttl = await (await fetch(`${base}/api/owl/ontology.ttl?view=1`)).text();
    const blocks = ttl.split(/\n\n/);
    assert.ok(blocks.some((b) => /^towns:attends a/.test(b)), 'the world\'s OWL declares attends');
    for (const [label, drop] of [['the property attends', (b) => /^towns:attends a/.test(b)], ['the class Student', (b) => /^towns:Student a owl:Class/.test(b)]]) {
      const r = await fetch(`${base}/api/owl/import`, { method: 'POST', headers: { 'content-type': 'text/turtle' }, body: blocks.filter((b) => !drop(b)).join('\n\n') });
      const said = await r.json();
      assert.equal(r.status, 200, `without ${label}: ${said.error}`);
      const world = await fetch(`${base}/api/world`);
      assert.equal(world.status, 200, `without ${label}: the world answers (${String((await world.json()).error ?? '').split('\n').slice(-2).join(' | ')})`);
      await fetch(`${base}/api/world-admin/discard`, { method: 'POST' });
    }
  } finally { app.stop(); }
});
