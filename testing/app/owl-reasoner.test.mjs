// HermiT against the rulebook, fact for fact, over random worlds.
//
// The app writes the live ontology as OWL (the axioms of the rules that are switched on) and hands it to HermiT, a
// description-logic reasoner that knows nothing of this project; what HermiT entails is held against what the
// request's engine concluded (POST /api/owl/check, the platform's orchestration/owl_reasoner.py). This test walks
// random states: facts stated and switched, all seven rules on and off, and axioms the seed does not have (a
// property made symmetric or transitive, an inverse, a subproperty, a chain), added the way the ontology form adds
// a row. After every step the two must agree.
//
// Three things can stand between "the same facts" and a plain yes, and each is counted and, where it can be, proven:
//  - HermiT refuses a file that is outside OWL 2 DL (a disjoint pair on a property that is transitive or chained,
//    a chain that feeds itself). The rulebook has no such restriction and still concludes; there is no answer to
//    hold it against, and the step is counted as refused by HermiT.
//  - The rules concluded more than the rounds reach. The rulebook says so itself (Graphs.IsComplete), and every fact
//    HermiT has beyond it must be one the rulebook marks as pending.
//  - HermiT concludes a link from a thing to itself, which her page's reasoner never does, and may conclude further facts
//    from it. Ask HermiT itself then states those self links on a scratch copy of the rows, has the engine compute it and
//    asks HermiT again, until HermiT concludes no new one (owl_reasoner.settle, the one implementation: this test does
//    not restate anything for the comparison). The two must then agree; nothing is filed as "may follow". The walk then
//    states those links in the world too, as a reader could, and checks that world as well (a stated self link is read
//    by the rules here too).
// This shows the two agree on every state the walk reaches, with the differences above named; it does not show there is no
// other difference in states it never reaches (docs/ontologists.md, "Where it differs from OWL").
//
// HermiT runs through ROBOT in Docker. Where that is not there the test is skipped with the reason, never passed.
//
// Run: node --test testing/app/owl-reasoner.test.mjs      (WALKS=6 STEPS=40 SEED=7 for a longer or another walk)
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { PROJECT, herOpening, startApp, seeded, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { world } from '../scale/world.mjs';
import { recordOwlReasoner } from '../../tools/results.mjs';

const PORT = 43293;
const WALKS = Number(process.env.WALKS || 3), STEPS = Number(process.env.STEPS || 30), SEED = Number(process.env.SEED || 20261201);


function hermitHere() {
  try {
    const out = execFileSync('python3', ['-c', 'import sys, json; sys.path.insert(0, sys.argv[1]); import owl_reasoner; print(json.dumps(owl_reasoner.available()))', path.join(PROJECT, 'app/platform/orchestration')], { encoding: 'utf8' });
    const [ok, why] = JSON.parse(out);
    return ok ? null : why;
  } catch (e) { return e.message; }
}
// HermiT's own words for a file outside OWL 2 DL's restrictions on properties.
// Since 2026-12-03 the platform checks the OWL 2 DL profile before it asks HermiT (an irregular chain HermiT would
// answer incompletely), and says so in the profile check's words.
const NOT_DL = /outside OWL 2 DL|Non-simple property|cyclic dependency involving property/;

async function walk(app, engine, seed, tally, steps) {
  const { random, pick } = seeded(seed);
  const api = app.api;
  const log = [];
  const rows = async (table) => (await api('GET', `/api/world-admin/tables/${table}`)).rows;
  const check = async () => api('POST', '/api/owl/check');
  // Properties a fact can be stated with from the form: every object property, for this walk.
  for (const p of await rows('Properties')) {
    if (p.PropertyKind === 'object' && !p.IsUserAddable) await api('PATCH', `/api/world-admin/tables/Properties/rows/${encodeURIComponent(p.PropertyId)}`, { IsUserAddable: true });
  }
  let extra = 0;
  for (let step = 1; step <= steps; step++) {
    const properties = (await rows('Properties')).filter((p) => p.PropertyKind === 'object');
    const page = await api('GET', '/api/page');
    const people = [...page.things.filter((t) => t.kind === 'individual').map((t) => t.label), 'Milo', 'Liam'];
    const kind = pick(['rule', 'rule', 'rule', 'fact', 'fact', 'fact', 'fact', 'toggle', 'axiom', 'axiom']);
    let action;
    try {
      if (kind === 'rule') {
        const all = [...page.rules, ...page.addedRules], r = pick(all);
        action = `${r.is_enabled ? 'switch off' : 'switch on'} ${r.label}`;
        await api('POST', `/api/rules/${r.rule_id}/switch`, { on: !r.is_enabled });
      } else if (kind === 'fact') {
        const p = pick(properties), s = pick(people), o = pick(people);
        action = `state ${s} ${p.Label} ${o}`;
        await api('POST', '/api/facts', { subject: s, property: p.PropertyId, object: o });
      } else if (kind === 'toggle' && page.facts.length) {
        const f = pick(page.facts);
        action = `${f.is_in_effect ? 'untick' : 'tick'} ${f.subject_label} ${f.property_label} ${f.object_text}`;
        await api('POST', `/api/facts/${encodeURIComponent(f.statement_id)}/switch`, { on: !f.is_in_effect });
      } else {
        const axioms = await rows('PropertyAxioms');
        const p = pick(properties), q = pick(properties), r = pick(properties);
        const what = pick(['symmetric', 'transitive', 'inverse', 'subproperty', 'chain', 'property']);
        if (what === 'property' && extra < 2) {
          extra++;
          const id = `isLinkedTo${extra}`;
          action = `add the property ${id}`;
          await api('POST', '/api/world-admin/tables/Properties/rows', { ...p, PropertyId: id, Label: `is linked ${extra} to`, IsSymmetric: false, IsTransitive: false, DomainClass: null, RangeClass: null,
            SortOrder: Math.max(...(await rows('Properties')).map((x) => x.SortOrder)) + 1, IsUserAddable: true });
        } else if (what === 'symmetric' || what === 'transitive') {
          const field = what === 'symmetric' ? 'IsSymmetric' : 'IsTransitive';
          action = `${p.PropertyId} ${p[field] ? 'no longer' : 'now'} ${what}`;
          await api('PATCH', `/api/world-admin/tables/Properties/rows/${encodeURIComponent(p.PropertyId)}`, { [field]: !p[field] });
        } else if (what === 'inverse' && !axioms.some((a) => a.PropertyAxiomId === `inverse:${p.PropertyId}`)) {
          action = `${p.PropertyId} inverse of ${q.PropertyId}`;
          await api('POST', '/api/world-admin/tables/PropertyAxioms/rows', { PropertyAxiomId: `inverse:${p.PropertyId}`, Kind: 'inverse', Property: p.PropertyId, First: q.PropertyId, Second: null });
        } else if (what === 'subproperty' && p.PropertyId !== q.PropertyId && !axioms.some((a) => a.PropertyAxiomId === `subproperty:${p.PropertyId}~${q.PropertyId}`)) {
          action = `${p.PropertyId} subproperty of ${q.PropertyId}`;
          await api('POST', '/api/world-admin/tables/PropertyAxioms/rows', { PropertyAxiomId: `subproperty:${p.PropertyId}~${q.PropertyId}`, Kind: 'subproperty', Property: p.PropertyId, First: q.PropertyId, Second: null });
        } else if (what === 'chain' && !axioms.some((a) => a.PropertyAxiomId === `chain:${p.PropertyId}`)) {
          action = `${p.PropertyId} from the chain ${q.PropertyId} then ${r.PropertyId}`;
          await api('POST', '/api/world-admin/tables/PropertyAxioms/rows', { PropertyAxiomId: `chain:${p.PropertyId}`, Kind: 'chain', Property: p.PropertyId, First: q.PropertyId, Second: r.PropertyId });
        } else continue;
      }
    } catch (e) {
      // The page refuses some things in words (a fact from a thing to itself, a value that is no integer): no change, nothing to check.
      log.push(`${action} (refused: ${e.message.slice(0, 60)})`);
      continue;
    }
    if (!action) continue;
    log.push(action);
    let r = await check();
    tally.worlds++;
    for (let more = 0; ; more++) {
      const where = `${engine}, seed ${seed}, after: ${log.slice(-10).join(' > ')}`;
      if (!r.ran) {
        assert.match(r.reason, NOT_DL, `HermiT could not be asked, and not because the file is outside OWL 2 DL: ${r.reason}\n${where}`);
        tally.refusedByHermit++;
        break;
      }
      // HermiT's self links, when it concludes any, were stated on a scratch copy and HermiT asked again: by Ask HermiT itself
      // (owl_reasoner.settle), and r is the comparison after that. Nothing is filed as "may follow from a self link".
      assert.ok(r.agree, `HermiT and the rulebook differ${r.statedSelfLinks.length ? `, with HermiT's self links stated (${r.statedSelfLinks.map((f) => f.join(' ')).join(', ')})` : ''}.\nonly HermiT: ${JSON.stringify(r.onlyReasoner)}\nonly here: ${JSON.stringify(r.onlyHere)}\nconsistent: HermiT ${r.consistent}, here ${r.here.consistent}\n${where}`);
      assert.equal(r.afterSelfLinks, undefined, `the answer files facts as following from a self link\n${where}`);
      if (!r.consistent) { tally.contradictions++; break; }
      if (r.selfLinks.length) {
        assert.ok(r.askings >= 2 && r.statedSelfLinks.length >= r.selfLinks.length, `HermiT concluded self links and was not asked again with them stated\n${where}`);
      } else assert.deepEqual([r.askings, r.statedSelfLinks], [1, []], where);
      if (r.pending.length) {
        tally.moreToConclude++;
        assert.equal(r.here.complete, false, `a fact is pending and the rulebook calls itself complete\n${where}`);
      } else {
        assert.equal(r.here.complete, true, `HermiT has nothing more, and the rulebook says something is pending\n${where}`);
      }
      if (r.exact && !r.statedSelfLinks.length) { tally.sameFacts++; tally.facts += r.facts; }
      if (r.statedSelfLinks.length) {
        tally.selfLinks++;
        if (r.exact) { tally.sameFactsOnceSelfLinksStated++; tally.facts += r.facts; }
        if (r.followedOnceStated.length) tally.factsThatFollowedOnceStated += r.followedOnceStated.length;
      }
      // The walk goes on in a world where a reader stated those self links (a stated one is read by the rules here too): one more world, checked as
      // every other is. Only HermiT's first asking's links are stated; a later asking may name more, which the next check states on its copy.
      if (!r.selfLinks.length || more > 0) break;
      for (const [s, p, o] of r.selfLinks) {
        const id = `${s}|${p}|${o}`;
        const all = await rows('Statements');
        const seq = Math.max(...all.map((x) => x.ActivationSeq)) + 1, sort = Math.max(...all.map((x) => x.SortOrder)) + 1;
        if (all.some((x) => x.StatementId === id)) await api('PATCH', `/api/world-admin/tables/Statements/rows/${encodeURIComponent(id)}`, { IsStated: true, ActivationSeq: seq });
        else await api('POST', '/api/world-admin/tables/Statements/rows', { StatementId: id, Graph: all[0].Graph, Subject: s, Property: p, ObjectThing: o, ObjectValue: null, IsListed: false, IsBuiltIn: false, IsDetail: false, IsStated: true, ActivationSeq: seq, SortOrder: sort });
      }
      log.push(`state the self links HermiT concluded (${r.selfLinks.map((f) => f.join('|')).join(', ')})`);
      r = await check();
      tally.worlds++;
    }
  }
}

const why = hermitHere();
const skip = why ? `HermiT cannot be asked here: ${why}` : false;
// Every test here is told of her page as it opens: her ten facts, and every rule off until the test switches it on. The tests' own world opens with
// every rule on and twelve facts more, so each test presses her Reset button first (lib.mjs herOpening). Until 2026-12-13 version 1 was that state.

// The cases a random walk may never reach, each made on purpose.
test('a contradiction here is an inconsistency for HermiT, and only then', { skip }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  try {
    const { api } = app;
    await herOpening(api);
    const check = () => api('POST', '/api/owl/check');
    await api('POST', '/api/rules/disjoint/switch', { on: true });
    let r = await check();
    assert.deepEqual([r.consistent, r.here.consistent, r.agree], [true, true, true], 'her starting facts: no one is parent and spouse of the same person');
    // Clara is parent of Martin, and Martin (not Clara) is the one stated as spouse: no clash until the symmetric rule says Clara is spouse of Martin.
    await api('POST', '/api/facts', { subject: 'Clara', property: 'isParentOf', object: 'Martin' });
    r = await check();
    assert.deepEqual([r.consistent, r.here.consistent, r.agree], [true, true, true], 'the spouse link runs the other way, and nothing turns it round');
    await api('POST', '/api/rules/symmetric/switch', { on: true });
    r = await check();
    assert.deepEqual([r.consistent, r.here.consistent, r.agree], [false, false, true], 'a concluded spouse link clashes: both find it');
    assert.match(r.message, /finds it inconsistent: the contradiction this page shows/);
    assert.equal((await api('GET', '/api/page')).alarms.length, 1);
    // With the disjoint rule off the axiom is not in the file HermiT reads, and the page raises no alarm.
    await api('POST', '/api/rules/disjoint/switch', { on: false });
    r = await check();
    assert.deepEqual([r.consistent, r.here.consistent, r.agree, r.exact], [true, true, true, true]);
  } finally { app.stop(); }
});

// A kind of fact switched out of the ontology concludes nothing here (Properties.IsOutOfOntology: "its facts are kept, none in effect, and no rule concludes
// it"), so the file HermiT is asked about says nothing of it either. Until 2026-12-19 the file still carried its axioms: with grandparent and ancestor off
// (how every built-in world starts since that day; owner: "that is too many relationships by default") HermiT concluded every ancestor and grandparent link
// and the page said the two disagreed.
test('a kind of fact switched out of the ontology is not in the file HermiT is asked about: the two still agree', { skip }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  try {
    const { api } = app;
    await herOpening(api);
    for (const rule of ['inverse', 'chain', 'subproperty', 'transitive']) await api('POST', `/api/rules/${rule}/switch`, { on: true });
    let r = await api('POST', '/api/owl/check');
    assert.deepEqual([r.agree, r.exact], [true, true], 'with every kind in: ' + r.message);
    const withAll = r.facts;
    await api('POST', '/api/world/edit', { ops: [{ op: 'property', property: 'isAncestorOf', on: false }, { op: 'property', property: 'isGrandparentOf', on: false }] });
    r = await api('POST', '/api/owl/check');
    assert.deepEqual([r.agree, r.exact, r.onlyReasoner, r.onlyHere], [true, true, [], []], 'with ancestor and grandparent out: ' + r.message);
    assert.ok(r.facts < withAll, `HermiT concludes fewer facts (${r.facts}) than with them in (${withAll})`);
  } finally { app.stop(); }
});

