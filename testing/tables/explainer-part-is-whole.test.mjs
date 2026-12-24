// A part of the world's tables that the catalog makes (the explainer, the TypeScript, the Postgres SQL, the OWL rules) counts as made only when EVERY
// file its page or engine needs is there, each written by one of the part's own tools. Until 2026-12-24 the proof that the explainer was made was
// the TypeScript its SECOND tool writes, so when the hosted rulebook-to-explainer-dag answered once with an incomplete set of files (no stamp.json),
// the part still counted as made, .made-by was written beside it, and from then on every app with those fields (the folder is kept per set of fields
// and shared by every test of a run) answered GET /world-tables/explainer/rulebook-explainer-dag/stamp.json with Express's 404 page: 16 test files
// red on one CI run (run 51623862533), in silence.
//
//   * a making that leaves a file out is refused, naming the tool and the file; nothing of it is kept (no .made-by), and the next asker tries again;
//   * a part already on disk in that state (.made-by and the TypeScript, no stamp.json) is made again, not served;
//   * through the running app, stamp.json then says in words (500, { error }) why the explainer could not be made, never a 404 page, and answers once
//     the tool answers whole.
//
// Run: node --test testing/tables/explainer-part-is-whole.test.mjs        (port 43891)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { tempDir, PROJECT, startApp } from '../her-app/lib.mjs';
import { createTablesEngine } from '../../app/lib/tables-engine.mjs';

const RULEBOOK = 'effortless-rulebook.rulebook.json';
const EXPLAINER = 'rulebook-explainer-dag';
const WHOLE = ['stamp.json', 'graph.json', 'witness.js', 'explainer-dag.js'];

test('an explainer made with a file left out is refused by name, kept as nothing, made again, and a part left that way on disk is not served', async () => {
  const project = tempDir('worlds-whole-');
  const builtText = fs.readFileSync(path.join(PROJECT, 'world-tables', RULEBOOK), 'utf8');
  fs.mkdirSync(path.join(project, 'world-tables'), { recursive: true });
  fs.writeFileSync(path.join(project, 'world-tables', RULEBOOK), builtText);
  fs.writeFileSync(path.join(project, 'effortless.json'), JSON.stringify({ ProjectTranspilers: [] }));
  const other = JSON.parse(builtText);
  const first = Object.keys(other).find((k) => Array.isArray(other[k]?.schema));
  other[first].schema.push({ name: 'AddedSince', datatype: 'string', type: 'raw', nullable: true });
  const text = JSON.stringify(other);
  let answers = 'incomplete', explainerCalls = 0;
  const effortless = async (args, cwd) => {
    if (args[0] === 'rulebook-to-explainer-dag') {
      explainerCalls += 1;
      fs.mkdirSync(path.join(cwd, EXPLAINER), { recursive: true });
      for (const f of answers === 'whole' ? WHOLE : WHOLE.filter((x) => x !== 'stamp.json')) fs.writeFileSync(path.join(cwd, EXPLAINER, f), '{}');
    }
    if (args[0] === 'rulebook-to-typescript') fs.writeFileSync(path.join(cwd, 'erb_sdk.ts'), '// stand-in\n');
  };
  const ws = { version: 1, rows: () => [] };
  const engine = () => createTablesEngine({ tables: { rulebook: async () => text }, ws, projectDir: project, workDir: path.join(project, '.run'), effortless, databaseUrl: 'postgresql://postgres@localhost:5432/nobody', engineRows: () => [] });

  const one = engine();
  await assert.rejects(one.explainer('typescript'), (e) => /rulebook-to-explainer-dag wrote no .*stamp\.json/.test(e.message), 'refused, naming the tool and the file');
  const places = fs.readdirSync(path.join(project, '.run')).map((k) => path.join(project, '.run', k, 'explainer'));
  assert.ok(places.every((p) => !fs.existsSync(p)), 'nothing of it is kept as made (no .made-by, no folder)');
  answers = 'whole';
  const dir = await one.explainer('typescript');
  assert.equal(explainerCalls, 2, 'the next asker tried again');
  assert.ok(fs.existsSync(path.join(dir, EXPLAINER, 'stamp.json')) && fs.existsSync(path.join(dir, '.made-by')), 'and got the explainer');

  // A part an earlier run left in the broken state: .made-by, the TypeScript, no stamp.json.
  fs.rmSync(path.join(dir, EXPLAINER, 'stamp.json'));
  ws.version = 2;
  const again = await engine().explainer('typescript');
  assert.equal(explainerCalls, 3, 'a part with a file missing is made again');
  assert.ok(fs.existsSync(path.join(again, EXPLAINER, 'stamp.json')), 'not served as it was');
});

test('through the app, stamp.json says in words why the explainer could not be made (never a 404 page), and answers once the tool answers whole', { timeout: 120000 }, async () => {
  const port = 43891, tools = tempDir('worlds-whole-tool-'), mode = path.join(tools, 'mode');
  fs.writeFileSync(mode, 'incomplete');
  // The `effortless` command, as a stand-in the app finds first on its PATH.
  fs.writeFileSync(path.join(tools, 'effortless'), `#!${process.execPath}
const fs = require('fs'), path = require('path');
const [tool] = process.argv.slice(2);
if (tool === 'rulebook-to-explainer-dag') {
  const dir = path.join(process.cwd(), '${EXPLAINER}'); fs.mkdirSync(dir, { recursive: true });
  const whole = fs.readFileSync('${mode}', 'utf8') === 'whole';
  for (const f of ${JSON.stringify(WHOLE)}) if (whole || f !== 'stamp.json') fs.writeFileSync(path.join(dir, f), f === 'stamp.json' ? '{ "stamp": "standin" }' : '{}');
} else if (tool === 'rulebook-to-typescript') fs.writeFileSync(path.join(process.cwd(), 'erb_sdk.ts'), '// stand-in\\n');
else { console.error('stand-in effortless: not expecting ' + process.argv.slice(2).join(' ')); process.exit(1); }
`, { mode: 0o755 });
  const app = await startApp({ port, engine: 'typescript', env: { PATH: `${tools}${path.delimiter}${process.env.PATH}` } });
  const root = path.join(PROJECT, '.run', 'tables-engine'), before = new Set(fs.existsSync(root) ? fs.readdirSync(root) : []);
  try {
    // A kind of fact the build never saw (a name of its own, so no other run's part is found made), so the tables' fields are not the build's.
    const name = `isKinOfWhole${process.pid}`;
    await app.api('POST', '/api/concepts/edit', [{ op: 'addProperty', name, label: 'is kin of (a test)' }]);
    const url = `http://127.0.0.1:${port}/world-tables/explainer/${EXPLAINER}/stamp.json`;
    const bad = await fetch(url);
    assert.equal(bad.status, 500, `a making that left out a file is a 500, not a 404 page (${bad.status})`);
    const said = await bad.json();
    assert.match(said.error, /^The explainer of this world's tables could not be made: .*rulebook-to-explainer-dag wrote no .*stamp\.json/);
    fs.writeFileSync(mode, 'whole');
    const good = await fetch(url);
    assert.equal(good.status, 200, 'the next ask tries again and gets the explainer');
    assert.equal((await good.json()).stamp, 'standin');
  } finally {
    app.stop();
    // (the folder made for this test's own fields, which no other run shares)
    if (fs.existsSync(root)) for (const k of fs.readdirSync(root)) if (!before.has(k)) fs.rmSync(path.join(root, k), { recursive: true, force: true });
  }
});
