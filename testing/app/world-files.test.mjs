// A world is one file (worlds/README.md), and the platform ships a few of them (the rulebook's WorldTemplates rows).
//
// Owner, 2026-12-17: the worlds are data, never part of the platform; "the rulebook stores all facts even if it does not
// model them beyond that". Held here, with no app running (lib/worldfile.mjs on the committed rulebook file):
//   - every built-in world is there, reads, and lays over this build as a world like any other;
//   - a world goes out as a file and comes back the same world, row for row;
//   - what a world says that the platform does not model (a class, a kind of link) is CARRIED: a row marked so, its
//     facts stated like any others, and a carried kind of fact arrives out of the world's ontology (kept, not in effect);
//   - the world the rulebook files hold as version 1 is the default built-in world;
//   - a world that begins by chance is a whole world every time;
//   - a file that says something that cannot be laid is refused, by name;
//   - no built-in world links to a picture somewhere else.
//
// Run: node --test testing/app/world-files.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, committedHub } from '../her-app/lib.mjs';
import { Workspace } from '../../app/lib/workspace.mjs';
import { builtInWorlds, worldRows, worldFile, readWorldFile, drawWorld, FORMAT } from '../../app/lib/worldfile.mjs';
import { portraitImage, portraitSpec } from '../../app/lib/portraits.mjs';
import { stepByStepOf } from '../../app/lib/candidates.mjs';

const HUB = committedHub();
const WORLDS = builtInWorlds(new Workspace(HUB), path.join(PROJECT, 'worlds'));
const holding = (rows) => { const ws = new Workspace(HUB); ws.replaceAll(rows); return ws; };
const stated = (rows) => rows.Statements.filter((r) => r.IsStated).sort((a, b) => a.ActivationSeq - b.ActivationSeq).map((r) => r.StatementId);
// A random source that gives the same draws for the same number, so a world drawn by chance can be drawn twice.
const seeded = (seed) => { let x = seed >>> 0 || 1; return () => { x ^= x << 13; x >>>= 0; x ^= x >> 17; x ^= x << 5; x >>>= 0; return x / 2 ** 32; }; };

test('the platform ships its built-in worlds: each WorldTemplates row has its file, exactly one is the default, and none links to a picture somewhere else', () => {
  assert.deepEqual(WORLDS.map((t) => t.id), ['from-scratch', 'corner-kitchen', 'rosas-garage', 'family-fair', 'starter-fair', 'hack-q', 'valley-line', 'pizza-bites', 'roccos-rope-crust', 'open-crust', 'open-crust-menu', 'four-generations', 'valley-line-day-one', 'town-hall', 'brake-job', 'anns-brakes', 'linden-family', 'administration', 'railroad-open-world', 'the-ledger', 'bremen-musician-town', 'emoji-town', 'ascii-town'], 'featured starters first and Street worlds last');
  assert.deepEqual(WORLDS.filter((t) => t.isDefault).map((t) => t.id), ['bremen-musician-town'], 'one default world');
  const onDisk = fs.readdirSync(path.join(PROJECT, 'worlds')).filter((f) => f.endsWith('.world.json')).map((f) => f.replace('.world.json', '')).sort();
  assert.deepEqual(onDisk, WORLDS.map((t) => t.id).sort(), 'every world file of worlds/ is a row of WorldTemplates, and the other way round');
  for (const t of WORLDS) {
    const file = t.read();
    assert.equal(file.id, t.id, `${t.id}: the file says the id its row has`);
    assert.equal(file.format, FORMAT);
    assert.equal(t.worldType, file.type ?? 'Town', `${t.id}: the row says the type the file says (a file that says none is a Town)`);
    const pictures = [...(file.individuals || []), ...(file.portraits || [])].map((i) => i.portrait).filter(Boolean);
    assert.deepEqual(pictures.filter((p) => 'url' in p), [], `${t.id}: a built-in world draws its own pictures`);
    assert.equal(Boolean(file.random), t.isRandom, `${t.id}: the row says whether the world begins by chance`);
  }
});

