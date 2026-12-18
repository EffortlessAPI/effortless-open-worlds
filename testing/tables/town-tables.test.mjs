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
  const world = answer.Reasoning[0];
  return { links, classes, stated: Number(world.CountOfStatedFacts), conclusions: Number(world.CountOfConclusions) };
}

const differ = (a, b, what) => [...[...a].filter((x) => !b.has(x)).map((x) => `only the tables: ${what} ${x}`), ...[...b].filter((x) => !a.has(x)).map((x) => `only the stored rulebook: ${what} ${x}`)];
function same(tables, hub, where) {
  // The stored rulebook holds facts of every kind; the tables' fact sources are the links and the classes.
  const problems = [...differ(tables.links, hub.links, 'link'), ...differ(tables.classes, hub.classes, 'class')];
  assert.deepEqual(problems, [], `${where}: ${problems.slice(0, 12).join('; ')}`);
  assert.equal(tables.conclusions, hub.conclusions, `${where}: the conclusions counted`);
}

const committedSdk = () => import(pathToFileURL(path.join(PROJECT, 'town-tables', 'typescript', 'dist', 'erb_sdk.js')).href);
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

test('the committed town: a reasoner that knows nothing of rulebooks concludes the same, and the tables give the same ontology back', async () => {
  const hub = await stored(withRules(ws.data, () => true));
  const { from, to, model } = await tablesOf(hub.doc, 'committed-reasoner');
  const tables = tablesSay(await committedSdk(), model);
  const reasoner = JSON.parse(await python('reasoner', from, to));
  assert.ok(reasoner.sameOntology, `the tables, written back as OWL, are not the stored rulebook's ontology: ${reasoner.differences.join('; ')}`);
  assert.ok(reasoner.triples > 100, `the ontology compared has ${reasoner.triples} triples`);
  // No rule here concludes that a thing is linked to itself; OWL does (docs/ontologists.md), so such links are the reasoner's alone.
  const links = new Set(reasoner.links.filter(([, s, o]) => s !== o).map((l) => l.join('|')));
  assert.deepEqual(differ(tables.links, links, 'link').map((d) => d.replace('the stored rulebook', 'the reasoner')), []);
  assert.deepEqual(differ(tables.classes, new Set(reasoner.classes.map((c) => c.join('|'))), 'class').map((d) => d.replace('the stored rulebook', 'the reasoner')), []);
});

test('every built-in town: its tables, written and compiled for it, conclude what the stored rulebook concludes of it', { timeout: 15 * 60 * 1000 }, async () => {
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
    same(tablesSay(sdk, model), everyRule, `${id}, every rule on`);
    // The town's own switches, and one rule off: the same engine, the tables' switches being rows.
    for (const [where, with_] of [[`${id}, the rules as its file has them`, rows], [`${id}, symmetric off`, withRules(rows, (r) => r.RuleId !== 'symmetric')]]) {
      const hub = await stored(with_);
      same(tablesSay(sdk, (await tablesOf(hub.doc, `${id}-switched`)).model), hub, where);
    }
    const reasoner = JSON.parse(await python('reasoner', from, to));
    assert.ok(reasoner.sameOntology, `${id}: the tables, written back as OWL, are not the stored rulebook's ontology: ${reasoner.differences.join('; ')}`);
  }
});
