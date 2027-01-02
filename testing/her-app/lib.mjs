// Shared by the tests that compare this project with Jessica Talisman's live page:
// her page (downloaded and run), this project's app (its real server, on its own
// test database), and a seeded random generator.
import vm from 'node:vm';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import net from 'node:net';
import { execFile, execFileSync, spawn } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import { layWorld } from '../../app/lib/layworld.mjs';

// Every wall-clock limit of the tests (typescript-speed, tables-engine, app, hosted-visualizer, four-generations, scale) is its figure times this.
// The figures were measured on the owner's machine; a slower machine (a GitHub runner's cores) says so with SPEED_FACTOR=<number> (default 1), the
// one place a limit is scaled. It never hides a result: the failure message still prints the time taken.
export const SPEED_FACTOR = (() => { const f = Number(process.env.SPEED_FACTOR ?? 1); if (!(f >= 1)) throw new Error(`SPEED_FACTOR must be a number of at least 1, got ${process.env.SPEED_FACTOR}`); return f; })();
export const PROJECT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const SLUG = path.basename(PROJECT);
// The tests never touch the database the running app uses: they keep their own, every name beginning with this.
const TEST_DB = `erb_${SLUG.replace(/-/g, '_')}_test`;

// ------------------------------------------------------------------ this project's app
const psql = (db, q) => execFileSync('psql', ['-d', db, '-v', 'ON_ERROR_STOP=1', '-qAt', '-c', q], { encoding: 'utf8' }).trim();
const exists = (db) => psql('postgres', `SELECT 1 FROM pg_database WHERE datname = '${db}'`) === '1';
// The build's database: this build's SQL (postgres-bootstrap) loaded once, and what each app's own database is copied from
// (freshDatabase). No app runs on it. Its NAME says which build it holds, and a loaded one is never loaded again or dropped by
// a copy of the project at another build: until 2026-12-25 it had one name for every build (erb_<folder>_test), a copy whose
// build differed dropped it and loaded its own, and a film (the app exported at a pinned commit, in a folder of this name)
// and a test run here took it from each other while one of them was copying it (test-database-per-build.test.mjs).
// It is loaded under a name of this process's own and renamed when it is whole, so nobody copies half of one; when two
// processes load one build at once, the second finds the first's and drops its own.
// Returns its name.
const DAY = 24 * 3600 * 1000;
export function ensureTestDatabase(dir = PROJECT) {
  const sql = ['01-drop-and-create-tables.sql', '02-create-functions.sql', '03-create-views.sql']
    .map((f) => fs.readFileSync(path.join(dir, 'postgres-bootstrap', f), 'utf8')).join('\n');
  const stamp = crypto.createHash('sha256').update(sql).digest('hex').slice(0, 16);
  const db = `${TEST_DB}_build_${stamp}`, loading = `${TEST_DB}_loading_${process.pid}`;
  if (db.length > 63) throw new Error(`The build's database name ${db} is longer than Postgres keeps (63 characters): the project's folder name is too long`);
  const today = new Date().toISOString().slice(0, 10), says = `build:${stamp} used:${today}`;
  if (exists(db)) {
    // (the day it was last copied from: what retires it, below)
    if (psql('postgres', `SELECT shobj_description(oid, 'pg_database') FROM pg_database WHERE datname = '${db}'`) !== says) psql('postgres', `COMMENT ON DATABASE ${db} IS '${says}'`);
    return db;
  }
  console.log(`(loading the build's database ${db})`);
  psql('postgres', `DROP DATABASE IF EXISTS ${loading} WITH (FORCE)`);
  execFileSync('createdb', [loading]);
  try {
    execFileSync('bash', [path.join(dir, 'postgres-bootstrap', 'reset-rulebook-db.sh'), `postgresql://postgres@localhost:5432/${loading}`], { cwd: dir, stdio: 'ignore' });
    psql('postgres', `COMMENT ON DATABASE ${loading} IS '${says}'`);
    try { psql('postgres', `ALTER DATABASE ${loading} RENAME TO ${db}`); } catch (e) {
      if (!exists(db)) throw e;   // (another process loaded this same build meanwhile: its database is the one)
      psql('postgres', `DROP DATABASE ${loading} WITH (FORCE)`);
    }
  } catch (e) { psql('postgres', `DROP DATABASE IF EXISTS ${loading} WITH (FORCE)`); throw e; }
  // A build's database nobody copied from yesterday or today is dropped here, when another build is loaded (17 MB each; whoever
  // wants that build again loads it again), and so is one a process left half loaded (it has no "build:" yet and its process is gone).
  const others = psql('postgres', `SELECT datname || ' ' || coalesce(shobj_description(oid, 'pg_database'), '') FROM pg_database WHERE datname LIKE '${TEST_DB.replace(/_/g, '\\_')}\\_build\\_%' OR datname LIKE '${TEST_DB.replace(/_/g, '\\_')}\\_loading\\_%'`);
  for (const line of others.split('\n').filter(Boolean)) {
    const [name, , used] = line.split(' ');
    const pid = Number(name.match(/_loading_(\d+)$/)?.[1]);
    const stale = pid ? !alive(pid) : name !== db && (!used || Date.parse(today) - Date.parse(used.slice(5)) > DAY);
    if (stale) psql('postgres', `DROP DATABASE IF EXISTS ${name}`);
  }
  return db;
}
const alive = (pid) => { try { process.kill(pid, 0); return true; } catch (e) { return e.code === 'EPERM'; } };

