// The world as ordinary tables (world-tables/) is WRITTEN from the stored rulebook by the platform, formulas included, and
// says what the stored rulebook says.
//
// Owner, 2026-12-17: "The idea that rules are tracked twice is the opposite of what we are going for", and the mapping
// between the forms is to be platform tooling, with no cheating. A rule is a row of the stored rulebook
// (effortless-rulebook/effortless-rulebook.json: an axiom, a rule's switch). `ontology-to-rulebook -p reasoning=true`
// (the catalog tool; its runtime is app/platform) writes that rulebook as Individuals, a table for each property, and
// formulas that conclude what the axioms state. This file holds that nothing in between adds or loses anything:
//
// - world-tables/ is what the platform writes from the committed stored rulebook, to the byte of its rows and fields;
// - on the committed world, with the rules as stored and with each rule switched off in turn, the tables' own engine
//   concludes the facts the stored rulebook's engine concludes (two computations that share no formula: statements
//   and rule applications in rounds on one side, a table for each property and a closure on the other), and counts
//   the same stated facts and conclusions;
// - an OWL 2 RL reasoner that knows nothing of rulebooks (owlrl) concludes the same, and the tables written back as
//   OWL are the ontology the stored rulebook is;
// - the classes the stored rulebook DEFINES (its ClassDefinitions rows: a big school, somebody at one, an empty
//   building) are, in the tables, what HermiT concludes from the same definitions written as OWL, at every setting of
//   "a big school has at least N students" (the closed-world one is held to what it says);
// - the same on every built-in world (worlds/*.world.json), each laid over this build: for those the tables' TypeScript is
//   made by the catalog's rulebook-to-typescript, so that test needs the `effortless` command and the network.
//
// The facts of the tables are read through their ERBFactSources rows (which table and field hold each kind of fact):
// no table of the tables is named here.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { PROJECT, committed, committedHub, seeded } from '../her-app/lib.mjs';
import { Workspace } from '../../app/lib/workspace.mjs';
import { createEngines, ensurePythonPackages, pythonEnv } from '../../app/lib/engines.mjs';
import { drawWorld, readWorldFile, worldRows } from '../../app/lib/worldfile.mjs';
import { stepByStepOf } from '../../app/lib/candidates.mjs';

const TABLES = 'world-tables/effortless-rulebook.rulebook.json';
const PLATFORM = path.join(PROJECT, 'testing', 'tables', 'platform_calls.py');
const HUB = committedHub();
const ws = new Workspace(HUB);
const hubEngine = createEngines({ ws, projectDir: PROJECT, databaseUrl: null }).get('typescript');

// A folder of this run inside the project (the CLI looks for the project above it), removed when the run ends.
const scratch = path.join(PROJECT, '.run', `tables-test-${process.pid}`);
process.on('exit', () => fs.rmSync(scratch, { recursive: true, force: true }));
const folder = (name) => { const dir = path.join(scratch, name); fs.mkdirSync(dir, { recursive: true }); return dir; };

