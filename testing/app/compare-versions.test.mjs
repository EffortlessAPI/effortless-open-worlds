// Two versions of a world compared (owner, 2026-12-24: "being able to diff different rules on the same facts to see which conclusions follow, and
// which were actual facts that were different between the two scenarios"; notes/comparing-versions.md). GET /api/versions/compare?a=&b= says what
// is on record in one version and not in the other, which rules and settings differ, and each conclusion that differs under its cause, read off
// the four worlds the two versions make (each one's facts under each one's rules), on the engine the request names. Held here on each engine:
// two versions that differ in one fact only (every conclusion that differs is put under the facts), in one rule only (all under the rules), in a
// fact and a rule (one conclusion under each), and in a fact and a rule that a conclusion needs both of; and that each of the four worlds, opened
// (POST /api/versions/open), is the world that was compared.
//
// Run: node --test testing/app/compare-versions.test.mjs        (port 43911)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { change, worldOf } from './world.mjs';
import { conclusions } from '../../app/lib/compare.mjs';

const PORT = 43911, ENGINES = ['typescript', 'postgres', 'owl'];
const said = (l) => `${l.subject.label} ${l.kind === 'class' ? 'is' : ''} ${l.words}${l.kind === 'link' ? ` ${l.object.label}` : ''}`.replace(/\s+/g, ' ');
const under = (r, cause) => r.conclusions.lines.filter((l) => l.cause === cause).map(said).sort();
const factsOf = (r) => r.record.facts.map((i) => `${i.in}: ${i.subject?.label ?? i.label} ${i.words ?? ''} ${i.object?.label ?? i.value ?? ''}`.trim());
const rulesOf = (r) => r.rules.differ.map((i) => `${i.kind} ${i.label}: ${i.a} / ${i.b}`);

// The tests' world (Otto is Martin's parent, Martin is Donny's and Tessa's; Donny attends Bremen Elementary; every rule on), and four versions saved from it.
async function versions(app) {
  const save = (name) => app.api('POST', '/api/world-admin/save', { name });
  const back = () => app.api('POST', '/api/versions/1/switch');
  await change(app, { op: 'state', subject: 'Tessa', property: 'attends', object: 'BremenElementary' });
  await save('One more fact');                                       // v2: one fact more than v1
  await back();
  await change(app, { op: 'rule', rule: 'chain', on: false });
  await save('One rule off');                                        // v3: the Property chain rule off
  await back();
  await change(app, { op: 'state', subject: 'Tessa', property: 'attends', object: 'BremenElementary' }, { op: 'rule', rule: 'chain', on: false });
  await save('A fact more and a rule off');                          // v4: both
  await back();
  await change(app, { op: 'unstate', subject: 'Otto', property: 'isParentOf', object: 'Martin' }, { op: 'rule', rule: 'chain', on: false });
  await save('A fact fewer and a rule off');                         // v5: Otto is nobody's parent, and no chain
  await back();
}

