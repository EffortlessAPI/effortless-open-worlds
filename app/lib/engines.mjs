// The execution engines. Each one computes every field of the rulebook from the
// same live rows (the workspace); the page and the admin read whichever one a
// request names. None of them is hand-written logic: Postgres reads the generated
// vw_* views; TypeScript is the generated SDK (effortless-typescript/), imported
// into this process and called with the live rows; OWL runs the generated rules
// through the platform's orchestration/live_substrates.py, the same way the
// conformance harness runs them.
import { openPool, databaseName } from './dbpool.mjs';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { performance } from 'node:perf_hooks';
import { pathToFileURL } from 'node:url';
import { spawn, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { DATABASE_TABLES } from './hub.mjs';
// A Postgres identifier, quoted (a column called "from" is no keyword then).
const ident = (c) => `"${String(c).replace(/"/g, '""')}"`;

const norm = (name) => name.toLowerCase().replace(/_/g, '');
// Postgres keeps the first 63 bytes of a name and drops the rest without a word, so a field whose column would be longer is in the database under
// the name cut short (the tables of a world with a long kind of fact: IsOutOfServiceToFromIsOutOfServiceToLinksReversedCount, 67 bytes as a column;
// the Valley Line's day one could not be read on Postgres at all, 2026-12-24). The column of such a field is the one of exactly that length that its
// name begins with, when it is the only field of the table that does: read from the database, as every other column is.
const PG_NAME_BYTES = 63;
const cutShort = (columns, field, fields) => {
  const begins = (f, c) => Buffer.byteLength(c) === PG_NAME_BYTES && norm(f).startsWith(norm(c)) && norm(f) !== norm(c);
  const found = columns.filter((c) => begins(field, c));
  return found.length === 1 && fields.filter((f) => begins(f, found[0])).length === 1 ? found[0] : null;
};

// One value in the shape the page expects, whatever the engine's own spelling of it.
// A blank yes/no field stays blank (null): the model is open world, so a fact that
// nothing states or concludes is not known, never false (Statements.Holds). A blank
// number is 0: the project builds every substrate with erbBlankValue=coerce, and the
// engines spell a blank differently.
const NUMERIC = new Set(['integer', 'number', 'decimal', 'float']);
function normalize(value, datatype) {
  const blank = value === null || value === undefined || value === '';
  if (datatype === 'boolean') return blank ? null : (value === true || value === 'true' || value === 't');
  if (NUMERIC.has(datatype)) return blank ? 0 : Number(value);
  // (Postgres hands a timestamp over as a Date, whose own text is "Sun Dec 20 2026 ...": a time is written as the instant it is, as the other engines write it)
  if (value instanceof Date) return instantText(value);
  return blank ? null : String(value);
}
// An instant as ISO-8601 in UTC, to the second unless it has a part of one: 2026-12-20T15:00:00+00:00.
const instantText = (d) => { if (Number.isNaN(d.getTime())) throw new Error('An engine answered a time that is no instant'); return d.toISOString().replace(/\.000Z$/, '+00:00').replace(/Z$/, '+00:00'); };

// One computed value for a page that shows a whole row: like normalize, but a blank number
// stays blank (a person with no age has no age, not 0).
export function display(value, datatype) {
  const blank = value === null || value === undefined || value === '';
  if (NUMERIC.has(datatype)) return blank ? null : Number(value);
  return normalize(value, datatype);
}

function run(cmd, args, { cwd, env, timeoutMs = 240000 } = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, { cwd, env, stdio: ['ignore', 'pipe', 'pipe'] });
    let out = '', err = '';
    const timer = setTimeout(() => { child.kill('SIGKILL'); reject(new Error(`${cmd} ${args[0]} did not finish within ${timeoutMs / 1000}s`)); }, timeoutMs);
    child.stdout.on('data', (d) => { out += d; });
    child.stderr.on('data', (d) => { err += d; });
    child.on('error', (e) => { clearTimeout(timer); reject(e); });
    child.on('close', (code) => {
      clearTimeout(timer);
      if (code !== 0) reject(new Error((err || out).trim().split('\n').slice(-6).join('\n') || `${cmd} exited ${code}`));
      else resolve(out);
    });
  });
}
const runPython = (args, options) => run('python3', args, { env: pythonEnv(), ...options });

// The runner is this repository's own, app/platform/orchestration/live_substrates.py, everywhere the app runs.
// It finds its neighbours (the OWL runner, the value comparison) from its own place.
const LIVE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../platform/orchestration/live_substrates.py');