// A database as the build loads it from the rulebook file, made again under this name (a copy of the
// build's database, which takes a quarter of a second). Each app a test starts runs on one of its own:
// the app keeps its versions there (the RulebookVersions table), so two apps on one database would
// number each other's Saves. Returns its address.
// Each such database is dropped when the test's process ends (test-databases.test.mjs: 170 were left on 2026-12-17), unless the
// test says `keep` (a copy of the site that outlives the process that started it: copy-as-process/stop-copy.mjs drops it).
const testDatabases = new Set();
process.on('exit', () => {
  for (const db of testDatabases) {
    try { psql('postgres', `DROP DATABASE IF EXISTS ${db} WITH (FORCE)`); } catch (e) { console.error(`The test database ${db} could not be dropped: ${e.message}`); }
  }
});
const made = (name, keep) => { if (!keep) testDatabases.add(name); return name; };
export function freshDatabase(name, { keep = false } = {}) {
  made(name, keep);
  const build = ensureTestDatabase();
  psql('postgres', `DROP DATABASE IF EXISTS ${name} WITH (FORCE)`);
  execFileSync('createdb', ['-T', build, name]);
  return `postgresql://postgres@localhost:5432/${name}`;
}
// The same database made again the slow way, as a build's database step does it (scripts/erb_project.py
// reset_db): dropped, created and loaded by the build's reset script. Its tables are new tables (a copy of
// the test database keeps the test database's table ids, which is how the Postgres engine tells a reload).
// It does not hold up the test's process while the build's script runs, as a build does not hold up the app's clients: on GitHub's runner the script
// takes longer than the app keeps an idle connection open (5 s), and a test blocked that long never heard the app close the connection it had used
// last, sent its next request down it and got "fetch failed" (ECONNRESET; app.test.mjs, every night from 2026-12-24 to 2026-12-26).
export async function loadDatabase(name) {
  made(name, false);
  psql('postgres', `DROP DATABASE IF EXISTS ${name} WITH (FORCE)`);
  execFileSync('createdb', [name]);
  const url = `postgresql://postgres@localhost:5432/${name}`;
  await promisify(execFile)('bash', [path.join(PROJECT, 'postgres-bootstrap', 'reset-rulebook-db.sh'), url], { cwd: PROJECT, maxBuffer: 64 * 1024 * 1024 });
  return url;
}

// The app's real server on a test port, and a client that sends every request to one engine.
// A test's app needs its port to itself. When another process holds it (a second test run, a copy
// of the app started by hand), the test's app cannot listen and the test would go on talking to the
// other one: on 2026-11-29 the Excel round trip failed with "An export is already running" in a
// fresh app that was not the test's. Said here, before anything starts.
async function portFree(port) {
  // Anything that takes a connection there holds it (a listener on 127.0.0.1 and one on every address alike).
  // The app of the test before, stopped a moment ago, may still be on its way out: it gets 5 s.
  const taken = () => new Promise((resolve) => {
    const probe = net.connect({ port, host: '127.0.0.1' });
    probe.once('connect', () => { probe.destroy(); resolve(true); });
    probe.once('error', () => resolve(false));
  });
  for (let i = 0; i < 25 && await taken(); i++) await new Promise((r) => setTimeout(r, 200));
  if (await taken()) throw new Error(`Port ${port} is already in use by another process (another test run, or a copy of the app): stop it, then run the test again`);
}