// A world past the step-by-step size (__meta__ step-by-step-reasoning-up-to) has no candidate rows: what the app concludes of it is what holds in
// the world's tables, and that is what HermiT's answer is held against (2026-12-19; until then the comparison read the stored rulebook's own
// conclusions, of which such a world has none, so HermiT would have been said to conclude hundreds of facts this page does not).
test('a world too big to reason step by step: HermiT concludes what the world\'s tables conclude', { skip, timeout: 15 * 60 * 1000 }, async () => {
  const hubPath = path.join(tempDir('big-world-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const said = world(33);
  const rows = worldRows(said, hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  assert.equal(rows.Firings.length, 0, 'a world of 33 has no candidate rule applications');
  const app = await startApp({ engine: 'typescript', port: PORT, env: { RULEBOOK_PATH: hubPath } });
  try {
    const r = await app.api('POST', '/api/owl/check');
    assert.equal(r.ran, true, r.reason);
    assert.deepEqual([r.agree, r.onlyReasoner, r.onlyHere], [true, [], []], r.message);
    assert.ok(r.here.facts > 150, `the page holds ${r.here.facts} facts of a world of 33: stated and concluded`);
    // ... and it is a comparison: a parent link taken out of the middle is fewer facts on both sides, still the same.
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'unstate', subject: 'P12', property: 'isParentOf', object: 'P16' }] });
    const after = await app.api('POST', '/api/owl/check');
    assert.deepEqual([after.agree, after.onlyReasoner, after.onlyHere], [true, [], []], after.message);
    assert.ok(after.here.facts < r.here.facts, `${after.here.facts} facts after the link is gone, ${r.here.facts} before`);
  } finally { app.stop(); }
});

