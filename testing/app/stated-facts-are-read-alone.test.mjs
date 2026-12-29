// What an edit asks the engine for is the stated facts, not the cube of the world's candidates; and the world's tables are written once for what the writer reads.
//
// Owner, 2026-12-27: an edit of a world on the published site took about 4 s with the TypeScript engine, "and it should be taking like 30-100ms". Measured on a
// world of twelve (Ann's Brakes, 5,300 candidate rows): an edit took 500 ms here, and its parts were the whole ontology computed three times over for three
// readings that read no candidate (which facts are in effect, a thing's columns, the numbers a next fact takes), and the platform's writer of the world's tables
// run on a document the size of the cube (it lays out the concept form and the ontology form to throw them away: rulebook-to-ontology, `forms(only=...)`).
//
// 1. For every built-in world: what is read from the rows without their candidates is what is read from all of them (facts in effect, a thing's columns), and
//    without their rule applications and checks (the numbers the next fact takes, which statement is its property's one current value); and reading them does
//    not compute the whole ontology (the engine's own answer for the live rows is never made).
// 2. The writer is not run again for what it has already read.
//
// Run: node --test testing/app/stated-facts-are-read-alone.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createEngines, readerWithout } from '../../app/lib/engines.mjs';
import { Workspace } from '../../app/lib/workspace.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { withoutCandidates, withoutRuleApplications } from '../../app/lib/candidates.mjs';
import { createTables } from '../../app/lib/tables.mjs';
import { PROJECT, tempDir } from '../her-app/lib.mjs';

const HUB = path.join(PROJECT, 'effortless-rulebook', 'effortless-rulebook.json');
const WORLDS = fs.readdirSync(path.join(PROJECT, 'worlds')).filter((f) => f.endsWith('.world.json') && f !== 'administration.world.json');

const THING = ['ThingId', 'Label', 'Kind', 'SortOrder', 'Portrait', 'PortraitImage', 'PortraitName', 'PortraitPage', 'Badge', 'IsCarried', 'SubClassOf', 'IsOutOfOntology'];
const NEXT = ['NextActivationSeq', 'NextListedSortOrder', 'NextCandidateSortOrder'];
const GROUP = ['StatementId', 'SubjectPropertyKey', 'PropertyHasOneCurrentValue', 'IsInEffectWhenStated'];

for (const file of WORLDS) {
  test(`${file}: what an edit reads is the same without the candidates, and the whole ontology is not computed for it`, async () => {
    const dir = tempDir('worlds-stated-');
    const hub = path.join(dir, path.basename(HUB));
    fs.copyFileSync(HUB, hub);
    layWorld({ hubPath: hub, world: Object.fromEntries(Object.entries(worldRows(JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds', file), 'utf8')), hub)).map(([k, v]) => [k, { data: v }])) });
    const ws = new Workspace(hub);
    const ts = createEngines({ ws, projectDir: PROJECT, databaseUrl: null, engineRows: () => [{ EngineId: 'typescript', Label: 'TypeScript', SortOrder: 1, IsDefault: true }] }).get('typescript');

    // (the answer for the whole ontology, from a copy of the rows: the live engine's own answer is what the test must never need to make)
    const whole = await ts.evaluateRows(ws.data);
    const { readerOfRows } = await import('../../app/lib/engines.mjs');
    const full = readerOfRows(ws, whole);
    assert.equal(ts.cache, null, 'the test itself computed the live rows');

    const stated = await readerWithout(ts, ws, withoutCandidates);
    const noRounds = await readerWithout(ts, ws, withoutRuleApplications);
    const statements = ws.rows('Statements'), candidates = statements.filter((r) => !r.IsStated && !r.IsListed);

    // which facts are in effect: the stated ones, the same; a candidate is in effect in no world (it is not stated)
    const wholeEffect = new Map((await full.read('Statements', ['StatementId', 'IsInEffect'])).map((r) => [r.StatementId, r.IsInEffect]));
    const sayEffect = await stated.read('Statements', ['StatementId', 'IsInEffect']);
    assert.equal(sayEffect.length, statements.length - candidates.length, 'the rows without their candidates are the stated and the listed ones');
    for (const r of sayEffect) assert.equal(r.IsInEffect, wholeEffect.get(r.StatementId), `${r.StatementId}: in effect or not differs without the candidates`);
    for (const c of candidates) assert.notEqual(wholeEffect.get(c.StatementId), true, `${c.StatementId}: a candidate nobody stated is in effect, so leaving it out changes what is`);

    // a thing's own columns
    assert.deepEqual(await stated.read('Things', THING), await full.read('Things', THING));

    // the numbers a next fact takes (with the candidate statements, without the rule applications and checks), and the groups of one current value
    assert.deepEqual(await noRounds.read('Graphs', NEXT), await full.read('Graphs', NEXT));
    assert.deepEqual(await noRounds.read('Statements', GROUP), await full.read('Statements', GROUP));
    assert.deepEqual(await stated.read('Graphs', ['NextActivationSeq', 'NextListedSortOrder']), await full.read('Graphs', ['NextActivationSeq', 'NextListedSortOrder']));

    assert.equal(ts.cache, null, 'the whole ontology was computed for a reading that reads no candidate');
  });
}

test('the writer of the world\'s tables is run once for what it reads, and again when what it reads changes', async () => {
  let runs = 0, doc = { Statements: { data: [{ StatementId: 'a|b|c', IsInEffect: true }] } };
  const concepts = {
    available: () => true,
    inTemp: async (fn) => fn(tempDir('worlds-writer-')),
    ontology: async (engine, options) => { assert.equal(options?.facts, true, 'the tables are written from the facts in effect'); return { doc }; },
    put: (dir, name, value) => { const f = path.join(dir, name); fs.writeFileSync(f, JSON.stringify(value)); return f; },
    platform: async (_script, [, out]) => { runs += 1; fs.writeFileSync(out, JSON.stringify({ written: runs })); return ''; },
  };
  const tables = createTables({ concepts, owl: {} });
  const first = await tables.rulebook({});
  assert.equal(await tables.rulebook({}), first);
  assert.equal(await tables.rulebook({}), first);
  assert.equal(runs, 1, 'the writer was run again for what it had already read');
  doc = { Statements: { data: [{ StatementId: 'a|b|c', IsInEffect: false }] } };
  assert.notEqual(await tables.rulebook({}), first);
  assert.equal(runs, 2, 'the writer was not run for what it had not read');
});
