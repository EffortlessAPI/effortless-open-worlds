// The rulebook's stored rows as they are right now (the workspace), and what computes everything else from them: the engines,
// the explainer's own reading, the concept form, OWL, the world's tables. Every area of the server reads through these.
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { Workspace } from '../lib/workspace.mjs';
import { createEngines } from '../lib/engines.mjs';
import { createExplainer } from '../lib/explainer.mjs';
import { createEdits } from '../lib/edits.mjs';
import { createConcepts } from '../lib/concepts.mjs';
import { createOwl } from '../lib/owl.mjs';
import { createTables } from '../lib/tables.mjs';
import { createTablesEngine } from '../lib/tables-engine.mjs';
import { createVersions } from '../lib/versions.mjs';
import { createUses } from '../lib/uses.mjs';
import { layTablesInto } from '../lib/layworld.mjs';
import { HERE, PROJECT, HUB, RUN_DIR, DATABASE_URL } from './env.mjs';

// The versions of the rulebook (lib/versions.mjs): version 1 is the rulebook file as this app finds
// it, what the platform builds; every later one is a Save, kept in this app's database (DATABASE_URL:
// Dev's goes when the build loads it again, a published stage's stays), never in a file. Only Make v1
// writes the rulebook file, the concept file and the model file.
const versions = createVersions({ databaseUrl: DATABASE_URL });
// The edits since the rows were last a saved version, so Undo and Redo go change by change (lib/edits.mjs).
const edits = createEdits({ databaseUrl: DATABASE_URL });
// The pictures and the views used last, across the whole app, whatever world is open (lib/uses.mjs).
const pictureUses = createUses({ databaseUrl: DATABASE_URL, table: 'PictureUses', key: 'PictureUseId' });
const viewUses = createUses({ databaseUrl: DATABASE_URL, table: 'ViewUses', key: 'ViewUseId' });
const ws = new Workspace(HUB);
const engines = createEngines({ ws, projectDir: PROJECT, databaseUrl: DATABASE_URL });
// (the world's defined classes each have a switch field of the Graphs row: FactPatterns SwitchField; read when a template runs, the world model being made below)
const explainer = createExplainer({ ws, definedSwitches: () => ws.rows('ClassDefinitions').filter((d) => d.SwitchField).map((d) => d.SwitchField) });       // (the switch of each class the world works out: its own row names it)
const concepts = createConcepts({ ws });
const owl = createOwl({ ws, concepts, worldFacts: (engine, id) => tablesEngine.facts(engine, id) });
const tables = createTables({ concepts, owl });
// A page is read from disk at every visit, but a running app holds its rulebooks as they were when it started: a page made after that asks for words (PageTexts)
// the app never had, and stops with "no page text" (owner, 2026-12-13, the third time). The words a running app lacks are taken from the rulebook file itself, read
// again when the file changes; the words it has (and any a reader changed) are never replaced.
const wordsOfFile = (() => {
  const seen = new Map();
  return (file, table = 'PageTexts', key = 'PageTextId') => {
    const at = fs.statSync(file).mtimeMs, kept = seen.get(file);
    const tables = kept && kept.at === at ? kept.tables : JSON.parse(fs.readFileSync(file, 'utf8'));
    if (!kept || kept.at !== at) seen.set(file, { at, tables });
    return Object.fromEntries((tables[table]?.data ?? []).map((r) => [r[key], r.Text]));
  };
})();
const textsOf = (workspace, file) => ({ ...wordsOfFile(file), ...Object.fromEntries(workspace.rows('PageTexts').map((r) => [r.PageTextId, r.Text])) });

// Tables whose rows decide which candidate facts exist.
const CANDIDATE_SOURCES = new Set(['Things', 'Properties', 'PropertyAxioms', 'FiringKinds', 'Statements']);

