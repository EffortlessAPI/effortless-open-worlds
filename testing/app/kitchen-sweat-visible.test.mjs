// The nervous cook's sweat must be seen and must read as sweat (owner, 2026-12-22: "basically invisible"; 2026-12-23: the drop at the temple "looks like water
// falling off of her face"): beads of it sit ON the forehead, inside the face under the hat (not out at the temple or above it, and never falling), big enough for a
// film's frame (a bead drawn at least 1.3 times), swelling in place, and never fading out.
// Run: node --test testing/app/kitchen-sweat-visible.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT } from '../her-app/lib.mjs';
const dir = path.join(PROJECT, 'app/public/kitchen');
test('the sweat is a few beads on the forehead, big enough to see, swelling in place and never fading', () => {
  const js = fs.readFileSync(path.join(dir, 'kitchen.js'), 'utf8'), css = fs.readFileSync(path.join(dir, 'kitchen.css'), 'utf8');
  const beads = [...js.matchAll(/\[(-?\d+), (-?\d+), ([\d.]+)\]/g)].filter((m) => /class: 'bead'/.test(js)).map((m) => ({ x: +m[1], y: +m[2], k: +m[3] })).filter((b) => Math.abs(b.x) < 20 && b.y < 0 && b.y > -20);
  assert.ok(beads.length >= 2, `beads on the forehead: ${beads.length}`);
  for (const b of beads) assert.ok(b.k >= 1.3, `a bead drawn ${b.k} times`);
  assert.ok(beads.every((b) => b.y >= -14 && b.x >= -14 && b.x <= 14), 'inside the face, under the hat');
  assert.ok(!/@keyframes bead[^}]*translate: 0 [2-9]/.test(css), 'a bead swells in place: it does not fall');
  const end = Number(/@keyframes drip \{.*100% \{[^}]*opacity: ([\d.]+)/.exec(css)?.[1]);
  assert.ok(end >= 0.5, `the sweat ends at opacity ${end}`);
});
