// The files and pages the app serves: the explainers, the workbook, the rulebook files, the world's tables, home and a house's
// address, and the app's public folder (registered last: any route above answers first).
import path from 'node:path';
import express from 'express';
import { HERE, PROJECT, HUB, AS_WORLD, ENGINE_ONLY, FRONT, WORLD_ADDRESS, NEW_WORLD_ADDRESS } from '../core/env.mjs';
import { tablesEngine, engineOf } from '../core/rows.mjs';

const explainerFolders = new Map();
const servedFrom = (dir) => { if (!explainerFolders.has(dir)) explainerFolders.set(dir, express.static(dir, { maxAge: 0 })); return explainerFolders.get(dir); };

export function mount(app) {
app.use('/rulebook-explainer-dag', express.static(path.join(PROJECT, 'explainer/rulebook-explainer-dag'), { maxAge: 0 }));
// /rulespeak (the documentation) is app/public/rulespeak: its build step writes inside the app's folder, so a published
// stage, which has no generated file from outside it, makes the page at publish (effortless.json, rulebooktorulespeak).
app.use('/effortless-xlsx', express.static(path.join(PROJECT, 'effortless-xlsx')));
// (the rulebook file the app runs on, wherever it is: a test's copy, a world's; the folder beside it is the project's)
app.get(`/rulebook/${path.basename(HUB)}`, (req, res) => res.sendFile(HUB));
app.use('/rulebook', express.static(path.join(PROJECT, 'effortless-rulebook')));
// The concept rulebook's folder: its file, its documentation and its explainer, as the build wrote them.
app.use('/concept-rulebook', express.static(path.join(PROJECT, 'concept-rulebook'), { maxAge: 0 }));
// The explainer of the world's tables (the build steps worldtablesexplainerdag and worldtablesexplainertypescript): what the graph
// beside a stop and a card open behind a concluded fact. It is made for the fields the build's tables have.
// The explainer of the world's tables is the one for the fields the world has NOW (tablesEngine.explainer): the build's while they are the
// build's, else one the catalog writes for them. A page's files are never held up by the making: until it is made they are the build's,
// and stamp.json, which the explainer asks whenever a card opens and the page asks before it lets a mark open, waits for the making and
// then names it, so the page takes the world's own explainer in place (the explainer's own way of following a build). A making that
// failed is said by stamp.json, in words.
app.use('/world-tables/explainer', async (req, res, next) => {
  const stamp = /\/stamp\.json$/.test(req.path);
  try {
    const dir = stamp ? await tablesEngine.explainer(engineOf(req)) : tablesEngine.explainerAtHand(engineOf(req));
    servedFrom(dir ?? path.join(PROJECT, 'world-tables', 'explainer'))(req, res, next);
  } catch (e) {
    // (the files are only what the page starts from; what cannot be made is said by stamp.json, which the page asks before a mark opens)
    if (!stamp) return servedFrom(path.join(PROJECT, 'world-tables', 'explainer'))(req, res, next);
    res.status(500).json({ error: `The explainer of this world's tables could not be made: ${e.message}` });
  }
});
// (the tables as the build wrote them from version 1: what the rulebook file page shows as "the file as saved")
app.get('/world-tables/effortless-rulebook.rulebook.json', (req, res) => res.sendFile(path.join(PROJECT, 'world-tables', 'effortless-rulebook.rulebook.json')));
// The bare address is home (owner, 2026-12-14: "The landing page should show a single world version ... when they click it THEN and only then would it show
// this full page"): the world's saved versions as houses, and a new world from a template. A house opens the line of stops.
// (A copy has no home of its own: its houses are the front's. Its bare address, and the pages of versions, are the world.)
if (AS_WORLD || ENGINE_ONLY) app.get(['/worlds.html', ...(AS_WORLD ? ['/versions.html'] : [])], (req, res) => res.redirect('/'));
// The site's bare address is home; the page of a world's views is the same address with what to show (/?stop=<view>), or /index.html.
// (A copy and the tests' one world have no home: their bare address is the page of views.)
app.get('/', (req, res, next) => (AS_WORLD || ENGINE_ONLY || Object.keys(req.query).length ? next() : res.redirect('/worlds')));
// Home is /worlds, and a house and the place in it are /worlds/<slug>/v<number>/<stop or page> (see worldSlugs). The page there is the one that frames the world
// (world.html): it opens the house the address names, wherever the world runs (a copy, or the site itself), and keeps the address where its person is.
if (FRONT) {
  // (an address that asks for a new world is home too: home.js makes the world once somebody is signed in, and goes into it)
  app.get(['/worlds', NEW_WORLD_ADDRESS], (req, res) => res.sendFile(path.join(HERE, 'public/worlds.html')));
  app.get(['/worlds.html', '/world.html'], (req, res) => res.redirect('/worlds'));
  app.get(WORLD_ADDRESS, (req, res) => res.sendFile(path.join(HERE, 'public/world.html')));
}
// There is one app. Its pages are the files of public/ (the pages a view frames, the versions, a file, starting an editor) and of public/.
app.use('/', express.static(path.join(HERE, 'public')));

}
