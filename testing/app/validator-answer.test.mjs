// The HermiT validator's answer about one thing (GET /api/validator: notes/the-validator.md). The page draws what it is given, so what a line is and who
// vouches for it is held here, on each engine of the platform, for every case the view has to show:
//   - all agreed (the Linden Family's Ella: 13 of 13, so many on record, so many HermiT agrees), and only that thing's cells counted;
//   - a contradiction (HermiT reads the world as inconsistent and gives no list; asked again without the axioms that only forbid, it holds the rest);
//   - outside OWL 2 DL (the Valley Line's day one with every rule on: HermiT refuses; asked again without the Disjoint axioms it answers, and a class
//     defined over the closed world, and the contradiction itself, are the engines' to vouch for);
//   - self links (the Valley Line: HermiT also concludes that a station can reach itself, and what follows from that);
//   - a value worked out by a formula and a class defined over the closed world (the Corner Kitchen), which OWL cannot say: the engines agree;
//     and the kinds of fact a world brings, which the old check (POST /api/owl/check, the stored rulebook's own engine) held to conclude nothing;
//   - a blank, and it filled; the competency questions about one thing; a line HermiT does not hold, a cell the engines differ on, nobody to ask.
// HermiT runs through ROBOT (Docker, or a private Java): where it is not there the tests that need it are skipped with the reason, never passed.
// Run: node --test testing/app/validator-answer.test.mjs        (ports 44301 to 44305; a few minutes the first time, while each engine makes its part for a world's fields)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { pointOfView, vouch } from '../../app/lib/validator.mjs';

