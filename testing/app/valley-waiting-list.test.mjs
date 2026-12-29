// The Valley Line's day one lists, among those the world could take in (its portraits), only what the story brings in: Ashford, Pinecrest and Biscuit.
// Owner, 2026-12-23, of the Valley Flyer film: the signal box "doesn't really DO anything ... let's just lose it", yet "Ashford Box" still stood in the
// menu of every station dragged out of another ("who is at the far end?"). The railway visualizer's box (a signal box beside the station it controls) is
// still the visualizer's, and a box is made from a name; the world just no longer offers one.
// Run: node --test testing/app/valley-waiting-list.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT } from '../her-app/lib.mjs';

test('day one of the Valley Line offers no signal box among those it could take in', () => {
  const world = JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds/valley-line-day-one.world.json'), 'utf8'));
  assert.deepEqual(world.portraits.map((p) => p.id), ['Ashford', 'Pinecrest', 'Biscuit']);
});
