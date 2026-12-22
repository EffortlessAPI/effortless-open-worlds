// A test removes the temporary folders it makes.
//
// Every test file made its folders with fs.mkdtempSync and left them: a copy of the 2 MB rulebook per file read from
// git, a workbook, a Chrome profile. Nothing removed them. On 2026-12-02 the machine's temporary folder held 2,486
// of them (1.8 GB), the disk had 376 MB left, Docker Desktop stopped, and a test of the OWL engine failed with
// "No space left on device". Now a test asks testing/her-app/lib.mjs for its folder (tempDir), and that folder is
// removed when the test's process ends.
//
// Run: node --test testing/app/temp-folders.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { PROJECT } from '../her-app/lib.mjs';

const files = [...fs.readdirSync(path.join(PROJECT, 'testing/app')).map((f) => `testing/app/${f}`),
  ...fs.readdirSync(path.join(PROJECT, 'testing/her-app')).map((f) => `testing/her-app/${f}`)].filter((f) => /\.m?js$/.test(f));

test('no test makes a temporary folder of its own', () => {
  const own = [];
  for (const file of files) {
    if (file.endsWith('temp-folders.test.mjs')) continue;
    const source = fs.readFileSync(path.join(PROJECT, file), 'utf8');
    // The one place that may: tempDir itself.
    const calls = [...source.matchAll(/mkdtempSync\(/g)].length - (file.endsWith('her-app/lib.mjs') ? 1 : 0);
    if (calls > 0) own.push(`${file} (${calls})`);
  }
  assert.deepEqual(own, [], 'these call fs.mkdtempSync themselves; ask lib.mjs for tempDir(prefix), which is removed when the process ends');
});

test('a folder a test asked for is gone when its process has ended', () => {
  const script = `import { tempDir, committed } from ${JSON.stringify(path.join(PROJECT, 'testing/her-app/lib.mjs'))};
    import fs from 'node:fs'; import path from 'node:path';
    const dir = tempDir('worlds-temp-test-'); fs.writeFileSync(path.join(dir, 'x.json'), '{}');
    console.log(JSON.stringify([dir, path.dirname(committed('effortless.json'))]));`;
  const made = JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', script], { encoding: 'utf8' }).trim().split('\n').pop());
  assert.equal(made.length, 2);
  for (const dir of made) assert.equal(fs.existsSync(dir), false, `${dir} was left behind`);
});

// A test names no folder of one machine (2026-12-22): twelve tests wrote their pictures into one session's scratch folder
// (/private/tmp/claude-.../scratchpad/...), and failed for everybody else, and for that session once the folder was gone.
// A test's pictures go to shotsDir(name) (testing/her-app/lib.mjs).
test('no test names a folder of one machine', () => {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const named = [];
  for (const dir of [here, path.join(here, '../tables'), path.join(here, '../scale'), path.join(here, '../her-app')]) {
    for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.mjs') && x !== 'temp-folders.test.mjs')) {
      const text = fs.readFileSync(path.join(dir, f), 'utf8');
      if (/['"`]\/(private\/tmp|Users|home)\/[\w.-]+\//.test(text)) named.push(f);
    }
  }
  assert.deepEqual(named, [], `tests that name a folder of one machine: ${named.join(', ')}`);
});
