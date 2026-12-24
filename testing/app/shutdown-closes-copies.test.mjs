// Stopping the site closes the world engines it started, and keeps what was saved in them first (SIGINT / SIGTERM).
//
// Until 2026-12-23 the signal started the copies' async closeAll() and the editors' handler called process.exit(0) at once: the engines were
// never closed (the copy kept running, holding its port and its database) and what a person had saved in one was never pulled into their
// world. Now one shutdown (app/core/shutdown.mjs) pulls and closes every copy, waiting at most SHUTDOWN_LIMIT_MS, says what it skipped, and exits once.
//
// Run: node --test testing/app/shutdown-closes-copies.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { startApp, PROJECT } from '../her-app/lib.mjs';

const PORT = 44111;
const START = path.join(PROJECT, 'testing/app/copy-as-process/start-copy.mjs');
const STOP = path.join(PROJECT, 'testing/app/copy-as-process/stop-copy.mjs');
function visitor(origin) {
  let cookie = null;
  const ok = async (method, url, body) => {
    const r = await fetch(origin + url, { method, redirect: 'manual', headers: { 'content-type': 'application/json', ...(cookie ? { cookie } : {}) }, body: body ? JSON.stringify(body) : undefined });
    const set = r.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    const json = await r.json().catch(() => null);
    if (r.status !== 200) throw new Error(`${method} ${url}: ${r.status} ${json?.error ?? ''}`);
    return json;
  };
  return { ok };
}
const alive = (pid) => { try { process.kill(pid, 0); return true; } catch { return false; } };
const listeningPid = (port) => Number(spawnSync('lsof', ['-ti', `tcp:${port}`, '-sTCP:LISTEN'], { encoding: 'utf8' }).stdout.trim().split('\n')[0]);
const copyDir = (id) => path.join(os.tmpdir(), `worlds-copyproc-${id}`);
const savedVersions = (databaseUrl, name) => Number(execFileSync('psql', [databaseUrl, '-qAt', '-c', `SELECT count(*) FROM "vw_rulebook_versions" WHERE version_name = '${name}'`], { encoding: 'utf8' }).trim());
// The app, a person signed in, her house open in a copy with a save made there that the front has not pulled.
async function withASavedCopy(port, env, saveName) {
  const app = await startApp({ engine: 'typescript', port, env: { WORLD_COPY_START: START, WORLD_COPY_STOP: STOP, ...env } });
  const wendy = visitor(`http://localhost:${port}`);
  await wendy.ok('POST', '/api/join', { email: 'wendy@example.org' });
  await wendy.ok('POST', '/api/auth/simulated/sign-in', { email: 'wendy@example.org' });
  const home = await wendy.ok('GET', '/api/home');
  const opened = await wendy.ok('POST', '/api/houses/open', { facts: home.worlds[0].houses[0].key });
  const url = new URL(opened.url), copy = visitor(url.origin);
  await copy.ok('GET', url.pathname + url.search);
  await copy.ok('POST', '/api/rules/chain/switch', { on: false });
  assert.equal((await copy.ok('POST', '/api/world-admin/save', { name: saveName })).version, 2);
  const copyPid = Number(fs.readFileSync(path.join(copyDir(opened.copy), 'pid'), 'utf8'));
  return { app, copyId: opened.copy, copyPid, appPid: listeningPid(port) };
}
const waitGone = async (pid, ms) => { const began = Date.now(); while (alive(pid) && Date.now() - began < ms) await new Promise((r) => setTimeout(r, 100)); return !alive(pid); };

test('SIGTERM closes the copies and keeps what was saved in them before the site ends', async () => {
  const { app, copyId, copyPid, appPid } = await withASavedCopy(PORT, {}, 'Saved before shutdown');
  try {
    assert.ok(appPid > 0 && alive(copyPid));
    process.kill(appPid, 'SIGTERM');
    assert.ok(await waitGone(appPid, 20000), 'the site ended');
    assert.equal(alive(copyPid), false, 'the copy was stopped with the site');
    assert.equal(fs.existsSync(copyDir(copyId)), false, 'and what the stop command keeps was removed');
    assert.equal(savedVersions(app.databaseUrl, 'Saved before shutdown'), 1, 'what was saved in the copy was kept as a house of her world before the copy went');
  } finally { app.stop(); }
});

test('a copy that will not close does not hold the site for ever: the limit is said, and so is what was skipped', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'worlds-hang-stop-'));
  const hang = path.join(dir, 'hang-stop.mjs');
  fs.writeFileSync(hang, 'setTimeout(() => {}, 120000);\n');
  const { app, copyId, appPid } = await withASavedCopy(PORT + 1, { WORLD_COPY_STOP: hang, SHUTDOWN_LIMIT_MS: '3000' }, 'Saved, stop hangs');
  try {
    const began = Date.now();
    const log = app.log;
    process.kill(appPid, 'SIGTERM');
    assert.ok(await waitGone(appPid, 15000), 'the site ended although the stop command never did');
    assert.ok(Date.now() - began < 12000, `it ended within the limit (3 s) and a little more, not after ${Date.now() - began} ms`);
    assert.match(log(), /shutting down: .*3 s/i, 'it says the bound');
    assert.ok(log().includes(copyId), 'and names the copy it did not finish with');
    assert.equal(savedVersions(app.databaseUrl, 'Saved, stop hangs'), 1, 'what was saved was kept before the stop was asked');
  } finally {
    app.stop();
    execFileSync(process.execPath, [STOP], { env: { ...process.env, COPY_ID: copyId } });
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
