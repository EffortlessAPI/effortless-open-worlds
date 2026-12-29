// What each world this build ships with says of itself on its card at home (compare.mjs saysOfReading), worked out once, when the project is built, and not
// again by every site that starts. Worked out at home's first asking, the 22 of them took the published site (a quarter of a processor, 500 MB) 67 seconds
// and brought it from 100 to 400 MB, and the next program it started, somebody's editor, froze the machine (2026-12-26).
//
// app/shipped-worlds.json is written by tools/shipped-worlds.mjs (the build step shippedworlds, after the TypeScript engine it computes with). It says which
// rulebook and which world files it was made from: what it says is used for exactly those, and a world it does not cover is computed as any version is.
// It also says what the rulebook file's own version 1 says (versionOne), the world everybody new is given as their starter (routes/front.mjs ensureStarter):
// home worked that one out at its first asking, 90 MB of the site's memory, until 2026-12-27. It is kept with the hash of its rows (contentHash in
// lib/versions.mjs, which a house is named by), so the starter's first house, and any version that is the file's version 1, is not worked out. (A built-in
// world is not looked up by its rows: one with a running clock is laid with the time it was begun, so no two of its first houses are the same rows.)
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
  const same = (hub) => {
    if (known?.hash !== hub.hash) known = { hash: hub.hash, same: rulebookKey(hub) === made.rulebook };
    return known.same;
  };
  return {
    // what a built-in world (worldfile.mjs builtInWorlds) says, when it is this build's
    ofWorld(hub, t) { const world = same(hub) ? made.worlds[t.id] : null; return world && world.file === worldKey(t) ? world.says : null; },
    // what rows of this hash say, when they are the rulebook file's version 1
    ofRows: (hub, hash) => (hash && made.versionOne?.rows === hash && same(hub) ? made.versionOne.says : null),
  };
}
