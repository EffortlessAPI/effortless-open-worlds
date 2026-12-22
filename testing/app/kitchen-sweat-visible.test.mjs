// The worried cook's drop of sweat must be big and stay on screen (owner, 2026-12-22: "basically invisible"):
// scaled at least 2x, and the drip keeps it above 0.5 opacity so a still frame shows it.
// Run: node --test testing/app/kitchen-sweat-visible.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT } from '../her-app/lib.mjs';
const dir = path.join(PROJECT, 'app/public/kitchen');
test('the sweat drop is scaled up and does not fade out', () => {
  const js = fs.readFileSync(path.join(dir, 'kitchen.js'), 'utf8'), css = fs.readFileSync(path.join(dir, 'kitchen.css'), 'utf8');
  const scale = Number(/class: 'sweat', transform: '[^']*scale\(([\d.]+)\)/.exec(js)?.[1]);
  assert.ok(scale >= 2, `sweat scale ${scale}`);
  const end = Number(/@keyframes drip \{.*100% \{[^}]*opacity: ([\d.]+)/.exec(css)?.[1]);
  assert.ok(end >= 0.5, `drip ends at opacity ${end}`);
});