const ENGINES = ['typescript', 'postgres', 'owl'];
const RULES = ['subclass', 'symmetric', 'domain', 'subproperty', 'transitive', 'chain', 'inverse', 'disjoint'];
function hubOf(world) {
  const hubPath = path.join(tempDir(`validator-${world}-`), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, `worlds/${world}.world.json`), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const hermitMissing = (() => {
  try {
    const out = execFileSync('python3', ['-c', 'import sys, json; sys.path.insert(0, sys.argv[1]); import owl_reasoner; print(json.dumps(owl_reasoner.available()))', path.join(PROJECT, 'app/platform/orchestration')], { encoding: 'utf8' });
    const [ok, why] = JSON.parse(out);
    return ok ? false : why;
  } catch (e) { return e.message; }
})();
const skip = hermitMissing ? `HermiT is not here: ${hermitMissing}` : false;

// One app on a built-in world; ask(thing, engine, { check }) is the page's own request.
async function appOn(world, port) {
  const app = await startApp({ port, env: { RULEBOOK_PATH: hubOf(world) } });
  const get = async (url, engine = 'typescript') => {
    const r = await fetch(`http://127.0.0.1:${port}${url}`, { headers: { 'X-ERB-Backend': engine } });
    const j = await r.json();
    if (!r.ok) throw new Error(`${url} on ${engine}: ${j.error}`);
    return j;
  };
  const ask = (thing, engine = 'typescript', { check = true, fresh = false } = {}) => get(`/api/validator?${thing ? `thing=${encodeURIComponent(thing)}` : ''}${check ? '&check=1' : ''}${fresh ? '&fresh=1' : ''}`, engine);
  const edit = (...ops) => app.api('POST', '/api/world/edit', { ops });
  return { app, get, ask, edit, stop: () => app.stop() };
}
const line = (a, id) => { const l = [...a.lines, ...(a.reasonerOnly ?? [])].find((x) => x.id === id); assert.ok(l, `the answer has a line ${id}; it has ${a.lines.map((x) => x.id).join(', ')}`); return l; };
const by = (a) => Object.fromEntries(['lines', 'stated', 'hermit', 'engines', 'difference', 'nobody', 'hermitOnly'].map((k) => [k, a.audit.counts[k]]));

test('all agreed: every line of Ella\'s point of view says who vouches for it, the same on each engine, and only her cells are counted', { skip, timeout: 15 * 60 * 1000 }, async () => {
  const w = await appOn('linden-family', 44301);
  try {
    // without the check: the lines, none vouched for yet, and no outsider asked
    const plain = await w.ask('Ella', 'typescript', { check: false });
    assert.equal(plain.audit, null);
    assert.equal(plain.thing.label, 'Ella');
    assert.ok(plain.lines.length === 13 && plain.lines.every((l) => l.vouch === undefined), 'thirteen lines, none with a voucher before the check');
    for (const engine of ENGINES) {
      const a = await w.ask('Ella', engine);
      assert.equal(a.engine, engine, 'the point of view is worked out on the engine the request names');
      assert.equal(a.audit.headline, '13 of 13 lines about Ella are vouched for', engine);
      assert.deepEqual(by(a), { lines: 13, stated: 7, hermit: 6, engines: 0, difference: 0, nobody: 0, hermitOnly: 0 }, engine);
      // on record: ground truth, with the change that takes it back
      const parent = line(a, 'link:Ella|isParentOf|Hugo');
      assert.deepEqual([parent.part, parent.way, parent.other, parent.stated, parent.vouch.by], ['record', 'out', 'Hugo', true, 'stated']);
      assert.deepEqual(parent.takeBack, { op: 'unstate', subject: 'Ella', property: 'isParentOf', object: 'Hugo' });
      // what follows, with its rule, read from the other end too; HermiT entails it, and the engines give the same cell
      const child = line(a, 'link:Ella|isChildOf|Carla');
      assert.deepEqual([child.part, child.way, child.other, child.stated, child.vouch.by, child.vouch.hermit, child.vouch.engines], ['follows', 'out', 'Carla', false, 'hermit', true, true]);
      assert.deepEqual(child.rules.map((r) => r.label), ['Inverse']);
      assert.ok(child.at.table && child.at.key && child.at.field, `the line says the cell that holds it (its explainer mark): ${JSON.stringify(child.at)}`);
      assert.equal(line(a, 'link:Hugo|isChildOf|Ella').way, 'in', 'a link she is the object of is hers too, read from her side');
      // a concluded line can be put on record from where it stands: it says the change that states it (a line on record says none)
      assert.deepEqual(child.putOnRecord, { op: 'state', subject: 'Ella', property: 'isChildOf', object: 'Carla' });
      assert.equal(parent.putOnRecord, null);
      assert.deepEqual(line(a, 'is:Ella|Person').putOnRecord, { op: 'state', subject: 'Ella', property: 'isA', object: 'Person' });
      // what she is: a class concluded by Domain and range
      const person = line(a, 'is:Ella|Person');
      assert.deepEqual([person.part, person.state, person.vouch.by], ['is', 'concluded', 'hermit']);
      // a value on record: no cell computes it, nobody need vouch for it
      const born = line(a, 'value:Ella|bornIn');
      assert.deepEqual([born.part, born.value, born.shape, born.vouch.by, born.at], ['record', 1990, 'number', 'stated', null]);
      // a blank: a kind of fact the world keeps that says nothing of her; HermiT concludes none either
      const blank = a.blanks.find((b) => b.property === 'isVisiting');
      assert.deepEqual([blank.kind, blank.near, blank.fill, blank.vouch.by, blank.vouch.hermit], ['link', true, true, 'open', true]);
      assert.ok(a.blanks.some((b) => b.property === 'isPetOf' && b.near === false), 'a kind whose domain is none of her classes is far');
      // HermiT and the engines, as they were asked
      assert.deepEqual([a.audit.hermit.ran, a.audit.hermit.consistent, a.audit.hermit.aside], [true, true, null]);
      assert.deepEqual(a.audit.engines.engines.map((e) => e.id).sort(), [...ENGINES].sort());
      assert.equal(a.audit.counts.cells, a.lines.filter((l) => l.at).length, 'the cells verified are her lines\' cells, and nothing else');
      assert.ok(a.audit.counts.cells === 12 && a.audit.engines.cells > 1000, `12 of the world's ${a.audit.engines.cells} cells are hers`);
      assert.ok(a.audit.says.every((s) => s.tone === 'good'), JSON.stringify(a.audit.says));
      assert.equal(a.audit.state, 'good');
      assert.match(a.audit.says[0].text, /^HermiT, a reasoner from outside this project, read this world as OWL 2 DL, finds it consistent, and reaches each of the 6 conclusions about Ella that OWL 2 DL can state\.$/);
    }
    // HermiT is asked once for the rows as they stand: the walk to the next thing reads the answer that is kept, and a change asks again
    const ella = await w.ask('Ella'), hugo = await w.ask('Hugo');
    assert.equal(hugo.audit.headline, '7 of 7 lines about Hugo are vouched for');
    assert.equal(hugo.audit.hermit.ms, ella.audit.hermit.ms, 'the same reading of HermiT answers for Hugo: it was not asked again');
    assert.equal(hugo.rowsAt, ella.rowsAt);
    // a blank filled is a line, checked like the others; taken back, it is a blank again
    await w.edit({ op: 'state', subject: 'Ella', property: 'isVisiting', object: 'MapleCourt' });
    const visiting = await w.ask('Ella');
    assert.ok(visiting.rowsAt > ella.rowsAt, 'the rows moved, so the answer is for the new rows');
    assert.equal(line(visiting, 'link:Ella|isVisiting|MapleCourt').vouch.by, 'stated');
    assert.equal(visiting.audit.headline, '14 of 14 lines about Ella are vouched for');
    assert.ok(!visiting.blanks.some((b) => b.property === 'isVisiting'));
    await w.edit(line(visiting, 'link:Ella|isVisiting|MapleCourt').takeBack);
    assert.ok((await w.ask('Ella', 'typescript', { check: false })).blanks.some((b) => b.property === 'isVisiting'));
    // the concluded line put on record: it is a stated line now, with the change that takes it back, and one line more is on record
    await w.edit(line(ella, 'link:Ella|isChildOf|Carla').putOnRecord);
    const put = await w.ask('Ella');
    assert.deepEqual([line(put, 'link:Ella|isChildOf|Carla').stated, line(put, 'link:Ella|isChildOf|Carla').vouch.by, put.audit.counts.stated, put.audit.counts.hermit], [true, 'stated', 8, 5]);
    await w.edit(line(put, 'link:Ella|isChildOf|Carla').takeBack);
    assert.equal(line(await w.ask('Ella'), 'link:Ella|isChildOf|Carla').vouch.by, 'hermit');
    // nobody named: the first of the world's own order; somebody who is not here: said in words
    assert.equal((await w.ask(null, 'typescript', { check: false })).thing.id, 'Ada');
    await assert.rejects(w.ask('Nobody', 'typescript', { check: false }), /Nobody and nothing in this world is called Nobody/);
  } finally { w.stop(); }
});

test('a contradiction: HermiT gives no list for an inconsistent world; asked again without the axioms that only forbid, it holds the rest', { skip, timeout: 15 * 60 * 1000 }, async () => {
  const w = await appOn('linden-family', 44302);
  try {
    await w.edit({ op: 'state', subject: 'Desmond', property: 'isSpouseOf', object: 'Ella' });        // (he is her parent, and the two kinds are disjoint)
    for (const engine of ENGINES) {
      const a = await w.ask('Ella', engine);
      const clash = a.lines.find((l) => l.part === 'contradiction');
      assert.ok(clash, `${engine}: the contradiction she is part of is a line of hers`);
      assert.deepEqual([clash.sentence, clash.other, clash.vouch.by, clash.vouch.hermit, clash.vouch.engines], ['Desmond is parent of and is spouse of Ella', 'Desmond', 'hermit', true, true]);
      assert.deepEqual([a.audit.hermit.ran, a.audit.hermit.consistent, a.audit.hermit.aside], [true, false, ['disjoint']], 'inconsistent, and read again without the Disjoint rule\'s axioms');
      assert.equal(a.audit.counts.contradictions, 1);
      assert.equal(a.audit.counts.verified, a.audit.counts.lines, 'the rules still conclude the rest, and every line of it is vouched for');
      assert.ok(a.lines.filter((l) => !l.stated && l.hermitKey).every((l) => l.vouch.by === 'hermit'), 'each conclusion HermiT can speak to, it holds (asked without the axioms that forbid)');
      assert.equal(line(a, 'link:Ella|isSpouseOf|Desmond').vouch.by, 'hermit', 'the mirror of the wrong marriage is still concluded');
      assert.deepEqual(a.audit.says.map((s) => s.tone), ['clash', 'good', 'good']);
      assert.match(a.audit.says[0].text, /HermiT reads this world as inconsistent: the contradiction Ella is part of/);
      // (seven: the conclusions it reaches when asked again. The contradiction is its first answer, and is not one of them: until 2026-12-24 the sentence said eight)
      assert.match(a.audit.says[1].text, /without the axioms that only forbid \(Disjoint\), HermiT reaches each of the 7 conclusions about Ella that OWL 2 DL can state/);
      assert.equal(a.audit.state, 'clash', 'the seal is the contradiction\'s');
      // the headline is the contradiction, with no count ("16 of 16" beside a red seal read as a better score than the "13 of 13" before the mistake)
      assert.equal(a.audit.headline, 'Ella is part of a contradiction');
      assert.equal(clash.axiom, 'Disjoint: “is parent of” and “is spouse of” cannot both hold between the same two things.', 'the card names the axiom that found it');
      assert.equal(a.world.consistent, false);
    }
    // somebody who is no part of it is told where it is not
    const hugo = await w.ask('Hugo');
    assert.ok(!hugo.lines.some((l) => l.part === 'contradiction'));
    assert.match(hugo.audit.says[0].text, /a contradiction somewhere else in it, which Hugo is no part of/);
    assert.deepEqual([hugo.audit.says[0].tone, hugo.audit.state, hugo.audit.headline], ['note', 'good', '7 of 7 lines about Hugo are vouched for'], 'a contradiction that is not his is a note under his green seal, not a red bullet');
    // nobody named, in a world with a contradiction: the validator opens on somebody in it
    assert.equal((await w.ask(null, 'typescript', { check: false })).thing.id, 'Desmond');
    // the Disjoint rule switched off: nothing forbids, the world is consistent, and HermiT's first answer is its list
    await w.edit({ op: 'rule', rule: 'disjoint', on: false });
    const off = await w.ask('Ella');
    assert.ok(!off.lines.some((l) => l.part === 'contradiction'));
    assert.deepEqual([off.audit.hermit.consistent, off.audit.hermit.aside, off.audit.headline], [true, null, '15 of 15 lines about Ella are vouched for']);
  } finally { w.stop(); }
});

test('outside OWL 2 DL: HermiT refuses the Valley Line\'s day one with every rule on; asked again without the Disjoint axioms it answers, and the engines vouch for the rest', { skip, timeout: 15 * 60 * 1000 }, async () => {
  const w = await appOn('valley-line-day-one', 44303);
  try {
    await w.edit(...RULES.map((rule) => ({ op: 'rule', rule, on: true })));
    for (const engine of ENGINES) {
      const a = await w.ask('Millbrook', engine);       // (on Postgres this world could not be read at all until 2026-12-24: a column name Postgres cut short)
      assert.deepEqual([a.audit.hermit.ran, a.audit.hermit.refused, a.audit.hermit.aside], [false, true, ['disjoint']], engine);
      assert.match(a.audit.hermit.reason, /outside OWL 2 DL/);
      assert.equal(line(a, 'link:Millbrook|canReach|HollowEnd').vouch.by, 'hermit', 'a conclusion HermiT holds once the Disjoint axioms are set aside');
      const terminus = line(a, 'is:Millbrook|Terminus');
      assert.deepEqual([terminus.state, terminus.definition.closedWorld, terminus.vouch.by, terminus.vouch.hermit, terminus.vouch.engines], ['defined', true, 'engines', null, true], 'a class defined over the closed world: OWL cannot say it, the engines agree');
      assert.equal(a.audit.counts.verified, a.audit.counts.lines, JSON.stringify(a.audit.counts));
      // what puts the world outside OWL 2 DL is said in the world's own words: the kind of fact by its label, never its address
      assert.match(a.audit.says[0].text, /^HermiT was not asked for conclusions about this world as it stands: with these rules on it is outside OWL 2 DL, where its answer would not be complete\. What puts it outside: .*"can reach"/);
      assert.ok(!/https?:/.test(a.audit.says[0].text), `no address of a term in the sentence: ${a.audit.says[0].text}`);
      assert.match(a.audit.says[1].text, /Asked again without the axioms that only forbid \(Disjoint\)/);
      // HermiT answered only about the file without the axioms that forbid: nobody outside has said this world holds together, so the seal is amber
      // (it was green, "7 of 7", over a refusal)
      assert.deepEqual([a.audit.says[0].tone, a.audit.state, a.audit.headline], ['warn', 'partial', '7 of 7 lines about Millbrook are vouched for']);
      assert.equal(line(a, 'link:Millbrook|canReach|HollowEnd').putOnRecord, null, 'a kind of fact the world works out by a transitive rule is not a reader\'s to state');
    }
    // the world still finds a contradiction, and with HermiT refusing, the engines are who vouches for it
    await w.edit({ op: 'state', subject: 'Millbrook', property: 'isCutOffFrom', object: 'HollowEnd' });
    for (const engine of ENGINES) {
      const a = await w.ask('Millbrook', engine);
      const clash = a.lines.find((l) => l.part === 'contradiction');
      assert.ok(clash, `${engine}: the rules of the world find the contradiction`);
      assert.deepEqual([clash.vouch.by, clash.vouch.hermit, clash.vouch.engines], ['engines', null, true]);
      assert.deepEqual([a.audit.state, a.audit.headline], ['clash', 'Millbrook is part of a contradiction']);
      assert.equal(clash.axiom, 'Disjoint: “is cut off from” and “can reach” cannot both hold between the same two things.');
      assert.equal(a.audit.counts.verified, a.audit.counts.lines);
    }
  } finally { w.stop(); }
});

test('self links: HermiT also concludes that a station can reach itself, and what follows from that; this world does not, and says it is its own decision', { skip, timeout: 15 * 60 * 1000 }, async () => {
  const w = await appOn('valley-line', 44304);
  try {
    await w.edit({ op: 'clock', running: false });        // (a world whose clock stands still: the answer is the same at every look)
    for (const engine of ENGINES) {
      const a = await w.ask('Ashford', engine);
      assert.equal(a.audit.headline, '17 of 17 lines about Ashford are vouched for', engine);
      assert.deepEqual(a.reasonerOnly.map((l) => [l.id, l.why, l.vouch.by]), [['reasoner:Ashford|canReach|Ashford', 'self', 'hermit-only']]);
      assert.equal(a.audit.counts.hermitOnly, 1);
      assert.equal(line(a, 'link:Ashford|canReach|HollowEnd').vouch.by, 'hermit', 'a kind of fact the world brings is concluded by its tables, and HermiT holds it');
      const self = a.audit.says.find((s) => s.about === 'self');
      assert.match(self.text, /No rule of this world concludes that a thing is linked to itself\. That is this world’s own decision/);
      assert.ok(!/Her page/.test(JSON.stringify(a)), 'the first explainer\'s wording is gone');
      // one fact is said as one, with the word the chip uses (it was "HermiT also holds 1 about Ashford"), and one page says how many there are in the
      // whole world (the old one-line answer did; the validator said it one thing at a time)
      assert.match(self.text, /^HermiT also concludes one fact about Ashford that this world does not/);
      assert.match(self.text, /In the whole world HermiT concludes this many links from a thing to itself: 6\. Facts that may follow from them: 2\.$/);
      assert.deepEqual([a.audit.counts.selfLinksInWorld, a.audit.counts.afterSelfLinksInWorld], [6, 2]);
      // (on the Valley Line's day one the same sentence stands under a refusal for being outside OWL 2 DL: self links are not "the one place" it parts from OWL)
      assert.ok(!/the one place/.test(self.text));
    }
    // a fact that may follow from a self link is listed as that (nothing here applies a rule to say which)
    const m = await w.ask('Millbrook');
    assert.deepEqual(m.reasonerOnly.map((l) => [l.id, l.why]).sort(), [['reasoner:Millbrook|canReach|Millbrook', 'self'], ['reasoner:ValleyFlyer|canGetTo|Millbrook', 'after-self']]);
    assert.equal(m.audit.counts.difference, 0, 'neither is a difference');
  } finally { w.stop(); }
});

test('what OWL cannot say: a value worked out by a formula and a class defined over the closed world are vouched for by the engines agreeing, cell for cell', { skip, timeout: 15 * 60 * 1000 }, async () => {
  const w = await appOn('corner-kitchen', 44305);
  try {
    for (const engine of ENGINES) {
      const farm = await w.ask('HillFarm', engine);
      const late = line(farm, 'value:HillFarm|minutesLate');
      assert.deepEqual([late.part, late.value, late.shape, late.vouch.by, late.vouch.hermit, late.vouch.engines], ['worked-out', 30, 'number', 'engines', null, true], engine);
      assert.match(late.formula, /secondsLate/);
      assert.ok(late.at.field, 'a value worked out has a cell, and so an explainer mark');
      assert.deepEqual([line(farm, 'value:HillFarm|hasArrived').vouch.by, line(farm, 'value:HillFarm|hasArrived').shape], ['stated', 'yes-no']);
      assert.deepEqual([line(farm, 'is:HillFarm|PastDue').state, line(farm, 'is:HillFarm|PastDue').vouch.by], ['defined', 'engines']);
      assert.equal(farm.audit.counts.verified, farm.audit.counts.lines);
      // Mara: her chains run over kinds of fact this world brings. The stored rulebook's own engine concludes nothing for those (POST /api/owl/check
      // says "HermiT and this page differ on 18 facts" here); the validator holds HermiT against what the pages show, the world's tables.
      const mara = await w.ask('Mara', engine);
      assert.equal(mara.audit.headline, '18 of 18 lines about Mara are vouched for', engine);
      assert.equal(line(mara, 'link:Mara|reliesOn|HillFarm').vouch.by, 'hermit');
      assert.deepEqual(line(mara, 'link:Mara|reliesOn|HillFarm').rules.map((r) => r.id), ['chain']);
      assert.deepEqual([line(mara, 'is:Mara|WorriedCook').state, line(mara, 'is:Mara|WorriedCook').vouch.by], ['defined', 'engines']);
      assert.deepEqual(by(mara), { lines: 18, stated: 5, hermit: 12, engines: 1, difference: 0, nobody: 0, hermitOnly: 0 });
    }
    // The older question (POST /api/owl/check: HermiT beside the request's engine, for the whole world) reads the same conclusions in a world that
    // brings kinds of fact of its own. Until 2026-12-24 it held HermiT against the stored rulebook's own engine in a small world, which has no
    // candidate rows for such a kind and so concludes nothing of it: "HermiT and this page differ on 18 facts", every one a fact the pages show.
    const whole = await w.app.api('POST', '/api/owl/check');
    assert.deepEqual([whole.ran, whole.agree, whole.onlyHere, whole.onlyReasoner], [true, true, [], []], whole.message);
    assert.match(whole.message, /concludes what this page concludes/);
    // a class defined over the closed world (Late: past its due time and not arrived, counted over the facts in hand)
    const world = await w.get('/api/world');
    const lateOne = world.isA.find((m) => m.class === 'LateSupplier').individual;
    const a = await w.ask(lateOne);
    const cls = line(a, `is:${lateOne}|LateSupplier`);
    assert.deepEqual([cls.definition.closedWorld, cls.vouch.by, cls.vouch.hermit], [true, 'engines', null]);
  } finally { w.stop(); }
});

test('the competency questions about one thing: the world\'s answer, HermiT\'s and the closed world\'s, and only that thing\'s are asked', { skip, timeout: 15 * 60 * 1000 }, async () => {
  const w = await appOn('bremen-musician-town', 44301);
  try {
    const clara = await w.ask('Clara', 'typescript', { check: false });
    assert.deepEqual(clara.questions.map((q) => [q.question, q.expected]), [['Is Clara Martin\'s spouse?', 'holds'], ['Is Clara Donny\'s parent?', 'not-known']]);
    for (const engine of ENGINES) {
      const q = await w.get('/api/validator/questions?thing=Clara', engine);
      assert.deepEqual(q.questions.map((x) => [x.question, x.asked, x.engine, x.hermit, x.closedWorld, x.afterRL]),
        [['Is Clara Martin\'s spouse?', true, 'holds', 'holds', 'absent', 'present'], ['Is Clara Donny\'s parent?', true, 'not-known', 'not-known', 'absent', 'absent']], engine);
    }
    // a question that waits for a kind of fact this world keeps out of its ontology says what it waits for, for the page to say in its own words
    const waiting = (await w.get('/api/validator/questions?thing=Donny')).questions.filter((x) => !x.asked);
    assert.ok(waiting.length >= 1 && waiting.every((x) => x.needs && (Array.isArray(x.needs.rules) || typeof x.needs.kind === 'string')), JSON.stringify(waiting));
    // somebody no question is about: HermiT is not asked at all
    const carter = (await w.get('/api/world')).individuals.find((i) => /Carter/.test(i.label)).id;
    assert.deepEqual((await w.ask(carter, 'typescript', { check: false })).questions, []);
    const none = await w.get(`/api/validator/questions?thing=${encodeURIComponent(carter)}`);
    assert.deepEqual([none.questions, none.reasoner], [[], null]);
  } finally { w.stop(); }
});

// A world whose clock runs works its values out anew at every look, each look at its own instant. The engines' comparison asks each engine in turn, and
// until 2026-12-24 each engine read whatever instant the latest look had pinned: a page looking at the world while the comparison ran (every page looks
// every few seconds) moved the instant between two engines, and the cells that read the clock came back "not the same on every engine". The Family Fair's
// first check said 19 of its 4,308 cells differ, and a line of a point of view could wear a red "the engines differ" over engines that agree.
test('a world whose clock runs: the engines are held against each other at one instant, whatever looks at the world meanwhile', { skip, timeout: 15 * 60 * 1000 }, async () => {
  const w = await appOn('family-fair', 44303);
  try {
    assert.equal((await w.get('/api/world')).clock.running, true, 'the Fair opens with its clock running');
    for (const engine of ENGINES) await w.ask('BigWheel', engine);        // (each engine's part for this world's fields is made: the first asking takes seconds)
    // looks at the world from another page, one after another, on each engine in turn, while the checks below are made
    let looking = true, looked = 0;
    const looks = (async () => { for (let i = 0; looking; i++) { await w.get('/api/world', ENGINES[i % 3]); looked++; await new Promise((r) => setTimeout(r, 40)); } })();
    const differing = [];
    // (four comparisons, however long they take: a time window made 3 on the runner, which is slower, in 9 s and again in 18 s, runs 51815951160 and 51916719516)
    while (differing.length < 4) {
      const a = await w.ask('BigWheel', 'typescript', { fresh: true });
      differing.push(a.audit.engines.differing);
      assert.equal(a.audit.counts.difference, 0, `no line of the Big Wheel is a difference between engines: ${JSON.stringify(a.lines.filter((l) => l.vouch.by === 'difference').map((l) => [l.id, l.vouch.values]))}`);
    }
    looking = false; await looks;
    assert.ok(looked > differing.length, `the world was looked at from another page, again and again, while the comparisons were made (${looked} looks, ${differing.length} comparisons)`);
    assert.deepEqual(differing.filter((n) => n !== 0), [], `every comparison found the engines level, cell for cell: ${differing}`);
    // and the comparison is made again at each check while the clock runs (what a line wears was compared within the moment)
    const one = await w.ask('BigWheel'), two = await w.ask('BigWheel');
    assert.ok(two.audit.engines.at >= one.audit.engines.at && one.audit.engines.at !== null, `each check says the instant it compared at: ${one.audit.engines.at}, ${two.audit.engines.at}`);
  } finally { w.stop(); }
});

// What the page shows when the two outsiders do not agree, or cannot be asked: the answers of HermiT and of the engines' comparison are stood in for
// (a real disagreement is what the app is built never to have), and the looking-up itself is the code under test.
test('a line HermiT does not hold, a cell the engines differ on, and nobody to ask: each is said, in red, and never passed', { timeout: 5 * 60 * 1000 }, async () => {
  const w = await appOn('linden-family', 44302);
  try {
    const view = await w.get('/api/world');
    const typeId = view.properties.find((p) => p.PropertyKind === 'type').PropertyId;
    const all = [...view.links.map((l) => [l.subject, l.property, l.object]), ...view.isA.filter((m) => !(m.rules ?? []).includes('definition')).map((m) => [m.individual, typeId, m.class])];
    const agreed = { engines: [{ id: 'postgres', label: 'Postgres views', ms: 1 }, { id: 'typescript', label: 'TypeScript', ms: 1 }], skipped: [], cells: 100, differing: [], missingRows: [], differingCount: 0, missingRowCount: 0, elapsedMs: 1 };
    // (the stand-in's file states no definition, and says so of each, as the real reading does of a definition OWL 2 DL cannot state: owl_reasoner.py _hermit_file)
    const definedHere = [...new Set(view.isA.filter((m) => (m.rules ?? []).includes('definition')).map((m) => m.class))];
    const hermit = (facts) => ({ ran: true, reasoner: 'HermiT (stood in for)', consistent: true, facts, outside: 0, aside: null,
      definitions: { asked: true, written: [], leftOut: Object.fromEntries(definedHere.map((c) => [c, 'stood in for: the file states no definition'])) } });
    const of = () => pointOfView(view, 'Ella');
    // HermiT does not hold a conclusion of hers
    let pov = of();
    let a = vouch(view, pov, hermit(all.filter((f) => f.join('|') !== 'Ella|isChildOf|Carla')), agreed);
    assert.deepEqual([pov.lines.find((l) => l.id === 'link:Ella|isChildOf|Carla').vouch.by, a.counts.difference, a.counts.verified, a.counts.lines], ['difference', 1, 12, 13]);
    assert.match(a.headline, /^12 of 13 lines about Ella are vouched for: look at the red ones$/);
    assert.equal(a.state, 'bad');
    assert.ok(a.says.some((s) => s.tone === 'bad' && /the two differ about Ella/.test(s.text)));
    const off = pov.lines.find((l) => l.id === 'link:Ella|isChildOf|Carla').vouch.detail;
    assert.deepEqual([off.subject, off.world.includes('Carla'), off.hermit.includes('Carla')], ['Ella', true, false], 'the world has Carla for her; HermiT worked out others, not Carla');
    // The same kind of line is extra information, not red, when it is a conclusion HermiT's file cannot reach: a chain through a defined class its file leaves
    // out, and a chain over such a kind (owner, 2026-12-28: "not a red error, a green EXTRA piece of information, based on the SDLAF model + world now").
    pov = of();
    const fewer = hermit(all.filter((f) => f.join('|') !== 'Ella|isChildOf|Carla'));
    fewer.definitions = { asked: true, written: [], leftOut: { SomeDefinedClass: 'OWL 2 DL cannot state it' } };
    const viaClass = { ...view, axioms: [...view.axioms, { id: 'chain:isChildOf', kind: 'chain', property: 'isChildOf', first: 'isParentOf', second: null, through: 'SomeDefinedClass', from: null }] };
    a = vouch(viaClass, pov, fewer, agreed);
    const extra = pov.lines.find((l) => l.id === 'link:Ella|isChildOf|Carla').vouch;
    assert.deepEqual([extra.by, extra.why, a.counts.difference, extra.detail.world.includes('Carla'), extra.detail.hermit.includes('Carla')], ['engines', 'beyond-owl', 0, true, false]);
    // (and over a kind that is one: a chain over it is too)
    pov = of();
    const overIt = { ...viaClass, axioms: [...viaClass.axioms.filter((x) => x.id !== 'chain:isChildOf'), { id: 'chain:isChildOf', kind: 'chain', property: 'isChildOf', first: 'isParentOf', second: 'isChildOf2', through: null, from: null },
      { id: 'chain:isChildOf2', kind: 'chain', property: 'isChildOf2', first: 'x', second: null, through: 'SomeDefinedClass', from: null }] };
    a = vouch(overIt, pov, fewer, agreed);
    assert.equal(pov.lines.find((l) => l.id === 'link:Ella|isChildOf|Carla').vouch.why, 'beyond-owl');
    // HermiT holds a fact about her that the world does not, with no self link to explain it
    pov = of();
    a = vouch(view, pov, hermit([...all, ['Ella', 'isParentOf', 'Finn']]), agreed);
    assert.deepEqual(a.reasonerOnly.map((l) => [l.id, l.why, l.vouch.by]), [['reasoner:Ella|isParentOf|Finn', 'difference', 'difference']]);
    assert.deepEqual([a.counts.difference, a.counts.lines, a.counts.verified], [1, 14, 13]);
    // (owner, 2026-12-28: "hard to debug when all we know is that the results differed": each difference says what the world has and what HermiT worked out)
    assert.deepEqual(a.reasonerOnly[0].vouch.detail, { subject: 'Ella', property: view.properties.find((p) => p.PropertyId === 'isParentOf').Label, world: ['Hugo'], hermit: ['Hugo', 'Finn'] });
    // two engines give different cells for one of her lines
    pov = of();
    const cell = pov.lines.find((l) => l.id === 'is:Ella|Person').at;
    a = vouch(view, pov, hermit(all), { ...agreed, differing: [{ table: cell.table, key: cell.key, field: cell.field, values: { postgres: true, typescript: null } }], differingCount: 1 });
    const person = pov.lines.find((l) => l.id === 'is:Ella|Person');
    assert.deepEqual([person.vouch.by, person.vouch.engines, person.vouch.values], ['difference', false, { postgres: true, typescript: null }]);
    assert.ok(a.says.some((s) => s.tone === 'bad' && s.about === 'engines'));
    // neither could be asked: what was stated stays on record, and every conclusion is this engine's word alone, said so
    pov = of();
    a = vouch(view, pov, { failed: 'no reasoner on this machine' }, { failed: 'Only 1 engine is available to compare' });
    assert.deepEqual([a.counts.stated, a.counts.nobody, a.counts.verified, a.counts.lines], [7, 6, 7, 13]);
    assert.ok(a.says.some((s) => s.tone === 'bad' && s.about === 'nobody' && /6 of these lines nobody else could be asked about/.test(s.text)));
    assert.match(a.says[0].text, /HermiT gave no answer: no reasoner on this machine/);
    assert.equal(a.state, 'bad');

    // HermiT gave no answer and the engines agree on every line: each line is vouched for, and the seal says by whom. Until 2026-12-24 this was a green
    // seal and "13 of 13" over a world HermiT had said nothing about (a ROBOT run that failed was reported as a refusal, a note).
    for (const silent of [{ failed: 'no reasoner on this machine' }, { ran: false, refused: false, reason: 'HermiT did not reason over the file: Cannot connect to the Docker daemon', aside: null },
      { ran: false, refused: true, reason: 'outside OWL 2 DL', violations: ['Use of non-simple property in an axiom "can reach"'], aside: { rules: ['disjoint'], ran: false, refused: true, reason: 'outside OWL 2 DL', violations: [] } }]) {
      pov = of();
      a = vouch(view, pov, silent, agreed);
      assert.deepEqual([a.state, a.counts.verified, a.counts.lines, a.counts.hermit, a.counts.engines], ['partial', 13, 13, 0, 6], JSON.stringify(silent));
      assert.equal(a.headline, '13 of 13 lines about Ella are vouched for, by the engines alone');
      assert.equal(a.says[0].tone, 'warn', 'that HermiT gave no answer is a warning, never a note among good news');
    }
    // HermiT refused the file and answered when asked again without the axioms that only forbid: it vouches for the conclusions, and it was not heard on
    // the world as it stands (what those axioms forbid, nobody outside looked at), so the seal is amber
    pov = of();
    a = vouch(view, pov, { ran: false, refused: true, reason: 'outside OWL 2 DL', violations: ['Use of non-simple property in an axiom "can reach"'], aside: { rules: ['disjoint'], ...hermit(all) } }, agreed);
    assert.deepEqual([a.state, a.says[0].tone, a.counts.hermit, a.headline], ['partial', 'warn', 6, '13 of 13 lines about Ella are vouched for']);
    assert.match(a.says[0].text, /What puts it outside: Use of non-simple property in an axiom "can reach"$/);

    // the engines agree about her, and somewhere else in the world a cell differs: the whole world is not claimed. Until 2026-12-24 the sentence said
    // "(and the same 100 for the whole world)" whenever her own cells agreed.
    pov = of();
    a = vouch(view, pov, hermit(all), { ...agreed, differing: [{ table: 'Individuals', key: 'Pip', field: 'IsPet', values: { postgres: true, typescript: null } }], differingCount: 1 });
    const engines = a.says.find((x) => x.about === 'engines');
    assert.deepEqual([a.state, a.counts.difference, engines.tone], ['good', 0, 'note']);
    assert.match(engines.text, /give the same answer on every line about Ella that an engine works out \(12 of the 13: a value stated is not worked out\)\. Elsewhere in this world 1 of the 100 cells are not the same on every engine/);
    assert.ok(!/The same goes for all/.test(engines.text));
    pov = of();
    a = vouch(view, pov, hermit(all), agreed);
    assert.match(a.says.find((x) => x.about === 'engines').text, /\(12 of the 13: a value stated is not worked out\)\. The same goes for all 100 cells of the whole world\.$/);
    // an engine that cannot run here is named as left out
    pov = of();
    a = vouch(view, pov, hermit(all), { ...agreed, skipped: [{ id: 'owl', label: 'OWL and SHACL rules', reason: 'no Python' }] });
    assert.match(a.says.find((x) => x.about === 'engines').text, /Left out, because it cannot run here: OWL and SHACL rules\.$/);

    // a count of one is said as one
    const court = pointOfView(view, 'MapleCourt');
    a = vouch(view, court, hermit(all), agreed);
    assert.match(a.says[0].text, /reaches the one conclusion about Maple Court that OWL 2 DL can state/);
    // somebody of whom nothing is said: nothing was checked, and the seal says so (never a green seal over nothing)
    const lone = { ...view, individuals: [...view.individuals, { id: 'Zed', label: 'Zed' }] };
    const zed = pointOfView(lone, 'Zed');
    a = vouch(lone, zed, hermit(all), agreed);
    assert.deepEqual([zed.lines.length, a.state, a.headline, a.counts.verified], [0, 'empty', 'Nothing is said about Zed yet', 0]);
    assert.match(a.says.find((x) => x.about === 'engines').text, /Nothing is said about Zed for them to work out\.$/);
    // a class or a kind of fact is no thing to see the world from, and says what it is
    assert.throws(() => pointOfView(view, 'Person'), /^Error: Person is a class of this world, and the validator shows the world from one of its things$/);
    assert.throws(() => pointOfView(view, 'isParentOf'), /^Error: “is parent of” is a kind of fact of this world/);
  } finally { w.stop(); }
});

// HermiT runs through ROBOT. A run that fails after the OWL 2 DL profile check has passed is ROBOT not getting as far as an answer (its container could
// not start, it ran out of memory): until 2026-12-24 the reasoner module called that a refusal of the file, the validator said it as a note, and the seal
// over a world HermiT had said nothing about was green.
test('a ROBOT run that fails is HermiT not reached, never its refusal of the file', () => {
  const py = `
import sys, json, types
sys.path.insert(0, sys.argv[1])
import owl_reasoner
class Done:
    returncode = 125
    stdout = ''
    stderr = 'docker: Cannot connect to the Docker daemon at unix:///var/run/docker.sock. Is the docker daemon running?'
runner = types.SimpleNamespace(robot_available=lambda: (True, None), _robot=lambda *a: Done(), _RobotCouldNotFinish=RuntimeError, ROBOT_TIMEOUT=1)
owl_reasoner._runner = lambda: runner
print(json.dumps(owl_reasoner.reason('@prefix owl: <http://www.w3.org/2002/07/owl#> .')))
`;
  const said = JSON.parse(execFileSync('python3', ['-c', py, path.join(PROJECT, 'app/platform/orchestration')], { encoding: 'utf8' }));
  assert.deepEqual([said.ran, said.refused], [false, false]);
  assert.match(said.reason, /^HermiT did not reason over the file: .*Cannot connect to the Docker daemon/);
});
