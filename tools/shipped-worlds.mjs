#!/usr/bin/env node
// Writes app/shipped-worlds.json: what each world this build ships with says of itself on its card at home (app/lib/shipped.mjs says why).
// The build step shippedworlds runs it, after the TypeScript engine it computes with.
//   node tools/shipped-worlds.mjs [<file to write instead>]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readingOf, saysOfReading } from '../app/lib/compare.mjs';
import { createEngines } from '../app/lib/engines.mjs';
import { SHIPPED, rulebookKey, worldKey } from '../app/lib/shipped.mjs';
import { Workspace } from '../app/lib/workspace.mjs';
import { builtInWorlds, worldRows } from '../app/lib/worldfile.mjs';

const PROJECT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const HUB = path.join(PROJECT, 'effortless-rulebook/effortless-rulebook.json');
const ws = new Workspace(HUB), engines = createEngines({ ws, projectDir: PROJECT, databaseUrl: null });
const engine = engines.get(engines.defaultId()), worlds = {};
for (const t of builtInWorlds(ws, path.join(PROJECT, 'worlds'))) {
  if (t.isRandom) continue;          // (who is in it is not known until it is begun)
  const rows = worldRows(fs.readFileSync(t.path, 'utf8'), HUB);
  worlds[t.id] = { file: worldKey(t), says: saysOfReading(readingOf(await engine.evaluateRows(Object.fromEntries(Object.keys(ws.tables).map((name) => [name, rows[name] ?? ws.rows(name)]))))) };
}
fs.writeFileSync(process.argv[2] ?? path.join(PROJECT, SHIPPED), `${JSON.stringify({ rulebook: rulebookKey(ws.hub), worlds }, null, 1)}\n`);
console.log(`what ${Object.keys(worlds).length} shipped worlds say of themselves`);
