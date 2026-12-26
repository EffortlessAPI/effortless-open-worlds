// The Pizza worlds, laid for a test: a world file of worlds/ over a copy of the committed build's rulebook file, the way a copy of the site is handed its
// world (the rows of app/lib/worldfile.mjs worldRows). `change(file)` may change the file first (a test's own start: a crust closed, a pizza taken away).
// RULEBOOK_FROM_WORKING_TREE=1 lays it over the working tree's rulebook file instead, for whoever is changing the rulebook's rows (a page's words) and has
// not committed them yet; a test run for the record never sets it.
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';

export const PIZZA = 'https://effortlessapi.github.io/effortless-open-worlds/ns/pizza#';
export const pizzaFile = (id = 'open-crust') => JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds', `${id}.world.json`), 'utf8'));
export function pizzaHub(id = 'open-crust', change = (file) => file) {
  const hubPath = path.join(tempDir('pizza-'), 'effortless-rulebook.json');
  fs.copyFileSync(process.env.RULEBOOK_FROM_WORKING_TREE ? path.join(PROJECT, 'effortless-rulebook', 'effortless-rulebook.json') : committedHub(), hubPath);
  const rows = worldRows(change(pizzaFile(id)), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
// What a test reads of the world's answer (GET /api/world), in a few words.
export const classesOf = (world, id) => world.isA.filter((m) => m.individual === id).map((m) => m.class).sort();
export const membersOf = (world, cls) => world.isA.filter((m) => m.class === cls).map((m) => m.individual).sort();
export const stated = (world, s, p, o) => (p === 'isA' ? world.isA.some((m) => m.individual === s && m.class === o && m.stated) : world.links.some((l) => l.subject === s && l.property === p && l.object === o && l.stated));
export const valueOf = (world, s, p) => world.values.find((v) => v.individual === s && v.property === p)?.value ?? null;
