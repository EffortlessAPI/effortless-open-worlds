// Every module of the app parses. Owner, 2026-12-31: ./start.sh died on "SyntaxError: missing ) after argument list" in app/lib/people.mjs, an apostrophe inside a
// string in single quotes, written while a build was running; the tests that would have said so start the app, and none had been run since the edit. This one starts
// nothing, takes a second and is among the quick tests of every push.
// Run: node --test testing/app/app-modules-parse.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { PROJECT } from '../her-app/lib.mjs';

const modules = (dir) => fs.readdirSync(path.join(PROJECT, dir), { withFileTypes: true }).flatMap((e) => (e.name === 'node_modules' || e.name.startsWith('.') ? []
  : e.isDirectory() ? modules(path.join(dir, e.name)) : /\.(mjs|js)$/.test(e.name) ? [path.join(dir, e.name)] : []));

test('every module the server loads, and every script of its own pages, parses', () => {
  const files = ['app/server.js', ...modules('app/lib'), ...modules('app/routes'), ...modules('app/core'), ...modules('tools').filter((f) => f.endsWith('.mjs'))];
  assert.ok(files.length > 40, `the app's modules are found (${files.length})`);
  const broken = [];
  for (const file of files) {
    try { execFileSync(process.execPath, ['--check', path.join(PROJECT, file)], { stdio: 'pipe' }); }
    catch (e) { broken.push(`${file}: ${String(e.stderr).split('\n').find((l) => /Error/.test(l)) ?? e.message}`); }
  }
  assert.deepEqual(broken, []);
});
