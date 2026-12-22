#!/usr/bin/env node
// Makes a world the rulebook files' version 1: the world the build is made from, and the one a site with no worlds of its
// own opens on. With no argument it is the built-in the world the rulebook marks as the default (WorldTemplates.IsDefault).
//
//   node tools/lay-world.mjs                         the default world
//   node tools/lay-world.mjs emoji-town              a built-in the world, by its id
//   node tools/lay-world.mjs path/to/a.world.json     any world file
//
// It writes the rulebook file (lib/layworld.mjs), stored rows only. Build afterwards (tools/build.sh): the generated
// files hold the old world.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Workspace } from '../app/lib/workspace.mjs';
import { layWorld } from '../app/lib/layworld.mjs';
import { builtInWorlds, worldRows } from '../app/lib/worldfile.mjs';

const PROJECT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const HUB = path.join(PROJECT, 'effortless-rulebook/effortless-rulebook.json');
const asked = process.argv[2];
const worlds = builtInWorlds(new Workspace(HUB), path.join(PROJECT, 'worlds'));
const builtIn = asked ? worlds.find((t) => t.id === asked) : worlds.find((t) => t.isDefault);
const file = builtIn ? builtIn.path : asked;
if (!file || !fs.existsSync(file)) { console.error(`lay-world.mjs: there is no world ${asked ?? '(the rulebook marks no default world)'}; the built-in worlds are ${worlds.map((t) => t.id).join(', ')}`); process.exit(1); }
const rows = worldRows(fs.readFileSync(file, 'utf8'), HUB);
const laid = layWorld({ hubPath: HUB, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
console.log(`${path.relative(PROJECT, file)} is version 1 of the rulebook files now: ${laid.individuals} individuals, ${laid.statements} statements. Build to make the generated files follow.`);