// The OWL runner needs rdflib and pyoxigraph. Where Python does not have them (a published site
// starts with none), they are installed once into a temporary folder and found through PYTHONPATH.
// A python3 that has them of its own is never handed that folder, and the folder is the python3's own
// (its cache tag, cpython-313): until 2026-12-11 one folder served every python3 on the machine and
// came first on every path, so packages installed there by another python3 (Homebrew's, with none of
// its own) were read before 3.13's own, pyshacl could not be imported, and OWL stopped ("OWL needs the
// Python packages ...") in an app whose Python had everything.
let pydepsDir = null;
const pydeps = () => (pydepsDir ??= path.join(os.tmpdir(), `worlds-pydeps-${execFileSync('python3', ['-c', 'import sys; print(sys.implementation.cache_tag)'], { encoding: 'utf8' }).trim()}`));
let packages = null, ownPackages = false;
// The front, where every person has an editor of their own elsewhere (WORLD_COPY_START), installs nothing while it runs: its machine is small, and this
// install froze the published site four times on 2026-12-26 (front-installs-nothing.test.mjs). An editor's image has the packages (world-copy/Dockerfile).
const INSTALLS = !process.env.WORLD_COPY_START || process.env.RUN_AS === 'world';
// The folder is installed whole again: pip leaves a package folder that is already there as it is ("Specify --upgrade to force replacement").
const install = () => (INSTALLS ? Promise.resolve().then(() => fs.rmSync(pydeps(), { recursive: true, force: true }))
  .then(() => run('python3', ['-m', 'pip', 'install', '--quiet', '--target', pydeps(), 'rdflib', 'pyoxigraph', 'pyshacl'], { timeoutMs: 300000 }))
  : Promise.reject(new Error('this site installs nothing while it runs; open the world, and its editor has them')));
export const pythonEnv = () => (ownPackages ? { ...process.env } : { ...process.env, PYTHONPATH: [pydeps(), process.env.PYTHONPATH].filter(Boolean).join(path.delimiter) });
// A package is had when every file its install recorded (its RECORD) is there, not when it imports. macOS empties the temporary folder of files nobody has
// read for three days, file by file, and leaves the folders: on 2026-12-27 the folder installed on 12-22 held rdflib/ with not a file in it, which Python
// imports as an empty namespace package, so `import rdflib` passed, nothing was installed again, and every OWL download failed on rdflib.compare
// (owl.test.mjs). A folder half emptied (compare.py gone, __init__.py, read at every import, still there) is caught the same way.
const PACKAGES_WHOLE = [
  'import csv, os, sys',
  'from importlib import metadata',
  'broken = []',
  "for name in ('rdflib', 'pyoxigraph', 'pyshacl', 'owlrl'):",
  '    try:',
  '        dist = metadata.distribution(name)',
  "        record = dist.read_text('RECORD')",
  '    except metadata.PackageNotFoundError:',
  '        record = None',
  "    if not record or any(not os.path.exists(dist.locate_file(row[0])) for row in csv.reader(record.splitlines())",
  "                         if row and not row[0].startswith('..') and '__pycache__' not in row[0]):",
  '        broken.append(name)',
  "if broken: sys.exit('not whole: ' + ', '.join(broken))",
].join('\n');
export function ensurePythonPackages() {
  if (!packages) {
    // rdflib and pyoxigraph for the OWL engine; pyshacl (with owlrl) for the world's open- and closed-world readings.
    const check = ['-c', PACKAGES_WHOLE];
    packages = run('python3', check, { env: process.env }).then(() => { ownPackages = true; }, () =>
      run('python3', check, { env: pythonEnv() }).catch(() =>
        install().then(() => run('python3', check, { env: pythonEnv() })))
        .catch((e) => { throw new Error(`OWL needs the Python packages rdflib, pyoxigraph and pyshacl, and they could not be installed here: ${e.message}`); }));
    packages.catch(() => { packages = null; });
  }
  return packages;
}

// The instant an engine's NOW() reads, when whoever holds the rows pins it (ws.now: an ISO-8601 instant; the world's tables,
// whose world clock reads it), by the platform's own way of handing engines a now: FORMULA_NOW for the generated runtimes and
// the OWL rules' runner, erb.now for Postgres (orchestration/test-orchestrator.py clock_environment). Unpinned (null), an
// engine reads its own clock. What an engine keeps between askings is kept for the rows AND the instant.
const nowOf = (ws) => ws.now ?? null;
function withNow(now, compute) {
  if (now == null) return compute();
  const was = process.env.FORMULA_NOW;
  process.env.FORMULA_NOW = now;
  try { return compute(); } finally { if (was === undefined) delete process.env.FORMULA_NOW; else process.env.FORMULA_NOW = was; }
}

function select(table, rows, fields, where) {
  let out = rows;
  if (where) out = out.filter((row) => Object.entries(where).every(([f, v]) => normalize(row[f], table.byName[f].datatype) === v));
  const wanted = fields || table.fields.map((f) => f.name);
  for (const f of wanted) if (!table.byName[f]) throw new Error(`${table.name} has no field ${f}`);
  return out.map((row) => Object.fromEntries(wanted.map((f) => [f, normalize(row[f], table.byName[f].datatype)])));
}

// The tables an engine computed for rows that are not the live ones (its evaluateRows), read as an engine is read: each value in its
// datatype's one spelling. ws: whatever holds those rows' tables (a scratch workspace).
export const readerOfRows = (ws, tables) => ({
  async read(tableName, fields, where) {
    if (!tables[tableName]) throw new Error(`The engine computed no table ${tableName}`);
    return select(ws.table(tableName), tables[tableName], fields, where);
  },
});

// What reads tables that no candidate is part of: the engine itself, or (an engine that computes a copy of the rows by their number) its tables for the rows with
// `strip` applied. `ws` holds those rows' tables.
export async function readerWithout(engine, ws, strip) {
  return engine.computesCopiesByTheirRows === true ? readerOfRows(ws, await engine.evaluateStripped(strip)) : engine;
}