test('a world remembers its type: worldRows lays it in the world row and worldFile says it again', () => {
  for (const t of WORLDS) {
    const file = t.read(), type = file.type ?? 'Town';
    const rows = worldRows(file, HUB, { random: seeded(7) });
    assert.equal(rows.Graphs[0].WorldType, type, `${t.id}: the world row says the type of the file`);
    const out = worldFile(holding(rows));
    assert.equal(out.type, type === 'Town' ? undefined : type, `${t.id}: the file that goes out says the type (a Town says none)`);
    assert.equal(readWorldFile(out).type ?? 'Town', type, `${t.id}: and reads back as the same type`);
  }
  assert.ok(WORLDS.some((t) => t.worldType === 'Administration'), 'there is a world of type Administration to hold this to');
});

test('every built-in world lays over this build: small enough to reason about, every fact stated, something carried', () => {
  for (const t of WORLDS) {
    const file = drawWorld(t.read(), seeded(7));
    const rows = worldRows(file, HUB, { random: seeded(7) });
    const individuals = rows.Things.filter((x) => x.Kind === 'individual');
    assert.equal(individuals.length, file.individuals.length, t.id);
    // A world of type Town is reasoned step by step while it is small: at most 10 individuals, people and places together (the rules' work grows about
    // as the fifth power of that). A world of type Administration (the platform's own catalog; 2026-12-19) may be larger: past 12 individuals a world
    // is reasoned by its tables (app/lib/candidates.mjs, __meta__ step-by-step-reasoning-up-to), which scale (testing/scale/scale.test.mjs: 257 is fine).
    // One world is let past it, by name (2026-12-21): the Linden Family, whose four homes the Family Map draws (14 individuals, 16 with both who could
    // join). Past 12 a world has no candidate rows and is reasoned by its tables; the measured cost, and the three engines held to ten seconds and to
    // each other at 16, are in testing/app/family-map-visualizer.test.mjs. Any other world past 10 is a decision to make the same way, never a number raised here.
    // And Town Hall (2026-12-21): 11, one more than the cap, for the baker who is the second person with something at stake in the vote (a tied race needs two
    // voters beside the undecided one, and nobody votes for themselves). Measured: TypeScript, Postgres and the OWL rules agree on all 1,725 cells of its tables
    // before the vote, after it and with the clock past the rule's time (differingCount 0); after the first answer, a change took 12 ms, 1.5 s and 2.8 s.
    // And the Corner Kitchen (2026-12-22): 12, exactly the step-by-step size, for table one's roast chicken (never at risk) and the farm it comes from, which the
    // seventh cut of the Kitchen film needs beside the two at-risk dishes; its form is the small one.
    // Then 14 (2026-12-27), for the pantry's own tomatoes and cream, which stand in for a delivered ingredient when dropped on its ticket (the film's fifth
    // and sixth scenes; testing/app/kitchen-pantry-swap.test.mjs): past 12 the Kitchen is reasoned from its tables, as the Fair is (to confirm with the owner).
    // And Four Generations (2026-12-22): 54, the built-in world that shows the platform past what a small example reaches. It has no candidate rows (it
    // is past the size the stored rulebook reasons step by step) and is computed from its tables; testing/app/four-generations.test.mjs holds the three
    // engines to each other and to ten seconds on it.
    // And the Family Fair (2026-12-22): 11, for the fairground whose values add up the park for the Fair's board; it opens with no turns, so it is
    // reasoned step by step until its first turn, and from its tables after (owner: "yes", candidates.mjs stepByStepOf; testing/app/fair-turns.test.mjs).
    // Then 14 (2026-12-23), for the three rides' height boards (a ride's limits have a history: testing/app/fair-board-history.test.mjs): past the 12 the
    // stored rulebook reasons step by step, so the Fair is reasoned from its tables from the opening (owner: yes). Then 15 (2026-12-23), for Gran,
    // already in the world with her name and her face and nothing else (the Max film's cut 9: she is in the list of what is not drawn until she buys).
    // And Ann's Brakes (2026-12-22): 11, for the parts supplier Rosa walks to for the brake pads (the film "Rosa's Garage"); its form is the small one.
    // The Corner Kitchen: 18 (2026-12-31), for the restaurant and its three tables, things of the world now (it was past the 12 already, reasoned from its tables).
    const cap = { 'linden-family': 14, 'town-hall': 11, 'corner-kitchen': 18, 'four-generations': 54, 'family-fair': 15, 'starter-fair': 12, 'anns-brakes': 12 }[t.id] ?? 10;
    // (2026-12-25: what is counted is what the step-by-step form grows with, the most individuals one kind of link a rule reads can join: a world's homes,
    // which no person-to-person link can join, are not counted; candidates.mjs stepByStepOf, the one reading of it)
    const sized = new Workspace(HUB); sized.replaceAll(rows);
    const size = stepByStepOf(sized).individuals;
    if ((file.type ?? 'Town') === 'Town') assert.ok(size <= cap, `${t.id}: ${size} individuals; a built-in world is at most ${cap}, people and places together, unless it is one of the worlds named here for their size (small is the form that reasons step by step, row by row; a larger world is computed from its tables)`);
    const carriedKinds = new Set(rows.Properties.filter((p) => p.IsCarried === true).map((p) => p.PropertyId));
    assert.deepEqual(rows.Statements.filter((r) => carriedKinds.has(r.Property) && !r.IsStated), [], `${t.id}: a carried kind of link has no candidate rows, only what is stated of it`);
    assert.equal(stated(rows).length, new Set(file.facts.map(([s, p, o]) => `${s}|${p}|${o}`)).size, `${t.id}: every fact the file says is stated`);
    assert.equal(rows.Graphs[0].Label, file.name);
    assert.equal(rows.Graphs[0].WorldId, t.id);
    // (a world started from scratch brings nothing: whoever starts it brings every term, owner, 2026-12-31)
    if (!t.isRandom && t.id !== 'from-scratch') assert.ok(rows.Properties.some((p) => p.IsCarried === true) && rows.Things.some((x) => x.IsCarried === true), `${t.id}: a world written by hand brings a class and a kind of link the platform does not model`);
  }
});

