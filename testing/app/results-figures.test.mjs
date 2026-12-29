// No figure in a document is typed by hand: each one is written by tools/write-results.mjs from a file in testing/results/, which a test wrote.
//
// Owner, 2026-12-25, after an outside review found the README's HermiT figures a month old (a walk from before the reasoning ran three rounds),
// "56,426 values" stale against the harness's own grades, and the scale result in no committed file. This test fails when a document's marked
// figures (between <!--results:begin NAME--> and <!--results:end NAME--> markers, or inline as <!--r:KEY-->...<!--/r-->) differ from what the
// writer would put there from testing/results/*.json: change a figure by hand and this goes red; run `node tools/write-results.mjs` and it is green.
// A figure changes by running the test that measures it with RECORD_RESULTS=1 (owl-reasoner.test.mjs, scale.test.mjs; a plain run writes nothing)
// or by `node tools/write-results.mjs --collect`.
//
// Run: node --test testing/app/results-figures.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, DOCUMENTS, INLINE_DOCUMENTS, RESULTS, compare, fill, readResult, documentFiles } from '../../tools/results.mjs';

const first = (text, at) => text.split('\n').findIndex((line, i) => line !== at.split('\n')[i]) + 1;

test('every marked figure of every document is what testing/results says', () => {
  const differing = Object.entries(compare()).filter(([, d]) => d.now !== d.wanted)
    .map(([file, d]) => `${file}: first differing line ${first(d.now, d.wanted)}\n  has:    ${d.now.split('\n')[first(d.now, d.wanted) - 1]}\n  wanted: ${d.wanted.split('\n')[first(d.now, d.wanted) - 1]}`);
  assert.deepEqual(differing, [], 'a figure was typed by hand, or a result changed: run `node tools/write-results.mjs`');
});

test('a figure changed by hand is caught (the check can fail)', () => {
  const readme = fs.readFileSync(path.join(PROJECT, 'README.md'), 'utf8');
  const marked = readme.match(/<!--results:begin hermit-->\n([\s\S]*?)\n<!--results:end hermit-->/)[1];
  const typed = marked.replace(/read the OWL of [\d,]+ random/, 'read the OWL of 128 random');
  assert.notEqual(typed, marked, 'the sentence the test edits is still there');
  assert.notEqual(fill(readme.replace(marked, typed), 'README.md'), readme.replace(marked, typed), 'the writer would put the measured figure back');
  const checks = fs.readFileSync(path.join(PROJECT, 'docs/checks.md'), 'utf8');
  const wrongMinutes = checks.replace(/about <!--r:minutes-->\d+<!--\/r--> minutes/, 'about <!--r:minutes-->25<!--/r--> minutes');
  assert.notEqual(fill(wrongMinutes, 'docs/checks.md'), wrongMinutes);
});

test('every document the writer names holds all of its markers', () => {
  for (const [file, blocks] of Object.entries(DOCUMENTS)) {
    const text = fs.readFileSync(path.join(PROJECT, file), 'utf8');
    for (const name of Object.keys(blocks)) {
      assert.equal(text.split(`<!--results:begin ${name}-->`).length - 1, 1, `${file}: one begin marker for ${name}`);
      assert.equal(text.split(`<!--results:end ${name}-->`).length - 1, 1, `${file}: one end marker for ${name}`);
    }
  }
  for (const file of INLINE_DOCUMENTS) assert.ok(/<!--r:/.test(fs.readFileSync(path.join(PROJECT, file), 'utf8')), `${file} holds no inline figure any more: take it out of INLINE_DOCUMENTS`);
  assert.ok(documentFiles().length >= 5);
});

test('each result says when, on what commit and on which machine it was measured', () => {
  const owl = readResult('owl-reasoner');
  for (const [name, entry] of [['owl-reasoner', owl], ...Object.entries(readResult('scale').sizes).map(([size, e]) => [`scale ${size}`, e])]) {
    assert.match(entry.measuredOn, /^\d{4}-\d\d-\d\d$/, `${name}: a date`);
    assert.ok(entry.machine, `${name}: a machine`);
    assert.ok('commit' in entry && 'workingTreeChanged' in entry && 'tools' in entry, `${name}: commit, working tree and tools are said (null when an old figure never recorded them)`);
  }
  assert.ok(owl.commit && owl.tools.robot && owl.tools.node, 'the HermiT walk names its commit and the tools it ran on');
  assert.equal(owl.totals.differing, 0, 'a walk that differs fails its test and writes nothing; a published figure of 0 is the only one there can be');
  assert.ok(owl.totals.states > 0 && owl.seed, 'states walked and the seed');
  const conformance = readResult('conformance');
  assert.equal(Object.values(conformance.substrates).filter((s) => s.isTheAnswerKeysOwnEngine).length, 1, 'exactly one substrate is named as the answer key\'s own engine');
  assert.ok(fs.existsSync(path.join(RESULTS, 'session-tests.json')) && fs.existsSync(path.join(RESULTS, 'tests.json')));
});