// ---------------------------------------------------------------------------
// TypeScript: the generated SDK, imported into this process. A click is one
// evaluate() call over the live rows; nothing is regenerated, spawned or written.
// ---------------------------------------------------------------------------
class TypeScriptSdkEngine {
  constructor({ ws, projectDir }) {
    this.ws = ws;
    this.projectDir = projectDir;
    this.folder = path.join(projectDir, 'effortless-typescript');
    this.sdk = null;          // the imported dist/erb_sdk.js
    this.loadedFrom = null;   // the content (SHA-256) of the sources that build was made from
    this.loading = null;
    this.cache = null;        // { version, tables }
    this.lastMs = null;
  }

  sources() { return ['erb_sdk.ts', 'erb_runtime.ts'].map((f) => path.join(this.folder, f)); }
  newestSource() { return Math.max(...this.sources().map((f) => fs.statSync(f).mtimeMs)); }
  // What the sources say, not when they were written: a checkout or a build that writes the same files again is
  // not a new build (2026-12-03: two takes of the film ran without TypeScript after a checkout rewrote them).
  sourceHash() {
    const hash = crypto.createHash('sha256');
    for (const f of this.sources()) hash.update(fs.readFileSync(f));
    return hash.digest('hex');
  }

  async status() {
    const missing = this.sources().filter((f) => !fs.existsSync(f));
    if (missing.length) return { ok: false, reason: `${missing.map((f) => path.relative(this.projectDir, f)).join(', ')} is missing; run effortless build in the project` };
    return { ok: true };
  }

  // The SDK's own package builds it (npm run build); that runs only when the
  // generated sources are newer than dist/, i.e. after an effortless build.
  async load() {
    // A build that rewrote the sources after this app loaded them is taken in here, in the running process:
    // nobody restarts anything (2026-12-10: the Discuss chat answered "restart ./start.sh" to a person whose
    // app and build engine were both running).
    if (this.sdk && this.sourceHash() === this.loadedFrom) return this.sdk;
    const reload = Boolean(this.sdk);
    this.loading ||= (async () => {
      const built = path.join(this.folder, 'dist', 'erb_sdk.js');
      const newest = this.newestSource();
      const hash = this.sourceHash();
      // A published stage has no compiler worth waiting for: it runs the dist/ it was released with
      // (file times mean nothing after a checkout).
      const released = process.env.NODE_ENV === 'production' && fs.existsSync(built);
      if (!released && (!fs.existsSync(built) || fs.statSync(built).mtimeMs < newest)) {
        // A published stage sets NODE_ENV=production, which skips devDependencies, and typescript is one.
        if (!fs.existsSync(path.join(this.folder, 'node_modules', '.bin', 'tsc'))) await run('npm', ['install', '--include=dev', '--no-audit', '--no-fund', '--silent'], { cwd: this.folder });
        await run('npm', ['run', 'build', '--silent'], { cwd: this.folder });
      }
      let entry = built;
      if (reload) {
        // Node keeps a module for good by its address, so the rebuilt SDK is imported from a copy named for what
        // its sources say (its runtime beside it, which the module also keeps).
        const copy = path.join(os.tmpdir(), `worlds-sdk-${hash.slice(0, 16)}`);
        fs.mkdirSync(copy, { recursive: true });
        for (const f of ['erb_sdk.js', 'erb_runtime.js']) fs.copyFileSync(path.join(path.dirname(built), f), path.join(copy, f));
        // ... and the package.json that says what kind of modules they are: without it Node reads them as CommonJS and refuses
        // their imports ("Cannot use import statement outside a module", to every request after a build, until 2026-12-18).
        fs.copyFileSync(path.join(this.folder, 'package.json'), path.join(copy, 'package.json'));
        entry = path.join(copy, 'erb_sdk.js');
      }
      const sdk = await import(pathToFileURL(entry).href);
      if (typeof sdk.evaluate !== 'function') {
        throw new Error(`${path.relative(this.projectDir, built)} has no evaluate(): it was generated by a rulebook-to-typescript older than 2026-11-26; run effortless build in the project`);
      }
      this.sdk = sdk;
      this.loadedFrom = hash;
      this.cache = null;
      return sdk;
    })();
    try {
      return await this.loading;
    } finally {
      this.loading = null;
    }
  }

  async evaluate() {
    const now = nowOf(this.ws);
    if (this.cache && this.cache.version === this.ws.version && this.cache.now === now) return this.cache.tables;
    const sdk = await this.load();
    const version = this.ws.version;
    const started = performance.now();
    const tables = withNow(now, () => this.run(sdk, this.ws.data));       // (evaluate() is synchronous: nothing else reads FORMULA_NOW meanwhile)
    this.lastMs = Math.round(performance.now() - started);
    this.cache = { version, now, tables };
    return tables;
  }

  // The SDK computes every table of the rulebook and must be handed each one, and no other. A table of this
  // rulebook whose rows live in the app's database and are no part of the world (hub.mjs DATABASE_TABLES: the
  // versions) is handed empty; a rulebook that has no such table (the model's) is handed none.
  run(sdk, data) {
    const kept = [...DATABASE_TABLES].filter((name) => Array.isArray(this.ws.hub.doc[name]?.schema));
    return sdk.evaluate({ ...Object.fromEntries(kept.map((name) => [name, []])), ...data });
  }