test('two versions compared on each engine: the conclusions that differ are put under the facts, the rules, or both', { timeout: 20 * 60 * 1000 }, async () => {
  const app = await startApp({ port: PORT });
  try {
    await versions(app);
    const answers = {};
    for (const engine of ENGINES) {
      const compare = (a, b) => app.api('GET', `/api/versions/compare?a=${a}&b=${b}&backend=${engine}`);
      const said12 = await compare('v1', 'v2'), said13 = await compare(1, 3), said14 = await compare(1, 4), said15 = await compare(1, 5);
      answers[engine] = [said12, said13, said14, said15].map((r) => ({ conclusions: r.conclusions, headline: r.headline, record: r.record, rules: r.rules }));
      assert.equal(said12.engine, engine);

      // one fact only
      assert.deepEqual(factsOf(said12), ['b: Tessa attends Bremen Elementary'], `${engine}: the one fact that is on record in v2 only`);
      assert.deepEqual(rulesOf(said12), [], 'no rule differs');
      assert.equal(said12.record.same, 30, 'every fact v1 states is on record in both');       // (30 since the tests' world's addresses became three homes, 2026-12-25; it was 21)
      assert.ok(said12.conclusions.lines.length > 0, 'the fact has conclusions');
      assert.deepEqual([...new Set(said12.conclusions.lines.map((l) => l.cause))], ['facts'], `${engine}: every conclusion that differs is there because of the facts: ${JSON.stringify(said12.conclusions.lines.map((l) => [said(l), l.cause]))}`);
      assert.ok(under(said12, 'facts').includes('Tessa is Student'), `Tessa is a Student in v2 only: ${under(said12, 'facts')}`);
      assert.ok(!said12.conclusions.lines.some((l) => said(l) === 'Tessa attends Bremen Elementary'), 'the stated fact itself is the facts side\'s line, not a conclusion');
      // (with the same rules, either version's facts under the other's rules are that version itself: two of the four worlds are one)
      assert.deepEqual([said12.worlds.ab.hash, said12.worlds.ba.hash], [said12.worlds.aa.hash, said12.worlds.bb.hash]);

      // one rule only
      assert.deepEqual(factsOf(said13), [], `${engine}: nothing differs on record`);
      assert.deepEqual(rulesOf(said13), ['rule Property chain: true / false']);
      assert.deepEqual(under(said13, 'rules'), ['Otto is grandparent of Donny', 'Otto is grandparent of Tessa'], `${engine}: the grandparent links are there because of the rule`);
      assert.deepEqual([...new Set(said13.conclusions.lines.map((l) => l.cause))], ['rules'], 'and nothing else differs');
      assert.ok(said13.conclusions.lines.every((l) => l.holds === 'a' && l.cells.ab === null && l.cells.ba === true), 'each goes where the rules go, whatever the facts');

      // a fact and a rule: one conclusion follows the fact, another the rule
      assert.deepEqual(factsOf(said14), ['b: Tessa attends Bremen Elementary']);
      assert.deepEqual(rulesOf(said14), ['rule Property chain: true / false']);
      assert.deepEqual(under(said14, 'rules'), ['Otto is grandparent of Donny', 'Otto is grandparent of Tessa']);
      assert.ok(under(said14, 'facts').includes('Tessa is Student'), `${engine}: ${under(said14, 'facts')}`);
      assert.deepEqual(under(said14, 'both'), [], 'nothing needs both');
      assert.equal(said14.worlds.ab.concluded, said13.worlds.bb.concluded, 'v1\'s facts under v4\'s rules are v3');

      // a conclusion that takes both: Otto is Donny's grandparent only with the parent link AND the chain rule
      assert.deepEqual(factsOf(said15), ['a: Otto is parent of Martin']);
      assert.deepEqual(under(said15, 'both'), ['Otto is grandparent of Donny', 'Otto is grandparent of Tessa'], `${engine}: the grandparent links take the fact and the rule`);
      assert.ok(under(said15, 'facts').includes('Martin is child of Otto') && under(said15, 'facts').includes('Otto is ancestor of Donny'), `what follows from the parent link alone is under the facts: ${under(said15, 'facts')}`);
      const both = said15.conclusions.lines.find((l) => said(l) === 'Otto is grandparent of Donny');
      assert.deepEqual(both.cells, { aa: true, ab: null, ba: null, bb: null }, 'only v1 itself holds it');
    }
    // the three engines say the same, line for line
    for (const engine of ENGINES.slice(1)) assert.deepEqual(answers[engine], answers[ENGINES[0]], `${engine} and ${ENGINES[0]} give the same comparison`);
  } finally { app.stop(); }
});

