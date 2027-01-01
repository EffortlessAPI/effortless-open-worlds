#!/usr/bin/env node
// Every test of this repository, one file at a time, with what each said and how long it took.
//
// The tests run on demand (CLAUDE.md), and until 2026-12-22 there was no one command for all of them and no record of which
// were green: a reader could not tell a test that fails today from one that has failed for a week. This is that command.
// One file at a time on purpose: each test starts apps on ports and databases of its own, and many share a machine's
// Postgres and Chrome.
//
//   node testing/run-all.mjs                      every test file
//   node testing/run-all.mjs street garage        only files whose path contains one of these words
//   node testing/run-all.mjs --under 30           only files that took at most 30 s the last time they were timed (the quick ones)
//   node testing/run-all.mjs --over 30            only files that took more than 30 s, and files in no record (the complement of --under: the nightly run)
//   node testing/run-all.mjs --red                only files that were red in the last record
//   node testing/run-all.mjs --unrecorded         only files that are in no record yet (a test written since the last recording)
//   node testing/run-all.mjs --under 30 --shard 2/4   the second of four parts of them, for machines that run the parts at the same time (shard.mjs)
//   node testing/run-all.mjs --record             also write testing/test-record.json (committed: what is green, and each file's time)
//
// A file is red when `node --test` exits non-zero, runs past its limit (TEST_LIMIT_SECONDS, 20 minutes unless said), or when all
// its tests were skipped or todo (run-verdict.mjs).
// Each file's output is kept in testing/.run-all/<file>.log (git-ignored). Exit 1 when any file is red.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { verdict } from './run-verdict.mjs';
import { shard } from './shard.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.dirname(HERE);
const RECORD = path.join(HERE, 'test-record.json');
const LOGS = path.join(HERE, '.run-all');
const LIMIT = Number(process.env.TEST_LIMIT_SECONDS || 1200) * 1000;

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const valueOf = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : null);
const words = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--under' && args[i - 1] !== '--over' && args[i - 1] !== '--shard');

function testFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (e.name.startsWith('.') || e.name === 'node_modules') return [];
    const at = path.join(dir, e.name);
    return e.isDirectory() ? testFiles(at) : e.name.endsWith('.test.mjs') ? [path.relative(ROOT, at)] : [];
  }).sort();
}

const record = fs.existsSync(RECORD) ? JSON.parse(fs.readFileSync(RECORD, 'utf8')) : { files: {} };
let files = testFiles(HERE);
if (words.length) files = files.filter((f) => words.some((w) => f.includes(w)));
if (flag('--under')) {
  const most = Number(valueOf('--under'));
  files = files.filter((f) => record.files[f] && record.files[f].seconds <= most);
}
// The complement of --under, so the two together run every file once: a file in no record has no time, and is in this set.
if (flag('--over')) {
  const most = Number(valueOf('--over'));
  files = files.filter((f) => !record.files[f] || record.files[f].seconds > most);
}
if (flag('--red')) files = files.filter((f) => record.files[f] && !record.files[f].green);
if (flag('--unrecorded')) files = files.filter((f) => !record.files[f]);
if (flag('--shard')) files = shard(files, (f) => record.files[f]?.seconds, valueOf('--shard'));
if (!files.length) { console.error('No test file matches.'); process.exit(1); }

// The tests' own needs (CLAUDE.md): the python3 of /usr/local/bin has psycopg2, rdflib and owlrl; the effortless command is a .NET program.
const env = { ...process.env, PATH: ['/usr/local/bin', '/usr/local/share/dotnet', process.env.PATH].join(path.delimiter) };

function run(file) {
  return new Promise((resolve) => {
    const started = Date.now();
    const log = path.join(LOGS, file.replace(/[\\/]/g, '__') + '.log');
    const out = fs.createWriteStream(log);
    // The counts below are read from TAP's "# pass 3". Which reporter Node writes into a pipe differs by version (20 writes TAP, 21.7 the
    // "spec" one, whose line is "ℹ pass 3"), and under the other one every file was recorded with 0 passed: so the reporter is named.
    const child = spawn(process.execPath, ['--test', '--test-reporter=tap', file], { cwd: ROOT, env, stdio: ['ignore', 'pipe', 'pipe'], detached: true });
    child.stdout.pipe(out, { end: false });
    child.stderr.pipe(out, { end: false });
    let late = false;
    const timer = setTimeout(() => { late = true; try { process.kill(-child.pid, 'SIGKILL'); } catch { /* it ended by itself */ } }, LIMIT);
    child.on('close', (code) => {
      clearTimeout(timer);
      out.end();
      const text = fs.readFileSync(log, 'utf8');
      const { green, pass, fail, skipped, why } = verdict({ code, late, limitSeconds: LIMIT / 1000, text });
      resolve({ green, seconds: Math.round((Date.now() - started) / 1000), pass, fail, skipped, ...(why ? { why } : {}) });
    });
  });
}

// A Mac that goes to sleep in the middle of a run stops every clock a test waits on: on 2026-12-24 a run left alone overnight slept
// for five to sixteen minutes at a time, came back with five files red on timeouts and 169 minutes on a suite that takes 65, and
// recorded those times (which --under reads). So the run keeps the machine awake for as long as it lasts (macOS's own caffeinate;
// it ends when this process does). A lid closed with no display attached still sleeps: nothing here can stop that.
if (process.platform === 'darwin') spawn('caffeinate', ['-is', '-w', String(process.pid)], { stdio: 'ignore' }).on('error', () => { console.error('caffeinate was not found: a sleeping machine will spoil this run'); }).unref();

fs.mkdirSync(LOGS, { recursive: true });
const results = {};
let red = 0;
for (const [i, file] of files.entries()) {
  const r = await run(file);
  results[file] = r;
  if (!r.green) red += 1;
  console.log(`${r.green ? 'ok ' : 'RED'} ${String(i + 1).padStart(3)}/${files.length} ${String(r.seconds).padStart(5)} s  ${file}  (${r.pass} pass, ${r.fail} fail${r.skipped ? `, ${r.skipped} skipped` : ''}${r.why ? `, ${r.why}` : ''})`);
  if (flag('--record')) {
    Object.assign(record.files, { [file]: r });
    for (const known of Object.keys(record.files)) if (!fs.existsSync(path.join(ROOT, known))) delete record.files[known];
    record.files = Object.fromEntries(Object.entries(record.files).sort(([a], [b]) => a.localeCompare(b)));
    fs.writeFileSync(RECORD, JSON.stringify(record, null, 1) + '\n');     // after every file: a run that is stopped keeps what it learned
  }
}
console.log(`\n${files.length - red} of ${files.length} files green${red ? `; red:\n${Object.keys(results).filter((f) => !results[f].green).map((f) => `  ${f}`).join('\n')}` : ''}`);
process.exit(red ? 1 : 0);
