// A house opened is the world that house is (owner, 2026-12-18: "After a restart - the ascii world characters come back with bremen world musician world. I click on this
// world, and this is what opens: the default world or something"). A person starts a world from a built-in template (ASCII Town), clicks its house, and what the app
// shows is that world: its name, its people, its facts, whatever world the site was running before.
//
//   node --test testing/app/open-a-built-in-world.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';

const PORT = 43899;

function visitor(origin) {
  let cookie = null;
  const ask = async (method, url, body) => {
    const r = await fetch(origin + url, { method, redirect: 'manual', headers: { 'content-type': 'application/json', ...(cookie ? { cookie } : {}) }, body: body ? JSON.stringify(body) : undefined });
    const set = r.headers.get('set-cookie'); if (set) cookie = set.split(';')[0];
    return { status: r.status, body: await r.json().catch(() => null) };
  };
  const ok = async (method, url, body) => { const r = await ask(method, url, body); if (r.status !== 200) throw new Error(`${method} ${url}: ${r.status} ${r.body?.error ?? r.body?.message ?? ''}`); return r.body; };
  return { ok };
}

for (const [who, email] of [['an admin', 'admin@towns.test'], ['a member', 'donny@towns.test']]) {
  test(`${who} who clicks the house of a world started from ASCII Town is shown ASCII Town`, async () => {
    const app = await startApp({ engine: 'typescript', port: PORT + (email.startsWith('admin') ? 0 : 1), env: { RUN_AS: '' } });
    try {
      const me = visitor(`http://localhost:${PORT + (email.startsWith('admin') ? 0 : 1)}`);
      await me.ok('POST', '/api/join', { email });
      await me.ok('POST', '/api/auth/simulated/sign-in', { email });
      const bremen = (await me.ok('GET', '/api/home')).worlds[0].houses[0];
      await me.ok('POST', '/api/houses/open', { facts: bremen.key });        // the site is running the starter world first
      const made = await me.ok('POST', '/api/worlds', { from: 'world:ascii-town', label: 'ASCII Town' });
      const home = await me.ok('GET', '/api/home');
      const ascii = home.worlds.find((t) => t.label === 'ASCII Town').houses[0];
      await me.ok('POST', '/api/houses/open', { facts: ascii.key });
      let world;
      for (let i = 0; i < 10; i++) { world = await me.ok('GET', '/api/world'); if (!world.error) break; await new Promise((r) => setTimeout(r, 300)); }
      assert.equal(world.world.Label, 'ASCII Town', `the world's name is the house's (${world.world.Label})`);
      assert.ok(world.individuals.some((i) => i.id === 'Tilde'), `its people are ASCII Town's: ${world.individuals.map((i) => i.id)}`);
      assert.ok(!world.individuals.some((i) => i.id === 'Otto'), 'and none of the default world\'s');
    } finally { app.stop(); }
  });
}