  // Rows that are not the live ones (a version kept in the database, or the rulebook file's), computed by the same
  // evaluate(). Nothing is kept: the live answer and its time are not touched, and the rows handed in are not changed.
  async evaluateRows(data) { return this.run(await this.load(), data); }
  // (in this process, and in time that grows with the rows: asking for fewer rows is asking for less, which Postgres and the OWL rules do not give)
  get computesCopiesByTheirRows() { return true; }
  // The tables for the rows with `strip` applied (the rows without their candidates: lib/candidates.mjs), kept while the live rows stand. For a reader
  // of what the candidates are not part of (which facts are in effect, a thing's own columns), who then waits for the rows that were stated and not the cube of them.
  async evaluateStripped(strip) {
    const version = this.ws.version;
    if (this.stripped?.version !== version) this.stripped = { version, by: new Map() };
    const kept = this.stripped.by.get(strip) ?? this.evaluateRows(strip(this.ws.data));       // (a reading still being made is shared)
    this.stripped.by.set(strip, kept);
    kept.catch(() => { if (this.stripped.by.get(strip) === kept) this.stripped.by.delete(strip); });
    return kept;
  }

  async read(tableName, fields, where) {
    const table = this.ws.table(tableName);
    const tables = await this.evaluate();
    return select(table, tables[tableName], fields, where);
  }

  async answers() { return this.evaluate(); }

  // The time a page shows for a read that began at `started`. This engine computes every table
  // at once and keeps the answer until a row changes, so the time is that computation's, however
  // short the read was (a read of the kept answer takes about a millisecond).
  tookMs() { return this.lastMs; }
}

// ---------------------------------------------------------------------------
// OWL: the generated rules run on the live rows by the platform's runner
// ---------------------------------------------------------------------------
class LiveSubstrateEngine {
  constructor({ ws, substrate, projectDir, requires, rulebookFile = null }) {
    Object.assign(this, { ws, substrate, projectDir, requires, rulebookFile });
    this.cache = null;       // { version, promise }
    this.lastMs = null;
  }

  async status() {
    const missing = this.requires.filter((f) => !fs.existsSync(path.join(this.projectDir, f)));
    return missing.length ? { ok: false, reason: `${missing.join(', ')} is missing; run effortless build in the project` } : { ok: true };
  }

  // The tables the project's rulebook file declares: the runner reads that same file (the one the platform's convention
  // names, or rulebookFile: a folder whose rulebook a build step writes under a name of its own, which the runner is told).
  declaredTables() {
    const dir = path.join(this.projectDir, 'effortless-rulebook');
    const file = this.rulebookFile || [`${path.basename(this.projectDir)}-rulebook.json`, 'effortless-rulebook.json'].map((f) => path.join(dir, f)).find((f) => fs.existsSync(f));
    const doc = JSON.parse(fs.readFileSync(file, 'utf8'));
    return new Set(Object.keys(doc).filter((k) => doc[k] && typeof doc[k] === 'object' && Array.isArray(doc[k].schema)));
  }

  evaluate() {
    const version = this.ws.version, now = nowOf(this.ws);
    if (this.cache && this.cache.version === version && this.cache.now === now) return this.cache.promise;
    const promise = this.run(this.ws.data, now).then((result) => { this.lastMs = result.elapsedMs; return result.tables; });
    this.cache = { version, now, promise };
    promise.catch(() => { if (this.cache && this.cache.promise === promise) this.cache = null; });
    return promise;
  }

  // Rows that are not the live ones (HermiT's self links stated on a scratch copy, lib/owl.mjs), computed by the same runner. Nothing is
  // kept: the live answer and its time are not touched.
  async evaluateRows(data) { return (await this.run(data, nowOf(this.ws))).tables; }

  async run(data, now) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'worlds-live-'));
    try {
      const rowsFile = path.join(dir, 'rows.json'), outFile = path.join(dir, 'out.json');
      // The runner wants exactly the tables the rulebook declares; the app's own database tables
      // (the versions) hold no part of the world, so they go over empty where this rulebook
      // declares them (the ontology's does, the model's does not) and are left out where not.
      const declared = this.declaredTables();
      const rows = { ...data };
      for (const name of DATABASE_TABLES) {
        if (declared.has(name)) rows[name] = rows[name] || [];
        else delete rows[name];
      }
      fs.writeFileSync(rowsFile, JSON.stringify(rows));
      await ensurePythonPackages();
      await runPython([LIVE, 'evaluate',
        '--project-dir', this.projectDir, '--substrate', this.substrate, '--rows', rowsFile, '--out', outFile, ...(this.rulebookFile ? ['--rulebook', this.rulebookFile] : [])],
        now == null ? undefined : { env: { ...pythonEnv(), FORMULA_NOW: now } });
      return JSON.parse(fs.readFileSync(outFile, 'utf8'));
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  }

  async read(tableName, fields, where) {
    const table = this.ws.table(tableName);
    const tables = await this.evaluate();
    if (tables[tableName] == null) throw new Error(`The ${this.substrate} build does not compute ${tableName}`);
    return select(table, tables[tableName], fields, where);
  }

  async answers() { return this.evaluate(); }

  // The time a page shows for a read that began at `started`. This engine computes every table
  // at once and keeps the answer until a row changes, so the time is that computation's, however
  // short the read was (a read of the kept answer takes about a millisecond).
  tookMs() { return this.lastMs; }
}

