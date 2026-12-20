// The town as ordinary tables (town-tables/) is WRITTEN from the stored rulebook by the platform, formulas included, and
// says what the stored rulebook says.
//
// Owner, 2026-12-17: "The idea that rules are tracked twice is the opposite of what we are going for", and the mapping
// between the forms is to be platform tooling, with no cheating. A rule is a row of the stored rulebook
// (effortless-rulebook/effortless-rulebook.json: an axiom, a rule's switch). `ontology-to-rulebook -p reasoning=true`
// (the catalog tool; its runtime is app/platform) writes that rulebook as Individuals, a table for each property, and
// formulas that conclude what the axioms state. This file holds that nothing in between adds or loses anything:
//
// - town-tables/ is what the platform writes from the committed stored rulebook, to the byte of its rows and fields;
// - on the committed town, with the rules as stored and with each rule switched off in turn, the tables' own engine
//   concludes the facts the stored rulebook's engine concludes (two computations that share no formula: statements
//   and rule applications in rounds on one side, a table for each property and a closure on the other), and counts
//   the same stated facts and conclusions;
// - an OWL 2 RL reasoner that knows nothing of rulebooks (owlrl) concludes the same, and the tables written back as
//   OWL are the ontology the stored rulebook is;
// - the classes the stored rulebook DEFINES (its ClassDefinitions rows: a big school, somebody at one, an empty
//   building) are, in the tables, what HermiT concludes from the same definitions written as OWL, at every setting of
//   "a big school has at least N students" (the closed-world one is held to what it says);
// - the same on every built-in town (towns/*.town.json), each laid over this build: for those the tables' TypeScript is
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
import { drawTown, readTownFile, townRows } from '../../app/lib/townfile.mjs';
import { stepByStepUpTo } from '../../app/lib/candidates.mjs';

const TABLES = 'town-tables/effortless-rulebook.rulebook.json';
const PLATFORM = path.join(PROJECT, 'testing', 'tables', 'platform.py');
const HUB = committedHub();
const ws = new Workspace(HUB);
const hubEngine = createEngines({ ws, projectDir: PROJECT, repoRoot: path.resolve(PROJECT, '../..'), databaseUrl: null }).get('typescript');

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
  assert.equal(tables.conclusions - defined, hub.conclusions, `${where}: the conclusions counted (${defined} of the tables' are members of defined classes)`);
}

// A kind of link a town brings (Properties.IsCarried) has no candidate rows in the stored rulebook, so its own engine concludes nothing for it, while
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

function sameExceptCarried(tables, hub, where, defs, carried, reasoner, chains = []) {
  const isCarried = (l) => carried.has(l.split('|')[0]);
  const keep = (set, want) => new Set([...set].filter((l) => isCarried(l) === want));
  const extra = keep(tables.links, true).size - keep(hub.links, true).size;
  same({ ...tables, links: keep(tables.links, false), conclusions: tables.conclusions - extra }, { ...hub, links: keep(hub.links, false) }, where, defs);
  if (!reasoner) return;
  const fromSelf = throughSelfLinks(keep(reasoner.links, true), tables.links, chains);
  const theirs = new Set([...keep(reasoner.links, true)].filter((l) => tables.links.has(l) || !fromSelf.has(l)));
  assert.deepEqual(differ(keep(tables.links, true), theirs, 'link').map((d) => d.replace('the stored rulebook', 'the reasoner')), [], `${where}: a carried kind's links against the reasoner (${fromSelf.size} that follow from a self link set aside)`);
}

const committedSdk = () => import(pathToFileURL(path.join(PROJECT, 'town-tables', 'effortless-typescript', 'dist', 'erb_sdk.js')).href);

