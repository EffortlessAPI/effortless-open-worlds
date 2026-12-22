// tools/build.sh says so, and fails, when the build could not be run (2026-12-19). It said "built" and exited 0 after the `effortless` command had
// died before its first step ("Failed to run CLI: Error: spawn dotnet ENOENT": the shell had no dotnet), because it looked only for the CLI's own
// "FAILED: <step>" lines and a build that never began prints none. Nothing was built, the rulebook's computed values were not written, and the
// session that ran it was told everything was. A command that failed is the build failed, with the last lines of its log.
//
// Run: node --test testing/app/build-says-when-it-did-not-run.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync, execFileSync } from 'node:child_process';
import { PROJECT, tempDir } from '../her-app/lib.mjs';

// The build script run with an `effortless` of the test's own, and a database that does not exist (so nothing of anybody's is copied out or put back).
function build(script) {
  const bin = tempDir('worlds-build-bin-');
  fs.writeFileSync(path.join(bin, 'effortless'), `#!/bin/bash\n${script}\n`, { mode: 0o755 });
  const psql = path.dirname(execFileSync('bash', ['-lc', 'command -v psql'], { encoding: 'utf8' }).trim());
  return spawnSync('bash', [path.join(PROJECT, 'tools', 'build.sh')], { encoding: 'utf8', env: { ...process.env, PATH: `${bin}:${psql}:/usr/bin:/bin`, WORLDS_DATABASE: 'erb_no_such_database_for_the_build_test', TMPDIR: tempDir('worlds-build-log-') } });
}

test('a build whose command died before any step fails, and says what the command said', () => {
  const r = build('echo "Failed to run CLI: Error: spawn dotnet ENOENT" >&2; exit 1');
  assert.notEqual(r.status, 0, `the script exited 0 and said: ${r.stdout}`);
  assert.doesNotMatch(r.stdout, /^built/m, 'it never says built');
  assert.match(r.stderr, /spawn dotnet ENOENT/, 'the command\'s own words are in what it says');
});

test('a build with a failed step fails by the step\'s name; a clean one is built', () => {
  const failed = build('echo "[cli]   FAILED: worldtables"; exit 0');
  assert.notEqual(failed.status, 0);
  assert.match(failed.stderr, /FAILED: worldtables/);
  const clean = build('echo "[cli] all steps ran"; exit 0');
  assert.equal(clean.status, 0, clean.stderr);
  assert.match(clean.stdout, /^built/m);
});