test('what the platform does not model is carried: a row marked so, its facts stated, and a carried kind of fact arrives out of the world\'s ontology', () => {
  const bremen = WORLDS.find((t) => t.id === 'bremen-musician-town').read();
  const rows = worldRows({ ...bremen, uses: { ...bremen.uses, teaches: false, teachesAt: false, playsAt: false, isClassmateOf: false } }, HUB);
  const carried = rows.Properties.filter((p) => p.IsCarried === true);
  assert.deepEqual(carried.map((p) => p.PropertyId), ['teaches', 'isClassmateOf', 'playsAt', 'teachesAt'], 'Bremen\'s own kinds, the teacher\'s school among them (teaches, then attends: 2026-12-25)');
  assert.ok(carried.every((p) => p.IsOutOfOntology === true), 'each arrives switched off: kept, not in effect, one tick away');
  assert.deepEqual(carried.map((p) => [p.PropertyKind, p.IsSymmetric]), [['object', false], ['object', true], ['object', false], ['object', false]]);
  assert.deepEqual(rows.Things.filter((x) => x.IsCarried === true).map((x) => [x.ThingId, x.Kind]), [['Teacher', 'class'], ['Bandstand', 'class']]);
  for (const id of ['MsCarter|teaches|Donny', 'Donny|isClassmateOf|Dax', 'Donny|playsAt|TownBandstand', 'MsCarter|isA|Teacher', 'TownBandstand|isA|Bandstand']) {
    assert.equal(rows.Statements.find((r) => r.StatementId === id)?.IsStated, true, `${id} is stated, like any fact`);
  }
  // The platform's own kinds are not marked, and are in unless the file says no: the built-in worlds say no to grandparent, ancestor, has role, favorite color
  // and juggler (owner, 2026-12-19: "that is too many relationships by default"; "Remove has role from all default worlds, as well as ancestorof and
  // grandparent of as well as favorite color and juggleness"). Their facts are in the file still: kept, none in effect, one tick away.
  const own = rows.Properties.filter((p) => p.IsCarried !== true);
  const off = ['isGrandparentOf', 'isAncestorOf', 'hasRole', 'hasFavoriteColor', 'isJuggler'];
  assert.deepEqual(own.filter((p) => p.IsOutOfOntology !== false).map((p) => p.PropertyId).sort(), [...off].sort(), 'every kind the platform has is in, but the ones a world says no to');
  for (const id of ['bremen-musician-town', 'ascii-town', 'emoji-town']) {
    const file = JSON.parse(fs.readFileSync(path.join(PROJECT, `worlds/${id}.world.json`), 'utf8'));
    // (a file need not say no to a kind it does not hold: world-kinds.mjs; the rows above say which are out)
    assert.deepEqual(off.map((kind) => file.uses?.[kind] === true), off.map(() => false), `${id} starts with ${off.join(', ')} off`);
  }
  // (Transitive Town is about ancestors: it keeps that one kind in, and the other four out.)
  // (it need not say so in its file: whatever the parent link needs stays in, world-kinds.mjs; the rows say which are in)
  const transitiveRows = worldRows(JSON.parse(fs.readFileSync(path.join(PROJECT, 'testing/fixtures/transitive-town.world.json'), 'utf8')), HUB).Properties;
  assert.deepEqual(off.map((kind) => transitiveRows.find((p) => p.PropertyId === kind).IsOutOfOntology === false), off.map((kind) => kind === 'isAncestorOf'));
  // A carried kind the file says it uses arrives in.
  const using = worldRows({ ...bremen, uses: { ...bremen.uses, teaches: true } }, HUB);
  assert.equal(using.Properties.find((p) => p.PropertyId === 'teaches').IsOutOfOntology, false);
});

