// No Python file of this repository is named like a module of Python's own library.
//
// `python3 testing/tables/platform.py` puts its own folder first on sys.path, so `import platform` inside Python's library found
// that file: on a Linux runner `uuid` (read by rdflib) died with "module 'platform' has no attribute 'system'" and every test of
// testing/tables/world-tables.test.mjs was red (nightly run 51668418444, 2026-12-24). On the owner's Mac nothing imports it that
// early, so it passed here. A script's name must not be a standard module's.
//
// Run: node --test testing/app/python-files-shadow-nothing.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

test('no tracked .py file has the name of a standard-library module', () => {
  const names = new Set(JSON.parse(execFileSync('python3', ['-c', 'import sys, json; print(json.dumps(sorted(sys.stdlib_module_names)))'], { encoding: 'utf8' })));
  const tracked = execFileSync('git', ['ls-files', '*.py'], { cwd: ROOT, encoding: 'utf8' }).split('\n').filter(Boolean);
  const shadows = tracked.filter((f) => names.has(path.basename(f, '.py')));
  assert.deepEqual(shadows, [], 'rename: a script run from its own folder hides the library module of the same name');
});
