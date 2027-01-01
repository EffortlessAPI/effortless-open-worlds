// Owner, 2026-12-28: "HermiT should be a standard 2nd tab on every starter world." Every built-in world names it second, the rulebook file's own starter world does, and a
// world that names no views is shown with it second when the catalog suggests its type's. Hello World is the one exception (owner, 2027-01-01: "The Hello world
// project needs to start with just Graph visualizer"): it shows the Graph alone, and the validator is one + away.
// Run: node --test testing/app/validator-is-the-second-tab.test.mjs        (port 44877)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub } from '../her-app/lib.mjs';
import { Workspace } from '../../app/lib/workspace.mjs';
import { viewsOf } from '../../app/lib/catalog.mjs';

test('every built-in world names the HermiT validator second but Hello World, which shows the Graph alone (the Administration world, the platform\'s own catalog, shows only what shows Administration)', () => {
  const files = fs.readdirSync(path.join(PROJECT, 'worlds')).filter((f) => f.endsWith('.world.json') && f !== 'administration.world.json');
  assert.ok(files.length >= 18, `the built-in worlds (${files.length})`);
  for (const f of files) {
    const views = JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds', f), 'utf8')).views;
    if (f === 'from-scratch.world.json') { assert.deepEqual(views, ['Graph'], 'Hello World starts with just the Graph'); continue; }
    assert.equal(views[1], 'Validator', `${f} names its views ${JSON.stringify(views)}`);
    assert.equal(views.filter((v) => v === 'Validator').length, 1, `${f} names it once`);
  }
});

test('the starter world of the rulebook file shows it second, and a world that names no views is given it second', async () => {
  const ws = new Workspace(path.join(PROJECT, 'effortless-rulebook/effortless-rulebook.json'));
  const starter = JSON.parse(ws.get('__meta__', 'world-views').JsonValue);
  assert.equal(starter[1], 'Validator', `the starter's views ${JSON.stringify(starter)}`);
  const suggested = viewsOf(ws, path.join(PROJECT, 'worlds'), 'Town', []);
  assert.equal(suggested.views[1].id, 'Validator', `a world of type Town naming none: ${suggested.views.map((v) => v.id)}`);
  assert.equal(suggested.available.some((v) => v.id === 'Validator'), false, 'and it is not also offered');
});