// ---------------------------------------------------------------------------
// Postgres: the live rows mirrored into the base tables, values read from views
// ---------------------------------------------------------------------------
// A field of type closure is no column of its table's view: Postgres writes it as a view of its
// own (vw_<edge>_closure), which the fields that count it read. Asked for with a row, it is blank.
const inView = (f) => f.type !== 'closure';

class PostgresEngine {
  constructor({ ws, databaseUrl, slug }) {
    this.ws = ws;
    this.databaseUrl = databaseUrl;
    this.slug = slug;
    this.pool = openPool({ connectionString: databaseUrl, max: 4, connectionTimeoutMillis: 8000 });   // a database that does not answer is reported, never waited on
    this.synced = {};                  // table -> the workspace version its base table holds
    this.filled = {};                  // base table -> the id it had in the database when this engine filled it
    this.names = null;                 // table -> { base, view, baseCols: {field: col}, viewCols: {field: col} }
    this.queue = Promise.resolve();
    this.lastMs = null;
  }

  forget() { this.synced = {}; this.filled = {}; this.names = null; }

  async status() {
    try {
      const r = await this.pool.query("SELECT count(*)::int AS n FROM information_schema.views WHERE table_schema = current_schema() AND table_name LIKE 'vw\\_%'");
      if (r.rows[0].n === 0) return { ok: false, reason: `the database ${databaseName(this.databaseUrl)} has no vw_* views; load it by building the project ${this.slug} (effortless build there)` };
      return { ok: true };
    } catch (e) {
      return { ok: false, reason: `cannot reach the database ${databaseName(this.databaseUrl)}: ${e.message}` };
    }
  }

  // Which base table, view and columns each rulebook table and field is, read
  // from the database itself (never rebuilt from a naming rule).
  async mapping() {
    if (this.names) return this.names;
    const cols = await this.pool.query("SELECT table_name, column_name, data_type FROM information_schema.columns WHERE table_schema = current_schema() ORDER BY table_name, ordinal_position");
    const byRelation = {}, typeOf = {};
    for (const { table_name, column_name, data_type } of cols.rows) { (byRelation[table_name] ||= []).push(column_name); typeOf[`${table_name}.${column_name}`] = data_type; }
    const relations = Object.keys(byRelation);
    // Each base table's primary key (its columns, in the key's order): the mirror writes a row by it (sync).
    const keys = await this.pool.query(`SELECT c.relname, a.attname FROM pg_index i JOIN pg_class c ON c.oid = i.indrelid
      JOIN LATERAL unnest(i.indkey) WITH ORDINALITY k(attnum, n) ON true JOIN pg_attribute a ON a.attrelid = c.oid AND a.attnum = k.attnum
      WHERE i.indisprimary AND c.relnamespace = current_schema()::regnamespace ORDER BY c.relname, k.n`);
    const keyOf = {};
    for (const { relname, attname } of keys.rows) (keyOf[relname] ||= []).push(attname);
    const names = {};
    for (const [name, table] of Object.entries(this.ws.tables)) {
      const base = relations.find((r) => !r.startsWith('vw_') && norm(r) === norm(name));
      const view = relations.find((r) => r.startsWith('vw_') && norm(r.slice(3)) === norm(name));
      if (!base || !view) { names[name] = null; continue; }   // a table the database build leaves out (__meta__)
      const pick = (relation, fields) => Object.fromEntries(fields.map((f) => {
        const col = byRelation[relation].find((c) => norm(c) === norm(f)) ?? cutShort(byRelation[relation], f, fields);
        if (!col) throw new Error(`${relation} has no column for ${name}.${f}: the database is from another build; reload it`);
        return [f, col];
      }));
      names[name] = { base, view, baseCols: pick(base, table.stored), viewCols: pick(view, table.fields.filter(inView).map((f) => f.name)), key: keyOf[base] ?? null, columns: byRelation[base].map((c) => ({ name: c, type: typeOf[`${base}.${c}`] })) };
    }
    this.names = names;
    return names;
  }

  // Brings the base tables level with the live rows: every table that changed
  // since it was last written is replaced, in one transaction.
  // `synced` is true only of the tables it was written into. A build's database step, and any
  // reset, drops the project's tables and loads them again from the rulebook file; they come back
  // under new ids, holding the file's rows. When a table this engine filled is no longer the one
  // there, everything is mirrored again and the names are read again.
  sync() {
    this.queue = this.queue.catch(() => {}).then(async () => {
      const { ids, names } = await this.current();
      const changed = Object.keys(this.ws.tables).filter((t) => names[t] && this.synced[t] !== this.ws.tableVersion[t]);
      if (!changed.length) return;
      const stale = await this.inKeyOrder(changed, names);
      const plan = this.planFor(stale, names, (t) => this.ws.rows(t));
      const client = await this.pool.connect();
      try {
        await client.query('BEGIN');
        const versions = {};
        for (const p of plan) versions[p.t] = this.ws.tableVersion[p.t];
        await this.writePlan(client, plan);
        await client.query('COMMIT');
        Object.assign(this.synced, versions);
        for (const t of stale) this.filled[names[t].base] = ids[names[t].base];
      } catch (e) {
        await client.query('ROLLBACK');
        throw e;
      } finally {
        client.release();
      }
    });
    return this.queue;
  }

