// Owner, 2027-01-01: "There seem to be some VERY long tests. Can we isolate those, and only run them once a day (or something)?", "Or have the tests not run
// automatically with every push?", "We can make sure that we run all of the tests with a PR maybe?" Until then each push started the quick tests (over an hour on a
// runner, most of them cancelled by the next push), and each publish's tag started the quick and the slow ones. Now they run when a pull request is opened and
// once a night, in parts on machines of their own (run-all.mjs --shard), and no push starts any.
// Run: node --test testing/app/tests-run-with-a-pull-request.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { shard } from '../shard.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const workflow = (name) => fs.readFileSync(path.join(ROOT, '.github/workflows', name), 'utf8');

test('the parts hold every test file once, and take about as long as each other', () => {
  const record = JSON.parse(fs.readFileSync(path.join(ROOT, 'testing/test-record.json'), 'utf8')).files, files = Object.keys(record), seconds = (f) => record[f]?.seconds;
  const parts = [1, 2, 3, 4].map((i) => shard(files, seconds, `${i}/4`));
  assert.deepEqual(parts.flat().sort(), [...files].sort(), 'each file in one part');
  const times = parts.map((p) => p.reduce((t, f) => t + seconds(f), 0)), longest = Math.max(...files.map(seconds));
  assert.ok(Math.max(...times) - Math.min(...times) <= longest, `the parts take ${times.join(', ')} s`);
  assert.deepEqual(shard(['new.test.mjs'], () => undefined, '1/1'), ['new.test.mjs'], 'a file in no record is run too');
  for (const wrong of ['0/4', '5/4', '4', 'x', null]) assert.throws(() => shard(files, seconds, wrong), /--shard takes/);
});

test('no push starts the tests; a pull request and the night start them all', () => {
  for (const [name, which] of [['tests.yml', '--under 30'], ['nightly.yml', '--over 30']]) {
    const text = workflow(name), on = text.slice(text.indexOf('\non:'), text.indexOf('\nconcurrency:'));
    assert.doesNotMatch(on, /^ {2}push:/m, `${name}: no push`);
    assert.match(on, /^ {2}schedule:/m, `${name}: once a night`);
    assert.match(on, /^ {2}workflow_dispatch:/m, `${name}: by hand`);
    assert.match(on, /types: \[opened, reopened, ready_for_review\]/, `${name}: with a pull request, and not again at each push to it`);
    const parts = /shard: \[([\d, ]+)\]/.exec(text)[1].split(',').length;
    assert.ok(text.includes(`run-all.mjs ${which} --shard \${{ matrix.shard }}/${parts}`), `${name}: runs ${which}, all ${parts} parts of it`);
  }
});
