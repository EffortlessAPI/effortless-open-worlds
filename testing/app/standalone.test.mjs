// This repository stands alone: nothing in it reads, runs or links to a folder outside it.
//
// It was a folder of effortless-rulebooks until 2026-12-17 and went on borrowing that repository by path for three
// days after it was a repository of its own: three build steps (the OWL file, the concept rulebook, the database
// reset), the app's rulebook layout and Python runners whenever they happened to be found two folders up, the
// namespace pages, and a dozen tests. A clone on its own could not build, and the README said so. Owner,
// 2026-12-21: "There IS no parent repository - and the app should have no dependencies on it."
//
// So: every path a build step names stays inside the repository and no step calls a local route; no source file
// reaches above the repository; every link of the README and docs/ is inside it or a full address; and the build's
// own scripts, run on a copy of the repository in a folder with nothing around it, write the files that are committed.
//
// Run: node --test testing/app/standalone.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, tempDir } from '../her-app/lib.mjs';

const inside = (file) => { const rel = path.relative(PROJECT, file); return rel === '' || (!rel.startsWith('..') && !path.isAbsolute(rel)); };
const tracked = execFileSync('git', ['ls-files'], { cwd: PROJECT, encoding: 'utf8' }).split('\n').filter(Boolean);

test('every build step stays inside the repository and calls no local route', () => {
  const steps = JSON.parse(fs.readFileSync(path.join(PROJECT, 'effortless.json'), 'utf8')).ProjectTranspilers;
  const outside = [];
  for (const step of steps) {
    const folder = path.join(PROJECT, step.RelativePath);
    if (!inside(folder)) outside.push(`${step.RelativePath}: the folder`);
    if (/^https?:/.test(step.CommandLine)) outside.push(`${step.RelativePath}: ${step.CommandLine.split(' ')[0]} (a local route of another repository's transpiler bus)`);
    for (const token of step.CommandLine.split(/\s+/)) {
      if (!token.includes('/') || /^https?:/.test(token) || token.includes('=')) continue;
      if (!inside(path.resolve(folder, token))) outside.push(`${step.RelativePath}: ${token}`);
    }
  }
  assert.deepEqual(outside, []);
});

// Folders that are generated or are somebody else's code (the sign-in seed, the catalog tool's runtime), and the
// working notes, which say how things were.
const NOT_OURS = /^(postgres-bootstrap|effortless-(typescript|python|owl|xlsx)|explainer|concept-rulebook|world-tables|linkml|ontology|app\/public\/(rulespeak|world-docs)|server\/magic-links|app\/platform\/orchestration\/rulebook-to-ontology|world-copy)\//;
const NOTES = /^(CLAUDE|WORLDS-PLAN|FINDINGS|SAAS-PLAN|LOOPS)\.md$/;
const SOURCE = /\.(mjs|js|py|sh)$/;

test('no source file reaches above the repository', () => {
  const ways = [
    [/(PROJECT|project)\s*,\s*['"]\.\.\/\.\./, 'a path two folders above the repository'],
    [/\.\.\/\.\.\/(\.\.\/)*(orchestration|scripts|execution-substrates|effortless-tools)\//, 'a folder of another repository'],
    [/PROJECT\.parent\.parent|parents\[3\]/, 'a folder above the repository'],
    [/\brepoRoot\b/, 'the root of another repository'],
  ];
  const found = [];
  for (const file of tracked.filter((f) => SOURCE.test(f) && !NOT_OURS.test(f) && f !== 'testing/app/standalone.test.mjs')) {
    const text = fs.readFileSync(path.join(PROJECT, file), 'utf8');
    text.split('\n').forEach((line, i) => { for (const [way, what] of ways) if (way.test(line)) found.push(`${file}:${i + 1}: ${what}`); });
  }
  assert.deepEqual(found, []);
});

test('every link of the README and docs/ is inside the repository or a full address', () => {
  const outside = [];
  for (const name of tracked.filter((f) => f === 'README.md' || /^docs\/.*\.md$/.test(f))) {
    const text = fs.readFileSync(path.join(PROJECT, name), 'utf8');
    for (const [, target] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
      if (/^(https?:|mailto:|#)/.test(target)) continue;
      if (!inside(path.resolve(PROJECT, path.dirname(name), target.split('#')[0]))) outside.push(`${name}: ${target}`);
    }
    for (const [command] of text.matchAll(/\.\.\/\.\.\/\S+/g)) outside.push(`${name}: ${command}`);
    if (/127\.0\.0\.1:4242/.test(text)) outside.push(`${name}: another repository's transpiler bus`);
  }
  assert.deepEqual(outside, []);
});

test('the build\'s own scripts, on a copy of the repository with nothing around it, write what is committed', () => {
  const copy = path.join(tempDir('standalone-'), path.basename(PROJECT));
  for (const file of tracked) {
    const from = path.join(PROJECT, file);
    if (!fs.existsSync(from) || fs.statSync(from).isDirectory()) continue;
    fs.mkdirSync(path.dirname(path.join(copy, file)), { recursive: true });
    fs.copyFileSync(from, path.join(copy, file));
  }
  const concepts = `concept-rulebook/${path.basename(PROJECT)}-concepts.json`;
  for (const out of ['ontology/effortless-rulebook.ttl', concepts]) fs.rmSync(path.join(copy, out), { force: true });
  execFileSync('python3', ['../tools/ontology-to-owl.py'], { cwd: path.join(copy, 'ontology'), stdio: 'pipe' });
  execFileSync('python3', ['../tools/extract-concept-rulebook.py'], { cwd: path.join(copy, 'concept-rulebook'), stdio: 'pipe' });
  for (const out of ['ontology/effortless-rulebook.ttl', concepts]) {
    assert.equal(fs.readFileSync(path.join(copy, out), 'utf8'), fs.readFileSync(path.join(PROJECT, out), 'utf8'), `${out} written on the copy`);
  }
});