const python = async (...args) => {
  await ensurePythonPackages();
  return execFileSync('python3', [PLATFORM, ...args], { env: pythonEnv(), encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
};

// The stored rulebook's own answer for a whole version's rows: the document with every computed value (the platform
// reads which facts are in effect from it), the facts that hold, and its counts.
async function stored(rows) {
  const computed = await hubEngine.evaluateRows(rows);
  const doc = JSON.parse(ws.hub.text);
  for (const name of Object.keys(doc)) if (computed[name] && Array.isArray(doc[name]?.schema)) doc[name].data = computed[name];
  const links = new Set(), classes = new Set();
  for (const s of computed.Statements) {
    if (s.Holds !== true) continue;
    if (s.Property === 'isA') classes.add(`${s.ObjectThing}|${s.Subject}`);
    else if (s.ObjectThing) links.add(`${s.Property}|${s.Subject}|${s.ObjectThing}`);
  }
  const world = computed.Graphs[0];
  return { doc, links, classes, stated: Number(world.CountOfStatedFacts), conclusions: Number(world.CountOfConclusions) };
}

// The tables the platform writes from a stored rulebook's document, as a rulebook.
async function tablesOf(doc, name) {
  const dir = folder(name);
  const from = path.join(dir, 'stored.json'), to = path.join(dir, 'tables.json');
  fs.writeFileSync(from, JSON.stringify(doc));
  await python('tables', from, to);
  return { from, to, model: JSON.parse(fs.readFileSync(to, 'utf8')) };
}

// What a tables rulebook's own engine says: the facts through ERBFactSources, and the counts of its one Reasoning row.
function tablesSay(sdk, model) {
  const data = Object.fromEntries(Object.entries(model).filter(([, t]) => t && Array.isArray(t.schema)).map(([name, t]) => {
    const kept = t.schema.filter((f) => f.type === 'raw' || f.type === 'relationship').map((f) => f.name);
    return [name, t.data.map((r) => Object.fromEntries(kept.map((f) => [f, r[f] ?? null])))];
  }));
  const answer = sdk.evaluate(data);
  const links = new Set(), classes = new Set();
  for (const s of model.ERBFactSources.data) for (const row of answer[s.TableName]) {
    if (row[s.HoldsField] !== true) continue;
    if (s.Kind === 'class') classes.add(`${s.Term}|${row[s.SubjectField]}`); else links.add(`${s.Term}|${row[s.SubjectField]}|${row[s.ObjectField]}`);
  }
  // Each derived value the tables compute (a value property worked out by a formula: an ERBFields row with a ValueFormula), by property and individual.
  const derived = new Map();
  for (const f of model.ERBFields.data.filter((x) => x.ERBTable === 'Individuals' && x.OntologyRole === 'property' && x.ValueFormula)) {
    derived.set(f.OntologyLabel, new Map(answer.Individuals.map((r) => [r.IndividualId, r[f.FieldName]])));
  }
  const world = answer.Reasoning[0];
  return { links, classes, derived, stated: Number(world.CountOfStatedFacts), conclusions: Number(world.CountOfConclusions) };
}

const differ = (a, b, what) => [...[...a].filter((x) => !b.has(x)).map((x) => `only the tables: ${what} ${x}`), ...[...b].filter((x) => !a.has(x)).map((x) => `only the stored rulebook: ${what} ${x}`)];
function same(tables, hub, where, defs = DEFINED) {
  // The stored rulebook holds facts of every kind; the tables' fact sources are the links and the classes. Of a class
  // the stored rulebook defines, its own engine concludes nothing (the tables do: held to HermiT below).
  const rest = withoutDefined(tables, defs), defined = tables.classes.size - rest.classes.size;
  const problems = [...differ(rest.links, hub.links, 'link'), ...differ(rest.classes, hub.classes, 'class')];
  assert.deepEqual(problems, [], `${where}: ${problems.slice(0, 12).join('; ')}`);
  // (and a derived value an individual has is one of its conclusions in the tables, which the stored rulebook's own engine does not compute)
  const worked = [...tables.derived.values()].reduce((n, by) => n + [...by.values()].filter((v) => v !== null && v !== undefined && v !== '').length, 0);
  assert.equal(tables.conclusions - defined - worked, hub.conclusions, `${where}: the conclusions counted (${defined} of the tables' are members of defined classes, ${worked} are derived values)`);
}

// A kind of link a world brings (Properties.IsCarried) has no candidate rows in the stored rulebook, so its own engine concludes nothing for it, while
// the tables, where every property is a table like any other, apply its axioms (CLAUDE.md: "A carried kind of link gets its rules in the tables ...
// where the two differ, the tables are right"; A Brake Job's comes before is transitive over leads to). So the links of a carried kind are held to
// the reasoner, every rule on; every other link and class, and the count of conclusions less the carried ones, to the stored rulebook's engine.
// The one place the platform and an OWL reasoner part ways (CLAUDE.md, "No rule concludes that a thing is linked to itself"): the reasoner also
// concludes what follows from a self link. Of a chain P = A then B, a reasoner's "x P y" where x A y holds can follow from "y B y" (a station can
// reach itself along a track there and back, so a train can get to the station it is at: The Valley Line), and where x B y holds, from "x A x".
// Those are named and set aside here, never compared, the way the self links themselves are.
function throughSelfLinks(reasonerLinks, tablesLinks, chains) {
  const holds = (p, a, b) => tablesLinks.has(`${p}|${a}|${b}`);
  return new Set([...reasonerLinks].filter((l) => {
    const [p, a, b] = l.split('|');
    return chains.some((c) => c.Property === p && (holds(c.First, a, b) || holds(c.Second, a, b)));
  }));
}

// A chain FROM a class the world defines (where people live with no home stated: lives at their spouse's home, from Has no home stated) holds only from a
// member of that class, which the stored rulebook's own engine does not work out (it concludes nothing of a defined class), so the step-by-step form holds
// no candidates for it (candidates.mjs). Its links, and the links of every broader kind they make true, are the tables' alone for a member of the class:
// for anybody else every link is compared as before (a stated home and what follows from it).
function fromAClassOnly(tables, axioms) {
  const from = axioms.filter((a) => a.Kind === 'chain' && !blank(a.From));
  const kinds = new Set(from.map((a) => a.Property));
  for (let grew = true; grew;) { grew = false; for (const a of axioms) if (a.Kind === 'subproperty' && kinds.has(a.Property) && !kinds.has(a.First)) { kinds.add(a.First); grew = true; } }
  const members = new Set([...tables.classes].filter((c) => from.some((a) => c.startsWith(`${a.From}|`))).map((c) => c.split('|')[1]));
  return (l) => { const [p, s] = l.split('|'); return kinds.has(p) && members.has(s); };
}

// A class that follows from a carried kind's link is the tables' alone too, where the stored rulebook's engine has no link to read it off: the Starter Fair's
// fairground has the customer Gran, so Gran is a customer of it (the inverse, a carried kind's conclusion), and whoever is a customer is a Person (its
// domain). Gran says nothing else of herself. Such a membership is held to the reasoner with the carried links (2026-12-31; red since the Starter Fair's
// fairground got its customers, 2026-12-29).
function ofACarriedLink(tables, hub, properties) {
  const carriedKinds = properties.filter((p) => p.IsCarried === true);
  const linked = (p, at) => [...tables.links].filter((l) => l.startsWith(`${p}|`)).map((l) => l.split('|')[at]);
  const made = new Set(carriedKinds.flatMap((p) => [
    ...(p.DomainClass ? linked(p.PropertyId, 1).map((x) => `${p.DomainClass}|${x}`) : []),
    ...(p.RangeClass ? linked(p.PropertyId, 2).map((x) => `${p.RangeClass}|${x}`) : []),
  ]));
  return new Set([...tables.classes].filter((c) => made.has(c) && !hub.classes.has(c)));
}

function sameExceptCarried(tables, hub, where, defs, carried, reasoner, chains = [], axioms = [], properties = []) {
  const fromClass = fromAClassOnly(tables, axioms);
  const isCarried = (l) => carried.has(l.split('|')[0]) || fromClass(l);
  const keep = (set, want) => new Set([...set].filter((l) => isCarried(l) === want));
  const extra = keep(tables.links, true).size - keep(hub.links, true).size;
  const theirClasses = ofACarriedLink(tables, hub, properties);
  same({ ...tables, links: keep(tables.links, false), classes: new Set([...tables.classes].filter((c) => !theirClasses.has(c))), conclusions: tables.conclusions - extra - theirClasses.size }, { ...hub, links: keep(hub.links, false) }, where, defs);
  if (!reasoner) return;
  assert.deepEqual([...theirClasses].filter((c) => !reasoner.classes.has(c)), [], `${where}: a class a carried kind's link makes somebody a member of, against the reasoner`);
  // (a carried kind's links are held to the reasoner; a chain from a defined class is not, since OWL cannot work out who is in that class)
  const ofCarried = (set) => new Set([...set].filter((l) => carried.has(l.split('|')[0])));
  const fromSelf = throughSelfLinks(ofCarried(reasoner.links), tables.links, chains);
  const theirs = new Set([...ofCarried(reasoner.links)].filter((l) => tables.links.has(l) || !fromSelf.has(l)));
  assert.deepEqual(differ(ofCarried(tables.links), theirs, 'link').map((d) => d.replace('the stored rulebook', 'the reasoner')), [], `${where}: a carried kind's links against the reasoner (${fromSelf.size} that follow from a self link set aside)`);
}

const committedSdk = () => import(pathToFileURL(path.join(PROJECT, 'world-tables', 'effortless-typescript', 'dist', 'erb_sdk.js')).href);

// The classes the stored rulebook DEFINES: its ClassDefinitions rows.
const DEFINED = Object.fromEntries(ws.rows('ClassDefinitions').map((d) => [d.ClassDefinitionId, d]));
const CLOSED = Object.values(DEFINED).filter((d) => d.IsClosedWorld === true).map((d) => d.ClassDefinitionId);
// (A world may define classes of its own, and define one of the platform's again: ASCII Town's Empty building is a building no student attends AND
// nobody works at. So each of these takes the definitions of the world in hand; unsaid, the committed rulebook's.)
const definitionsOf = (rows) => Object.fromEntries(rows.ClassDefinitions.map((d) => [d.ClassDefinitionId, d]));
const listOf = (text) => String(text ?? '').split(',').map((part) => part.trim()).filter(Boolean);
const blank = (v) => v === null || v === undefined || v === '';
const definedBy = (classes, defs = DEFINED) => Object.fromEntries(Object.keys(defs).map((name) => [name, new Set([...classes].filter((c) => c.startsWith(`${name}|`)).map((c) => c.slice(name.length + 1)))]));
const withSize = (rows, size) => ({ ...rows, Graphs: rows.Graphs.map((g) => ({ ...g, BigSchoolMinSize: size })) });
// The stored rulebook's own engine concludes nothing of a defined class: what it and the tables must share is everything else.
const withoutDefined = (said, defs = DEFINED) => ({ ...said, classes: new Set([...said.classes].filter((c) => !(c.split('|')[0] in defs))) });
const withRules = (rows, change) => ({ ...rows, Rules: rows.Rules.map((r) => ({ ...r, IsEnabled: change(r) })) });

// Which definitions are left out of the OWL, stated once. A definition is no OWL when it:
// - counts over the facts in hand (MaxCount, only with IsClosedWorld: Empty building, a building nobody attends; No start time, nobody said when they
//   started): absence concludes nothing in an open world;
// - compares two values (CompareValue, CompareOp, CompareToValue across OnProperty: Family Fair's Too short to ride): OWL cannot compare two
//   individuals' values;
// - says the classes a member is NOT of over the facts in hand (NotIn with IsClosedWorld, a closed-world complement: Family Fair's On the ride): OWL
//   concludes no absence. (NotIn WITHOUT IsClosedWorld is OWL's own complement, proven and never assumed: it is written, like a union (UnionOf) and
//   "every value is of the class" (AllValuesFrom).)
// - reads a derived value (OnProperty a value worked out by a formula, the stored rulebook's Properties.ValueFormula: Still riding, Finished the
//   ride): a reasoner computes no derived value, so it would conclude no member;
// - names, as the value of a link (HasValue of a property between individuals), an individual the world does not have (it left, or has not joined:
//   a real Italian pizza in a world with no Italy): nobody can be one, and the file has no such individual to name;
// - or reads (IntersectionOf, UnionOf, OnClass, SomeValuesFrom, AllValuesFrom, NotIn) a definition that is left out, at any depth (a busy ride is one at least two are on
//   the ride: OnClass ReadyToRide).
function leftOutOfOwl(defs, properties, individuals) {
  const derived = new Set(properties.filter((p) => !blank(p.ValueFormula)).map((p) => p.PropertyId));
  const links = new Set(properties.filter((p) => p.PropertyKind === 'object').map((p) => p.PropertyId)), here = new Set(individuals);
  const noSuchValue = (d) => !blank(d.HasValue) && links.has(d.OnProperty) && !here.has(d.HasValue);
  const reads = (d) => [...listOf(d.IntersectionOf), ...listOf(d.UnionOf), ...listOf(d.NotIn), d.OnClass, d.SomeValuesFrom, d.AllValuesFrom].filter((c) => !blank(c));
  const out = new Set(Object.keys(defs).filter((n) => { const d = defs[n]; return !blank(d.MaxCount) || !blank(d.CompareOp) || (listOf(d.NotIn).length > 0 && d.IsClosedWorld === true) || derived.has(d.OnProperty) || noSuchValue(d); }));
  for (let grew = true; grew;) {
    grew = false;
    for (const n of Object.keys(defs)) if (!out.has(n) && reads(defs[n]).some((c) => out.has(c))) { out.add(n); grew = true; }
  }
  return out;
}

// What the definitions say, worked out here from what holds, independently of the tables' formulas: the one evaluator of the definition language.
// Its inputs are what holds without any definition: the plain classes and the links (the stored rulebook's own engine: it concludes nothing of a
// defined class; for a world past the step-by-step size, the reasoner's), the stated values that hold (the stored rulebook's Statements), the settings
// (its one world row), and a derived value's value from the tables' own engine, the only one that computes one (the stored rulebook's holds no formula
// for it: the platform writes it as the tables' formulas; the value itself is held elsewhere: every engine alike, testing/app/world-clock.test.mjs and
// tables-engines.test.mjs; against a direct computation on random worlds, rulebook-to-ontology's tests/test_reasoning.py).
// A member of a defined class is an individual that is:
//   of every class of IntersectionOf, of at least one of UnionOf, and of none of NotIn (each a plain class as it holds, or a defined class read by this
//   evaluator again);
//   and, with OnProperty a property that holds VALUES: has a value said equal to HasValue (a blank is no value: "false" needs false said), or, with
//     MaxCount (closed world), has at most that many values said;
//   and, with OnProperty a LINK (OnInverse: read from the other end): has links that hold to others that are of SomeValuesFrom or OnClass, are
//     HasValue, and (CompareOp) whose CompareToValue its own CompareValue stands in CompareOp to (both said numbers: an unknown height is not too
//     short); of those, at least MinCount (or the setting MinCountFrom names, or one), or, with MaxCount (closed world), at most MaxCount.
// A definition that says "every value is of the class" (AllValuesFrom, concluded where the property is closed of the individual) or what a member is
// PROVEN not to be (NotIn without IsClosedWorld) is OWL's own, and is not worked out here: its members are the reasoner's (facts.hermit: the tables were
// held to that answer class for class before this is asked), read here only where a definition left out of the OWL reads it.
function definitionsSay(defs, facts) {
  const kinds = new Map(facts.properties.map((p) => [p.PropertyId, p]));
  const derived = facts.derived ?? new Map();
  const stated = new Map();
  for (const st of facts.statements) if (st.Holds === true && !blank(st.ObjectValue)) {
    const key = `${st.Subject}|${st.Property}`;
    stated.set(key, [...(stated.get(key) ?? []), st.ObjectValue]);
  }
  const valuesOf = (x, p) => (derived.has(p) ? [derived.get(p).get(x)].filter((v) => !blank(v)) : stated.get(`${x}|${p}`) ?? []);
  const same = (v, wanted) => String(v).toLowerCase() === String(wanted).toLowerCase() || (Number.isFinite(Number(v)) && Number.isFinite(Number(wanted)) && Number(v) === Number(wanted));
  const setting = (source) => { const [table, field] = String(source).split('.'); const v = facts.doc[table]?.data?.[0]?.[field]; assert.ok(!blank(v), `the setting ${source} holds no number`); return Number(v); };
  const ops = { '<': (a, b) => a < b, '<=': (a, b) => a <= b, '>': (a, b) => a > b, '>=': (a, b) => a >= b };
  const linksOf = new Map();
  for (const l of facts.links) { const [p, a, b] = l.split('|'); linksOf.set(p, [...(linksOf.get(p) ?? []), [a, b]]); }
  const memo = new Map(), working = new Set();
  const member = (c, x) => (c in defs ? of(c).has(x) : facts.classes.has(`${c}|${x}`));
  const of = (name) => {
    if (memo.has(name)) return memo.get(name);
    assert.ok(!working.has(name), `${name} is defined over itself`);
    const d = defs[name], on = d.OnProperty;
    if (!blank(d.AllValuesFrom) || (listOf(d.NotIn).length && d.IsClosedWorld !== true)) {
      assert.ok(facts.hermit && name in facts.hermit, `${name} says "only", or an open world's "not": its members are the reasoner's, which was not asked about it`);
      memo.set(name, new Set(facts.hermit[name]));
      return memo.get(name);
    }
    working.add(name);
    const closed = !blank(d.MaxCount);
    if (closed) assert.equal(d.IsClosedWorld, true, `${name} counts at most, and is not said to be closed-world`);
    const isMember = (x) => {
      if (!listOf(d.IntersectionOf).every((c) => member(c, x)) || listOf(d.NotIn).some((c) => member(c, x))) return false;
      if (listOf(d.UnionOf).length && !listOf(d.UnionOf).some((c) => member(c, x))) return false;
      if (blank(on)) return true;
      assert.ok(kinds.has(on), `${name} names the property ${on}, which the stored rulebook does not have`);
      if (kinds.get(on).PropertyKind !== 'object') {
        const values = valuesOf(x, on);
        if (!blank(d.HasValue)) return values.some((v) => same(v, d.HasValue));
        assert.ok(closed, `${name} asks of the values of ${on} neither a value nor how many are said`);
        return values.length <= Number(d.MaxCount);
      }
      const filler = d.SomeValuesFrom || d.OnClass;
      const op = blank(d.CompareOp) ? null : ops[d.CompareOp];
      assert.ok(blank(d.CompareOp) || op, `${name}: CompareOp ${d.CompareOp}`);
      const n = (linksOf.get(on) ?? []).map(([a, b]) => (d.OnInverse === true ? [b, a] : [a, b])).filter(([me, y]) => me === x
        && (blank(filler) || member(filler, y))
        && (blank(d.HasValue) || y === d.HasValue)
        && (!op || (() => { const mine = Number(valuesOf(x, d.CompareValue)[0] ?? NaN), theirs = Number(valuesOf(y, d.CompareToValue)[0] ?? NaN); return Number.isFinite(mine) && Number.isFinite(theirs) && op(mine, theirs); })())).length;
      if (closed) return n <= Number(d.MaxCount);
      return n >= (!blank(d.MinCountFrom) ? setting(d.MinCountFrom) : !blank(d.MinCount) ? Number(d.MinCount) : 1);
    };
    const members = new Set(facts.individuals.filter(isMember));
    working.delete(name);
    memo.set(name, members);
    return members;
  };
  return of;
}

test('world-tables/ is what the platform writes from the committed stored rulebook', async () => {
  const { model } = await tablesOf(JSON.parse(fs.readFileSync(HUB, 'utf8')), 'committed');
  assert.deepEqual(model, JSON.parse(fs.readFileSync(committed(TABLES), 'utf8')),
    'world-tables/effortless-rulebook.rulebook.json is not what ontology-to-rulebook writes from the committed rulebook: run the build step worldtables (effortless build in world-tables/)');
});

// The committed world is held as every built-in world is: a kind of link it carries (Bremen's teaches, is classmate of, plays at, teaches at, in its
// ontology since 2026-12-27) has no candidate rows, so only the tables conclude it (Ms Carter teaches at the school her pupils attend; the classmates
// mirrored). Those links are held to the reasoner, every rule on, by the test after this one; every other link and class here to the stored rulebook.
test('the committed world: the tables conclude what the stored rulebook concludes, with the rules as stored and with each switched off', async () => {
  const sdk = await committedSdk();
  const states = [['the rules as stored', ws.data], ['every rule on', withRules(ws.data, () => true)],
    ...ws.rows('Rules').map((rule) => [`${rule.RuleId} off`, withRules(ws.data, (r) => r.RuleId !== rule.RuleId)])];
  const carried = new Set(ws.rows('Properties').filter((p) => p.IsCarried === true).map((p) => p.PropertyId));
  let held = 0;
  for (const [where, rows] of states) {
    const hub = await stored(rows);
    const { model } = await tablesOf(hub.doc, 'committed-switched');
    const tables = tablesSay(sdk, model);
    sameExceptCarried(tables, hub, where, DEFINED, carried, null, [], rows.PropertyAxioms);
    assert.equal(tables.stated, hub.stated, `${where}: the stated facts counted`);
    held += hub.links.size + hub.classes.size;
  }
  assert.ok(held > 200, `only ${held} facts were held over ${states.length} states: the test proves too little`);
});

// The OWL an ontologist opens says neither switch: which rules are on, nor which kinds of fact are in the ontology (reasoning.py: "The OWL between the two
// says neither"). So a reasoner is held to the tables with every rule on and every kind of the platform's own in, as the file reads. (The built-in worlds start
// with five kinds out, 2026-12-19; what the page asks HermiT about, the file for one state of the switches, leaves a kind that is out, out: owl-reasoner.test.mjs.)
const withKinds = (rows) => ({ ...rows, Properties: rows.Properties.map((p) => (p.IsCarried === true ? p : { ...p, IsOutOfOntology: false })) });
test('the committed world: a reasoner that knows nothing of rulebooks concludes the same, and the tables give the same ontology back', async () => {
  const hub = await stored(withKinds(withRules(ws.data, () => true)));
  const { from, to, model } = await tablesOf(hub.doc, 'committed-reasoner');
  const tables = tablesSay(await committedSdk(), model);
  const reasoner = JSON.parse(await python('reasoner', from, to));
  assert.ok(reasoner.sameOntology, `the tables, written back as OWL, are not the stored rulebook's ontology: ${reasoner.differences.join('; ')}`);
  assert.ok(reasoner.triples > 100, `the ontology compared has ${reasoner.triples} triples`);
  // The classes the stored rulebook defines are rows of the tables too, and the tables' file says them (a closed-world one is never OWL).
  const inOwl = ws.data.ClassDefinitions.filter((d) => d.IsClosedWorld !== true).map((d) => d.ClassDefinitionId).sort();
  assert.ok(inOwl.length > 0, 'the committed rulebook defines classes');
  assert.deepEqual(reasoner.defined, inOwl, 'the tables, written back as OWL, say the definitions');
  assert.deepEqual(model.ClassDefinitions.data.map((d) => d.ClassDefinitionId).sort(), ws.data.ClassDefinitions.map((d) => d.ClassDefinitionId).sort(), 'and hold every definition as a row');
  // No rule here concludes that a thing is linked to itself; OWL does (docs/ontologists.md), so such links are the reasoner's alone.
  const links = new Set(reasoner.links.filter(([, s, o]) => s !== o).map((l) => l.join('|')));
  assert.deepEqual(differ(tables.links, links, 'link').map((d) => d.replace('the stored rulebook', 'the reasoner')), []);
  assert.deepEqual(differ(withoutDefined(tables).classes, new Set(reasoner.classes.map((c) => c.join('|'))), 'class').map((d) => d.replace('the stored rulebook', 'the reasoner')), []);
});

// The classes the stored rulebook defines, held to a reasoner that knows nothing of rulebooks. The rulebook is written as OWL with its
// definitions (the tool's to_owl `definitions`: the number a definition takes from the world's setting is pinned at its value, and the
// individuals are declared distinct, because a least number counts them) and HermiT says who is of each class; the tables say the same.
// A definition the OWL leaves out (leftOutOfOwl: a closed-world count, a comparison, a closed-world complement, a derived value, or one that reads
// any of those) is held to what it says instead, by the evaluator above (definitionsSay), over what holds: `holding` (links, classes, the stored
// rulebook's document) and the tables' derived values (`all.derived`).
// (Until 2026-12-18 the answer key was the model written by hand, whose OWL said the definitions; they are the stored rulebook's rows now.)
// Gives how many members the tables found, or null when HermiT cannot be asked here (the reason is the skip's).
// The built-in worlds whose ontology HermiT says is outside OWL 2 DL ("Use of non-simple property in an axiom"): in The Valley Line, day one, "is cut off
// from" is disjoint with "can reach", which is transitive, and OWL 2 DL allows a disjoint pair only of simple properties (The Valley Line itself has no such
// pair and is inside). OWL 2 RL, which the engines and owlrl run, has no such limit, so such a world's links and classes are still held to a reasoner.
const OUTSIDE_OWL_2_DL = ['valley-line-day-one'];
async function definedAsHermitSays(t, tables, holding, from, where, { alsoWithoutDistinct = false, defs = DEFINED, all = { derived: new Map() }, outsideDlIsAnAnswer = false } = {}) {
  const hermit = JSON.parse(await python('defined', from, ...(alsoWithoutDistinct ? ['--also-without-distinct'] : [])));
  // (a world whose OWL is outside OWL 2 DL is one HermiT refuses to answer completely: where the caller holds a list of such worlds that is an answer,
  // { refused }, never a reason to stop asking about the worlds after it)
  if (!hermit.ran && outsideDlIsAnAnswer && /outside OWL 2 DL/.test(hermit.reason)) return { refused: hermit.reason };
  if (!hermit.ran) { t.skip(`HermiT could not be asked: ${hermit.reason}`); return null; }
  const properties = holding.doc.Properties.data;
  const leftOut = leftOutOfOwl(defs, properties, holding.doc.Things.data.filter((thing) => thing.Kind === 'individual').map((thing) => thing.ThingId));
  assert.deepEqual(hermit.leftOut.map((line) => line.split(':')[0]).sort(), [...leftOut].sort(), `${where}: what is left out of the OWL`);
  let members = 0;
  for (const name of Object.keys(defs).filter((n) => !leftOut.has(n))) {
    assert.deepEqual([...tables[name]].sort(), hermit.classes[name], `${where}: ${name}, the tables against HermiT`);
    members += tables[name].size;
  }
  const says = definitionsSay(defs, {
    links: holding.links, classes: holding.classes, doc: holding.doc, properties, statements: holding.doc.Statements.data, derived: all.derived,
    individuals: holding.doc.Things.data.filter((thing) => thing.Kind === 'individual').map((thing) => thing.ThingId),
    hermit: hermit.classes,
  });
  for (const name of leftOut) assert.deepEqual([...tables[name]].sort(), [...says(name)].sort(), `${where}: ${name} is what its definition says of the facts in hand`);
  return { members, hermit, leftOut: [...leftOut].reduce((n, name) => n + tables[name].size, 0) };
}

test('the committed world: the classes the stored rulebook defines are what HermiT concludes from them, whatever the setting says', { timeout: 15 * 60 * 1000 }, async (t) => {
  const sdk = await committedSdk();
  assert.deepEqual(CLOSED, ['EmptyBuilding', 'HasNoHomeStated', 'NotAParent', 'ChildAtHome'], 'the closed-world definitions: a building nobody attends, and where people live with no home stated (2026-12-25)');
  let members = 0;
  for (const size of [1, 2, 3, 5]) {
    const hub = await stored(withSize(withRules(ws.data, () => true), size));
    const { from, model } = await tablesOf(hub.doc, 'committed-defined');
    const all = tablesSay(sdk, model);
    const held = await definedAsHermitSays(t, definedBy(all.classes), hub, from, `when a big school has at least ${size} students`, { alsoWithoutDistinct: size === 2, all });
    if (!held) return;
    members += held.members;
    if (size === 2) {
      assert.equal(held.hermit.distinct, true, 'a least number above one counts the individuals: they are declared distinct');
      assert.ok(held.hermit.classes.BigSchool.length > 0, 'two students make a big school in this world');
      assert.deepEqual(held.hermit.withoutDistinct.BigSchool, [], 'names not declared distinct are not two things to a reasoner: no big school');
    }
  }
  assert.ok(members > 0, 'no setting made anybody a member of a defined class: the test proves nothing');
});

test('every built-in world: its tables, written and compiled for it, conclude what the stored rulebook concludes of it', { timeout: 20 * 60 * 1000 }, async (t) => {
  const tsc = path.join(PROJECT, 'effortless-typescript', 'node_modules', '.bin', 'tsc');
  assert.ok(fs.existsSync(tsc), `${tsc} is not there: start the app once (it installs the generated TypeScript's compiler), or npm install in effortless-typescript/`);
  const worlds = fs.readdirSync(path.join(PROJECT, 'worlds')).filter((f) => f.endsWith('.world.json')).sort();
  assert.ok(worlds.length >= 5, `worlds/ holds ${worlds.length} world files`);
  let leftOutMembers = 0;
  const outsideDl = [];
  for (const name of worlds) {
    const id = name.replace('.world.json', '');
    const file = drawWorld(readWorldFile(JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds', name), 'utf8'))), seeded(7).random);
    const rows = worldRows(file, HUB, { random: seeded(7).random });
    const everyRule = await stored(withRules(rows, () => true));
    const { from, to, model } = await tablesOf(everyRule.doc, id);
    // The tables' engine for this world's ontology: the catalog's rulebook-to-typescript, compiled here.
    const dir = path.dirname(to);
    execFileSync('effortless', ['rulebook-to-typescript', '-i', 'tables.json'], { cwd: dir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 5 * 60 * 1000 });
    fs.symlinkSync(path.join(PROJECT, 'effortless-typescript', 'node_modules'), path.join(dir, 'node_modules'));
    execFileSync(tsc, ['-p', '.'], { cwd: dir, encoding: 'utf8' });
    const sdk = await import(pathToFileURL(path.join(dir, 'dist', 'erb_sdk.js')).href);
    const defs = definitionsOf(rows);          // the world's own, with the platform's where it defines none again
    const reasoner = JSON.parse(await python('reasoner', from, to));
    assert.ok(reasoner.sameOntology, `${id}: the tables, written back as OWL, are not the stored rulebook's ontology: ${reasoner.differences.join('; ')}`);
    // A world past the step-by-step size (candidates.mjs: the Administration world is 27 individuals) has no candidate rows, so the stored
    // rulebook's own engine concludes nothing of it: its tables are held to the reasoner instead, link for link and class for class, with every
    // rule on (the OWL says no switch). A world within the size is held to the stored rulebook's engine, with the rules as stored and one off.
    // (the one reading of it: a world whose chain through a class has something to go through is reasoned from its tables too)
    const { stepByStep } = stepByStepOf({ rows: (name) => rows[name] ?? ws.rows(name) });
    const tables = tablesSay(sdk, model);
    const byReasoner = { links: new Set(reasoner.links.filter(([, a, b]) => a !== b).map((l) => l.join('|'))), classes: new Set(reasoner.classes.map((c) => c.join('|'))) };
    const carried = new Set(rows.Properties.filter((p) => p.IsCarried === true).map((p) => p.PropertyId));
    if (stepByStep) {
      sameExceptCarried(tables, everyRule, `${id}, every rule on`, defs, carried, byReasoner, rows.PropertyAxioms.filter((x) => x.Kind === 'chain'), rows.PropertyAxioms, rows.Properties);
      // The world's own switches, and one rule off: the same engine, the tables' switches being rows.
      for (const [where, with_] of [[`${id}, the rules as its file has them`, rows], [`${id}, symmetric off`, withRules(rows, (r) => r.RuleId !== 'symmetric')]]) {
        const hub = await stored(with_);
        sameExceptCarried(tablesSay(sdk, (await tablesOf(hub.doc, `${id}-switched`)).model), hub, where, defs, carried, null, [], with_.PropertyAxioms, with_.Properties);
      }
    } else {
      assert.deepEqual(differ(tables.links, byReasoner.links, 'link').map((d) => d.replace('the stored rulebook', 'the reasoner')), [], `${id}, every rule on: the tables against the reasoner`);
      assert.deepEqual(differ(withoutDefined(tables, defs).classes, byReasoner.classes, 'class').map((d) => d.replace('the stored rulebook', 'the reasoner')), [], `${id}, every rule on: the tables against the reasoner`);
      assert.equal(tables.stated, everyRule.stated, `${id}: the stated facts counted`);
    }
    // The defined classes, when two students make a big school (the number is a row of the tables): what HermiT concludes from the definitions.
    const sized = await stored(withSize(withRules(rows, () => true), 2));
    const of = await tablesOf(sized.doc, `${id}-sized`);
    // (what a closed-world definition says is read off what holds: the stored rulebook's answer for a small world, the reasoner's for a large one)
    const all = tablesSay(sdk, of.model);
    // (the stored rulebook's engine models the platform's own kinds only: the links a world's own kinds hold, and what follows from them, are carried, so they are
    // read from the tables, which the test above holds to the reasoner. Ann's Brakes' Waiting step reads comesBefore, which its leadsTo makes and Transitive carries on.)
    const carriedLink = (l) => carried.has(l.split('|')[0]);
    const holding = stepByStep ? { ...sized, links: new Set([...[...sized.links].filter((l) => !carriedLink(l)), ...[...all.links].filter(carriedLink)]), classes: new Set([...sized.classes, ...ofACarriedLink(all, sized, rows.Properties)]) } : { ...sized, links: byReasoner.links, classes: byReasoner.classes };
    const held = await definedAsHermitSays(t, definedBy(all.classes, defs), holding, of.from, `${id}, when a big school has at least 2 students`, { defs, all, outsideDlIsAnAnswer: true });
    if (!held) return;
    if (held.refused) { outsideDl.push(id); t.diagnostic(`${id}: ${held.refused}`); continue; }
    leftOutMembers += held.leftOut;
  }
  // Until 2026-12-22 the first such world ended the whole test as a skip: every world after it went unchecked, and the fourteen before it read as skipped.
  assert.deepEqual(outsideDl, OUTSIDE_OWL_2_DL, 'the built-in worlds whose OWL is outside OWL 2 DL, so that HermiT cannot say who is of their defined classes (their links and classes are still held to owlrl above): a new one is named here on purpose, never met by chance');
  assert.ok(leftOutMembers > 0, 'no built-in world has a member of a definition left out of the OWL: what they say is held to nothing');
});