test('each of the four worlds opens as the world that was compared, unsaved when it is a mix; the headline says which difference decides it', { timeout: 10 * 60 * 1000 }, async () => {
  const app = await startApp({ port: PORT, engine: 'typescript' });
  try {
    await versions(app);
    // v6, from v1: a school is big from three students (the tests' world says two). So Bremen Elementary is a Big school only with Tessa there AND from two.
    await change(app, { op: 'set', values: { BigSchoolMinSize: 3 } });
    await app.api('POST', '/api/world-admin/save', { name: 'Big schools from three' });
    assert.deepEqual((await app.api('GET', '/api/versions')).versions.map((v) => v.number), [1, 2, 3, 4, 5, 6]);
    // v6 (Donny alone attends, big from three) against v2 (Tessa attends too, big from two)
    const r = await app.api('GET', '/api/versions/compare?a=v6&b=v2');
    assert.deepEqual(factsOf(r), ['b: Tessa attends Bremen Elementary']);
    assert.deepEqual(rulesOf(r), ['setting Big school: 3 / 2'], 'the setting a definition reads is a difference of the rules');
    // the headline is what the world works out: Bremen Elementary is a Big school in v2 only, and it takes v2's fact and v2's setting
    const big = r.headline.find((h) => said(h) === 'Bremen Elementary is Big school');
    assert.ok(big, `the headline: ${r.headline.map(said)}`);
    assert.deepEqual([big.holds, big.cause, big.cells], ['b', 'both', { aa: null, ab: null, ba: null, bb: true }]);
    assert.equal(big.decidedBy.how, 'alone');
    assert.ok(big.decidedBy.items.includes('Tessa|attends|BremenElementary') && big.decidedBy.items.includes('BigSchoolMinSize'), `each of the two alone takes it away: ${JSON.stringify(big.decidedBy)}`);
    assert.ok(r.headline.every((h) => h.defined), 'every line of the headline is a class the world defines');
    assert.deepEqual(r.worlds.bb.holds.sort(), r.headline.filter((h) => h.holds === 'b').map((h) => h.key).sort(), 'v2 itself holds each of them');
    assert.deepEqual(r.worlds.aa.holds, []);

    // each of the four, opened, is the world the comparison computed
    for (const [name, facts, rules] of [['aa', 6, 6], ['ab', 6, 2], ['ba', 2, 6], ['bb', 2, 2]]) {
      await app.api('POST', '/api/world-admin/discard');
      const opened = await app.api('POST', '/api/versions/open', { facts, rules });
      assert.equal(opened.unsaved > 0, facts !== rules, `${name}: a mix is unsaved changes, a version itself is not`);
      const w = await worldOf(app), mine = r.worlds[name];
      assert.deepEqual([w.totals.CountOfStatedFacts, w.totals.CountOfConclusions], [mine.stated, mine.concluded], `${name}: the world that opens states and concludes as many as the one compared`);
      for (const l of r.conclusions.lines.filter((x) => x.kind === 'link' || x.kind === 'class')) {
        const holds = l.kind === 'link' ? w.links.some((x) => x.subject === l.subject.id && x.property === l.term && x.object === l.object.id) : w.isA.some((x) => x.individual === l.subject.id && x.class === l.term);
        assert.equal(holds, l.cells[name] === true, `${name}: ${said(l)}`);
      }
    }
    await app.api('POST', '/api/world-admin/discard');
    // over unsaved changes nothing is opened, as nothing is switched to
    await change(app, { op: 'rule', rule: 'symmetric', on: false });
    await assert.rejects(app.api('POST', '/api/versions/open', { facts: 1, rules: 3 }), /unsaved|not saved|Save/i);
    // the rows as they are, unsaved changes and all, against the version they would be saved over
    const now = await app.api('GET', '/api/versions/compare?a=v2&b=now');
    assert.deepEqual(rulesOf(now), ['rule Symmetric: true / false']);
    assert.ok(under(now, 'rules').includes('Clara is spouse of Martin'), `what the unsaved change takes away: ${under(now, 'rules')}`);
    await assert.rejects(app.api('GET', '/api/versions/compare?a=v1&b=v99'), /There is no version v99/);
  } finally { app.stop(); }
});

test('a conclusion that either difference alone would bring: only one of the four worlds lacks it', () => {
  // (the answer of a world as the tables' contract hands it, with one link; a reading with what the comparison reads of it)
  const world = (holds) => ({ links: holds ? [{ subject: 'Ann', property: 'knows', object: 'Bo', words: 'knows', stated: false }] : [], classes: [], values: [], checks: [] });
  const reading = { things: [{ ThingId: 'Ann', Label: 'Ann' }, { ThingId: 'Bo', Label: 'Bo' }], properties: [{ PropertyId: 'knows', Label: 'knows' }], definitions: [], stated: [] };
  const cause = (aa, ab, ba, bb) => conclusions({ aa: world(aa), ab: world(ab), ba: world(ba), bb: world(bb) }, reading, reading).lines[0]?.cause;
  assert.equal(cause(true, true, true, false), 'either', 'A\'s facts or A\'s rules alone bring it');
  assert.equal(cause(true, false, false, false), 'both', 'it takes A\'s facts and A\'s rules');
  assert.equal(cause(true, true, false, false), 'facts');
  assert.equal(cause(true, false, true, false), 'rules');
  assert.equal(cause(false, true, true, true), 'either');
  assert.equal(cause(false, false, false, true), 'both');
  assert.equal(conclusions({ aa: world(true), ab: { error: 'cannot be laid' }, ba: world(false), bb: world(false) }, reading, reading).lines[0].cause, null, 'a pairing that could not be laid: no cause is told');
  // a value stated in one version only is the facts side's line, however the engine spells it (a time comes back with its offset written out)
  const due = (holds) => ({ links: [], classes: [], checks: [], values: holds ? [{ individual: 'Ann', property: 'due', words: 'is due at', value: '2026-12-20T15:00:00+00:00' }] : [] });
  const withDue = { ...reading, stated: [{ id: 'Ann|due|2026-12-20T15:00:00Z', subject: 'Ann', property: 'due', object: null }] };
  assert.deepEqual(conclusions({ aa: due(true), ab: due(true), ba: due(false), bb: due(false) }, withDue, reading).lines, [], 'no conclusion: it is on record in one and not the other');
  assert.equal(conclusions({ aa: due(true), ab: due(false), ba: due(true), bb: due(false) }, withDue, withDue).lines[0].cause, 'rules', 'on record in both and counted in one only: the rules\' (its kind of fact is out of the other\'s ontology)');
});
