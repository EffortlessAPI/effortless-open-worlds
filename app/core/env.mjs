// What the app is told by its environment: where its files are, its ports, its database, and which of its three ways it runs
// (the site, a copy of the site that runs one world, the tests' one world). Read once, when the app starts.
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');        // the app's folder (this file is in app/core)
const PROJECT = path.resolve(HERE, '..');
const SLUG = path.basename(PROJECT);
// The rulebook file. RULEBOOK_PATH points the app at another copy of the SAME rulebook
// (the tests save into a temporary copy, never into the project's file).
const HUB = process.env.RULEBOOK_PATH || path.join(PROJECT, 'effortless-rulebook', 'effortless-rulebook.json');
const RUN_DIR = path.join(PROJECT, '.run');
const PORT = Number(process.env.PORT || 43210);
// An app a test started stops when that test is gone (STOP_WHEN_PID_GONE: the test's process). A test that is killed cannot stop the apps it
// started, and a copy of the site is started detached on purpose: on 2026-12-22 three such apps were found still running hours after their
// tests had been stopped, holding their ports (a later test failed with "Port 43465 is already in use") and code since moved. Never set outside a test.
if (process.env.STOP_WHEN_PID_GONE) {
  const starter = Number(process.env.STOP_WHEN_PID_GONE);
  if (!Number.isInteger(starter) || starter <= 0) throw new Error(`STOP_WHEN_PID_GONE is ${JSON.stringify(process.env.STOP_WHEN_PID_GONE)}: it is the process id of the test that started this app`);
  setInterval(() => { try { process.kill(starter, 0); } catch { process.exit(0); } }, 1000).unref();
}
// The database scripts/erb_project.py loads for this project; DATABASE_URL only overrides it.
const DATABASE_URL = process.env.DATABASE_URL || `postgresql://postgres@localhost:5432/erb_${SLUG.replace(/-/g, '_')}`;
// How long a rulebook editor's launcher is given before it is stopped and called failed.
const EDITOR_START_LIMIT_MS = Number(process.env.EDITOR_START_LIMIT_MS || 15 * 60 * 1000);
// The rulebook editor's pinned UI port (./start.sh --editor starts it on it).
const EDITOR_UI_PORT = Number(process.env.RULEBOOK_EDITOR_UI_PORT || 43612);
// What starts a rulebook editor: this project's start.sh, with the form's flag.
const START_SCRIPT = process.env.START_SCRIPT || path.join(PROJECT, 'start.sh');
// The concept rulebook as a file: what its own rulebook editor (./start.sh --concept-editor)
// opens and saves. Beside the hub when RULEBOOK_PATH points the app at a copy.
const CONCEPT_FILE = process.env.CONCEPT_RULEBOOK_PATH
  || (process.env.RULEBOOK_PATH ? path.join(path.dirname(HUB), `${SLUG}-concepts.json`) : path.join(PROJECT, 'concept-rulebook', `${SLUG}-concepts.json`));
const CONCEPT_EDITOR_UI_PORT = Number(process.env.CONCEPT_EDITOR_UI_PORT || 43622);

// The rulebook editor of the world's tables (the Rulebook stop). The tables are written from the stored rulebook, so their editor runs on a
// copy of them in a folder of this app's own: the generated editor's files (the build's, world-tables/docker and edit-rulebook.sh) and the
// tables as they were when the editor was last handed them. Its Save rewrites that copy, and this app takes in what it says (takeFiles).
const TABLES_EDITOR_UI_PORT = Number(process.env.TABLES_EDITOR_UI_PORT || 43662);
const TABLES_EDITOR_PG_PORT = Number(process.env.TABLES_EDITOR_PG_PORT || 43663);
const TABLES_EDITOR_DIR = process.env.TABLES_EDITOR_DIR || path.join(RUN_DIR, String(PORT), 'tables-editor');
const TABLES_EDITOR_FILE = path.join(TABLES_EDITOR_DIR, 'effortless-rulebook.rulebook.json');

