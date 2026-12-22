// The tables' TypeScript engine borrows the compiler's node_modules as a link for the compile, and lets the link go after (app/lib/compile-engine.mjs).
// On Node 24 fs.rmSync of a link to a folder throws "Path is a directory" (2026-12-19): every world whose kinds of fact differ from the build's (a world
// with a class or a kind of its own, the tests' world) could not be computed, and every change to it answered that error.
//
// Run: node --test testing/app/compile-engine.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { tempDir } from '../her-app/lib.mjs';
import { compileEngine } from '../../app/lib/compile-engine.mjs';

test('an engine is compiled with the compiler\'s folder borrowed as a link, and the link is let go of afterwards', () => {
  const home = tempDir('worlds-compiler-'), engine = tempDir('worlds-engine-');
  const tsc = path.join(home, 'node_modules', '.bin', 'tsc');
  fs.mkdirSync(path.dirname(tsc), { recursive: true });
  fs.writeFileSync(tsc, '#!/bin/sh\nmkdir -p dist && echo "export {}" > dist/erb_sdk.js\n', { mode: 0o755 });  // a stand-in compiler
  compileEngine(engine, home);
  assert.ok(fs.existsSync(path.join(engine, 'dist', 'erb_sdk.js')), 'compiled');
  assert.equal(fs.existsSync(path.join(engine, 'node_modules')), false, 'the borrowed folder is let go of');
  assert.ok(fs.existsSync(tsc), 'and the compiler\'s own folder is untouched');
});
