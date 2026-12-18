#!/usr/bin/env node
// Compiles the generated tables' TypeScript engine (town-tables/engine/) into its dist/, which the tests and the app import.
//
// The build step towntablestypescript writes the engine's sources; this step, right after it, compiles them, so that
// the committed dist/ is always the committed sources'. The compiler is the one the project's own generated
// TypeScript already has (effortless-typescript/node_modules: the app installs it the first time it starts); where it
// is not there yet it is installed there, the way the app's engine does.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const project = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const engine = path.join(project, 'town-tables', 'engine');
const compilerHome = path.join(project, 'effortless-typescript');
const tsc = path.join(compilerHome, 'node_modules', '.bin', 'tsc');
if (!fs.existsSync(tsc)) execFileSync('npm', ['install', '--include=dev', '--no-audit', '--no-fund', '--silent'], { cwd: compilerHome, stdio: 'inherit' });
if (!fs.existsSync(tsc)) throw new Error(`${tsc} is not there after npm install in ${compilerHome}: the generated tables' engine cannot be compiled`);
// The sources import node's types, which are found beside the compiler: the engine's folder borrows that folder for the run.
const borrowed = path.join(engine, 'node_modules');
fs.rmSync(borrowed, { recursive: true, force: true });
fs.symlinkSync(path.join(compilerHome, 'node_modules'), borrowed);
try {
  fs.rmSync(path.join(engine, 'dist'), { recursive: true, force: true });
  execFileSync(tsc, ['-p', '.'], { cwd: engine, stdio: 'inherit' });
} finally {
  fs.rmSync(borrowed, { force: true });
}
if (!fs.existsSync(path.join(engine, 'dist', 'erb_sdk.js'))) throw new Error(`the compiler wrote no ${path.join(engine, 'dist', 'erb_sdk.js')}`);
console.log(`compiled ${path.relative(project, path.join(engine, 'dist'))}`);
