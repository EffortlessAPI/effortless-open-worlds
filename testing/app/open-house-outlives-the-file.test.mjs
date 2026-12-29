// A house open in an admin's site stays open when the rulebook file changes on disk (owner, 2026-12-29: his own Family Fair, v3, "Ivy riding the
// merry go round", opened as Bremen Musician Town with "no fair", while home said it was open and had changes he had not saved).
//
// An admin's worlds run in the site itself (SITE in app/routes/front.mjs): opening a house lays its rows into the site's rows, in memory, and the rulebook
// file stays the build's. When the file changed on disk (a commit, a build), the next look took it in as version 1 (takeFiles in app/core/state.mjs, "the
// rulebook file, with nothing unsaved here"), and so put the file's world in place of the house that was open. The rows of a house laid here are not the
// file's: the file becomes version 1 and the house stays as it is.
//
//   node --test testing/app/open-house-outlives-the-file.test.mjs        (port 43896)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, worldHub, tempDir } from '../her-app/lib.mjs';

const PORT = 43896;

function visitor(origin) {
  let cookie = null;
  const ask = async (method, url, body) => {
    const r = await fetch(origin + url, { method, redirect: 'manual', headers: { 'content-type': 'application/json', ...(cookie ? { cookie } : {}) }, body: body ? JSON.stringify(body) : undefined });
    const set = r.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    return { status: r.status, body: await r.json().catch(() => null) };
  };
  const ok = async (method, url, body) => { const r = await ask(method, url, body); if (r.status !== 200) throw new Error(`${method} ${url}: ${r.status} ${r.body?.error ?? r.body?.message ?? ''}`); return r.body; };
  return { ask, ok };
}

test('the rulebook file changed on disk does not replace the house that is open in the site', { timeout: 300000 }, async () => {
  const hub = path.join(tempDir('open-house-file-'), 'effortless-rulebook.json');
  fs.copyFileSync(worldHub(), hub);
  const app = await startApp({ engine: 'typescript', port: PORT, env: { RUN_AS: '', RULEBOOK_PATH: hub } });
  try {
    const me = visitor(`http://localhost:${PORT}`);
    await me.ok('POST', '/api/join', { email: 'ivy@towns.test' });
    await me.ok('POST', '/api/auth/simulated/sign-in', { email: 'ivy@towns.test' });
    const first = (await me.ok('GET', '/api/home')).worlds[0].houses[0];
    await me.ok('POST', '/api/houses/open', { facts: first.key });
    // the house says something the file does not: a fact stated and saved, so the open house is the world's v2
    await me.ok('POST', '/api/world/edit', { ops: [{ op: 'join', label: 'Ivy Quill' }] });
    const saved = await me.ok('POST', '/api/world-admin/save', { name: 'Ivy is here' });
    const holdsIvy = async () => JSON.stringify(await me.ok('GET', '/api/world')).includes('Ivy Quill');
    assert.ok(await holdsIvy(), 'the open house holds Ivy');

    // the rulebook file changes on disk (a commit or a build): one text of the platform's, as another session's commit changes one
    const doc = JSON.parse(fs.readFileSync(hub, 'utf8'));
    const text = doc.PageTexts.data[0];
    text.Text = `${text.Text} (changed on disk)`;
    fs.writeFileSync(hub, JSON.stringify(doc, null, 1));
    await new Promise((r) => setTimeout(r, 6000));                      // (a file written less than five seconds ago may still be being written: state.mjs)

    const look = await me.ok('GET', '/api/world-admin/changes');
    assert.ok(await holdsIvy(), 'the house is still open: Ivy is still there');
    assert.equal(look.version, saved.version, `the header still says the house that is open (v${saved.version})`);
    assert.equal(look.pending, null, 'and nothing is unsaved');
    assert.equal(look.conflict, null, 'and there is no conflict to settle: the file is not the open world');
  } finally { app.stop(); }
});
