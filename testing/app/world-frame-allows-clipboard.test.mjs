// Owner, 2026-12-31, pressing the clock's Copy in his own world on the published site: "Failed to execute 'writeText' on 'Clipboard': The Clipboard API
// has been blocked because of a permissions policy applied to the current document." A person's world is a page of their own engine, at another address,
// shown in a frame of the site (world.html): a frame of another origin may write to the clipboard only when the page around it says so (allow).
// Run: node --test testing/app/world-frame-allows-clipboard.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT } from '../her-app/lib.mjs';

test('the frame a person\'s world is shown in lets its pages write to the clipboard', () => {
  const html = fs.readFileSync(path.join(PROJECT, 'app/public/world.html'), 'utf8');
  const frame = html.match(/<iframe id="world"[^>]*>/s)?.[0];
  assert.ok(frame, 'world.html has the frame of the world');
  assert.match(frame, /\sallow="[^"]*clipboard-write[^"]*"/, `the frame allows clipboard-write: ${frame}`);
  // (the pages that copy: at least the clock's Copy. A new one is covered by the same frame.)
  assert.match(fs.readFileSync(path.join(PROJECT, 'app/public/world-clock.js'), 'utf8'), /navigator\.clipboard\.writeText/);
});