// ------------------------------------------------------------------ running as a world (notes/service-plan.md)
// One build, run two ways. With RUN_AS unset it is the site as it always was. RUN_AS=world is a thrown-away copy of the site that a signed-in person's
// house opened: the front (the published site) started it, hands it the world to run, shows it inside its own page, and pulls what is saved in it. A copy
// has no sign-in of its own, so it answers nobody but:
//   - the front's own server, which says WORLD_TOKEN (a header; never sent to a browser), and
//   - the one browser the front gave WORLD_TICKET to, in the address the frame is opened at; the copy keeps it as a cookie from then on.
// The three are made by the front for this one copy and handed to it when it starts; a copy with none of them does not start.
// RUN_AS=engine is the same one world with no door and no home, and nobody asked who they are: ONLY for the tests that drive one world's pages and routes
// (testing/her-app/lib.mjs startApp). Nobody opens it: unset, the site is the front, whatever runs its worlds (owner, 2026-12-17: "Why are there two
// modes? Why are we keeping the old mode?").
const RUN_AS = process.env.RUN_AS || '';
if (!['', 'world', 'engine'].includes(RUN_AS)) throw new Error(`RUN_AS is ${JSON.stringify(RUN_AS)}: it is "world" for a copy of the site that runs one world, "engine" for the tests' one world, or not set (the site)`);
const AS_WORLD = RUN_AS === 'world', ENGINE_ONLY = RUN_AS === 'engine';
const WORLD = AS_WORLD ? { token: process.env.WORLD_TOKEN, ticket: process.env.WORLD_TICKET, front: process.env.WORLD_FRONT_ORIGIN } : null;
if (AS_WORLD) for (const [name, value] of [['WORLD_TOKEN', WORLD.token], ['WORLD_TICKET', WORLD.ticket], ['WORLD_FRONT_ORIGIN', WORLD.front]]) {
  if (!value || (name !== 'WORLD_FRONT_ORIGIN' && value.length < 24)) throw new Error(`RUN_AS=world needs ${name}${name === 'WORLD_FRONT_ORIGIN' ? ' (the address of the site that shows this copy, e.g. https://example.org)' : ' (at least 24 characters, made by the front for this one copy)'}`);
}
// The other way: the FRONT, which is what the site always is (unless it is a copy, or the tests' one world). It keeps worlds for the people who sign in
// (lib/people.mjs). With the two commands that start and stop a copy set (lib/copies.mjs), a member's house runs in a copy of their own; without them
// (./start.sh on this machine) every world runs in the site itself, as an admin's always does. Sign-in is the platform's sign-in seed (server/magic-links), mounted
// where requests enter (routes/door.mjs); on this machine it is "pick who you are", on a published stage an emailed code.
// (a command named relative to the app's own folder is found there, wherever the app was started from: effortless-app.json names them so)
const commandAt = (value) => (value ? path.resolve(HERE, value) : value);
// (and, optionally, WORLD_COPY_SWEEP: the command that deletes the copies this stage started and forgot, lib/copies.mjs)
const LAUNCH = { start: commandAt(process.env.WORLD_COPY_START), stop: commandAt(process.env.WORLD_COPY_STOP), sweep: commandAt(process.env.WORLD_COPY_SWEEP) };
if (!!LAUNCH.start !== !!LAUNCH.stop) throw new Error('WORLD_COPY_START and WORLD_COPY_STOP go together: the command that starts a copy of the site and the one that stops it');
if (AS_WORLD && LAUNCH.start) throw new Error('A copy of the site (RUN_AS=world) starts no copies of its own');
const FRONT = !AS_WORLD && !ENGINE_ONLY;
const WORLD_ADDRESS = /^\/worlds\/[^/]+\/v\d+(\/[^/]*)?\/?$/;       // /worlds/<slug>/v<number>, and the stop or page in it
const NEW_WORLD_ADDRESS = /^\/new-world\/[a-z0-9-]+\/?$/;                  // /new-world/<a built-in world>?<what is said differently> (lib/asked-world.mjs)
if (ENGINE_ONLY && LAUNCH.start) throw new Error('The tests\' one world (RUN_AS=engine) starts no copies');

export { HERE, PROJECT, SLUG, HUB, RUN_DIR, PORT, DATABASE_URL, EDITOR_START_LIMIT_MS, EDITOR_UI_PORT, START_SCRIPT, CONCEPT_FILE, CONCEPT_EDITOR_UI_PORT,
  TABLES_EDITOR_UI_PORT, TABLES_EDITOR_PG_PORT, TABLES_EDITOR_DIR, TABLES_EDITOR_FILE, AS_WORLD, ENGINE_ONLY, WORLD, LAUNCH, FRONT, WORLD_ADDRESS, NEW_WORLD_ADDRESS };