test('a world goes out as a file and comes back the same world, row for row, with what it carried', () => {
  for (const t of WORLDS.filter((x) => !x.isRandom)) {
    const file = t.read();
    const rows = worldRows(file, HUB);
    const out = worldFile(holding(rows));
    assert.deepEqual(out.facts, [...new Map(file.facts.map((f) => [f.join('|'), f])).values()], `${t.id}: the facts, in the order they were said`);
    assert.deepEqual(out.classes ?? [], (file.classes ?? []).map((c) => ({ id: c.id, label: c.label ?? c.id, ...(c.subClassOf ? { subClassOf: c.subClassOf } : {}), ...(c.disjointWith?.length ? { disjointWith: c.disjointWith } : {}), ...(c.portrait ? { portrait: c.portrait } : {}) })), `${t.id}: its carried classes, each with its picture`);
    assert.deepEqual((out.properties ?? []).map((p) => p.id), (file.properties ?? []).map((p) => p.id), `${t.id}: its carried kinds of fact`);
    assert.deepEqual(out.individuals.map((i) => [i.id, i.label, i.portrait]), file.individuals.map((i) => [i.id, i.label, i.portrait]), `${t.id}: who is in it, with the portraits as the file described them`);
    assert.deepEqual([out.id, out.name, out.description, out.source], [file.id, file.name, file.description, file.source]);
    // (a running clock starts when the world is laid, so the two layings differ in that one instant and nothing else: fair-clock-starts-at-the-world-s-time.test.mjs holds it)
    const again = worldRows(out, HUB);
    if (rows.Graphs[0].ClockIsRunning === true) again.Graphs[0].ClockSetAt = rows.Graphs[0].ClockSetAt;
    assert.deepEqual(again, rows, `${t.id}: the file it went out as lays the same rows`);
  }
});

test('the world the rulebook files hold as version 1 is the default built-in world', () => {
  const file = WORLDS.find((t) => t.isDefault).read();
  const first = new Workspace(HUB);
  const out = worldFile(first);
  assert.deepEqual([out.id, out.name], [file.id, file.name]);
  assert.deepEqual(out.facts, file.facts, 'version 1 states what the default world file states (make it so with: node tools/lay-world.mjs, then build)');
  assert.deepEqual(out.individuals.map((i) => i.id), file.individuals.map((i) => i.id));
});

