// Whether the server that is running is older than its own code in the folder. The pages are read from the folder each time they are asked for; the
// server's code is read once, when it starts. So a page can ask for a change the running server has never heard of (owner, 2027-01-01: the Add a thing
// dialog said "Unknown change "kind"" in an app started before that change was written). Nothing here restarts anything: it says what is so.
import fs from 'node:fs';
import path from 'node:path';

// The code files (.mjs, .js) of these folders changed after that moment, each as <folder>/<file>.
export function changedSince(dirs, sinceMs) {
  return dirs.flatMap((dir) => fs.readdirSync(dir).filter((f) => /\.m?js$/.test(f) && fs.statSync(path.join(dir, f)).mtimeMs > sinceMs).map((f) => `${path.basename(dir)}/${f}`)).sort();
}
// What is said of a change the running server does not know: to start the app again when its code changed since it started, and otherwise what the changes are.
export function unknownChange(op, known, changed) {
  if (changed.length) return `This app was started before its own code last changed (${changed.slice(0, 3).join(', ')}${changed.length > 3 ? ` and ${changed.length - 3} more` : ''}), and the app that is running does not know the change ${JSON.stringify(op)}. Stop it and start it again (./start.sh), then do this once more.`;
  return `Unknown change ${JSON.stringify(op)}: it is ${known}`;
}
