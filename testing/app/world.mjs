// What a test asks of the world and tells it, in a few words. The two calls are the pages' own: GET /api/world (what holds in the
// world's tables, read through their contract, beside what is stored and is no conclusion) and POST /api/world/edit (a change
// said as what it is: a fact stated or taken back, a rule or a property switched, a setting, somebody joining or leaving).
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows, worldFile } from '../../app/lib/worldfile.mjs';
import { Workspace } from '../../app/lib/workspace.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
export const worldOf = (app) => app.api('GET', '/api/world');
export const change = (app, ...ops) => app.api('POST', '/api/world/edit', { ops });
export const ruleIsOn = (t, id) => t.rules.find((r) => r.RuleId === id).IsEnabled === true;
export const isIn = (t, id) => t.properties.find((p) => p.PropertyId === id).IsOutOfOntology !== true;
export const holds = (t, subject, property, object) => t.links.some((l) => l.subject === subject && l.property === property && l.object === object);
export const linksOf = (t, property) => t.links.filter((l) => l.property === property).map((l) => `${l.subject}>${l.object}`).sort();
export const are = (t, cls) => t.isA.filter((m) => m.class === cls).map((m) => m.individual).sort();
export const valueOf = (t, individual, property) => t.values.find((v) => v.individual === individual && v.property === property)?.value ?? null;
export const everybody = (t) => t.individuals.map((i) => i.id).sort();
// The three switches of the classes the world works out, as the world row's fields; the rules by their ids.
export const CLASS_SWITCHES = ['BigSchoolIsOn', 'BigSchoolStudentIsOn', 'EmptyBuildingIsOn'];

// Somebody's card, in the page that is only a card (/graph.html?frame=card): asked for as the street asks for it, by a message.
export const CARD = '/graph.html?frame=card&backend=typescript';
export async function showCard(page, id) {
  // (asked again until the page has the world and answers: a message sent before that is not kept)
  await page.until(`(() => { const open = document.querySelector('#person-pop[open] .person[data-id=${JSON.stringify(id)}]'); if (!open) window.postMessage({ type: 'erb-card', id: ${JSON.stringify(id)} }, location.origin); return !!open; })()`, `${id}'s card`);
}

// Waits until the world says something (a click on a page is a change on its way: the tick box is ticked before the world has answered).
export async function worldSays(app, says, what, ms = 8000) {
  const start = Date.now();
  for (;;) {
    const t = await worldOf(app);
    if (says(t)) return t;
    if (Date.now() - start > ms) throw new Error(`The world never said: ${what}`);
    await new Promise((r) => setTimeout(r, 150));
  }
}

// A rulebook for an app to run on (RULEBOOK_PATH), with a world laid over the build: a built-in one by its id (from-scratch is the empty one), or a world file's text.
export function hubOf(world) {
  const hubPath = path.join(tempDir('a-world-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(world.trimStart().startsWith('{') ? world : fs.readFileSync(path.join(PROJECT, 'worlds', `${world}.world.json`), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
// The world as each of the three engines answers it: says(world, engine) for each.
export async function onEveryEngine(port, says) {
  for (const engine of ['typescript', 'postgres', 'owl']) {
    const r = await fetch(`http://127.0.0.1:${port}/api/world`, { headers: { 'X-ERB-Backend': engine } }), world = await r.json();
    if (!r.ok) throw new Error(`${engine}: ${world.error}`);
    await says(world, engine);
  }
}
// The world a running app holds, unsaved changes and all, as the file it would go out as. hubPath: the rulebook the app runs on.
export async function fileOf(app, hubPath) {
  const ws = new Workspace(hubPath), rows = {};
  for (const name of Object.keys(ws.tables)) rows[name] = (await app.api('GET', `/api/world-admin/tables/${name}`)).rows;
  ws.replaceAll(rows);
  return worldFile(ws);
}
