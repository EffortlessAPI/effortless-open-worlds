// A world handed to a copy (POST /api/world) is all or nothing, the platform's catalog the front hands with it included: a hand-over that fails
// leaves the catalog the copy had. Until 2026-12-23 the catalog was taken (routes/explainer.mjs `catalogHanded`) before the world was laid, outside the
// write that rolls a failed change back, so a refused world still changed which catalog the copy drew its visualizers from.
// Run: node --test testing/app/hand-over-rolls-back-catalog.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, PROJECT } from '../her-app/lib.mjs';

const PORT = 44131, TOKEN = 'the-front-says-this-to-the-copy-0003';
const env = { RUN_AS: 'world', WORLD_TOKEN: TOKEN, WORLD_TICKET: 'the-browser-shows-this-ticket-0003', WORLD_FRONT_ORIGIN: 'http://localhost:44139' };
const asFront = async (method, url, body) => {
  const r = await fetch(`http://localhost:${PORT}${url}`, { method, headers: { 'content-type': 'application/json', 'X-World-Token': TOKEN }, body: body ? JSON.stringify(body) : undefined });
  return { status: r.status, body: await r.json() };
};
const fullWorld = () => JSON.parse(fs.readFileSync(path.join(PROJECT, 'testing', 'fixtures', 'full-world.json'), 'utf8'));

test('a hand-over that fails leaves the copy\'s catalog as it was', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env });
  try {
    const first = await asFront('POST', '/api/world', { world: fullWorld(), catalog: { error: 'the first catalog' } });
    assert.equal(first.status, 200, JSON.stringify(first.body));
    assert.equal((await asFront('GET', '/api/visualizers/Street')).body.error, 'the first catalog', 'the catalog the front handed is the copy\'s');
    const refused = await asFront('POST', '/api/world', { world: { not: 'a rulebook' }, catalog: { error: 'the second catalog' } });
    assert.equal(refused.status, 400, 'a world that is not a rulebook is refused');
    assert.equal((await asFront('GET', '/api/visualizers/Street')).body.error, 'the first catalog', 'and the catalog it came with was not taken');
  } finally { app.stop(); }
});