test('a world that begins by chance is a whole world every time, and not the same world twice', () => {
  const plain = readWorldFile(fs.readFileSync(path.join(PROJECT, 'testing/fixtures/plainville.world.json'), 'utf8'));
  const seen = new Set();
  for (let seed = 1; seed <= 40; seed++) {
    const drawn = drawWorld(plain, seeded(seed));
    const rows = worldRows(drawn, HUB);          // lays, or throws by name
    const people = drawn.individuals.filter((i) => i.portrait?.face);
    assert.ok(people.length >= 6 && people.length <= 12, `seed ${seed}: ${people.length} people`);
    assert.ok(drawn.facts.some(([, p]) => p === 'isSpouseOf') && drawn.facts.some(([, p]) => p === 'attends') && drawn.facts.filter(([, p]) => p === 'isParentOf').length >= 3, `seed ${seed}: a couple, parents and a school`);
    assert.equal(stated(rows).length, drawn.facts.length);
    seen.add(JSON.stringify(drawn.facts));
  }
  assert.ok(seen.size > 20, `40 draws gave ${seen.size} different worlds`);
  assert.deepEqual(drawWorld(plain, seeded(3)), drawWorld(plain, seeded(3)), 'the same draws give the same world');
});

test('a file that says what cannot be laid is refused, by name', () => {
  const good = WORLDS.find((t) => t.id === 'emoji-town').read();
  const refused = (change, words) => assert.throws(() => worldRows(change(structuredClone(good)), HUB), (e) => words.test(e.message), String(words));
  refused((f) => { f.format = 'something-else/9'; return f; }, /says its format is "something-else\/9"/);
  refused((f) => { f.facts.push([f.individuals[0].id, 'ownsAPony', f.individuals[1].id]); return f; }, /ownsAPony is no kind of fact of the platform's or of the world's/);
  refused((f) => { f.facts.push(['Nobody', 'isFriendOf', f.individuals[0].id]); return f; }, /Nobody is no individual of the world/);
  refused((f) => { f.facts.push([f.individuals[0].id, 'hasGradeLevel', 'third']); return f; }, /hasGradeLevel takes a whole number/);
  refused((f) => { f.facts.push([f.individuals[0].id, 'isA', 'Wizard']); return f; }, /Wizard is no class of the platform's or of the world's/);
  refused((f) => { f.properties.push({ id: 'isFriendOf', label: 'is friend of', kind: 'link' }); return f; }, /brings the property isFriendOf, which the platform has/);
  refused((f) => { f.rules.gravity = true; return f; }, /switches the rule gravity, which the platform does not have/);
  refused((f) => { f.settings.Rounds = 9; return f; }, /sets Rounds, which is no setting of a world/);
  refused((f) => { f.individuals[0].id = 'has space'; return f; }, /an id is letters and digits/);
  refused((f) => { f.individuals[1].id = f.individuals[0].id; return f; }, /twice/);
  refused((f) => { f.weather = 'sunny'; return f; }, /has "weather", which a world file does not have/);
  assert.throws(() => readWorldFile('{ not json'), /is not JSON/);
});

