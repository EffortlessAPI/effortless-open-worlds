// The same part of the world's tables asked for again while it is still being made is not made over the first making (found 2027-01-01 by add-a-thing.test.mjs:
// a thing added, Undo, Redo). A change that is undone and done again gives the tables the fields they had a moment before, in a new home of the same folder, and
// both makings worked in one place (<folder>.making-<pid>): the second emptied it under the first, which then said "effortless rulebook-to-explainer-dag wrote
// no stamp.json, graph.json, ..." over the graph. The second asker waits for the first now, and is given what it made.
// Run: node --test testing/tables/a-part-is-made-once-at-a-time.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { tempDir, PROJECT } from '../her-app/lib.mjs';
import { createTablesEngine } from '../../app/lib/tables-engine.mjs';

const RULEBOOK = 'effortless-rulebook.rulebook.json', EXPLAINER = 'rulebook-explainer-dag';

test('a world changed, changed back and changed again while its explainer is being made: one making, and every asker gets it', async () => {
  const project = tempDir('worlds-once-'), builtText = fs.readFileSync(path.join(PROJECT, 'world-tables', RULEBOOK), 'utf8');
  fs.mkdirSync(path.join(project, 'world-tables'), { recursive: true });
  fs.writeFileSync(path.join(project, 'world-tables', RULEBOOK), builtText);
  fs.writeFileSync(path.join(project, 'effortless.json'), JSON.stringify({ ProjectTranspilers: [] }));
  const withField = (name) => { const r = JSON.parse(builtText); r[Object.keys(r).find((k) => Array.isArray(r[k]?.schema))].schema.push({ name, datatype: 'string', type: 'raw', nullable: true }); return JSON.stringify(r); };
  const added = withField('AddedSince'), undone = withField('SomethingElse');
  let text = added, calls = 0;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const effortless = async (args, cwd) => {
    if (args[0] === 'rulebook-to-explainer-dag') {
      calls += 1;
      fs.mkdirSync(path.join(cwd, EXPLAINER), { recursive: true });
      for (const f of ['stamp.json', 'graph.json', 'witness.js', 'explainer-dag.js']) fs.writeFileSync(path.join(cwd, EXPLAINER, f), '{}');
      await wait(300);
    }
    if (args[0] === 'rulebook-to-typescript') { await wait(300); fs.mkdirSync(cwd, { recursive: true }); fs.writeFileSync(path.join(cwd, 'erb_sdk.ts'), '// stand-in\n'); }
  };
  const ws = { version: 1, rows: () => [] };
  const engine = createTablesEngine({ tables: { rulebook: async () => text }, ws, projectDir: project, workDir: path.join(project, '.run'), effortless, databaseUrl: 'postgresql://postgres@localhost:5432/nobody', engineRows: () => [] });
  const first = engine.explainer('typescript');
  await wait(100);
  text = undone; ws.version = 2;
  const between = engine.explainer('typescript');
  await wait(50);
  text = added; ws.version = 3;
  const again = engine.explainer('typescript');
  const said = await Promise.allSettled([first, between, again]);
  assert.deepEqual(said.map((s) => s.reason?.message ?? 'made'), ['made', 'made', 'made']);
  assert.equal(said[0].value, said[2].value, 'the same fields, the same folder');
  assert.equal(calls, 2, 'one making for each of the two sets of fields');
  for (const s of said) assert.ok(fs.existsSync(path.join(s.value, EXPLAINER, 'stamp.json')));
});