  // Rows that are not the live ones (HermiT's self links stated on a scratch copy, lib/owl.mjs): written into the base tables inside a
  // transaction, every view read in it, and the transaction rolled back. Nobody else ever sees those rows (a transaction's writes are its
  // own until it commits, and this one never does), the live rows' mirror is as it was, and nothing is kept. In this engine's turn, so no
  // write of the live rows meets it half way. Only the tables whose rows are not the mirror's are written (a write to a table empties the
  // generated caches that read it, and reading every view after writing every table took two minutes for her ten people), and only the
  // views of `only` are read when it names them (the tables the caller reads; every view otherwise).
  evaluateRows(data, { only = null } = {}) {
    this.queue = this.queue.catch(() => {}).then(async () => {
      const { names } = await this.current();
      const tables = Object.keys(this.ws.tables).filter((t) => names[t]);
      const differ = tables.filter((t) => this.synced[t] !== this.ws.tableVersion[t] || JSON.stringify(data[t] ?? []) !== JSON.stringify(this.ws.rows(t)));
      const plan = this.planFor(await this.inKeyOrder(differ, names), names, (t) => data[t] ?? []);
      const client = await this.pool.connect();
      try {
        await client.query('BEGIN');
        await this.writePlan(client, plan);
        // The generated caches refill when a transaction commits (a deferred trigger), and this one never does: the refill is run now, or every
        // view read below computes without them (a minute and a half for her ten people, where the committed rows read in a quarter of a second).
        await client.query('SET CONSTRAINTS ALL IMMEDIATE');
        const now = nowOf(this.ws);
        if (now != null) await client.query("SELECT set_config('erb.now', $1, true)", [now]);
        const out = {};
        for (const t of only ? tables.filter((x) => only.includes(x)) : tables) {
          const cols = this.ws.table(t).fields.filter(inView).map((f) => `${ident(names[t].viewCols[f.name])} AS "${f.name}"`).join(', ');
          out[t] = (await client.query(`SELECT ${cols} FROM ${names[t].view}`)).rows;
        }
        return out;
      } finally {
        await client.query('ROLLBACK').catch(() => {});
        client.release();
      }
    });
    return this.queue;
  }

  // The tables' names, read again when a build's database step or a reset made the tables anew (new ids): everything is then mirrored again.
  async current() {
    const there = await this.pool.query("SELECT relname, oid::text AS id FROM pg_class WHERE relkind = 'r' AND relnamespace = current_schema()::regnamespace");
    const ids = Object.fromEntries(there.rows.map((r) => [r.relname, r.id]));
    if (Object.entries(this.filled).some(([base, id]) => ids[base] !== id)) this.forget();
    return { ids, names: await this.mapping() };
  }

  // The tables to write, in the keys' order.
  // The database has foreign keys (a stage's, and Dev's now). Replacing a table drops the rows that
  // point at it, so every table that points at a replaced one is replaced with it, and the whole is
  // done in the keys' own order: rows of the tables pointed at are removed last and put back first.
  // This is the cascade, made here because the rows are all this engine's: it can never fail on a key.
  async inKeyOrder(changed, names) {
    const fks = (await this.pool.query(`SELECT c.relname AS child, p.relname AS parent FROM pg_constraint k
      JOIN pg_class c ON c.oid = k.conrelid JOIN pg_class p ON p.oid = k.confrelid
      WHERE k.contype = 'f' AND c.relnamespace = current_schema()::regnamespace AND c.oid <> p.oid`)).rows;
    const tableOf = Object.fromEntries(Object.entries(names).filter(([, n]) => n).map(([t, n]) => [n.base, t]));
    const inSet = new Set(changed);
    for (let grew = true; grew;) {
      grew = false;
      for (const { child, parent } of fks) {
        const c = tableOf[child], p = tableOf[parent];
        if (c && p && inSet.has(p) && !inSet.has(c)) { inSet.add(c); grew = true; }
      }
    }
    const stale = [];                                  // parents before children
    for (const pending = new Set(inSet); pending.size;) {
      const ready = [...pending].filter((t) => !fks.some(({ child, parent }) => tableOf[child] === t && tableOf[parent] && tableOf[parent] !== t && pending.has(tableOf[parent])));
      const next = ready.length ? ready : [...pending].slice(0, 1);   // a cycle of keys: in the order given
      for (const t of next) { stale.push(t); pending.delete(t); }
    }
    return stale;
  }

  // Only the rows that differ are written: new rows inserted (tables pointed at first), changed rows updated, rows that are gone
  // deleted (tables that point first), each found by the base table's primary key against what the database holds now. A write
  // then touches only those rows, so the generated caches refill only what they reach (rulebook-to-postgres's narrowed refill).
  // Until 2026-12-20 every table was emptied and filled again on every change: each change was a whole load of the database, every
  // cache emptied and refilled, 45 s over a world of 1,025 (testing/scale/scale.test.mjs, testing/app/postgres-writes-what-changed.test.mjs).
  // A table with no primary key (none is generated so, but the database is not ours to assume) is replaced whole, as before.
  planFor(stale, names, rowsOfTable) {
    return stale.map((t) => {
      const { base, baseCols, key, columns } = names[t];
      const rows = rowsOfTable(t).map((row) => Object.fromEntries(Object.entries(baseCols).map(([f, c]) => [c, row[f] ?? null])));
      const keyed = key && key.every((k) => Object.values(baseCols).includes(k));
      return { t, base, rows, json: JSON.stringify(rows), key: keyed ? key : null, rest: keyed ? columns.filter((c) => !key.includes(c.name)) : null };
    });
  }