// The classes the stored rulebook DEFINES: its ClassDefinitions rows.
const DEFINED = Object.fromEntries(ws.rows('ClassDefinitions').map((d) => [d.ClassDefinitionId, d]));
const CLOSED = Object.values(DEFINED).filter((d) => d.IsClosedWorld === true).map((d) => d.ClassDefinitionId);
// (A town may define classes of its own, and define one of the platform's again: ASCII Town's Empty building is a building no student attends AND
// nobody works at. So each of these takes the definitions of the town in hand; unsaid, the committed rulebook's.)
const definitionsOf = (rows) => Object.fromEntries(rows.ClassDefinitions.map((d) => [d.ClassDefinitionId, d]));
const namesIn = (d) => String(d.IntersectionOf || '').split(',').map((part) => part.trim()).filter(Boolean);
// A definition is closed-world when it says so, or when it is made of one that is: neither is OWL.
const closedIn = (defs) => { const closed = (name, seen = new Set()) => !!defs[name] && !seen.has(name) && (defs[name].IsClosedWorld === true || namesIn(defs[name]).some((n) => closed(n, new Set([...seen, name])))); return Object.keys(defs).filter((name) => closed(name)); };
const definedBy = (classes, defs = DEFINED) => Object.fromEntries(Object.keys(defs).map((name) => [name, new Set([...classes].filter((c) => c.startsWith(`${name}|`)).map((c) => c.slice(name.length + 1)))]));
// What a closed-world definition says, read off the stored rulebook's own answer: the members of every class it is made of, less whoever its property names
// (a count of none). The stored rulebook's engine concludes nothing of a defined class, so this is the definition applied by hand to what that engine holds.
function closedWorldSays(defs, hub) {
  const said = {};
  const of = (name) => {
    if (said[name]) return said[name];
    const d = defs[name];
    if (!d) return new Set([...hub.classes].filter((c) => c.startsWith(`${name}|`)).map((c) => c.slice(name.length + 1)));
    const parts = namesIn(d).map(of);
    let members = parts.length ? [...parts[0]].filter((x) => parts.every((part) => part.has(x))) : [];
    if (d.OnProperty && d.MaxCount === 0) {
      const named = new Set([...hub.links].filter((l) => l.startsWith(`${d.OnProperty}|`)).map((l) => l.split('|')[d.OnInverse === true ? 2 : 1]));
      members = members.filter((x) => !named.has(x));
    }
    return (said[name] = new Set(members));
  };
  return of;
}
const withSize = (rows, size) => ({ ...rows, Graphs: rows.Graphs.map((g) => ({ ...g, BigSchoolMinSize: size })) });
// The stored rulebook's own engine concludes nothing of a defined class: what it and the tables must share is everything else.
const withoutDefined = (said, defs = DEFINED) => ({ ...said, classes: new Set([...said.classes].filter((c) => !(c.split('|')[0] in defs))) });
const withRules = (rows, change) => ({ ...rows, Rules: rows.Rules.map((r) => ({ ...r, IsEnabled: change(r) })) });

test('town-tables/ is what the platform writes from the committed stored rulebook', async () => {
  const { model } = await tablesOf(JSON.parse(fs.readFileSync(HUB, 'utf8')), 'committed');
  assert.deepEqual(model, JSON.parse(fs.readFileSync(committed(TABLES), 'utf8')),
    'town-tables/effortless-rulebook.rulebook.json is not what ontology-to-rulebook writes from the committed rulebook: run the build step towntables (effortless build in town-tables/)');
});

test('the committed town: the tables conclude what the stored rulebook concludes, with the rules as stored and with each switched off', async () => {
  const sdk = await committedSdk();
  const states = [['the rules as stored', ws.data], ['every rule on', withRules(ws.data, () => true)],
    ...ws.rows('Rules').map((rule) => [`${rule.RuleId} off`, withRules(ws.data, (r) => r.RuleId !== rule.RuleId)])];
  let held = 0;
  for (const [where, rows] of states) {
    const hub = await stored(rows);
    const { model } = await tablesOf(hub.doc, 'committed-switched');
    const tables = tablesSay(sdk, model);
    same(tables, hub, where);
    assert.equal(tables.stated, hub.stated, `${where}: the stated facts counted`);
    held += hub.links.size + hub.classes.size;
  }
  assert.ok(held > 200, `only ${held} facts were held over ${states.length} states: the test proves too little`);
});

