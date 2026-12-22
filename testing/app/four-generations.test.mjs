// Four Generations: the built-in world that is not small (owner, 2026-12-22: "we definitely need this to NOT be dismissed as only a toy. It scales").
//
// 53 people and their school. Only who is whose parent, who is married to whom and who goes to school is stated (123 facts); the rest is concluded:
// every grandparent and ancestor, who is a person and a student, that the school is a big one. It is past the size the stored rulebook reasons
// step by step, so it keeps no candidate rows and is computed from the tables the platform writes from what was stated. Held here, on the world
// as home opens it: every engine says the same links and classes, the conclusions are the ones the family has, a change is answered by every
// engine within the limit, and its picture (the Family Tree) draws all 53 with no error.
//
// Run: node --test testing/app/four-generations.test.mjs        (port 43477; FOUR_GENERATIONS_SECONDS=10 is the limit after a change)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { readWorldFile, worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

const PORT = 43477, SECONDS = Number(process.env.FOUR_GENERATIONS_SECONDS || 10), ENGINES = ['typescript', 'postgres', 'owl'];
const key = (f) => (f.property ? `${f.property}|${f.subject}|${f.object}` : `isA|${f.individual}|${f.class}`);
const said = (w) => ({ links: w.links.map(key).sort(), isA: w.isA.map(key).sort() });

test('Four Generations: 54 individuals, 123 stated facts, and every engine concludes the same family within the limit', { timeout: 30 * 60 * 1000 }, async (t) => {
  const file = readWorldFile(fs.readFileSync(path.join(PROJECT, 'worlds', 'four-generations.world.json'), 'utf8'));
  assert.deepEqual([file.individuals.length, file.facts.length], [54, 123], 'the file is the size its description says');
  const hubPath = path.join(tempDir('four-generations-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(file, hubPath);
  assert.equal((rows.Firings ?? []).length, 0, 'a world this size keeps no row for a rule that might apply: its conclusions are the tables\'');
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  t.diagnostic(`the rulebook file with the world laid: ${(fs.statSync(hubPath).size / 1e6).toFixed(2)} MB`);

  const app = await startApp({ port: PORT, env: { RULEBOOK_PATH: hubPath } });
  const ask = async (engine) => {
    const t0 = Date.now();
    const world = await (await fetch(`http://127.0.0.1:${PORT}/api/world`, { headers: { 'X-ERB-Backend': engine } })).json();
    assert.ok(!world.error, `${engine}: ${world.error}`);
    return { world, s: (Date.now() - t0) / 1000 };
  };
  try {
    // (the first asking of an engine has its part made for this world's fields: reported, not held to the limit)
    for (const engine of ENGINES) t.diagnostic(`${engine}, first asked: ${(await ask(engine)).s.toFixed(1)} s`);
    // It starts, as every built-in world does, with grandparent and ancestor out of the world: nobody is anybody's ancestor yet.
    const before = (await ask('typescript')).world;
    assert.equal(before.links.filter((l) => l.property === 'isAncestorOf' || l.property === 'isGrandparentOf').length, 0, 'no ancestor and no grandparent while the kinds are out');
    assert.equal(before.isA.filter((c) => c.class === 'Student').length, 27, 'the 27 who attend are students, by the domain of attends');
    assert.ok(before.isA.some((c) => c.individual === 'MarlowPrimary' && c.class === 'BigSchool'), 'and a school of 27 is a big school (the world\'s setting says 20)');
    // Brought in (the gear's two ticks, one change): every engine answers within the limit, and says the same.
    const edit = (ops) => fetch(`http://127.0.0.1:${PORT}/api/world/edit`, { method: 'POST', headers: { 'content-type': 'application/json', 'X-ERB-Backend': 'typescript' }, body: JSON.stringify({ ops }) });
    const brought = await edit([{ op: 'property', property: 'isAncestorOf', on: true }, { op: 'property', property: 'isGrandparentOf', on: true }]);
    assert.equal(brought.status, 200, JSON.stringify(await brought.clone().json()).slice(0, 300));
    for (const engine of ENGINES) t.diagnostic(`${engine}, the first answer with ancestor and grandparent in (its part made for the new fields): ${(await ask(engine)).s.toFixed(1)} s`);
    const first = (await ask('typescript')).world;
    const links = (property, subject) => first.links.filter((l) => l.property === property && l.subject === subject).map((l) => l.object).sort();
    assert.equal(links('isAncestorOf', 'Agnes').length, 39, 'Agnes is an ancestor of all 39 who descend from her (3 children, 9 grandchildren, 27 great-grandchildren)');
    assert.equal(links('isAncestorOf', 'Walter').length, 39, 'and so is Walter, whose children say it from their end (the Inverse rule)');
    assert.equal(links('isGrandparentOf', 'Agnes').length, 9, 'her nine grandchildren, by the chain');
    assert.equal(first.links.filter((l) => l.property === 'isAncestorOf' && l.stated).length, 0, 'nobody stated an ancestor: every one is concluded');
    t.diagnostic(`${first.links.length} links and ${first.isA.length} class memberships hold; ${first.totals.CountOfConclusions} conclusions from ${file.facts.length} stated facts`);

    // A change, as a page makes it: one parent link in the middle is taken away. Every engine answers for the world after it within the limit, the same.
    const change = await edit([{ op: 'unstate', subject: 'Agnes', property: 'isParentOf', object: 'Beatrix' }]);
    assert.equal(change.status, 200, JSON.stringify(await change.clone().json()).slice(0, 300));
    const after = {};
    for (const engine of ENGINES) {
      const { world, s } = await ask(engine);
      t.diagnostic(`${engine}, after the change: ${s.toFixed(1)} s`);
      assert.ok(s <= SECONDS, `${engine} took ${s.toFixed(1)} s to answer for the world after a change (the limit is ${SECONDS} s)`);
      after[engine] = said(world);
    }
    for (const engine of ENGINES.slice(1)) assert.deepEqual(after[engine], after.typescript, `${engine} says what TypeScript says, link for link and class for class`);
    assert.equal(after.typescript.links.filter((l) => l.startsWith('isAncestorOf|Agnes|')).length, 26, 'Agnes has lost Beatrix\'s line: 13 fewer descendants (Walter still has them)');
    assert.equal(after.typescript.links.filter((l) => l.startsWith('isAncestorOf|Walter|')).length, 39);

    // Its picture draws the whole family.
    const page = await openPage(`http://127.0.0.1:${PORT}/family-tree/?backend=typescript`);
    try {
      await page.until('window.familyTree && window.familyTree.plan() && window.familyTree.plan().people.length >= 53', 'the Family Tree draws all 53');
      assert.deepEqual(page.errors(), [], 'and the page threw nothing');
    } finally { await page.close(); }
  } finally { app.stop(); }
});