// The engine the world runs on (owner, 2026-12-14: "each version having an associated (default) runtime ... so that we can reclaim that whole top computed by
// section"). It is the running app's, never the browser's: every page that names no engine is answered by it, a version is opened on the engine it was saved
// with (or on one picked on its house), and a Save records it with the version. A request may still name an engine itself (Compare, a test, a film's address).
let running = null;
const runningEngine = () => running ?? engines.defaultId();
function runOn(id) {
  if (id === null || id === undefined || id === '') return runningEngine();
  engines.get(String(id));                      // refuses an engine the rulebook does not have, by name
  running = String(id);
  return running;
}
const engineOf = (req) => engines.get(req.get('X-ERB-Backend') || req.query.backend || runningEngine());
const fill = (template, values) => template.replace(/\{(\w+)\}/g, (_, k) => values[k]);

// The `effortless` command the jobs run. The app carries its own (the @effortlessapi/cli package in app/package.json,
// so a published stage has it too: it needs no login, and fetches the catalog's tools when it first runs). A
// machine's own is used when it is on the PATH; otherwise the app's is added after the PATH, and so is the folder of
// the node running this app (the preview starts the app with a trimmed PATH that has neither).
const cliEnv = () => {
  const folders = String(process.env.PATH || '').split(path.delimiter).filter(Boolean);
  if (folders.some((f) => fs.existsSync(path.join(f, 'effortless')))) return process.env;
  const own = [path.join(HERE, 'node_modules', '.bin')];
  try { own.push(path.dirname(fs.realpathSync(process.execPath))); } catch { /* no node of its own */ }
  const found = own.filter((f) => fs.existsSync(path.join(f, 'effortless')));
  return found.length ? { ...process.env, PATH: [...folders, ...found].join(path.delimiter) } : process.env;
};
function spawnLogged(cmd, args, cwd, logStream) {
  return new Promise((resolve) => {
    logStream.write(`\n$ ${cmd} ${args.join(' ')}   (in ${cwd})\n`);
    const child = spawn(cmd, args, { cwd, env: cliEnv(), stdio: ['ignore', 'pipe', 'pipe'] });
    child.stdout.pipe(logStream, { end: false });
    child.stderr.pipe(logStream, { end: false });
    child.on('error', (e) => { logStream.write(`${e.message}\n`); resolve(1); });
    child.on('close', (code) => resolve(code ?? 1));
  });
}
function effortless(args, cwd, timeoutMs = 420000) {
  return new Promise((resolve, reject) => {
    const child = spawn('effortless', args, { cwd, env: cliEnv(), stdio: ['ignore', 'pipe', 'pipe'] });
    let out = '';
    const timer = setTimeout(() => { child.kill('SIGKILL'); reject(new Error(`effortless ${args[0]} did not finish within ${timeoutMs / 1000}s`)); }, timeoutMs);
    child.stdout.on('data', (d) => { out += d; });
    child.stderr.on('data', (d) => { out += d; });
    child.on('error', (e) => { clearTimeout(timer); reject(e); });
    child.on('close', (code) => { clearTimeout(timer); code === 0 ? resolve(out) : reject(new Error(`effortless ${args.join(' ')} exited ${code}:\n${out.split('\n').slice(-8).join('\n')}`)); });
  });
}