test('a symmetric and transitive property: HermiT links each thing to itself, this page does not, and that is all that differs', { skip }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  try {
    const { api } = app;
    await herOpening(api);
    await api('PATCH', '/api/world-admin/tables/Properties/rows/isFriendOf', { IsTransitive: true });
    await api('POST', '/api/rules/symmetric/switch', { on: true });
    await api('POST', '/api/rules/transitive/switch', { on: true });
    const r = await api('POST', '/api/owl/check');
    assert.deepEqual(r.selfLinks, [['Dax', 'isFriendOf', 'Dax'], ['Donny', 'isFriendOf', 'Donny']]);
    // (asked again with those two stated on a scratch copy: the same facts, exactly; testing/app/owl-self-links.test.mjs on every engine)
    assert.deepEqual([r.askings, r.statedSelfLinks, r.agree, r.exact], [2, r.selfLinks, true, true]);
    assert.deepEqual([r.onlyHere, r.onlyReasoner, r.followedOnceStated, r.pending], [[], [], [], []]);
    assert.match(r.message, /HermiT also concludes 2 links from a thing to itself \(Dax isFriendOf Dax; Donny isFriendOf Donny\)/);
  } finally { app.stop(); }
});

test('what OWL 2 DL forbids, HermiT refuses in its own words, and the page still concludes', { skip }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  try {
    const { api } = app;
    await herOpening(api);
    // isParentOf is disjoint with isSpouseOf; make isSpouseOf transitive and both rules on: a disjoint pair on a non-simple property.
    await api('PATCH', '/api/world-admin/tables/Properties/rows/isSpouseOf', { IsTransitive: true });
    await api('POST', '/api/rules/transitive/switch', { on: true });
    let r = await api('POST', '/api/owl/check');
    assert.equal(r.ran, true, 'with the disjoint rule off the axiom is not in the file, and HermiT reasons');
    await api('POST', '/api/rules/disjoint/switch', { on: true });
    r = await api('POST', '/api/owl/check');
    assert.equal(r.ran, false);
    assert.match(r.reason, NOT_DL);
    assert.match(r.message, /^HermiT could not be asked: The file is outside OWL 2 DL, so HermiT's answer would not be complete: Use of non-simple property/);
    const page = await api('GET', '/api/page');
    assert.equal(page.graph.is_consistent, true, 'the rulebook has no such restriction, and goes on computing');
  } finally { app.stop(); }
});

