// The Postgres part of the world's tables (the SQL the catalog writes for a set of fields) is made once and shared by every app started from
// this project, whatever database each app has. Until 2026-12-25 the command that makes it named the app's own database, and a part says beside
// it which command made it (.made-by): so every app with another database (every test file has one of its own) took the part for somebody
// else's, deleted it and had the catalog make it again. Two apps at once deleted it under each other ("the world's tables could not be loaded
// into the schema world_tables ...: spawn bash ENOENT"), and each test file's first asking of Postgres paid for the making again.
//
// Run: node --test testing/tables/postgres-part-is-shared.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { tempDir, PROJECT } from '../her-app/lib.mjs';
import { createTablesEngine } from '../../app/lib/tables-engine.mjs';

const RULEBOOK = 'effortless-rulebook.rulebook.json';

test('two apps with two databases make the Postgres part of the same fields once', async () => {
  const project = tempDir('worlds-postgres-part-');
  const builtText = fs.readFileSync(path.join(PROJECT, 'world-tables', RULEBOOK), 'utf8');
  fs.mkdirSync(path.join(project, 'world-tables'), { recursive: true });
  fs.writeFileSync(path.join(project, 'world-tables', RULEBOOK), builtText);
  fs.writeFileSync(path.join(project, 'effortless.json'), JSON.stringify({ ProjectTranspilers: [
    { Name: 'worldtablespostgres', RelativePath: '/world-tables/postgres-bootstrap', CommandLine: 'rulebook-to-postgres -i ../effortless-rulebook.rulebook.json -p stage=dev -p database=erb_world_tables -p memo_closures=true', LastUrl: 'https://effortless-rulebook-to-postgres-v2026-12-25-0000.example' },
  ] }));
  // Other fields than the build's (a kind of fact somebody added): the part is the catalog's to make, into the folder every app shares.
  const other = JSON.parse(builtText);
  const first = Object.keys(other).find((k) => Array.isArray(other[k]?.schema));
  other[first].schema.push({ name: 'AddedSince', datatype: 'string', type: 'raw', nullable: true });
  const text = JSON.stringify(other);
  const made = [];
  const effortless = async (args, cwd) => {
    assert.equal(args[0], 'rulebook-to-postgres');
    made.push(args.join(' '));
    for (const f of ['reset-rulebook-db.sh', '01-drop-and-create-tables.sql', '02-create-functions.sql', '03-create-views.sql']) fs.writeFileSync(path.join(cwd, f), '-- stand-in\n');
  };
  const app = (database) => createTablesEngine({ tables: { rulebook: async () => text }, ws: { version: 1, rows: () => [] }, projectDir: project, workDir: path.join(project, '.run'), effortless,
    databaseUrl: `postgresql://postgres@localhost:5432/${database}`, engineRows: () => [{ EngineId: 'postgres', SortOrder: 1 }] });

  // Each app asks Postgres for the tables. Neither database exists, so each asking ends there, after the part was made (or found).
  const databases = ['worlds_part_test_of_one_app', 'worlds_part_test_of_another_app'];
  for (const database of databases) {
    await assert.rejects(app(database).rows('typescript', 'postgres'), 'the asking ends at a database that is not there');
    assert.equal(made.length, 1, `the part is made once (after the app on ${database} asked): ${made.join(' | ')}`);
  }
  for (const database of databases) assert.ok(!made[0].includes(database), `the command that makes the part names no app's database: ${made[0]}`);
  const parts = fs.readdirSync(path.join(project, '.run')).map((d) => path.join(project, '.run', d, 'postgres-bootstrap'));
  assert.equal(parts.length, 1, 'one folder for the one set of fields');
  assert.ok(fs.existsSync(path.join(parts[0], '02-create-functions.sql')), 'and the part is still there for whoever loads it');
});
