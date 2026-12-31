// Owner, 2026-12-30: "we should be able to start a new town from scratch that just has Bob - a person. We can pick from an existing file, but we should also be able to just
// start empty." An empty town is a template at the top of home's list: one person, Bob, and nothing else; a world made from it opens and answers.
// Run: node --test testing/app/empty-town-is-a-template.test.mjs        (port 44895)
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { startApp, PROJECT } from '../her-app/lib.mjs';

const launcher = { WORLD_COPY_START: path.join(PROJECT, 'testing/app/copy-as-process/start-copy.mjs'), WORLD_COPY_STOP: path.join(PROJECT, 'testing/app/copy-as-process/stop-copy.mjs') };
test('an empty town is the first template, and a world made from it is Bob, a person', { timeout: 300000 }, async () => {
  const port = 44895, app = await startApp({ engine: 'typescript', port, env: launcher });
  let cookie = null;
  const ask = async (method, url, body) => {
    const r = await fetch(`http://localhost:${port}${url}`, { method, headers: { 'content-type': 'application/json', ...(cookie ? { cookie } : {}) }, body: body ? JSON.stringify(body) : undefined });
    const set = r.headers.get('set-cookie'); if (set) cookie = set.split(';')[0];
    const j = await r.json().catch(() => null);
    if (!r.ok) throw new Error(`${method} ${url}: ${r.status} ${j?.error ?? ''}`);
    return j;
  };
  try {
    await ask('POST', '/api/auth/simulated/sign-in', { email: 'admin@towns.test' });
    const templates = (await ask('GET', '/api/home')).templates.filter((t) => t.builtIn);
    assert.equal(templates[0].name, 'An empty town', `first in the list: ${templates.map((t) => t.name).join(', ')}`);
    const { world } = await ask('POST', '/api/worlds', { from: 'world:empty-town', label: 'Nothing yet' });
    const house = (await ask('GET', '/api/home')).worlds.find((w) => w.id === world).houses[0];
    await ask('POST', '/api/houses/open', { facts: house.key });
    const t = await ask('GET', '/api/world');
    assert.deepEqual(t.individuals.map((i) => i.id), ['Bob'], 'nobody but Bob');
    assert.ok(t.isA.some((m) => m.individual === 'Bob' && m.class === 'Person'), 'Bob is a person');
    assert.equal(t.links.length, 0, 'and nothing is stated between anybody');
  } finally { app.stop(); }
});
