// app/server.js is the wiring and nothing else: each area's routes are a file of app/routes/, and what the areas share is app/core/.
//
// Until 2026-12-23 server.js was 2,700 lines that registered about 110 routes, and the project's claim that the app holds no rules (a
// page that needs code deciding something about facts means the rulebook lacks a field) could not be checked by reading it. It was split
// by area with no change in behaviour: the router lists the same layers in the same order. This holds the split, mechanically:
//   - server.js registers no route and no middleware of its own (no app.get / post / put / patch / delete / all / use / route), and stays
//     short (under 80 lines);
//   - every file of app/routes/ is imported by server.js, and every mount function it exports (export function mount..., export async
//     function mount...) is called there, once, on the app;
//   - nothing in app/core/ registers a route: the core is what the areas share, never an area.
// Run: node --test testing/app/server-is-wiring.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT } from '../her-app/lib.mjs';

const APP = path.join(PROJECT, 'app');
const read = (f) => fs.readFileSync(path.join(APP, f), 'utf8');
const REGISTERS = /\bapp\.(get|post|put|patch|delete|all|use|route)\s*\(/;
const MOST_LINES = 80;

test('server.js registers no route or middleware of its own, and is short', () => {
  const server = read('server.js');
  const lines = server.split('\n');
  const own = lines.map((line, i) => [i + 1, line]).filter(([, line]) => REGISTERS.test(line)).map(([n, line]) => `server.js:${n}: ${line.trim().slice(0, 100)}`);
  assert.deepEqual(own, [], 'a route or middleware registered in server.js: it belongs in the file of its area under app/routes/');
  assert.ok(lines.length < MOST_LINES, `server.js is ${lines.length} lines, at least ${MOST_LINES}: it makes the app and mounts the areas, nothing more`);
});

test('every file of app/routes/ is mounted by server.js, each of its mount functions once', () => {
  assert.ok(fs.existsSync(path.join(APP, 'routes')), 'app/routes/ holds the areas\' routes, and there is no such folder');
  const server = read('server.js');
  const files = fs.readdirSync(path.join(APP, 'routes')).filter((f) => f.endsWith('.mjs')).sort();
  assert.ok(files.length > 1, 'app/routes/ has the areas\' files');
  for (const file of files) {
    const imported = [...server.matchAll(new RegExp(`^import \\* as (\\w+) from '\\./routes/${file.replace(/[.]/g, '\\.')}';$`, 'gm'))].map((m) => m[1]);
    assert.equal(imported.length, 1, `server.js imports routes/${file} as a whole (import * as <name> from './routes/${file}'), once`);
    const mounts = [...read(`routes/${file}`).matchAll(/^export (?:async )?function (mount\w*)\(app\)/gm)].map((m) => m[1]);
    assert.ok(mounts.length >= 1, `routes/${file} exports a mount function (export function mount(app))`);
    for (const mount of mounts) {
      const calls = [...server.matchAll(new RegExp(`^(?:await )?${imported[0]}\\.${mount}\\(app\\);$`, 'gm'))].length;
      assert.equal(calls, 1, `server.js calls ${imported[0]}.${mount}(app) once (routes/${file})`);
    }
  }
});

test('nothing in app/core/ registers a route', () => {
  const files = fs.existsSync(path.join(APP, 'core')) ? fs.readdirSync(path.join(APP, 'core')).filter((f) => f.endsWith('.mjs')) : [];
  const found = files.flatMap((f) => read(`core/${f}`).split('\n').map((line, i) => [f, i + 1, line])).filter(([, , line]) => REGISTERS.test(line))
    .map(([f, n, line]) => `core/${f}:${n}: ${line.trim().slice(0, 100)}`);
  assert.deepEqual(found, [], 'a route registered in app/core/: the core is what the areas share; a route goes in its area\'s file under app/routes/');
});
