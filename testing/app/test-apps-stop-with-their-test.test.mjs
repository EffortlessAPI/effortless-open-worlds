// An app a test started stops when the test is gone, however the test went.
//
// On 2026-12-22 a run of every test was stopped part way (its processes killed), and the apps those tests had started lived on for hours: three
// were found on ports 43430, 43432 and 43700, and a later test failed with "Port 43465 is already in use". A killed test cannot run its
// `finally { app.stop() }`, and a copy of the site is started detached on purpose. So the app watches the process that started it
// (STOP_WHEN_PID_GONE, which startApp sets and a copy inherits) and stops once that process is gone.
//
// Run: node --test testing/app/test-apps-stop-with-their-test.test.mjs        (port 43476)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { tempDir } from '../her-app/lib.mjs';

const PORT = 43476;
const LIB = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../her-app/lib.mjs');
const listening = () => new Promise((resolve) => {
  const s = net.connect(PORT, '127.0.0.1');
  s.once('connect', () => { s.destroy(); resolve(true); });
  s.once('error', () => resolve(false));
});

test('a test that is killed leaves no app behind: the app it started stops by itself', { timeout: 3 * 60 * 1000 }, async () => {
  // A stand-in for a test: it starts an app the way every test does, says so, and then never finishes.
  const script = path.join(tempDir('worlds-killed-test-'), 'starts-an-app.mjs');
  fs.writeFileSync(script, `import { startApp } from ${JSON.stringify(LIB)};\nawait startApp({ engine: 'typescript', port: ${PORT} });\nconsole.log('started');\nsetInterval(() => {}, 1000);\n`);
  const standIn = spawn(process.execPath, [script], { stdio: ['ignore', 'pipe', 'inherit'] });
  try {
    await new Promise((resolve, reject) => {
      standIn.stdout.on('data', (d) => { if (String(d).includes('started')) resolve(); });
      standIn.once('exit', (code) => reject(new Error(`the stand-in test ended (${code}) before its app started`)));
    });
    assert.equal(await listening(), true, 'the app answers while its test lives');
    standIn.kill('SIGKILL');                                   // (no handler runs: the hardest way a test can go)
    let gone = false;
    for (let i = 0; i < 100 && !gone; i++) { await new Promise((r) => setTimeout(r, 100)); gone = !(await listening()); }
    assert.ok(gone, 'within ten seconds of its test being killed, the app has stopped and its port is free');
  } finally { standIn.kill('SIGKILL'); }
});