// The OWL an ontologist opens says neither switch: which rules are on, nor which kinds of fact are in the ontology (reasoning.py: "The OWL between the two
// says neither"). So a reasoner is held to the tables with every rule on and every kind of the platform's own in, as the file reads. (The built-in towns start
// with five kinds out, 2026-12-19; what the page asks HermiT about, the file for one state of the switches, leaves a kind that is out, out: owl-reasoner.test.mjs.)
const withKinds = (rows) => ({ ...rows, Properties: rows.Properties.map((p) => (p.IsCarried === true ? p : { ...p, IsOutOfOntology: false })) });
test('the committed town: a reasoner that knows nothing of rulebooks concludes the same, and the tables give the same ontology back', async () => {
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
// definitions (the tool's to_owl `definitions`: the number a definition takes from the town's setting is pinned at its value, and the
// individuals are declared distinct, because a least number counts them) and HermiT says who is of each class; the tables say the same.
// A definition that counts over the facts in hand (Empty building: a school nobody attends) is no OWL: absence concludes nothing in an
// open world. It is held to what it says, read from the stored rulebook's own answer.
// (Until 2026-12-18 the answer key was the model written by hand, whose OWL said the definitions; they are the stored rulebook's rows now.)
// Gives how many members the tables found, or null when HermiT cannot be asked here (the reason is the skip's).
async function definedAsHermitSays(t, tables, hub, from, where, { alsoWithoutDistinct = false, defs = DEFINED, all = { derived: new Map() } } = {}) {
  const hermit = JSON.parse(await python('defined', from, ...(alsoWithoutDistinct ? ['--also-without-distinct'] : [])));
  if (!hermit.ran) { t.skip(`HermiT could not be asked: ${hermit.reason}`); return null; }
  const compared = comparedIn(defs), overDerived = derivedIn(defs, all);
  const closed = [...new Set([...closedIn(defs), ...compared, ...overDerived])];
  assert.deepEqual(hermit.leftOut.map((line) => line.split(':')[0]).sort(), [...closed].sort(), `${where}: only the closed-world, the comparing definitions and those over a derived value are left out of the OWL`);
  let members = 0;
  for (const name of Object.keys(defs).filter((n) => !closed.includes(n))) {
    assert.deepEqual([...tables[name]].sort(), hermit.classes[name], `${where}: ${name}, the tables against HermiT`);
    members += tables[name].size;
  }
  // A closed-world definition, by what it says (Empty building: a Building, which a school is by the Subclass rule, that no attends link names; in a town
  // that defines it again, whatever that town's definition says).
  const says = closedWorldSays(defs, hub);
  for (const name of closed.filter((n) => !compared.includes(n) && !overDerived.includes(n))) assert.deepEqual([...tables[name]].sort(), [...says(name)].sort(), `${where}: ${name} is what its definition says of the facts in hand`);
  for (const name of overDerived) assert.deepEqual([...tables[name]].sort(), [...derivedSays(defs[name], all, defs)].sort(), `${where}: ${name} is what its definition says of the derived value`);
  for (const name of compared) assert.deepEqual([...tables[name]].sort(), [...comparisonSays(defs[name], hub)].sort(), `${where}: ${name} is what its comparison says of the values in hand`);
  return { members, hermit };
}

// A definition that compares two values (CompareValue, CompareOp, CompareToValue across OnProperty: Family Fair's TooShortToRide) is no OWL either:
// OWL cannot compare two individuals' values (the tool leaves it out, by name). It is held to what it says: every x with a link that holds to some y
// (OnInverse: from y to x) where x's value stands in CompareOp to y's, both values stated numbers. This test knows only definitions made of that alone.
const comparedIn = (defs) => Object.keys(defs).filter((n) => defs[n].CompareOp);
// A definition over a derived value (OnProperty a value worked out by a formula, HasValue: Family Fair's StillRiding and FinishedRide) is no OWL: a
// reasoner computes no derived value. The stored rulebook's own engine computes none either (it holds no formula for one: the platform writes it as the
// tables' formulas), so the one honest answer for the value is the tables' own engine; what the definition says is then read off that value: whoever
// has the value said, and equal to HasValue. (The value itself is held elsewhere: every engine alike, testing/app/world-clock.test.mjs and
// tables-engines.test.mjs; against a direct computation on random worlds, rulebook-to-ontology's tests/test_reasoning.py.)
// A definition that reads such a class (a busy ride is one at least two are STILL riding: Family Fair's BusyRide, OnClass StillRiding) is left out with it.
const readsOf = (d) => [...namesIn(d), d.OnClass, d.SomeValuesFrom].filter(Boolean);
const derivedIn = (defs, all) => {
  const over = (name, seen = new Set()) => !!defs[name] && !seen.has(name)
    && (!!all.derived?.has(defs[name].OnProperty) || readsOf(defs[name]).some((c) => over(c, new Set([...seen, name]))));
  return Object.keys(defs).filter((name) => over(name));
};
// What a definition over a derived value says. Of a value alone: whoever has the value said, equal to HasValue. Of a count across a link whose other end
// is of such a class (OnClass or SomeValuesFrom, at least MinCount of them, OnInverse read from the other end): the members of every class it is made of
// (IntersectionOf, as the tables hold them) with that many links that hold to members of the class, the class itself read by this function again.
function derivedSays(def, all, defs) {
  const filler = def.OnClass || def.SomeValuesFrom;
  if (filler && defs?.[filler]) {
    for (const column of ['HasValue', 'MinCountFrom', 'MaxCount', 'CompareOp'])
      assert.ok(def[column] == null || def[column] === '', `${def.ClassDefinitionId} counts the members of ${filler} and also says ${column}: this test knows only a count`);
    const of = derivedSays(defs[filler], all, defs);
    const counts = new Map();
    for (const l of all.links) {
      const [p, a, b] = l.split('|');
      if (p !== def.OnProperty) continue;
      const [x, y] = def.OnInverse === true ? [b, a] : [a, b];
      if (of.has(y)) counts.set(x, (counts.get(x) ?? 0) + 1);
    }
    const least = def.MinCount == null || def.MinCount === '' ? 1 : Number(def.MinCount);
    const inAll = (x) => namesIn(def).every((c) => all.classes.has(`${c}|${x}`));
    return new Set([...counts].filter(([x, n]) => n >= least && inAll(x)).map(([x]) => x));
  }
  for (const column of ['IntersectionOf', 'SomeValuesFrom', 'MinCount', 'MinCountFrom', 'MaxCount', 'OnClass', 'CompareOp'])
    assert.ok(def[column] == null || def[column] === '', `${def.ClassDefinitionId} reads a derived value and also says ${column}: this test knows only a value alone`);
  const wanted = String(def.HasValue).toLowerCase();
  return new Set([...all.derived.get(def.OnProperty)].filter(([, v]) => v !== null && v !== undefined && v !== '' && String(v).toLowerCase() === wanted).map(([x]) => x));
}
function comparisonSays(def, hub) {
  for (const column of ['IntersectionOf', 'SomeValuesFrom', 'HasValue', 'MinCount', 'MinCountFrom', 'MaxCount', 'OnClass'])
    assert.ok(def[column] == null || def[column] === '', `${def.ClassDefinitionId} compares and also says ${column}: this test knows only a comparison alone`);
  const values = new Map();
  for (const st of hub.doc.Statements.data) if (st.Holds === true && st.ObjectValue != null && st.ObjectValue !== '') values.set(`${st.Subject}|${st.Property}`, Number(st.ObjectValue));
  const op = { '<': (a, b) => a < b, '<=': (a, b) => a <= b, '>': (a, b) => a > b, '>=': (a, b) => a >= b }[def.CompareOp];
  assert.ok(op, `${def.ClassDefinitionId}: CompareOp ${def.CompareOp}`);
  const out = new Set();
  for (const l of hub.links) {
    const [p, a, b] = l.split('|');
    if (p !== def.OnProperty) continue;
    const [x, y] = def.OnInverse === true ? [b, a] : [a, b];
    const mine = values.get(`${x}|${def.CompareValue}`), theirs = values.get(`${y}|${def.CompareToValue}`);
    if (Number.isFinite(mine) && Number.isFinite(theirs) && op(mine, theirs)) out.add(x);
  }
  return out;
}

test('the committed town: the classes the stored rulebook defines are what HermiT concludes from them, whatever the setting says', { timeout: 15 * 60 * 1000 }, async (t) => {
  const sdk = await committedSdk();
  assert.deepEqual(CLOSED, ['EmptyBuilding'], 'the one closed-world definition');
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
      assert.ok(held.hermit.classes.BigSchool.length > 0, 'two students make a big school in this town');
      assert.deepEqual(held.hermit.withoutDistinct.BigSchool, [], 'names not declared distinct are not two things to a reasoner: no big school');
    }
  }
  assert.ok(members > 0, 'no setting made anybody a member of a defined class: the test proves nothing');
});