// What the one Reasoning row of the world's tables says, set on the stored rulebook's own rows: a rule's switch, a
// property's place in the ontology, a setting of the one world row (the same name in both). Only what differs is
// written. Which field of the tables says which is the platform's to know (reasoning.py said); the rows are ours.
function saidByTables({ rules, properties, classes = {}, settings }) {
  for (const [id, on] of Object.entries(rules)) {
    const rule = ws.get('Rules', id);
    if (!rule) throw new Error(`The tables switch the rule ${id}, which the rulebook's Rules table does not have`);
    if ((rule.IsEnabled === true) !== on) explainer.switchRule(id, on);
  }
  for (const [id, isIn] of Object.entries(properties)) {
    const property = ws.get('Properties', id);
    if (!property) throw new Error(`The tables switch the property ${id}, which the rulebook's Properties table does not have`);
    if ((property.IsOutOfOntology !== true) !== isIn) ws.patch('Properties', id, { IsOutOfOntology: !isIn });
  }
  for (const [id, isIn] of Object.entries(classes)) {
    // (a class the world works out, a ClassDefinitions row, is in its tables too; it is switched on its own, by its SwitchField, never out of the ontology)
    if (!ws.get('Things', id) && ws.get('ClassDefinitions', id)) {
      if (isIn !== true) throw new Error(`The tables leave the class ${id} out of the ontology, and ${id} is a class the world works out (ClassDefinitions): it is switched by its own switch, never left out`);
      continue;
    }
    const cls = ws.get('Things', id);
    if (!cls || cls.Kind !== 'class') throw new Error(`The tables switch the class ${id}, which the rulebook's Things table has no class for`);
    if ((cls.IsOutOfOntology !== true) !== isIn) ws.patch('Things', id, { IsOutOfOntology: !isIn });
  }
  const worlds = ws.rows('Graphs');
  if (worlds.length !== 1) throw new Error(`The rulebook's Graphs table holds ${worlds.length} rows; it describes exactly one world`);
  for (const [field, value] of Object.entries(settings)) {
    if (!ws.tables.Graphs.byName[field]) throw new Error(`The tables have the setting ${field}, which is no field of the rulebook's one world row (Graphs)`);
    if ((worlds[0][field] ?? null) !== (value ?? null)) ws.patch('Graphs', worlds[0][ws.tables.Graphs.key], { [field]: value });
  }
}

// The world's tables computed by the request's engine, the way the stored rulebook is (lib/tables-engine.mjs): the facts
// that hold in them, which are conclusions, the checks that fail and the totals; and every table with every computed value.
const tablesEngine = createTablesEngine({ tables, ws, projectDir: PROJECT, workDir: path.join(RUN_DIR, 'tables-engine'), effortless, databaseUrl: DATABASE_URL, engineRows: () => ws.rows('Engines') });
const engineIdOf = (req) => req.get('X-ERB-Backend') || req.query.backend || runningEngine();
// (the words of the pages that show the world: the app's own, and any the rulebook file has that the running app lacks, as textsOf does for PageTexts)
const worldTexts = () => ({ ...wordsOfFile(HUB, 'WorldTexts', 'WorldTextId'), ...Object.fromEntries(ws.rows('WorldTexts').map((r) => [r.WorldTextId, r.Text])) });

const metaList = (key) => { const row = ws.get('__meta__', key); if (!row?.JsonValue) throw new Error(`The rulebook's __meta__ has no list ${key}`); return JSON.parse(row.JsonValue); };
const worldRow = () => { const rows = ws.rows('Graphs'); if (rows.length !== 1) throw new Error(`The rulebook's Graphs table holds ${rows.length} rows; it describes exactly one world`); return rows[0]; };

// Rows laid over the world as it is, table by table, with the candidate rows the rules read brought in line. Refused, by name, when a stated fact would be
// left with no person or property to stand on. Unsaved, like any change. said: the words for that refusal ({part} of version {number}).
async function layRows(sources, engine, said) {
  const { lostStated } = await layTablesInto(ws, sources, async () => (await explainer.nextNumbers(engine)).candidate);       // (layworld.mjs)
  if (lostStated.length) throw new Error(fill(explainer.text('versions-take-lost'), { ...said, count: lostStated.length, facts: lostStated.slice(0, 4).join(', ') + (lostStated.length > 4 ? ', ...' : '') }));
  engines.forgetSchema();
  return ws.changes().total;
}

export { versions, edits, pictureUses, viewUses, ws, engines, explainer, concepts, owl, tables, textsOf, CANDIDATE_SOURCES, runningEngine, runOn, engineOf, fill,
  cliEnv, spawnLogged, effortless, saidByTables, tablesEngine, engineIdOf, worldTexts, metaList, worldRow, layRows };