export async function startApp({ port = 43298, engine, env = {} }) {
  await portFree(port);
  // The app's own database, as the build loads it (one per port, made again each time), unless the test names one.
  const databaseUrl = env.DATABASE_URL || freshDatabase(`${TEST_DB}_${port}`);
  const base = `http://127.0.0.1:${port}`;
  // The app runs on a copy of the tests' own world (worldHub) unless the test names a rulebook: never on the project's own file.
  const rulebook = env.RULEBOOK_PATH ? {} : { RULEBOOK_PATH: copyOf(worldHub()) };
  const server = spawn('node', ['server.js'], { cwd: path.join(PROJECT, 'app'), env: { ...process.env, PORT: String(port), TABLES_EDITOR_PG_PORT: '1', TABLES_EDITOR_UI_PORT: '1', ...rulebook, ...(env.RUN_AS === undefined && !env.WORLD_COPY_START ? { RUN_AS: 'engine' } : {}), ...env, DATABASE_URL: databaseUrl,
    STOP_WHEN_PID_GONE: String(process.pid) }, stdio: ['ignore', 'pipe', 'pipe'] });   // (the app, and any copy of the site it starts, stops when this test's process is gone, however it went: server.js)
  let log = '';
  server.stdout.on('data', (d) => { log += d; });
  server.stderr.on('data', (d) => { log += d; });
  const api = async (method, url, body) => {
    const r = await fetch(base + url, { method, headers: { 'content-type': 'application/json', ...(engine ? { 'X-ERB-Backend': engine } : {}) }, body: body ? JSON.stringify(body) : undefined });
    const j = await r.json();
    if (!r.ok) throw new Error(`${method} ${url}: ${j.error}`);
    return j;
  };
  for (let i = 0; ; i++) {
    // An app that has exited is not the one answering (it lost its port after the check above).
    if (server.exitCode !== null) throw new Error(`The app exited (${server.exitCode}) before it answered:\n${log}`);
    try { await api('GET', '/api/health'); break; } catch (e) {
      if (i > 60) { server.kill(); throw new Error(`The app did not start:\n${log}`); }
      await new Promise((r) => setTimeout(r, 200));
    }
  }
  const health = await api('GET', '/api/health');
  const mine = engine && health.engines.find((e) => e.id === engine);
  if (engine && !mine) { server.kill(); throw new Error(`The app has no engine ${engine}; it has ${health.engines.map((e) => e.id).join(', ')}`); }
  if (mine && !mine.ok) { server.kill(); throw new Error(`Engine ${engine} is not available: ${mine.reason}`); }
  return { api, pid: server.pid, stop: () => server.kill(), log: () => log, engines: health.engines, databaseUrl };
}

// A message to the conversation, as its page sends it: POST /api/discuss starts it, GET /api/discuss/<id> says how it is going (each step as it is
// made), and the answer is { reply, actions, steps } when it is done. An error of the conversation is thrown, as the page shows it.
export async function discussed(api, body, { seen = () => {} } = {}) {
  const { id } = await api('POST', '/api/discuss', body);
  for (;;) {
    const talk = await api('GET', `/api/discuss/${id}`);
    seen(talk);
    if (!talk.running) { if (talk.error) throw new Error(talk.error); return talk; }
    await new Promise((r) => setTimeout(r, 100));
  }
}

// The tests' own world has every rule on. A test of what one rule concludes by itself switches them all off first, the way a reader does on the
// page (her five in rules, this rebuild's in addedRules): it never assumes version 1 starts with them off.
export async function everyRuleOff(api) {
  const page = await api('GET', '/api/page');
  for (const r of [...page.rules, ...page.addedRules]) if (r.is_enabled) await api('POST', `/api/rules/${encodeURIComponent(r.rule_id)}/switch`, { on: false });
  const still = await api('GET', '/api/page');
  const left = [...still.rules, ...still.addedRules].filter((r) => r.is_enabled).map((r) => r.rule_id);
  if (left.length) throw new Error(`Every rule was switched off and ${left.join(', ')} still on`);
}

// Her page as it opens, in the tests' own world: her own Reset button (the reset-original scenario), which switches her ten facts on, keeps the
// world's own facts listed and switched off, and switches every rule off. For a test written of her opening state (three child links from the
// Inverse rule, two mirrored links from the Symmetric one): until 2026-12-13 that state was version 1 itself. It is left unsaved, as her button leaves it.
export const herOpening = (api) => api('POST', '/api/scenarios/reset-original/run');

// ------------------------------------------------------------------ a seeded random generator
export function seeded(seed) {
  let state = seed >>> 0;
  const random = () => ((state = (state * 1664525 + 1013904223) >>> 0) / 4294967296);
  return { random, pick: (a) => a[Math.floor(random() * a.length)] };
}

// ------------------------------------------------------------------ the rulebooks as the repo commits them
// What a test starts from: the file at git's HEAD, written once to a temporary file. Never the
// project's own file, which holds whatever was last saved in the running app (2026-11-28: a Save
// of the owner's test world, Milo and Liam among them, failed nine tests that read it).
const committedFiles = {};
// A temporary folder for a test, removed when the test's process ends. Every test folder is made here: until
// 2026-12-02 each file made its own with fs.mkdtempSync and none was ever removed, and 2,486 of them (1.8 GB)
// filled the disk (testing/app/temp-folders.test.mjs).
const tempDirs = [];
process.on('exit', () => { for (const dir of tempDirs) fs.rmSync(dir, { recursive: true, force: true, maxRetries: 3 }); });
export function tempDir(prefix) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  tempDirs.push(dir);
  return dir;
}

