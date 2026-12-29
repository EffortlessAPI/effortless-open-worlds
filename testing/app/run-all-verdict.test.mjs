// run-all.mjs does not call a file green when every one of its tests was skipped or todo.
//
// `node --test` exits 0 for such a file, and the record used to say green: "checked" and "never looked" read alike (2026-12-24).
// The verdict is testing/run-verdict.mjs, which run-all.mjs asks; here it is given what real `node --test --test-reporter=tap`
// wrote for temporary test files.
//
// Run: node --test testing/app/run-all-verdict.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { tempDir } from '../her-app/lib.mjs';
import { verdict } from '../run-verdict.mjs';

function nodeTest(source) {
  const file = path.join(tempDir('run-all-verdict-'), 'x.test.mjs');
  fs.writeFileSync(file, source);
  const ran = spawnSync(process.execPath, ['--test', '--test-reporter=tap', file], { encoding: 'utf8', env: { ...process.env, NODE_TEST_CONTEXT: undefined } });   // the outer runner's marker would make this one a subtest
  return verdict({ code: ran.status, text: ran.stdout + ran.stderr });
}

test('a file whose tests are all skipped or todo is not green, though node exits 0', () => {
  const v = nodeTest(`import t from 'node:test';
t('skipped', { skip: true }, () => {});
t('todo', { todo: true }, () => {});`);
  assert.equal(v.green, false);
  assert.equal(v.pass, 0);
  assert.equal(v.skipped, 2);
  assert.match(v.why, /skipped or todo/);
});

test('a file with one passing test beside skipped and todo ones is green', () => {
  const v = nodeTest(`import t from 'node:test';
t('skipped', { skip: true }, () => {});
t('todo', { todo: true }, () => {});
t('ok', () => {});`);
  assert.equal(v.green, true);
  assert.equal(v.pass, 1);
  assert.equal(v.skipped, 2);
});

test('a failing file and a late file are still red, a plain passing one green', () => {
  assert.equal(nodeTest(`import t from 'node:test'; t('bad', () => { throw new Error('no'); });`).green, false);
  assert.equal(nodeTest(`import t from 'node:test'; t('ok', () => {});`).green, true);
  assert.equal(verdict({ code: null, late: true, limitSeconds: 5, text: '# pass 3' }).green, false);
});
