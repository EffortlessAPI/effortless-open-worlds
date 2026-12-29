// Where requests come in, before any route answers: the copy's door (only the front and the browser it gave a ticket to), the
// rulebook editors' pass-through, the JSON body, the front's door (sign-in, and what the front answers), and the first look at
// the concept rulebook file.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import http from 'node:http';
import pg from 'pg';
import express from 'express';
import { createPeople } from '../lib/people.mjs';
import { HERE, DATABASE_URL, AS_WORLD, WORLD, LAUNCH, FRONT, WORLD_ADDRESS, NEW_WORLD_ADDRESS } from '../core/env.mjs';
import { EDITORS } from '../core/editors.mjs';
import { conceptFileSeen, firstLook, lookAgain } from '../core/state.mjs';

const sameText = (a, b) => typeof a === 'string' && a.length === b.length && crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));
const CLOSED_TO_STRANGERS = /^\/(api|editor|world-tables|concept-rulebook|rulebook|effortless-xlsx|rulebook-explainer-dag)(\/|$)/;
// A path that is a file (or a folder's index) of the app's own public folder, and nothing else (no way out of it).
const inPublic = (urlPath) => {
  const root = path.join(HERE, 'public');
  const file = path.join(root, decodeURIComponent(urlPath).replace(/^\//, ''));
  if (file !== root && !file.startsWith(root + path.sep)) return false;
  try { const st = fs.statSync(file); return st.isFile() || (st.isDirectory() && fs.existsSync(path.join(file, 'index.html'))); } catch { return false; }
};
const fromFront = (req) => AS_WORLD && sameText(req.get('X-World-Token'), WORLD.token);
const MEMBER = 'member';                 // the AppRoles row a person who joins is given
// Whose worlds run in the site itself, with no engine of their own: an admin's, on every stage (owner, 2026-12-15: on Dev too "ej and admin ... run it
// locally - but make donny a user that opens up the external engine like it does on production").
const siteAsks = (req) => !!FRONT && !!req.signIn?.claims && (!LAUNCH.start || (req.signIn.claims.roles || []).includes(signIn.config.adminRole));
let signIn = null, people = null;
// A copy: how long since anybody but a health check asked it anything. In its /api/health, so a site that forgot it (it started again) can tell an editor
// nobody uses from one a replica beside it is using (world-copy/cpln/sweep-copies.mjs).
let lastAsked = Date.now();
const idleFor = () => Date.now() - lastAsked;

export async function mount(app) {
// (the front runs no world of its own, so it has no rulebook editors to pass requests on to)
if (FRONT && LAUNCH.start) app.use('/editor', (req, res) => res.status(404).type('text/plain').send('The rulebook editors are inside a world: open a house.'));
if (AS_WORLD) {
  app.use((req, res, next) => {
    if (req.path === '/api/health') return next();                              // the front waits on it; it says nothing of the world
    if (fromFront(req)) { lastAsked = Date.now(); return next(); }             // (the front, or the person's browser, using it: idleFor)
    const secure = req.secure || req.get('X-Forwarded-Proto') === 'https';
    if (typeof req.query.ticket === 'string') {
      if (!sameText(req.query.ticket, WORLD.ticket)) return res.status(403).type('text/plain').send('This world is not open to you.');
      // Inside the front's page the copy is another site: there a cookie is kept only when it is partitioned to that page (and sent over https).
      // Safari and every browser on an iPhone keep none at all, so the cookie is not what the world depends on (owner, 2026-12-19: it opened on a laptop and answered "This world
      // is not open to you" on a phone): the page keeps the ticket itself (public/ticket.js: sessionStorage) and says it in a header with every request it makes. The ticket stays
      // in the address for that script to take; it is not redirected away.
      res.setHeader('Set-Cookie', `world=${WORLD.ticket}; Path=/; HttpOnly; ${secure ? 'SameSite=None; Secure; Partitioned' : 'SameSite=Lax'}`);
      lastAsked = Date.now();
      return next();
    }
    const kept = (req.headers.cookie || '').split(';').map((c) => c.trim().split('=')).find(([k]) => k === 'world')?.[1];
    if (sameText(kept, WORLD.ticket) || sameText(req.get('X-World-Ticket'), WORLD.ticket)) { lastAsked = Date.now(); return next(); }
    // The app's own pages and scripts are code every site serves: they say nothing of the world, so they are open, and a page loads before it can show its ticket in a header
    // (a script tag sends none). What reads or changes the world (/api, the editors, the world's tables and files) needs the ticket.
    if ((req.method === 'GET' || req.method === 'HEAD') && !CLOSED_TO_STRANGERS.test(req.path) && inPublic(req.path)) return next();
    return res.status(403).type('text/plain').send('This world is not open to you: open it from your houses.');
  });
  // The front shows this copy in a frame of its own page, and nobody else may. (The copy's own pages frame each other too: a stop holds the street and the
  // graph in frames, and every page above a frame must be allowed, so the copy itself is named with the front.)
  app.use((req, res, next) => { res.setHeader('Content-Security-Policy', `frame-ancestors 'self' ${WORLD.front}`); next(); });
}
// Without Docker the rulebook editors run here, each under /editor/<form>/ (EDITORS, core/editors.mjs). A
// request there goes on to that editor as it came, body and all, and its answer comes back as
// it is sent (the build log is a stream). An editor that is not running yet: a page asks for it,
// and /editor.html starts it and comes back when it answers.
app.use('/editor/:form', (req, res, next) => {
  const editor = EDITORS[req.params.form];
  if (!editor?.base) return next();
  if (req.originalUrl === editor.base.slice(0, -1)) return res.redirect(editor.base);
  const upstream = http.request({ host: '127.0.0.1', port: editor.port, path: req.originalUrl, method: req.method, headers: req.headers }, (answer) => {
    res.writeHead(answer.statusCode, answer.headers);
    answer.pipe(res);
  });
  upstream.on('error', (e) => {
    if (res.headersSent) return res.end();
    if (req.method === 'GET' && req.accepts('html')) return res.redirect(`/editor.html?form=${editor.form}`);
    res.status(502).type('text/plain').send(`The ${editor.form} rulebook editor is not answering at ${editor.url} (${e.code || e.message}).`);
  });
  req.pipe(upstream);
});
app.use(express.json({ limit: '5mb' }));
// The front's door. Everything under /api needs a session but the two paths the seed's settings name as public (the health check, and joining).
// Anyone with an email may have a world (owner, 2026-12-14), and the seed sends a code only to somebody it knows: so an address that asks for a code is
// made a person first, a member. What the front answers is listed (FRONT_API): the rest of the site's routes change a world, and the front has none.
if (FRONT) {
  const { magicLinks } = await import(new URL('../../server/magic-links/server/index.js', import.meta.url));
  // (A connection the database ends while it lies idle, as a build's database step ends every one, is reported by the next query
  // that needs it. With nobody listening for it, it ended the app: testing/app/survives-a-build.test.mjs.)
  const signInPool = new pg.Pool({ connectionString: DATABASE_URL, max: 4, connectionTimeoutMillis: 8000 });
  signInPool.on('error', (e) => console.error(`the sign-in's connection to the database was ended (${e.message}); the next request opens another`));
  signIn = magicLinks({ pool: signInPool });
  people = createPeople({ databaseUrl: DATABASE_URL, run: signIn.asSystem, adminRole: signIn.config.adminRole });
  const anAddress = (x) => typeof x === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x.trim());
  app.post('/api/auth/request-code', async (req, res, next) => {
    try { if (anAddress(req.body?.email)) await people.join({ email: req.body.email, role: MEMBER }); next(); } catch (e) { console.error(e.message); res.status(500).json({ error: e.message }); }
  });
  app.post('/api/join', async (req, res) => {
    try { const r = await people.join({ email: req.body?.email, name: req.body?.name, role: MEMBER }); res.json({ joined: r.created, mode: signIn.mode }); } catch (e) { res.status(400).json({ error: e.message }); }
  });
  app.use(signIn.middleware);
  // The sign-in reads its session only under /api. A page is the admin's too (their world runs in the site itself: / and every page of it), so for a
  // page the session is read here, from the seed's own cookie, by the seed's own readSession. (Owner, 2026-12-15: "The world is not opening": / sent a
  // signed-in admin home.)
  app.use(async (req, res, next) => {
    if (req.signIn || req.path.startsWith('/api/')) return next();
    try {
      const token = (req.headers.cookie || '').split(';').map((c) => c.trim().split('=')).find(([k]) => k === signIn.cookieNameOf(req))?.[1];
      req.signIn = { mode: signIn.mode, claims: token ? await signIn.readSession(decodeURIComponent(token)) : null };
      next();
    } catch (e) { next(e); }
  });
  const FRONT_API = [/^\/api\/health$/, /^\/api\/frame$/, /^\/api\/home$/, /^\/api\/worlds(\/|$)/, /^\/api\/houses\/[^/]+(\/engine|\/world-file)?$/, /^\/api\/copies\//];
  const FRONT_PAGES = ['/worlds', '/worlds.html', '/world.html'];
  app.use((req, res, next) => {
    if (siteAsks(req)) return next();                   // whose worlds run in the site itself: every page and route is theirs
    if (req.path.startsWith('/api/')) return FRONT_API.some((re) => re.test(req.path)) ? next() : res.status(403).json({ error: 'This site keeps worlds for the people who sign in, and runs none itself: open a house to change a world.' });
    if (req.method === 'GET' && (WORLD_ADDRESS.test(req.path) || NEW_WORLD_ADDRESS.test(req.path))) return next();
    if (req.method === 'GET' && (req.path.endsWith('/') || req.path.endsWith('.html')) && !FRONT_PAGES.includes(req.path)) return res.redirect('/worlds');
    return next();
  });
}
// Before the first request that reads or changes rows is answered, the concept rulebook file gets its first look (see firstLook).
app.use('/api', (req, res, next) => {
  if (conceptFileSeen !== undefined || req.path === '/health') return next();
  firstLook().then(() => next(), (e) => { console.error(e.message); lookAgain(); next(); });
});
}

export { fromFront, siteAsks, signIn, people, idleFor };
