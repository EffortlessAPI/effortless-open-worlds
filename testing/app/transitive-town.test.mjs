// Transitive Town (owner, 2026-12-19: "let's create a TransitiveTown that demonstrates transitivity in this model"): five generations of one family, with
// only who is whose parent stated. Every "is ancestor of" in it is concluded: a parent is an ancestor (the Subproperty rule), and an ancestor of an
// ancestor is an ancestor (the Transitive rule). So: with the world as its file says, everybody above somebody is their ancestor and nothing is left to
// conclude; with the Transitive rule off only the parents are ancestors; and with one parent link in the middle pulled out, nobody above it is an
// ancestor of anybody below it. Four parent links from the top to the bottom is as far as the rulebook's three rounds reach (CLAUDE.md, "Every rule, in
// rounds"): the world is exactly that deep, and the count of what is left to conclude is held at zero here.
//
// Run: node --test testing/app/transitive-town.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { PROJECT, committedHub } from '../her-app/lib.mjs';
import { worldRows, readWorldFile } from '../../app/lib/worldfile.mjs';

const HUB = committedHub();
const FILE = readWorldFile(fs.readFileSync(path.join(PROJECT, 'testing/fixtures/transitive-town.world.json'), 'utf8'));
const LINE = ['Greta', 'Hanne', 'Otto', 'Lena'];                    // each the parent of the next
const YOUNGEST = ['Piet', 'Nina'];                                  // Lena's children
const NOT_OF_A_WORLD = { RulebookVersions: [], RulebookEdits: [], AppUsers: [], AppRoles: [], ERBCustomizations: [], Worlds: [], Pictures: [], PictureUses: [], ViewUses: [] };   // (the library of pictures, its uses and the views' are the platform's, in no world's rows since 2027-01-01)

async function ancestors(change = (rows) => rows) {
  const sdk = await import(pathToFileURL(path.join(PROJECT, 'effortless-typescript', 'dist', 'erb_sdk.js')).href);
  const out = sdk.evaluate({ ...change(worldRows(FILE, HUB)), ...NOT_OF_A_WORLD });
  const links = out.Statements.filter((s) => s.Holds === true && s.Property === 'isAncestorOf');
  return { pairs: links.map((s) => `${s.Subject}>${s.ObjectThing}`).sort(), stated: links.filter((s) => s.IsStated === true).length, world: out.Graphs[0] };
}
const below = (i) => [...LINE.slice(i + 1), ...YOUNGEST];
const everybodyAbove = LINE.flatMap((a, i) => below(i).map((d) => `${a}>${d}`)).sort();

test('only parents are stated, and everybody above somebody is their ancestor', async () => {
  assert.deepEqual(FILE.facts.filter(([, p]) => p === 'isAncestorOf'), [], 'the file states no ancestor');
  assert.deepEqual(FILE.facts.filter(([, p]) => p === 'isParentOf').map(([s, , o]) => `${s}>${o}`).sort(),
    [...LINE.slice(0, -1).map((a, i) => `${a}>${LINE[i + 1]}`), ...YOUNGEST.map((c) => `Lena>${c}`)].sort(), 'five parent links, one line of five generations');
  const { pairs, stated, world } = await ancestors();
  assert.deepEqual(pairs, everybodyAbove, 'every ancestor, down four parent links from the top');
  assert.equal(pairs.length, 14);
  assert.equal(stated, 0, 'and none of them was stated');
  assert.deepEqual([world.IsComplete, Number(world.CountOfPendingConclusions), world.IsConsistent], [true, 0, true], 'nothing is left to conclude: the world is no deeper than the rounds reach');
});

test('with the Transitive rule off only the parents are ancestors', async () => {
  const { pairs } = await ancestors((rows) => ({ ...rows, Rules: rows.Rules.map((r) => (r.RuleId === 'transitive' ? { ...r, IsEnabled: false } : r)) }));
  assert.deepEqual(pairs, FILE.facts.filter(([, p]) => p === 'isParentOf').map(([s, , o]) => `${s}>${o}`).sort(), 'what the Subproperty rule alone concludes');
});

test('pull one parent link out of the middle, and nobody above it is an ancestor of anybody below it', async () => {
  const { pairs, world } = await ancestors((rows) => ({ ...rows, Statements: rows.Statements.map((s) => (s.StatementId === 'Otto|isParentOf|Lena' ? { ...s, IsStated: false } : s)) }));
  const above = ['Greta', 'Hanne', 'Otto'], under = ['Lena', ...YOUNGEST];
  assert.deepEqual(pairs.filter((p) => above.includes(p.split('>')[0]) && under.includes(p.split('>')[1])), [], 'the line is cut');
  assert.deepEqual(pairs, ['Greta>Hanne', 'Greta>Otto', 'Hanne>Otto', 'Lena>Nina', 'Lena>Piet'], 'each half keeps its own ancestors');
  assert.equal(world.IsComplete, true);
});
