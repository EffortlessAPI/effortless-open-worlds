// The tests that measure a published figure write it to testing/results/ only when asked (RECORD_RESULTS=1, tools/results.mjs).
//
// Each figure names the day and the commit it was measured on, so a plain run of owl-reasoner.test.mjs or scale.test.mjs on any new commit
// used to rewrite its file: the documents then no longer said what the file said, and results-figures.test.mjs went red on every full run
// (the nightly of 2026-12-25 among them), with nothing wrong. Now a plain run leaves the files as they are; the HermiT walk holds its figures
// to the recorded ones instead, so a model that changed them still fails, by name, at the test that measured them.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

delete process.env.RECORD_RESULTS;
const { RESULTS, readResult, recordOwlReasoner, recordScale } = await import('../../tools/results.mjs');
const bytes = (name) => fs.readFileSync(path.join(RESULTS, `${name}.json`), 'utf8');

test('a plain run of the scale test leaves testing/results/scale.json as it is', () => {
  const before = bytes('scale');
  const wrote = recordScale(9, { individuals: 9, conclusions: 1, changeSeconds: 99, engineSeconds: {}, firstAskSeconds: {}, enginesAgreed: true, speedFactor: 1 });
  assert.equal(wrote, false, 'recordScale wrote without RECORD_RESULTS=1');
  assert.equal(bytes('scale'), before, 'scale.json changed');
});

test('a plain run of the HermiT walk leaves owl-reasoner.json as it is, and names any figure that moved', () => {
  const before = bytes('owl-reasoner');
  const have = readResult('owl-reasoner');
  assert.deepEqual(recordOwlReasoner({ engines: have.engines, seed: have.seed }), [], 'the recorded figures are their own figures');
  const moved = structuredClone(have.engines);
  moved.typescript.states += 1;
  assert.deepEqual(recordOwlReasoner({ engines: moved, seed: have.seed }), [`typescript states: recorded ${have.engines.typescript.states}, this run ${have.engines.typescript.states + 1}`]);
  assert.equal(bytes('owl-reasoner'), before, 'owl-reasoner.json changed');
});
