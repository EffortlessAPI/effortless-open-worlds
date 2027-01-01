// Owner, 2026-12-29: "let's sort the templates by when they were last used, and also keep track of how many times they have been used so that we get like a view count -
// but for a count based on how many worlds were started from it." A template says how many worlds, anybody's, were started from it and when the last was; home lists them
// the most recently started first.
// Owner, 2026-12-31: "The templates should be getting sorted by how often they are used, and should scroll to the first one" (the list opened scrolled to its
// middle), and "don't add my templates to the list of templates": the most started first (the last started breaks a tie), the list opens at its first card, and
// the templates are the worlds the build ships with, never an admin's own.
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
test('home counts the worlds started from each template, by anybody, and lists the most started first, opened at the first of them', { timeout: 300000 }, async () => {
  const port = 44883, app = await startApp({ engine: 'typescript', port, env: launcher });
  try {
    const admin = person(port), visitor = person(port);
    await admin('POST', '/api/auth/simulated/sign-in', { email: 'admin@towns.test' });
    await visitor('POST', '/api/join', { email: 'visitor@example.org' });
    await visitor('POST', '/api/auth/simulated/sign-in', { email: 'visitor@example.org' });
    // (a world started from scratch is the first card whatever was used, 2026-12-31: the order by use is of the ones after it)
    const all = async (who) => (await who('GET', '/api/home')).templates;
    const templates = async (who) => (await all(who)).filter((t) => t.builtIn && !t.fromScratch);
    const before = await templates(admin);
    assert.ok(before.every((t) => t.startedCount === 0), `nothing started yet: ${before.map((t) => `${t.name} ${t.startedCount}`).join(', ')}`);
    await admin('POST', '/api/worlds', { from: 'world:hack-q', label: 'One' });
    await visitor('POST', '/api/worlds', { from: 'world:hack-q', label: 'Two' });
    await admin('POST', '/api/worlds', { from: 'world:rosas-garage', label: 'Three' });
    const after = await templates(admin);
    const by = (name) => after.find((t) => t.name === name);
    assert.deepEqual([by('Hack-q').startedCount, by("Rosa's Garage").startedCount, by('Emoji Town').startedCount], [2, 1, 0], 'the count is every person\'s worlds');
    assert.deepEqual(after.slice(0, 2).map((t) => t.name), ['Hack-q', "Rosa's Garage"], 'the one started from most often is first, then the next');
    await admin('POST', '/api/worlds', { from: 'world:family-fair', label: 'Four' });
    assert.deepEqual((await templates(admin)).slice(0, 3).map((t) => t.name), ['Hack-q', 'Family Fair', "Rosa's Garage"], 'of two started once, the one started last is first');
    assert.ok((await admin('GET', '/api/home')).templates.every((t) => t.builtIn), 'an admin\'s own worlds (One, Three, Four) are not templates');
    assert.ok(by('Hack-q').lastUsed && by("Rosa's Garage").lastUsed >= by('Hack-q').lastUsed, 'and each says when the last was');
    assert.equal(by('Emoji Town').lastUsed, undefined, 'a template nobody started from says no time');
    // another person sees the same counts and the same order: they are the site's, never one person's
    assert.deepEqual((await templates(visitor)).slice(0, 2).map((t) => [t.name, t.startedCount]), [['Hack-q', 2], ['Family Fair', 1]]);
    // the card says it, in words
    const page = await openPage(`http://localhost:${port}/worlds`, { timeoutMs: 60000 });
    try {
      await page.until(`location.origin === 'http://localhost:${port}'`, 'the page is at the site');
      await page.run(`fetch('/api/auth/simulated/sign-in', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: 'admin@towns.test' }) }).then(() => { location.reload(); })`);
      await page.until(`document.querySelectorAll('.template-card .template-used').length === 3`, 'three cards say how often they were started');
      assert.deepEqual(await page.run(`[...document.querySelectorAll('.template-card')].filter((c) => c.querySelector('.template-used')).map((c) => [c.querySelector('h3').textContent, c.querySelector('.template-used').textContent])`), [['Hack-q', 'Started 2 times'], ['Family Fair', 'Started once'], ["Rosa's Garage", 'Started once']]);
      // Owner, 2026-12-31: "The + should be at the top of the page at least - maybe also the bottom ... And the list of templates should be a popup (from
      // the top at that point) - and the first card should be a start from scratch that has no world defined."
      assert.equal((await all(admin))[0].name, 'Hello World', 'the empty world is the first template, though nobody started from it');
      assert.deepEqual(await page.run(`[...document.querySelectorAll('#street > *')].map((el) => el.id || el.className.split(' ')[0])`).then((x) => [x[0], x.at(-1), x.filter((k) => k === 'world').length > 0]),
        ['add-world', 'add-world-foot', true], 'the + is above the worlds, and under them too');
      await page.run(`window.scrollTo(0, document.body.scrollHeight); document.getElementById('add-world-foot').click()`);
      await page.until(`!document.getElementById('models').hidden`, 'the list of templates is open');
      const first = await page.run(`(() => { const m = document.getElementById('models'), r = document.querySelector('.template-card').getBoundingClientRect(); return { position: getComputedStyle(m).position, windowTop: m.getBoundingClientRect().top, top: r.top, height: innerHeight, name: document.querySelector('.template-card h3').textContent }; })()`);
      assert.equal(first.position, 'fixed', 'the list is a window over the page');
      assert.equal(first.windowTop, 0, 'from its top, wherever the page was scrolled to');
      assert.equal(first.name, 'Hello World', 'its first card');
      assert.ok(first.top >= 0 && first.top < first.height / 2, `the first template is on screen, in its upper half (its top is at ${first.top} of ${first.height})`);
      // Escape closes it, and so does its x; the + at the top opens it again
      await page.run(`document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); true`);
      await page.until(`document.getElementById('models').hidden`, 'Escape closes the list');
      await page.run(`window.scrollTo(0, 0); document.getElementById('add-world').click()`);
      await page.until(`!document.getElementById('models').hidden`, 'the + at the top opens it');
      await page.run(`document.getElementById('models-close').click()`);
      await page.until(`document.getElementById('models').hidden`, 'its x closes it');
    } finally { await page.close(); }
  } finally { app.stop(); }
});
