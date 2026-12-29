// Two copies of this project at two builds never share a database that one of them reloads.
//
// Every app a test (or a film) starts runs on a copy of "the build's database": the build's SQL loaded once, and copied in a
// quarter of a second for each app. Until 2026-12-25 that database had one name for every copy of the project on the machine
// (erb_<folder>_test), and a copy whose build differed dropped it and loaded its own. A film runs the app from an export of a
// pinned commit, in a folder of the same name as this checkout's: films at two pins, or a film and a test run here, each
// reloaded the database the other was about to copy, and a film's app sometimes did not start ("template database does not
// exist", "source database is being accessed by other users"). Now the build's database is named for the build it holds, so a
// copy of the project at another build has another one, and nobody reloads one that is loaded.
//
// Two folders of one name stand in for the two copies (pb-check-world, so the databases of the real project are never touched).
//
// Run: node --test testing/app/test-database-per-build.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawn } from 'node:child_process';
import { PROJECT, tempDir } from '../her-app/lib.mjs';

const NAME = 'pb-check-world', PREFIX = 'erb_pb_check_world_test';
const psql = (q) => execFileSync('psql', ['-d', 'postgres', '-v', 'ON_ERROR_STOP=1', '-qAt', '-F', '|', '-c', q], { encoding: 'utf8' }).trim();
// The loaded build databases of the stand-in project: the ones whose comment says which build they hold.
const builds = () => psql(`SELECT oid, datname, split_part(shobj_description(oid, 'pg_database'), ' ', 1) FROM pg_database WHERE datname LIKE '${PREFIX}%' AND shobj_description(oid, 'pg_database') LIKE 'build:%' ORDER BY oid`)
  .split('\n').filter(Boolean).map((l) => { const [oid, name, build] = l.split('|'); return { oid, name, build }; });
const dropAll = () => { for (const db of psql(`SELECT datname FROM pg_database WHERE datname LIKE '${PREFIX}%'`).split('\n').filter(Boolean)) psql(`DROP DATABASE IF EXISTS ${db} WITH (FORCE)`); };

// A copy of the project as far as its test launcher reads it: the launcher, the app's lib it imports, and the build's SQL.
function copyOfProject(root, change) {
  const dir = path.join(root, NAME);
  for (const rel of ['testing/her-app/lib.mjs', 'app/lib', 'postgres-bootstrap']) {
    fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true });
    fs.cpSync(path.join(PROJECT, rel), path.join(dir, rel), { recursive: true });
  }
  fs.symlinkSync(path.join(PROJECT, 'app/node_modules'), path.join(dir, 'app/node_modules'));
  if (change) fs.appendFileSync(path.join(dir, 'postgres-bootstrap/03-create-views.sql'), `\n-- ${change}\n`);
  return dir;
}
// An app's database asked for, as startApp asks: in a process of its own, which ends (and drops that database) when it has it.
const askFor = (dir, port) => new Promise((resolve) => {
  const script = `import { freshDatabase } from ${JSON.stringify(path.join(dir, 'testing/her-app/lib.mjs'))}; freshDatabase(${JSON.stringify(`${PREFIX}_${port}`)});`;
  const child = spawn(process.execPath, ['--input-type=module', '-e', script], { stdio: ['ignore', 'pipe', 'pipe'] });
  let out = '';
  child.stdout.on('data', (d) => { out += d; }); child.stderr.on('data', (d) => { out += d; });
  child.on('close', (code) => resolve({ code, out }));
});
const mustHave = (r, who) => assert.equal(r.code, 0, `${who} did not get its database:\n${r.out}`);

test('a copy of the project at another build has a build database of its own, and neither reloads the other\'s', async () => {
  const root = tempDir('per-build-');
  const one = copyOfProject(path.join(root, 'one')), two = copyOfProject(path.join(root, 'two'), 'a build of another commit');
  dropAll();
  try {
    mustHave(await askFor(one, 1), 'the first copy');
    const first = builds();
    assert.equal(first.length, 1, `the first copy's build is loaded once: ${JSON.stringify(first)}`);

    mustHave(await askFor(two, 2), 'the copy at another build');
    const both = builds();
    assert.ok(both.some((b) => b.oid === first[0].oid && b.build === first[0].build),
      `the first copy's build database is gone or was loaded again when a copy at another build started (it was ${JSON.stringify(first[0])}, there is now ${JSON.stringify(both)})`);
    assert.equal(both.length, 2, `each build has its own database: ${JSON.stringify(both)}`);
    assert.notEqual(both[0].build, both[1].build);

    mustHave(await askFor(one, 1), 'the first copy, started again');
    assert.deepEqual(builds(), both, 'starting the first copy again loads nothing');

    // The two at once, several times over: what a film and a test run do.
    for (let round = 0; round < 3; round++) {
      const [a, b] = await Promise.all([askFor(one, 1), askFor(two, 2)]);
      mustHave(a, `the first copy (round ${round}, both at once)`); mustHave(b, `the copy at another build (round ${round}, both at once)`);
    }
    assert.deepEqual(builds(), both, 'and still nothing was loaded again');
  } finally { dropAll(); }
});

test('two processes at one build that both find it not loaded each get their database, and it is loaded whole', async () => {
  const root = tempDir('per-build-');
  const one = copyOfProject(path.join(root, 'one'));
  dropAll();
  try {
    const [a, b] = await Promise.all([askFor(one, 1), askFor(one, 2)]);
    mustHave(a, 'the first process'); mustHave(b, 'the second process');
    const after = builds();
    assert.equal(after.length, 1, `one build, one database: ${JSON.stringify(after)}`);
    const left = psql(`SELECT datname FROM pg_database WHERE datname LIKE '${PREFIX}%' AND datname <> '${after[0].name}'`);
    assert.equal(left, '', `nothing half loaded is left: ${left}`);
  } finally { dropAll(); }
});