// Ontology loop 6: the competency questions (CompetencyQuestions, written from her explainer, not from the axioms),
// asked with her five rules on through each engine. HermiT gives the answer an ontologist expects to every one; each
// engine holds what holds and nothing that does not (open world: it never says FALSE, so "does not hold" is "not known").
for (const engine of ['typescript', 'postgres', 'owl']) {
  test(`the competency questions, asked through ${engine} and HermiT`, { skip }, async () => {
    const app = await startApp({ engine, port: PORT });
    try {
      const { api } = app;
      await herOpening(api);
      let r = await api('POST', '/api/owl/ask');
      assert.deepEqual([r.ran, r.asked, r.skipped], [true, 0, 8], 'her seed starts with every rule off: no question is asked without its rules');
      for (const rule of ['inverse', 'symmetric', 'chain', 'domain', 'disjoint']) await api('POST', `/api/rules/${rule}/switch`, { on: true });
      r = await api('POST', '/api/owl/ask');
      assert.equal(r.asked, 8);
      assert.ok(r.agree, JSON.stringify(r.questions.filter((q) => !(q.hermitAgrees && q.engineAgrees))));
      const by = Object.fromEntries(r.questions.map((q) => [q.id, [q.expected, q.hermit, q.engine]]));
      assert.deepEqual(by['cq-04'], ['holds', 'holds', 'holds'], 'Otto is grandparent of Donny');
      assert.deepEqual(by['cq-06'], ['does-not-hold', 'does-not-hold', 'not-known'], 'Martin is Donny\'s parent, so not his spouse');
      assert.deepEqual(by['cq-08'], ['not-known', 'not-known', 'not-known'], 'nothing says Clara is or is not Donny\'s parent');
    } finally { app.stop(); }
  });
}