// Where a test keeps the pictures it takes of a page: a folder of TEST_SHOTS when somebody wants to look at them afterwards
// (TEST_SHOTS=/some/folder node --test ...), else a temporary folder that goes with the test. Until 2026-12-22 twelve tests
// named a folder of one session's own scratch space on one machine, and failed for everybody once that folder was gone.
export function shotsDir(name) {
  if (!process.env.TEST_SHOTS) return tempDir(`shots-${name}-`);
  const dir = path.join(process.env.TEST_SHOTS, name);
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

export function committed(relative) {
  if (!committedFiles[relative]) {
    const text = execFileSync('git', ['show', `HEAD:./${relative}`], { cwd: PROJECT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
    const file = path.join(tempDir('worlds-committed-'), path.basename(relative));
    fs.writeFileSync(file, text);
    committedFiles[relative] = file;
  }
  return committedFiles[relative];
}
const HUB_RULEBOOK = 'effortless-rulebook/effortless-rulebook.json';
// The committed rulebook file itself: version 1 as it is today. Only for a test that is ABOUT the committed files (the README's counts, the files being
// level, what is published). A test of how the app behaves starts from worldHub().
export const committedHub = () => committed(HUB_RULEBOOK);
// The world the tests start from (owner, 2026-12-14, after making a six-person world the new version 1: thirty tests that expected Otto failed). Version 1
// is whatever world was last made the starting point, and it will change again; what a test checks is how the app behaves on a world it knows. So the tests
// have a world of their own, testing/fixtures/full-world.json (her eight individuals and two schools' worth of facts, every rule on: version 1 as it was
// until that day), laid over the COMMITTED build's rulebook files by the app's own layWorld (the fields, the words and the pages are today's; a field added
// since keeps the build's value). Made once for a test's process.
let world = null;
export function fullWorld() {
  if (!world) {
    const dir = tempDir('worlds-world-');
    const hub = path.join(dir, path.basename(HUB_RULEBOOK));
    fs.copyFileSync(committed(HUB_RULEBOOK), hub);
    layWorld({ hubPath: hub, world: JSON.parse(fs.readFileSync(path.join(PROJECT, 'testing', 'fixtures', 'full-world.json'), 'utf8')) });
    world = { hub };
  }
  return world;
}
export const worldHub = () => fullWorld().hub;
// The concept form of the tests' world, as the file the app writes for it (Make v1, and "write the concept file"). There is no committed one: the
// committed concept file is the concept form of the committed version 1, and beside the tests' world it is a file that "already said something other
// than the rulebook when this app started". The concept form is made from computed values, so the app itself makes it: an app on the tests' world is
// asked for its concept rulebook (GET /api/concepts/rulebook.json, the text writeConceptFile writes). Made once for a test's process.
let worldConceptFile = null;
export async function worldConcepts() {
  if (!worldConceptFile) {
    const port = 43261, engine = 'typescript';
    const app = await startApp({ engine, port });
    try {
      const res = await fetch(`http://127.0.0.1:${port}/api/concepts/rulebook.json`, { headers: { 'X-ERB-Backend': engine } });
      const text = await res.text();
      if (!res.ok) throw new Error(`The concept form of the tests' world could not be made: ${text}`);
      if (!JSON.parse(text).Things?.data?.length) throw new Error('The concept form of the tests\' world has no individuals');
      const file = path.join(tempDir('worlds-world-concepts-'), 'effortless-open-worlds-concepts.json');
      fs.writeFileSync(file, text);
      worldConceptFile = file;
    } finally { app.stop(); }
  }
  return worldConceptFile;
}
// The committed file itself, for an app to run on: a copy of the committed rulebook (version 1 as the build left it, every computed value
// baked in). Only for a test
// that is ABOUT the files as the build writes them (the download that must be the build's ontology/ file, the file page's view of a built file):
// the tests' world is written by the app's own writer, which stores no computed value. Returns the rulebook's path, for RULEBOOK_PATH.
export function committedWorld() {
  const dir = tempDir('worlds-committed-world-');
  const hub = path.join(dir, path.basename(HUB_RULEBOOK));
  fs.copyFileSync(committed(HUB_RULEBOOK), hub);
  return hub;
}
// A copy of a file in a folder of its own, for an app to save into (and keep its versions beside).
function copyOf(file) {
  const copy = path.join(tempDir('worlds-app-'), path.basename(file));
  fs.copyFileSync(file, copy);
  return copy;
}