  async writePlan(client, plan) {
    const rowsOf = (p) => `json_populate_recordset(null::${p.base}, $1::json)`;
    const same = (p, a, b) => p.key.map((k) => `${a}.${ident(k)} = ${b}.${ident(k)}`).join(' AND ');
    for (const p of plan.filter((x) => x.key && x.rows.length)) {
      await client.query(`INSERT INTO ${p.base} SELECT n.* FROM ${rowsOf(p)} n WHERE NOT EXISTS (SELECT 1 FROM ${p.base} b WHERE ${same(p, 'b', 'n')})`, [p.json]);
      // (a column of a type with no equality, json, is compared as its text)
      const cmp = (a) => p.rest.map((c) => `${a}.${ident(c.name)}${['json', 'xml', 'point'].includes(c.type) ? '::text' : ''}`).join(', ');
      if (p.rest.length) await client.query(`UPDATE ${p.base} b SET (${p.rest.map((c) => ident(c.name)).join(', ')}) = ROW(${p.rest.map((c) => `n.${ident(c.name)}`).join(', ')})
        FROM ${rowsOf(p)} n WHERE ${same(p, 'b', 'n')} AND ROW(${cmp('b')}) IS DISTINCT FROM ROW(${cmp('n')})`, [p.json]);
    }
    for (const p of [...plan].reverse()) {
      // not TRUNCATE: a stage's app role may delete rows but is refused TRUNCATE ("permission denied for table")
      if (!p.key) await client.query(`DELETE FROM ${p.base}`);
      else await client.query(`DELETE FROM ${p.base} b WHERE NOT EXISTS (SELECT 1 FROM ${rowsOf(p)} n WHERE ${same(p, 'b', 'n')})`,
        [JSON.stringify(p.rows.map((r) => Object.fromEntries(p.key.map((k) => [k, r[k]]))))]);
    }
    for (const p of plan.filter((x) => !x.key && x.rows.length)) await client.query(`INSERT INTO ${p.base} SELECT * FROM ${rowsOf(p)}`, [p.json]);
  }

  async read(tableName, fields, where) {
    const table = this.ws.table(tableName);
    await this.sync();
    const names = (await this.mapping())[tableName];
    if (!names) throw new Error(`The Postgres build has no view for ${tableName}`);
    const wanted = fields || table.fields.map((f) => f.name);
    for (const f of wanted) if (!table.byName[f]) throw new Error(`${tableName} has no field ${f}`);
    // (a column is named as an identifier: a field called From is the column "from", which Postgres reads as a keyword when it is bare)
    const col = (f) => { if (!names.viewCols[f]) throw new Error(`${tableName}.${f} is no column of ${names.view}`); return ident(names.viewCols[f]); };
    const params = [];
    const conditions = Object.entries(where || {}).map(([f, v]) => { params.push(v); return `${col(f)} = $${params.length}`; });
    // A closure field is asked of no column: its cell comes back blank (see inView).
    const columns = wanted.filter((f) => inView(table.byName[f]));
    const selected = columns.length ? columns.map((f) => `${col(f)} AS "${f}"`).join(', ') : '1';
    const sql = `SELECT ${selected} FROM ${names.view}${conditions.length ? ` WHERE ${conditions.join(' AND ')}` : ''}`;
    const result = await this.pool.query(sql, params);
    return result.rows.map((row) => Object.fromEntries(wanted.map((f) => [f, normalize(row[f], table.byName[f].datatype)])));
  }

  // Every view, read for the rows as they are. Readings that overlap, for the same rows, are one reading: the street asks every few
  // seconds, the graph and the header ask too, and each used to read every view again. With the database slow (a busy machine), the
  // readings took longer than the pages wait between asking, so they piled up and a page showed a change a quarter of a minute late
  // (2026-12-13). Nothing is kept: when the reading ends it is gone, and the next asking reads the views again.
  async answers() {
    const at = this.ws.version, now = nowOf(this.ws);
    if (this.reading && this.reading.at === at && this.reading.now === now) return this.reading.rows;
    const rows = this.readViews(now);
    this.reading = { at, now, rows };
    try { return await rows; } finally { if (this.reading && this.reading.rows === rows) this.reading = null; }
  }

  async readViews(now = null) {
    await this.sync();
    const names = await this.mapping();
    const started = Date.now();
    const out = {};
    const read = async (query) => {
      for (const [name, table] of Object.entries(this.ws.tables)) {
        if (!names[name]) { out[name] = null; continue; }
        const cols = table.fields.filter(inView).map((f) => `${ident(names[name].viewCols[f.name])} AS "${f.name}"`).join(', ');
        out[name] = (await query(`SELECT ${cols} FROM ${names[name].view}`)).rows;
      }
    };
    if (now == null) await read((sql) => this.pool.query(sql));
    else {
      // Every view of one reading at the one instant: erb.now for this transaction only (the generated SQL reads it first).
      const client = await this.pool.connect();
      try {
        await client.query('BEGIN');
        await client.query("SELECT set_config('erb.now', $1, true)", [now]);
        await read((sql) => client.query(sql));
        await client.query('COMMIT');
      } catch (e) { await client.query('ROLLBACK').catch(() => {}); throw e; } finally { client.release(); }
    }
    this.lastMs = Date.now() - started;
    return out;
  }