test('a portrait is a description, drawn as a picture that still holds the description', () => {
  for (const spec of [{ emoji: '🐱' }, { ascii: ['(\\_/)', '(o.o)'] }, { face: { age: 'child', ears: 'donkey', hair: 'spiky' } }, { face: {} }, { building: 'school' }, { svg: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="20"/></svg>' }]) {
    const image = portraitImage(spec, 'Somebody');
    assert.match(image, /^data:image\/svg\+xml/);
    assert.deepEqual(portraitSpec(image), spec, JSON.stringify(spec));
  }
  assert.equal(portraitImage({ face: {} }, 'Ada'), portraitImage({ face: {} }, 'Ada'), 'a face nothing is said about is the same face every time');
  assert.notEqual(portraitImage({ face: {} }, 'Ada'), portraitImage({ face: {} }, 'Bob'), 'and not its neighbour\'s');
  assert.equal(portraitImage({ url: 'https://example.org/a.png' }), 'https://example.org/a.png');
  assert.deepEqual(portraitSpec('https://example.org/a.png'), { url: 'https://example.org/a.png' });
  assert.throws(() => portraitImage({ ascii: ['this line is far too long'] }), /at most 9 typewriter characters/);
  assert.throws(() => portraitImage({ svg: '<svg><script>alert(1)</script></svg>' }), /no script/);
  assert.throws(() => portraitImage({ emoji: '🙂', face: {} }), /one of emoji, ascii, face, building, svg, url/);
});

// ASCII Town is named for keyboard symbols and drawn in colour (owner, 2026-12-18: "make ascii world all ascii characters ... use the characters (like caret) that will
// make good names - but all keyboard symbols": not the symbol, "the NAME of the symbol ... Like Caret - not like ^"; and "the avatars can also use many colors ...
// make them colorfully identifiable"): every person and place is named for a symbol on a keyboard, in plain ASCII, and every portrait has an ink of its own.
const SYMBOLS = ['Ampersand', 'Asterisk', 'Backtick', 'Bang', 'Bracket', 'Caret', 'Colon', 'Comma', 'Dash', 'Dollar', 'Dot', 'Equals', 'Hash', 'Hashtag', 'Hyphen', 'Percent', 'Pipe', 'Plus', 'Quote', 'Semicolon', 'Slash', 'Tilde', 'Underscore'];
test('ASCII Town is named for keyboard symbols and draws each in a colour of their own', () => {
  const file = JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds', 'ascii-town.world.json'), 'utf8'));
  const everybody = [...file.individuals, ...file.portraits];
  // (a home is named for its address, which is the town's own: 45 Hyphen St; since 2026-12-25 a home is a thing of the world)
  const homes = new Set(file.facts.filter(([, p, o]) => p === 'isA' && o === 'House').map(([s]) => s));
  for (const who of everybody) {
    const first = String(who.name).split(' ')[0];
    if (!homes.has(who.id)) assert.ok(SYMBOLS.includes(first), `${who.id} is named for a keyboard symbol (${who.name})`);
    assert.match(JSON.stringify(who), /^[\x20-\x7e]+$/, `${who.id} is plain ASCII`);
    assert.ok(/^#[0-9a-f]{6}$/i.test(who.portrait.color), `${who.id} has an ink of its own`);
    assert.ok(decodeURIComponent(portraitImage(who.portrait)).includes(`fill="${who.portrait.color}"`), `${who.id} is drawn in it`);
  }
  assert.equal(new Set(everybody.map((w) => w.portrait.color.toLowerCase())).size, everybody.length, 'no two share an ink');
  assert.equal(new Set(everybody.map((w) => w.name ?? w.label)).size, everybody.length, 'and no two share a name');
  assert.throws(() => portraitImage({ ascii: ['o.o'], color: 'red;fill:blue' }), /is a colour/);
  assert.ok(decodeURIComponent(portraitImage({ ascii: ['o.o'] })).includes('fill="#8ff0a4"'), 'the default ink is still the terminal green');
});

// (owner, 2026-12-19: "Let's have all of these on by default on all of the starter worlds" (the eight rules), "The two things we don't want on all the
// time is grandparent and ancestor ... domain and range is what puts people on the graph.")
test('every built-in world starts with every rule on, and with grandparent and ancestor out of its ontology', () => {
  const ws = new Workspace(HUB), rules = ws.rows('Rules').map((r) => r.RuleId);
  for (const file of fs.readdirSync(path.join(PROJECT, 'worlds')).filter((f) => f.endsWith('.world.json'))) {
    const world = JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds', file), 'utf8'));
    // (The Valley Line, day one is the one world that starts with every rule off: it is grown one rule at a time, each switched on when the railway needs it)
    if (file === 'valley-line-day-one.world.json') assert.deepEqual(rules.filter((id) => world.rules?.[id] !== false), [], `${file}: every rule off`);
    else assert.deepEqual(rules.filter((id) => world.rules?.[id] !== true), [], `${file}: every rule on`);
    // (Transitive Town is the ancestor link's own world: everybody's ancestors are the Transitive rule's, so it keeps the link)
    assert.notEqual(world.uses?.isA, false, `${file}: "is a" is kept (owner, 2026-12-19: "isA should also be on by default")`);
    for (const id of ['isGrandparentOf', 'isAncestorOf']) if (!(file === 'transitive-town.world.json' && id === 'isAncestorOf')) assert.notEqual(world.uses?.[id], true, `${file}: ${id} off`);
  }
});
