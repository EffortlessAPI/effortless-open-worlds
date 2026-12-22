// Which values count down, and how a look that comes back a second lower is met, are said ONCE, in the shared countdown
// (app/public/street/scene/countdown.js: COUNTS_DOWN and meet). The card (graph.js), the facts lists (factsbar.js) and the Fair's ring
// use that one definition; a page that keeps its own copy of the rule can drift from the others, and the card, the list and the ring
// over a rider would then disagree about the seconds left (2026-12-22: graph.js kept its own copy of both when the lists gained theirs).
// Run: node --test testing/app/countdown-is-one.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT } from '../her-app/lib.mjs';

const PUBLIC = path.join(PROJECT, 'app', 'public');
const HOME = path.join(PUBLIC, 'street', 'scene', 'countdown.js');
const pages = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(dir, e.name);
  if (e.isDirectory()) return pages(p);
  return e.name.endsWith('.js') ? [p] : [];
});

test('the countdown rule is written in countdown.js and nowhere else', () => {
  const home = fs.readFileSync(HOME, 'utf8');
  assert.match(home, /export const COUNTS_DOWN = /, 'countdown.js says which values count down');
  assert.match(home, /export const meet = /, 'countdown.js says how a lower look is met');
  const copies = [];
  for (const file of pages(PUBLIC)) {
    if (file === HOME) continue;
    const src = fs.readFileSync(file, 'utf8');
    if (/DATETIME_DIFF\\s\*\\\(/.test(src)) copies.push(`${path.relative(PROJECT, file)}: its own pattern of a seconds-left formula`);
    if (/n < was - 1 \? was - 1 : n/.test(src)) copies.push(`${path.relative(PROJECT, file)}: its own rule for meeting a lower look`);
  }
  assert.deepEqual(copies, [], `use COUNTS_DOWN and meet from street/scene/countdown.js instead:\n${copies.join('\n')}`);
});
