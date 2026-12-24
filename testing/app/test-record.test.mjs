// Every test file is in the test record.
//
// testing/test-record.json is what says which tests are green and how long each takes (PLAN.md: a line leaves the plan when it
// is green there; `--under 30` picks the quick ones from it). On 2026-12-23 it held 181 of the 226 test files: 48 written since
// the last recording were in no record, so nobody could say from it whether they were green, and `--under` and `--red` never
// ran them. A new test is recorded when it is written: node testing/run-all.mjs --unrecorded --record
//
// Run: node --test testing/app/test-record.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');
const TESTING = path.join(ROOT, 'testing');
const SELF = path.relative(ROOT, fileURLToPath(import.meta.url));

// The same walk as testing/run-all.mjs: every *.test.mjs under testing/, hidden folders and node_modules left out.
function testFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (e.name.startsWith('.') || e.name === 'node_modules') return [];
    const at = path.join(dir, e.name);
    return e.isDirectory() ? testFiles(at) : e.name.endsWith('.test.mjs') ? [path.relative(ROOT, at)] : [];
  }).sort();
}

const record = JSON.parse(fs.readFileSync(path.join(TESTING, 'test-record.json'), 'utf8')).files;

test('every test file is in testing/test-record.json', () => {
  // This file is the one exception: it is run to be recorded, and cannot be in the record before that.
  const missing = testFiles(TESTING).filter((f) => f !== SELF && !record[f]);
  assert.deepEqual(missing, [], `${missing.length} test file(s) in no record; run: node testing/run-all.mjs --unrecorded --record`);
});

test('the record names no test file that is gone', () => {
  const gone = Object.keys(record).filter((f) => !fs.existsSync(path.join(ROOT, f)));
  assert.deepEqual(gone, [], 'run any test with --record and the record drops them');
});