  // The time a page shows for a read that began at `started`: the read's own, since Postgres
  // keeps no answer and computes a view each time the view is read.
  tookMs(started) { return Date.now() - started; }
}

// The live rows mirrored into another database built from the same rulebook (a rulebook editor's own: it
// shows its base tables, so it follows along when they are level with the rows here). The same mirror the
// Postgres engine writes, never a second one.
export const mirrorOf = (options) => new PostgresEngine(options);

// ---------------------------------------------------------------------------
// One rulebook's engines: ws holds its live rows, projectDir its generated substrates and
// databaseUrl its database. Which engines there are is the Engines table of the app's
// rulebook (engineRows); a second rulebook of the same app (the SDLAF model) is run by the
// same engines over its own rows, folder and database.
// rulebookFile: the rulebook the substrates were generated from, when it is not where the platform's convention puts it
// (the world's tables, which a build step writes from the stored rulebook).
// settingsDir: the project whose effortless.json holds the build parameters the substrates were generated under, when the folder has none of its own.
export function createEngines({ ws, projectDir, databaseUrl, engineRows = () => ws.rows('Engines'), rulebookFile = null, settingsDir = null }) {
  const slug = path.basename(projectDir);
  const implementations = {
    postgres: () => new PostgresEngine({ ws, databaseUrl, slug }),
    typescript: () => new TypeScriptSdkEngine({ ws, projectDir }),
    owl: () => new LiveSubstrateEngine({ ws, substrate: 'effortless-owl', projectDir, rulebookFile, requires: ['effortless-owl/src/ontology.owl', 'effortless-owl/src/rules.shacl.ttl', 'effortless-owl/src/manifest.json'] }),
  };
  const made = {};
  const rowsOf = () => [...engineRows()].sort((a, b) => a.SortOrder - b.SortOrder);

  function get(id) {
    const row = rowsOf().find((e) => e.EngineId === id);
    if (!row) throw new Error(`The rulebook's Engines table has no engine ${JSON.stringify(id)}`);
    if (!implementations[id]) throw new Error(`Engine ${id} is in the rulebook's Engines table but this app has no implementation for it`);
    return (made[id] ||= implementations[id]());
  }

  return {
    get,
    defaultId: () => (rowsOf().find((e) => e.IsDefault) || rowsOf()[0]).EngineId,
    async list() {
      return Promise.all(rowsOf().map(async (row) => {
        const status = await get(row.EngineId).status();
        return { id: row.EngineId, label: row.Label, substrate: row.Substrate, description: row.Description, isDefault: !!row.IsDefault, ...status, lastMs: get(row.EngineId).lastMs };
      }));
    },
    forgetSchema() { if (made.postgres) made.postgres.forget(); },
    // The database is let go of (its connections closed): for a set of engines that is done with.
    async close() { if (made.postgres) await made.postgres.pool.end(); },

    // Every available engine's answers for the live rows, compared by the
    // conformance harness's own rule (orchestration/live_substrates.py compare).
    // whole: every differing cell and every missing row, for whoever reads the answer cell by cell (the validator); a page's message shows the first of them.
    // at: the instant the comparison is for, when the rows' holder pins one (a world whose clock runs: tables-engine.mjs). Each engine reads the pinned
    // instant as it starts (ws.now), so it is set right before each is asked: a look at the world made meanwhile pins an instant of its own, and without
    // this the engines asked after it answered for another second than the ones asked before (cells that read the clock "differed", 2026-12-24).
    async compare({ whole = false, at = undefined } = {}) {
      const started = Date.now();
      const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'worlds-compare-'));
      try {
        const args = [LIVE, 'compare', '--project-dir', projectDir, ...(rulebookFile ? ['--rulebook', rulebookFile] : []), ...(settingsDir ? ['--settings', settingsDir] : []), '--answers'];
        const used = [], skipped = [];
        for (const row of rowsOf()) {
          const engine = get(row.EngineId);
          const status = await engine.status();
          if (!status.ok) { skipped.push({ id: row.EngineId, label: row.Label, reason: status.reason }); continue; }
          const file = path.join(dir, `${row.EngineId}.json`);
          if (at !== undefined) ws.now = at;
          const answering = engine.answers();          // (asked in the same breath as the instant is set: the engine reads it before it first waits)
          fs.writeFileSync(file, JSON.stringify(await answering));
          // The engine's own time to compute these rows. answers() is often a cache read
          // (the page already computed them), so timing the call here would show that read.
          used.push({ id: row.EngineId, label: row.Label, ms: engine.lastMs });
          args.push(`${row.EngineId}=${file}`);
        }
        if (used.length < 2) throw new Error(`Only ${used.length} engine is available to compare: ${skipped.map((s) => `${s.label}: ${s.reason}`).join('; ')}`);
        const outFile = path.join(dir, 'compare.json');
        await runPython([...args, '--out', outFile]);
        const result = JSON.parse(fs.readFileSync(outFile, 'utf8'));
        return {
          engines: used, skipped, cells: result.cells, differingCount: result.differing.length, missingRowCount: result.missingRows.length,
          differing: whole ? result.differing : result.differing.slice(0, 100), missingRows: whole ? result.missingRows : result.missingRows.slice(0, 50), elapsedMs: Date.now() - started,
        };
      } finally {
        fs.rmSync(dir, { recursive: true, force: true });
      }
    },
  };
}
