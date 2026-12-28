// No engine is started for somebody whose email is not confirmed (owner, 2026-12-28: "before starting up an engine for any user, we need to confirm
// their email address. At least for now"). An engine is a workload of its own on a published site, so it costs money the moment it starts.
//
// Anybody with an email may join. The site runs here as a published stage does (STAGE set, so a code is emailed and "pick who you are" is off), with the
// sign-in seed's own stand-in for the service that emails the code. The command that starts an engine only writes down that it was run.
//
// Run: node --test testing/app/email-before-engine.test.mjs        (port 44163)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { startApp, PROJECT } from '../her-app/lib.mjs';
import { stubMagicLink } from '../../server/magic-links/test/harness.mjs';

const PORT = 44163, ORIGIN = `http://localhost:${PORT}`, NEW = 'somebody.new@example.org';

test('on a published site an engine starts only after the emailed code is given back', { timeout: 120000 }, async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'worlds-email-first-')), ran = path.join(dir, 'ran'), start = path.join(dir, 'start.mjs');
  fs.writeFileSync(start, `#!/usr/bin/env node\nimport fs from 'node:fs';\nfs.appendFileSync(${JSON.stringify(ran)}, process.env.COPY_ID + '\\n');\nconsole.error('written down, not started');\nprocess.exit(1);\n`, { mode: 0o755 });
  const started = () => (fs.existsSync(ran) ? fs.readFileSync(ran, 'utf8').trim().split('\n').length : 0);
  const mail = await stubMagicLink();
  let app = null;
  try { app = await startApp({ port: PORT, env: { STAGE: 'production', MAGICLINK_BASE_URL: mail.url, MAGICLINK_TENANT_ID: mail.tenantId,
    WORLD_COPY_START: start, WORLD_COPY_STOP: path.join(PROJECT, 'testing/app/copy-as-process/stop-copy.mjs') } }); } finally { if (!app) mail.close(); }      // (left open, it would hold a failed run for ever)
  let cookie = null;
  const ask = async (method, url, body) => {
    const r = await fetch(ORIGIN + url, { method, headers: { 'content-type': 'application/json', ...(cookie ? { cookie } : {}) }, body: body ? JSON.stringify(body) : undefined });
    const set = r.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    return { status: r.status, body: await r.json().catch(() => null) };
  };
  // What a page asks for that starts an engine: home, the Start and Restart buttons, and opening a world.
  const STARTS = [['GET', '/api/home'], ['POST', '/api/copies/mine/start', {}], ['POST', '/api/copies/mine/restart', {}], ['POST', '/api/houses/open', { facts: 'world:family-fair' }],
    ['POST', '/api/worlds/asked', { id: 'family-fair', asked: '' }]];
  const refused = async (when) => {
    for (const [method, url, body] of STARTS) assert.equal((await ask(method, url, body)).status, 401, `${method} ${url} ${when}`);
    assert.equal(started(), 0, `no engine ${when}`);
  };
  try {
    assert.equal((await ask('GET', '/api/health')).body.door.mode, 'live', 'the site is run as a published one');
    await refused('before anybody says who they are');
    assert.equal((await ask('POST', '/api/join', { email: NEW })).status, 200);
    await refused('for an address that only joined');
    assert.equal((await ask('POST', '/api/auth/simulated/sign-in', { email: NEW })).status, 404, 'nobody is picked from a list on a published site');
    assert.equal((await ask('POST', '/api/auth/request-code', { email: NEW })).status, 200);
    assert.deepEqual(mail.sent, [NEW], 'somebody new is sent a code');
    await refused('while the code waits in their inbox');
    assert.equal((await ask('POST', '/api/auth/verify-code', { email: NEW, code: '111111' })).status, 401);
    await refused('after a wrong code');
    assert.equal((await ask('POST', '/api/auth/verify-code', { email: NEW, code: '424242' })).status, 200, 'the code from the email lets them in');
    const home = await ask('GET', '/api/home');
    assert.deepEqual([home.status, home.body?.who?.email, home.body?.who?.admin], [200, NEW, false], `home, for a member (${home.body?.error ?? ''})`);
    for (let i = 0; i < 100 && !started(); i++) await new Promise((r) => setTimeout(r, 100));
    assert.equal(started(), 1, 'and now one engine is started for them');
  } finally { app.stop(); mail.close(); fs.rmSync(dir, { recursive: true, force: true }); }
});

test('the sign-in says the code confirms the address, not that only approved people get one', () => {
  assert.match(fs.readFileSync(path.join(PROJECT, 'app/public/worlds.html'), 'utf8'), /<ml-gate id="gate" anyone>/);
  assert.match(fs.readFileSync(path.join(PROJECT, 'server/magic-links/ui/magic-links-ui.js'), 'utf8'), /hasAttribute\('anyone'\)/);
});
