// A sign-in lasts thirty days (owner, 2026-12-20: "the platform keeps logging me out. Can we make the memory of which user we are MUCH more robust"; asked
// whether to raise the eight hours a session lasted to thirty days: "yes"). It is the sign-in seed's own setting, sessionHours in
// server/magic-links/magic-links.config.json (720), which install.mjs writes into the seed's SQL in the rulebook (the session's exp) and which the server
// reads for the cookie's Max-Age. A build keeping the signing key (tools/build.sh, build-keeps-sign-in.test.mjs) is the other half.
// Run: node --test testing/app/sign-in-lasts.test.mjs        (port 44117)
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { startApp, PROJECT } from '../her-app/lib.mjs';

const THIRTY_DAYS = 30 * 24 * 3600;

test('a session, and its cookie, last thirty days', { timeout: 120000 }, async () => {
  const port = 44117;
  const app = await startApp({ engine: 'typescript', port, env: { WORLD_COPY_START: path.join(PROJECT, 'testing/app/copy-as-process/start-copy.mjs'), WORLD_COPY_STOP: path.join(PROJECT, 'testing/app/copy-as-process/stop-copy.mjs') } });
  try {
    const origin = `http://localhost:${port}`;
    await fetch(`${origin}/api/join`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: 'long@towns.test' }) });
    const r = await fetch(`${origin}/api/auth/simulated/sign-in`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: 'long@towns.test' }) });
    assert.equal(r.status, 200, await r.text());
    const set = r.headers.get('set-cookie');
    assert.match(set, new RegExp(`Max-Age=${THIRTY_DAYS}\\b`), `the cookie is kept thirty days (${set})`);
    const s = await (await fetch(`${origin}/api/auth/session`, { headers: { cookie: set.split(';')[0] } })).json();
    const left = (Date.parse(s.expiresAt) - Date.now()) / 1000;
    assert.ok(Math.abs(left - THIRTY_DAYS) < 120, `the session expires in thirty days (in ${Math.round(left / 3600)} hours)`);
  } finally { app.stop(); }
});