const walked = {};
for (const engine of ['typescript', 'postgres', 'owl']) {
  // The slow engine takes one short walk: the three are held to each other, value for value, by Compare.
  const walks = engine === 'typescript' ? WALKS : 1, steps = engine === 'owl' ? Math.min(STEPS, 12) : STEPS;
  test(`${engine}: HermiT entails what the rulebook concludes, over ${walks} random walk${walks > 1 ? 's' : ''}`, { skip }, async () => {
    // worlds: states compared. sameFacts: HermiT and the rulebook hold exactly the same facts (facts: how many, in all).
    // moreToConclude: the rulebook said its rounds were not enough, and HermiT's extra facts were the ones it named.
    // selfLinks: HermiT concluded links from a thing to itself, and was asked again with them stated; sameFactsOnceSelfLinksStated: of those,
    // the worlds that then agreed exactly (the rest also had more to conclude); factsThatFollowedOnceStated: facts only HermiT held at its first
    // asking that held here once the self links were stated (each one checked, none assumed).
    const tally = { worlds: 0, sameFacts: 0, facts: 0, moreToConclude: 0, selfLinks: 0, sameFactsOnceSelfLinksStated: 0, factsThatFollowedOnceStated: 0, contradictions: 0, refusedByHermit: 0 };
    for (let w = 0; w < walks; w++) {
      const app = await startApp({ engine, port: PORT });
      try { await herOpening(app.api); await walk(app, engine, SEED + w * 1000 + (engine === 'typescript' ? 0 : 17), tally, steps); } finally { app.stop(); }
    }
    console.log(`${engine}: ${JSON.stringify(tally)}`);
    assert.ok(tally.sameFacts > 0, 'no state was compared exactly');
    // Kept for the figures file below, only after every assertion of this walk held (a state that differed throws before this line).
    walked[engine] = {
      walks, stepsPerWalk: steps, firstSeed: SEED + (engine === 'typescript' ? 0 : 17), states: tally.worlds, sameFactsAtFirstAsking: tally.sameFacts, factsComparedInThose: tally.facts,
      selfLinksStatedAndAskedAgain: tally.selfLinks, exactlyTheSameOnceStated: tally.sameFactsOnceSelfLinksStated, factsThatFollowedOnceStated: tally.factsThatFollowedOnceStated,
      moreToConclude: tally.moreToConclude, contradictionsBothFound: tally.contradictions, refusedAsOutsideOwl2Dl: tally.refusedByHermit, differing: 0,
    };
  });
}

