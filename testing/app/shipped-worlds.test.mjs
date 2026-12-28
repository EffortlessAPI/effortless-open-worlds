// The worlds this build ships with are worked out once, by the build (tools/shipped-worlds.mjs), and not by every site that starts. On the published site
// home worked out all of them at its first asking: 67 seconds, and 400 MB of the machine's 500, so that the next program the site started (somebody's
// editor) froze it, twice on 2026-12-26.
// Holds: what the build wrote is what the engine says now; that a site that just started shows it at home and stays small; and that what the app prints
// as it starts never has its database's password in it.
// Run: node --test testing/app/shipped-worlds.test.mjs        (port 44126)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { PROJECT, startApp, tempDir } from '../her-app/lib.mjs';

const WRITTEN = path.join(PROJECT, 'app', 'shipped-worlds.json');
const PORT = 44126, MOST_MB = 250;          // (the runner measured 300 while home worked out the starter world; this Mac 257-272 with it written down, 341-355 without)
const copyOfHub = () => { const file = path.join(tempDir('worlds-shipped-'), 'effortless-rulebook.json'); fs.copyFileSync(path.join(PROJECT, 'effortless-rulebook', 'effortless-rulebook.json'), file); return file; };

test('what the build wrote down of the shipped worlds is what the engine says of them now', () => {
  const file = path.join(tempDir('worlds-shipped-'), 'now.json');
  execFileSync('node', [path.join(PROJECT, 'tools', 'shipped-worlds.mjs'), file]);
  assert.ok(fs.readFileSync(file, 'utf8') === fs.readFileSync(WRITTEN, 'utf8'), 'app/shipped-worlds.json is of another build: run tools/build.sh (or node tools/shipped-worlds.mjs)');
});

test('home of a site that just started shows the shipped worlds without working them out, and the site stays small', async () => {
  const app = await startApp({ port: PORT, env: { RUN_AS: '', RULEBOOK_PATH: copyOfHub() } });
  try {
    const signIn = await fetch(`http://localhost:${PORT}/api/auth/simulated/sign-in`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: 'admin@towns.test' }) });
    const home = await (await fetch(`http://localhost:${PORT}/api/home`, { headers: { cookie: signIn.headers.get('set-cookie').split(';')[0] } })).json();
    const written = JSON.parse(fs.readFileSync(WRITTEN, 'utf8'));
    for (const [id, w] of Object.entries(written.worlds)) {
      const { view, rules, data } = home.templates.find((t) => t.key === `world:${id}`);
      assert.deepEqual({ view, rules, data }, w.says, `${id}, as home shows it`);
    }
    // ... and the world somebody new is given (the rulebook file's own version 1, as their starter world's first house) is written down by the build too:
    // home worked it out at its first asking, 90 MB of the 300 the runner measured on every run from e00fcd5 to f402c29.
    const [starter] = home.worlds, [house] = starter.houses;
    assert.ok(written.versionOne, 'app/shipped-worlds.json says what the rulebook file\'s version 1 says (the starter world)');
    assert.equal(house.hash, written.versionOne.rows, 'the starter world\'s first house is the rulebook file\'s version 1');
    assert.deepEqual({ view: house.view, rules: house.rules, data: house.data }, written.versionOne.says, 'the starter world, as home shows it');
    const mb = Math.round(Number(execFileSync('ps', ['-o', 'rss=', '-p', String(app.pid)], { encoding: 'utf8' })) / 1024);
    assert.ok(mb < MOST_MB, `the site holds ${mb} MB after home was shown once; it shares 500 with everything else it runs, so at most ${MOST_MB}`);
  } finally { app.stop(); }
});

test('the app says which database it is on without its password', async () => {
  const made = await startApp({ port: PORT + 1 });
  made.stop();
  const app = await startApp({ port: PORT + 2, env: { DATABASE_URL: made.databaseUrl.replace(/\/\/([^:@/]+)(:[^@]*)?@/, '//$1:a-secret-word@') } });
  try {
    assert.match(app.log(), /database postgresql:\/\/[^ ]*:\*\*\*@/);
    assert.ok(!app.log().includes('a-secret-word'), 'the password is not in what the app prints');
  } finally { app.stop(); }
});
