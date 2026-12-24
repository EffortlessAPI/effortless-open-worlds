// A route answers the status it asks for: an error that carries a status (routes/views.mjs: `{ status: 404 }` for a visualizer the catalog does not have)
// is answered with it, and any other error is a 400, as it always was. Until 2026-12-23 route() in app/core/state.mjs answered 400 for everything, so the
// 404 the route asked for was never sent.
// Run: node --test testing/app/route-status.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';

const PORT = 44121;
const ask = async (method, url, body) => {
  const r = await fetch(`http://127.0.0.1:${PORT}${url}`, { method, headers: { 'content-type': 'application/json', 'X-ERB-Backend': 'typescript' }, body: body ? JSON.stringify(body) : undefined });
  return { status: r.status, body: await r.json() };
};
test('a visualizer the catalog does not have is a 404 with its reason; any other refusal stays a 400', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  try {
    const missing = await ask('GET', '/api/visualizers/NoSuchVisualizer');
    assert.deepEqual([missing.status, missing.body.error], [404, 'The catalog has no visualizer NoSuchVisualizer']);
    assert.equal((await ask('GET', '/api/visualizers/Street')).status, 200, 'one it has is still answered');
    const refused = await ask('POST', '/api/versions/999/switch', {});
    assert.deepEqual([refused.status, refused.body.error], [400, 'There is no version 999'], 'an error with no status of its own is a 400');
  } finally { app.stop(); }
});
