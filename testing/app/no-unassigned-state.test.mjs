// A module-level `let x = <initial>;` in app/routes/ or app/core/ is state that something assigns. One nothing ever assigns is a dead variable
// that reads like a feature: until 2026-12-23 versions.mjs held `let mixed = null` and drew `pending.mix` from it, long after the route that set
// it (POST /api/versions/mix, removed on 2026-12-17 when a mix became opening a house with rules in a copy) was gone, so "a house says it began
// as a mix" was a sentence the code could never make true.
// Run: node --test testing/app/no-unassigned-state.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT } from '../her-app/lib.mjs';

const APP = path.join(PROJECT, 'app');
test('every module-level let of the routes and the core is assigned somewhere', () => {
  const dead = [];
  for (const dir of ['routes', 'core']) for (const file of fs.readdirSync(path.join(APP, dir)).filter((f) => f.endsWith('.mjs'))) {
    const text = fs.readFileSync(path.join(APP, dir, file), 'utf8');
    for (const m of text.matchAll(/^let (\w+)\s*=[^;\n]*;/gm)) {
      const name = m[1];
      const assigned = new RegExp(`(^|[^\\w.$])${name}\\s*(=(?!=)|\\+=|-=|\\?\\?=|\\|\\|=|&&=|\\+\\+|--)|(\\+\\+|--)${name}\\b`, 'g');
      const assignments = [...text.matchAll(assigned)].length - 1;       // the declaration itself is one
      if (assignments < 1) dead.push(`app/${dir}/${file}: let ${name} is never assigned`);
    }
  }
  assert.deepEqual(dead, [], 'a variable nothing assigns: remove it and what reads it, or assign it');
});
