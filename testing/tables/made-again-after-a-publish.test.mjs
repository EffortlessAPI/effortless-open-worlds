// A part of the world's tables that the catalog made for fields the build did not have (a kind of fact somebody added) is made again once the
// build has run a newer version of its tool (2026-12-19: a fix to rulebook-to-explainer-dag, published and built, reached the build's world and
// never a world with a kind of fact added, whose explainer had been made once by the old version and was kept for ever). Which version the build
// last ran is the LastUrl the CLI records on the step (effortless.json); a part says it beside the command that made it (.made-by).
//
// Run: node --test testing/tables/made-again-after-a-publish.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { tempDir, PROJECT } from '../her-app/lib.mjs';
import { createTablesEngine } from '../../app/lib/tables-engine.mjs';

const RULEBOOK = 'effortless-rulebook.rulebook.json';

test('the explainer made for other fields is made again when the build has run a newer rulebook-to-explainer-dag', async () => {
  const project = tempDir('worlds-made-again-');
  const builtText = fs.readFileSync(path.join(PROJECT, 'world-tables', RULEBOOK), 'utf8');
  fs.mkdirSync(path.join(project, 'world-tables'), { recursive: true });
  fs.writeFileSync(path.join(project, 'world-tables', RULEBOOK), builtText);
  const step = (url) => fs.writeFileSync(path.join(project, 'effortless.json'), JSON.stringify({ ProjectTranspilers: [
    { Name: 'worldtablesexplainerdag', RelativePath: '/world-tables/explainer', CommandLine: 'rulebook-to-explainer-dag -i ../effortless-rulebook.rulebook.json -p languages=all', LastUrl: url },
  ] }));
  step('https://effortless-rulebook-to-explainer-v2026-12-18-1726.example');
  // Other fields than the build's: one field more on the first table.
  const other = JSON.parse(builtText);
  const first = Object.keys(other).find((k) => Array.isArray(other[k]?.schema));
  other[first].schema.push({ name: 'AddedSince', datatype: 'string', type: 'raw', nullable: true });
  const text = JSON.stringify(other);
  const made = [];
  const effortless = async (args, cwd) => {
    if (args[0] === 'rulebook-to-explainer-dag') {
      made.push(args[0]);
      fs.mkdirSync(path.join(cwd, 'rulebook-explainer-dag'), { recursive: true });
      for (const f of ['stamp.json', 'graph.json', 'witness.js', 'explainer-dag.js']) fs.writeFileSync(path.join(cwd, 'rulebook-explainer-dag', f), '{}');   // (a whole answer: see explainer-part-is-whole.test.mjs)
    }
    if (args[0] === 'rulebook-to-typescript') fs.writeFileSync(path.join(cwd, 'erb_sdk.ts'), '// stand-in\n');
  };
  const ws = { version: 1, rows: () => [] };
  const engine = createTablesEngine({ tables: { rulebook: async () => text }, ws, projectDir: project, workDir: path.join(project, '.run'), effortless, databaseUrl: 'postgresql://postgres@localhost:5432/nobody', engineRows: () => [] });

  await engine.explainer('typescript');
  assert.equal(made.length, 1, 'made once');
  ws.version = 2;
  await engine.explainer('typescript');
  assert.equal(made.length, 1, 'and kept while the build runs the same version');
  step('https://effortless-rulebook-to-explainer-v2026-12-20-0238.example');
  const again = createTablesEngine({ tables: { rulebook: async () => text }, ws, projectDir: project, workDir: path.join(project, '.run'), effortless, databaseUrl: 'postgresql://postgres@localhost:5432/nobody', engineRows: () => [] });
  await again.explainer('typescript');
  assert.equal(made.length, 2, 'made again once the build has run a newer version');
});
