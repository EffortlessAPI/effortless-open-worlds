// Discuss works in a person's own editor. The editor (a copy of the site, RUN_AS=world) is never given the language model's key: on a published stage the
// key is a Secret of the site, and an editor is a workload of its own that gets only what world-copy/cpln/start-copy.mjs hands it. Until 2026-12-27 Discuss
// read the key from the editor's own environment, so on the published site it always answered "ANTHROPIC_API_KEY is not set in the app's environment"
// while the stage's Secrets held it. The editor now asks the model through the site that started it, and the site uses its own key.
// Holds: a member's editor, started with no key, answers Discuss; the model is asked with the SITE's key; the site asks it only for an editor it started.
// Run: node --test testing/app/discuss-in-an-editor.test.mjs        (ports 44781, 44782 and the copies' 437xx)
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import path from 'node:path';
import { PROJECT, startApp } from '../her-app/lib.mjs';

const PORT = 44781, FAKE = 44782, SITE_KEY = 'the-sites-key-not-real';

// The Messages API, stood in for: it writes down the key it was asked with and answers in words.
function standInModel() {
  const seen = [];
  const server = http.createServer((req, res) => {
    let body = '';
    req.on('data', (d) => { body += d; });
    req.on('end', () => {
      const asked = JSON.parse(body);
      seen.push({ key: req.headers['x-api-key'], tools: asked.tools.map((t) => t.name), model: asked.model });
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ stop_reason: 'end_turn', content: [{ type: 'text', text: 'Hello from the model.' }] }));
    });
  });
  return new Promise((resolve) => server.listen(FAKE, '127.0.0.1', () => resolve({ seen, stop: () => server.close() })));
}
function visitor(origin) {
  let cookie = null;
  const ask = async (method, url, body, headers = {}) => {
    const r = await fetch(origin + url, { method, redirect: 'manual', headers: { 'content-type': 'application/json', ...(cookie ? { cookie } : {}), ...headers }, body: body ? JSON.stringify(body) : undefined });
    const set = r.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    return { status: r.status, body: await r.json().catch(() => null) };
  };
  const ok = async (method, url, body) => { const r = await ask(method, url, body); if (r.status !== 200) throw new Error(`${method} ${url}: ${r.status} ${r.body?.error ?? ''}`); return r.body; };
  return { ask, ok };
}

test('Discuss in a person\'s editor asks the model through the site, with the site\'s key', async () => {
  const model = await standInModel();
  const app = await startApp({ engine: 'typescript', port: PORT, env: {
    WORLD_COPY_START: path.join(PROJECT, 'testing/app/copy-as-process/start-copy.mjs'), WORLD_COPY_STOP: path.join(PROJECT, 'testing/app/copy-as-process/stop-copy.mjs'),
    ANTHROPIC_API_KEY: SITE_KEY, DISCUSS_API_URL: `http://127.0.0.1:${FAKE}/v1/messages` } });
  try {
    const kim = visitor(`http://localhost:${PORT}`);
    await kim.ok('POST', '/api/join', { email: 'kim@example.org' });
    await kim.ok('POST', '/api/auth/simulated/sign-in', { email: 'kim@example.org' });
    const home = await kim.ok('GET', '/api/home');
    const opened = await kim.ok('POST', '/api/houses/open', { facts: home.worlds[0].houses[0].key });
    const u = new URL(opened.url), editor = visitor(u.origin);
    assert.equal((await editor.ask('GET', u.pathname + u.search)).status, 200, 'the editor takes the ticket');

    const r = await editor.ask('POST', '/api/discuss', { messages: [{ role: 'user', content: 'Hello' }] });
    assert.equal(r.status, 200, `Discuss answers in the editor: ${r.body?.error}`);
    assert.equal(r.body.reply, 'Hello from the model.');
    assert.equal(model.seen.length, 1);
    assert.equal(model.seen[0].key, SITE_KEY, 'the model is asked with the site\'s key');
    assert.ok(model.seen[0].tools.includes('describe_world'), 'with the editor\'s tools');

    // The site asks the model for an editor it started, and for nobody else: a signed-in person, a stranger, a wrong token.
    const relay = { tools: [], messages: [{ role: 'user', content: 'Hello' }] };
    assert.equal((await visitor(`http://localhost:${PORT}`).ask('POST', '/api/copies/model', relay)).status, 403, 'a stranger');
    assert.equal((await visitor(`http://localhost:${PORT}`).ask('POST', '/api/copies/model', relay, { 'X-World-Token': 'x'.repeat(48) })).status, 403, 'a token of no editor');
    assert.equal((await kim.ask('POST', '/api/copies/model', relay)).status, 403, 'a signed-in person, who is not an editor');
    assert.equal(model.seen.length, 1, 'none of them reached the model');
  } finally { app.stop(); model.stop(); }
});
