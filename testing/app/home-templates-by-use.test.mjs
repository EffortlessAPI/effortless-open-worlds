// Owner, 2026-12-29: "let's sort the templates by when they were last used, and also keep track of how many times they have been used so that we get like a view count -
// but for a count based on how many worlds were started from it." A template says how many worlds, anybody's, were started from it and when the last was; home lists them
// the most recently started first.
// Run: node --test testing/app/home-templates-by-use.test.mjs        (port 44883)
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { startApp, PROJECT } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const launcher = { WORLD_COPY_START: path.join(PROJECT, 'testing/app/copy-as-process/start-copy.mjs'), WORLD_COPY_STOP: path.join(PROJECT, 'testing/app/copy-as-process/stop-copy.mjs') };
const person = (port) => {
  let cookie = null;
  return async (method, url, body) => {
    const r = await fetch(`http://localhost:${port}${url}`, { method, headers: { 'content-type': 'application/json', ...(cookie ? { cookie } : {}) }, body: body ? JSON.stringify(body) : undefined });
    const set = r.headers.get('set-cookie'); if (set) cookie = set.split(';')[0];
    const j = await r.json().catch(() => null);
    if (!r.ok) throw new Error(`${method} ${url}: ${r.status} ${j?.error ?? ''}`);
    return j;
  };
};
test('home counts the worlds started from each template, by anybody, and lists the most recently started first', { timeout: 300000 }, async () => {
  const port = 44883, app = await startApp({ engine: 'typescript', port, env: launcher });
  try {
    const admin = person(port), visitor = person(port);
    await admin('POST', '/api/auth/simulated/sign-in', { email: 'admin@towns.test' });
    await visitor('POST', '/api/join', { email: 'visitor@example.org' });
    await visitor('POST', '/api/auth/simulated/sign-in', { email: 'visitor@example.org' });
    const templates = async (who) => (await who('GET', '/api/home')).templates.filter((t) => t.builtIn);
    const before = await templates(admin);
    assert.ok(before.every((t) => t.startedCount === 0), `nothing started yet: ${before.map((t) => `${t.name} ${t.startedCount}`).join(', ')}`);
    await admin('POST', '/api/worlds', { from: 'world:hack-q', label: 'One' });
    await visitor('POST', '/api/worlds', { from: 'world:hack-q', label: 'Two' });
    await admin('POST', '/api/worlds', { from: 'world:rosas-garage', label: 'Three' });
    const after = await templates(admin);
    const by = (name) => after.find((t) => t.name === name);
    assert.deepEqual([by('Hack-q').startedCount, by("Rosa's Garage").startedCount, by('Emoji Town').startedCount], [2, 1, 0], 'the count is every person\'s worlds');
    assert.deepEqual(after.slice(0, 2).map((t) => t.name), ["Rosa's Garage", 'Hack-q'], 'the one started last is first, then the one before it');
    assert.ok(by('Hack-q').lastUsed && by("Rosa's Garage").lastUsed >= by('Hack-q').lastUsed, 'and each says when the last was');
    assert.equal(by('Emoji Town').lastUsed, undefined, 'a template nobody started from says no time');
    // another person sees the same counts and the same order: they are the site's, never one person's
    assert.deepEqual((await templates(visitor)).slice(0, 2).map((t) => [t.name, t.startedCount]), [["Rosa's Garage", 1], ['Hack-q', 2]]);
    // the card says it, in words
    const page = await openPage(`http://localhost:${port}/worlds`, { timeoutMs: 60000 });
    try {
      await page.until(`location.origin === 'http://localhost:${port}'`, 'the page is at the site');
      await page.run(`fetch('/api/auth/simulated/sign-in', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: 'admin@towns.test' }) }).then(() => { location.reload(); })`);
      await page.until(`document.querySelectorAll('.template-card .template-used').length === 2`, 'two cards say how often they were started');
      assert.deepEqual(await page.run(`[...document.querySelectorAll('.template-card')].filter((c) => c.querySelector('.template-used')).map((c) => [c.querySelector('h3').textContent, c.querySelector('.template-used').textContent])`), [["Rosa's Garage", 'Started once'], ['Hack-q', 'Started 2 times']]);
    } finally { await page.close(); }
  } finally { app.stop(); }
});