test('every built-in town: its tables, written and compiled for it, conclude what the stored rulebook concludes of it', { timeout: 20 * 60 * 1000 }, async (t) => {
  const tsc = path.join(PROJECT, 'effortless-typescript', 'node_modules', '.bin', 'tsc');
  assert.ok(fs.existsSync(tsc), `${tsc} is not there: start the app once (it installs the generated TypeScript's compiler), or npm install in effortless-typescript/`);
  const towns = fs.readdirSync(path.join(PROJECT, 'towns')).filter((f) => f.endsWith('.town.json')).sort();
  assert.ok(towns.length >= 5, `towns/ holds ${towns.length} town files`);
  for (const name of towns) {
    const id = name.replace('.town.json', '');
    const file = drawTown(readTownFile(JSON.parse(fs.readFileSync(path.join(PROJECT, 'towns', name), 'utf8'))), seeded(7).random);
    const rows = townRows(file, HUB, { random: seeded(7).random });
    const everyRule = await stored(withRules(rows, () => true));
    const { from, to, model } = await tablesOf(everyRule.doc, id);
    // The tables' engine for this town's ontology: the catalog's rulebook-to-typescript, compiled here.
    const dir = path.dirname(to);
    execFileSync('effortless', ['rulebook-to-typescript', '-i', 'tables.json'], { cwd: dir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 5 * 60 * 1000 });
    fs.symlinkSync(path.join(PROJECT, 'effortless-typescript', 'node_modules'), path.join(dir, 'node_modules'));
    execFileSync(tsc, ['-p', '.'], { cwd: dir, encoding: 'utf8' });
    const sdk = await import(pathToFileURL(path.join(dir, 'dist', 'erb_sdk.js')).href);
    const defs = definitionsOf(rows);          // the town's own, with the platform's where it defines none again
    const reasoner = JSON.parse(await python('reasoner', from, to));
    assert.ok(reasoner.sameOntology, `${id}: the tables, written back as OWL, are not the stored rulebook's ontology: ${reasoner.differences.join('; ')}`);
    // A world past the step-by-step size (candidates.mjs: the Administration world is 27 individuals) has no candidate rows, so the stored
    // rulebook's own engine concludes nothing of it: its tables are held to the reasoner instead, link for link and class for class, with every
    // rule on (the OWL says no switch). A world within the size is held to the stored rulebook's engine, with the rules as stored and one off.
    const stepByStep = rows.Things.filter((thing) => thing.Kind === 'individual').length <= stepByStepUpTo(ws);
    const tables = tablesSay(sdk, model);
    const byReasoner = { links: new Set(reasoner.links.filter(([, a, b]) => a !== b).map((l) => l.join('|'))), classes: new Set(reasoner.classes.map((c) => c.join('|'))) };
    const carried = new Set(rows.Properties.filter((p) => p.IsCarried === true).map((p) => p.PropertyId));
    if (stepByStep) {
      sameExceptCarried(tables, everyRule, `${id}, every rule on`, defs, carried, byReasoner, rows.PropertyAxioms.filter((x) => x.Kind === 'chain'));
      // The town's own switches, and one rule off: the same engine, the tables' switches being rows.
      for (const [where, with_] of [[`${id}, the rules as its file has them`, rows], [`${id}, symmetric off`, withRules(rows, (r) => r.RuleId !== 'symmetric')]]) {
        const hub = await stored(with_);
        sameExceptCarried(tablesSay(sdk, (await tablesOf(hub.doc, `${id}-switched`)).model), hub, where, defs, carried, null);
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
    const holding = stepByStep ? sized : { ...sized, links: byReasoner.links, classes: byReasoner.classes };
    const all = tablesSay(sdk, of.model);
    if (!(await definedAsHermitSays(t, definedBy(all.classes, defs), holding, of.from, `${id}, when a big school has at least 2 students`, { defs, all }))) return;
  }
});
