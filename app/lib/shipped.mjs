// What each world this build ships with says of itself on its card at home (compare.mjs saysOfReading), worked out once, when the project is built, and not
// again by every site that starts. Worked out at home's first asking, the 22 of them took the published site (a quarter of a processor, 500 MB) 67 seconds
// and brought it from 100 to 400 MB, and the next program it started, somebody's editor, froze the machine (2026-12-26).
//
// app/shipped-worlds.json is written by tools/shipped-worlds.mjs (the build step shippedworlds, after the TypeScript engine it computes with). It says which
// rulebook and which world files it was made from: what it says is used for exactly those, and a world it does not cover is computed as any version is.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { contentOf } from './hub.mjs';

export const SHIPPED = path.join('app', 'shipped-worlds.json');
const sha = (text) => crypto.createHash('sha256').update(text).digest('hex');
// A rulebook by what it says, not by how its file is laid out (the platform writes the same rulebook in a layout of its own).
export const rulebookKey = (hub) => sha(contentOf(hub));
export const worldKey = (t) => sha(fs.readFileSync(t.path));

export function shippedWorlds(project) {
  const file = path.join(project, SHIPPED), made = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : { rulebook: null, worlds: {} };
  let known = null;          // the rulebook's text last looked at, and whether it is the one the file was made from
  return (hub, t) => {
    if (known?.hash !== hub.hash) known = { hash: hub.hash, same: rulebookKey(hub) === made.rulebook };
    const world = known.same ? made.worlds[t.id] : null;
    return world && world.file === worldKey(t) ? world.says : null;
  };
}