// The figures the documents publish (README, docs/ontologists.md, docs/checks.md), written by this test, never typed: testing/results/owl-reasoner.json.
// Only a run of the default walk counts (no WALKS, STEPS or SEED in the environment) with all three walks above passed: a narrowed or reseeded
// debugging run is a different measurement. "differing" is 0 because a difference fails the walk. The file is written only with RECORD_RESULTS=1;
// any other such run holds its figures to the recorded ones (the walk is seeded, so one model gives the same figures every time) and fails when
// they moved, so a change to the model cannot leave the published figures behind unnoticed, and no plain run rewrites the file.
test('the walk\'s figures are the recorded ones, or are recorded with RECORD_RESULTS=1 (default seed and size only)', { skip }, () => {
  const narrowed = ['WALKS', 'STEPS', 'SEED'].filter((name) => process.env[name] !== undefined);
  if (narrowed.length) { console.log(`not comparing with testing/results/owl-reasoner.json: ${narrowed.join(', ')} set, so this is not the published walk`); return; }
  const engines = ['typescript', 'postgres', 'owl'];
  const missing = engines.filter((e) => !walked[e]);
  if (missing.length) { console.log(`not comparing with testing/results/owl-reasoner.json: no passing walk for ${missing.join(', ')} (a filtered or failed run)`); return; }
  const moved = recordOwlReasoner({ engines: Object.fromEntries(engines.map((e) => [e, walked[e]])), seed: SEED });
  assert.deepEqual(moved, [], 'the walk no longer gives the published figures: record them (RECORD_RESULTS=1 node --test testing/app/owl-reasoner.test.mjs) and write the documents (node tools/write-results.mjs)');
});
