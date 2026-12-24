// A world describes exactly one world (its one Graphs row), and every row that names a world names that one (2026-12-21: the world row's id became
// "world", as the world's tables call it; it was "world"). A version saved before keeps its own id when it is opened alone; rows put together from
// two versions (a mix, a house dropped on another, facts pulled from a version) are each the world's of the rows they are laid into (oneWorld).
//
// Run: node --test testing/app/one-world.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorldInto, oneWorld } from '../../app/lib/layworld.mjs';
import { Workspace } from '../../app/lib/workspace.mjs';

const hubCopy = () => { const hub = path.join(tempDir('worlds-one-world-'), 'effortless-rulebook.json'); fs.copyFileSync(committedHub(), hub); return hub; };
const asWorld = (rows) => Object.fromEntries(Object.entries(rows).map(([k, v]) => [k, { data: Array.isArray(v) ? v : v.data }]));
const worlds = (ws) => [...new Set(['Statements', 'DisjointChecks', 'Scenarios'].flatMap((t) => ws.rows(t).map((r) => r.Graph)))];

test('the world row is "world", and every row of version 1 names it', () => {
  const ws = new Workspace(committedHub());
  assert.deepEqual(ws.rows('Graphs').map((g) => g.GraphId), ['world']);
  assert.deepEqual(worlds(ws), ['world']);
});

test('a version saved while the id of the world was "town", opened alone, keeps its id; its facts laid into a world of now name that world', () => {
  const hub = hubCopy(), ws = new Workspace(hub);
  const now = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'bremen-musician-town.world.json'), 'utf8'), hub);
  const saved = JSON.parse(JSON.stringify(now));
  saved.Graphs = saved.Graphs.map((g) => ({ ...g, GraphId: 'town' }));
  for (const t of ['Statements', 'DisjointChecks', 'Scenarios']) saved[t] = saved[t].map((r) => ({ ...r, Graph: 'town' }));
  layWorldInto(ws, asWorld(saved));
  assert.deepEqual([ws.rows('Graphs')[0].GraphId, ...worlds(ws)], ['town', 'town'], 'alone, as it was saved');
  // the rules (and the world row) of now, the facts of the old one
  const mixed = oneWorld(ws, { ...now, Statements: saved.Statements });
  assert.deepEqual([...new Set(mixed.Statements.map((r) => r.Graph))], ['world'], 'every fact names the one world it is laid into');
  assert.throws(() => oneWorld(ws, { ...now, Graphs: [...now.Graphs, ...saved.Graphs] }), /exactly one world/);
});
