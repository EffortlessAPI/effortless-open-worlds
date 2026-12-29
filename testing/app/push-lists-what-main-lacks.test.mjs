// The pull request's description lists the changes main lacks, and only those.
//
// tools/push-with-loops.sh writes the description from this line's commits, and main takes the pull request as one squashed
// commit whose message is that description. On 2026-12-24 the pull request was squashed with GitHub's own squash, which does
// not start the branch again from main (only the platform's publish does). None of the branch's old commits is an ancestor of
// the squashed commit, so the next push listed all 303 of them again: 80,000 characters, which GitHub refuses (65,536), after
// the push itself had gone. The list is the commits made since this line last held exactly main's files.
//
// Run: node --test testing/app/push-lists-what-main-lacks.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { PROJECT, tempDir } from '../her-app/lib.mjs';

const BRANCH = 'effortless-loops-talismans-towns';

test('after a squash that did not start the branch again, the description lists only what was done since', () => {
  const dir = tempDir('push-lists-');
  const origin = path.join(dir, 'origin.git'), work = path.join(dir, 'work'), bin = path.join(dir, 'bin'), said = path.join(dir, 'gh.txt');
  const git = (cwd, ...args) => execFileSync('git', args, { cwd, encoding: 'utf8', env: { ...process.env, GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@example.org', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@example.org' } }).trim();
  const commit = (subject, file = 'notes.txt') => { fs.appendFileSync(path.join(work, file), `${subject}\n`); git(work, 'add', '-A'); git(work, 'commit', '-q', '-m', subject); };

  // A repository shaped like this one: the script, the layout tool it looks for, a rulebook file, a server to push to.
  fs.mkdirSync(origin); git(origin, 'init', '-q', '--bare', '-b', 'main');
  fs.mkdirSync(path.join(work, 'tools'), { recursive: true });
  fs.mkdirSync(path.join(work, 'app/platform/scripts'), { recursive: true });
  fs.mkdirSync(path.join(work, 'effortless-rulebook'), { recursive: true });
  fs.copyFileSync(path.join(PROJECT, 'tools/push-with-loops.sh'), path.join(work, 'tools/push-with-loops.sh'));
  fs.writeFileSync(path.join(work, 'app/platform/scripts/rulebook_layout.py'), '');
  fs.writeFileSync(path.join(work, 'effortless-rulebook/effortless-rulebook.json'), '{}\n');
  git(work, 'init', '-q', '-b', 'main'); git(work, 'remote', 'add', 'origin', origin);
  commit('the beginning'); git(work, 'push', '-q', 'origin', 'main');

  // The line of work: two changes, pushed.
  git(work, 'checkout', '-q', '-b', BRANCH);
  commit('an old change, one'); commit('an old change, two');
  git(work, 'push', '-q', 'origin', BRANCH);

  // The pull request is squashed the way GitHub's button does it: main gets ONE new commit with the branch's files, and the
  // branch on the server stays as it was.
  const squashed = git(work, 'commit-tree', `${BRANCH}^{tree}`, '-p', 'main', '-m', 'the line of work, squashed');
  git(work, 'push', '-q', 'origin', `${squashed}:refs/heads/main`);

  // gh is stood in for: it has no open pull request, and keeps what it is asked to open.
  fs.mkdirSync(bin);
  fs.writeFileSync(path.join(bin, 'gh'), `#!/bin/bash\nif [ "$1 $2" = "pr list" ]; then exit 0; fi\nprintf '%s\\n' "$@" > ${JSON.stringify(said)}\necho https://example.org/pull/1\n`, { mode: 0o755 });
  const push = () => execFileSync('bash', ['tools/push-with-loops.sh'], { cwd: work, encoding: 'utf8', env: { ...process.env, PATH: `${bin}${path.delimiter}${process.env.PATH}`, GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@example.org', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@example.org' } });

  // The script right after the squash takes main into the line (the same files: nothing to settle) and has nothing to ask main to take.
  assert.match(push(), /nothing here that main lacks/, 'level with main after the squash');

  // Work goes on, and is pushed.
  commit('a new change');
  const out = push();
  assert.match(out, /PUSHED/, 'the branch was pushed');
  assert.match(out, /OPENED/, 'and its pull request opened');

  const body = fs.readFileSync(said, 'utf8');
  assert.match(body, /^- a new change$/m, 'the change made since the squash is listed');
  assert.doesNotMatch(body, /an old change/, 'the changes main already holds, squashed, are not listed again');
});

test("the engine's copy of the rulebook, a few commits behind the file here, is taken in and the push goes ahead", () => {
  // 2026-12-28: the Loops engine committed its copy of the rulebook while this line had added rows since (the clock's words), so the copy said
  // what an earlier commit here said, not what HEAD says, and the push was refused ("stored rows differ"). An older state of our own is accepted.
  const dir = tempDir('push-engine-');
  const origin = path.join(dir, 'origin.git'), work = path.join(dir, 'work'), engine = path.join(dir, 'engine'), bin = path.join(dir, 'bin');
  const env = { ...process.env, GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@example.org', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@example.org' };
  const git = (cwd, ...args) => execFileSync('git', args, { cwd, encoding: 'utf8', env }).trim();
  const F = 'effortless-rulebook/effortless-rulebook.json';
  const rulebook = rows => JSON.stringify({ Things: { schema: [{ name: 'ThingId', type: 'raw' }], data: rows.map(ThingId => ({ ThingId })) } }, null, 2) + '\n';

  fs.mkdirSync(origin); git(origin, 'init', '-q', '--bare', '-b', 'main');
  for (const d of ['tools', 'app/platform/scripts', 'effortless-rulebook']) fs.mkdirSync(path.join(work, d), { recursive: true });
  fs.copyFileSync(path.join(PROJECT, 'tools/push-with-loops.sh'), path.join(work, 'tools/push-with-loops.sh'));
  fs.writeFileSync(path.join(work, 'app/platform/scripts/rulebook_layout.py'), '');
  fs.writeFileSync(path.join(work, F), rulebook(['a']));
  git(work, 'init', '-q', '-b', 'main'); git(work, 'remote', 'add', 'origin', origin);
  git(work, 'add', '-A'); git(work, 'commit', '-q', '-m', 'the beginning'); git(work, 'push', '-q', 'origin', 'main');
  git(work, 'checkout', '-q', '-b', BRANCH);
  fs.writeFileSync(path.join(work, F), rulebook(['a', 'b'])); git(work, 'commit', '-q', '-am', 'a second row'); git(work, 'push', '-q', 'origin', BRANCH);

  // The engine copies the file as it is now (two rows) in its own layout, and pushes.
  git(dir, 'clone', '-q', '-b', BRANCH, origin, engine);
  fs.writeFileSync(path.join(engine, F), JSON.stringify(JSON.parse(rulebook(['a', 'b']))) + '\n');
  git(engine, 'commit', '-q', '-am', 'effortless-rulebook.json v2 (git)'); git(engine, 'push', '-q', 'origin', BRANCH);

  // Meanwhile this line adds a third row, which the engine has not seen.
  fs.writeFileSync(path.join(work, F), rulebook(['a', 'b', 'c'])); git(work, 'commit', '-q', '-am', 'a third row');

  fs.mkdirSync(bin);
  fs.writeFileSync(path.join(bin, 'gh'), '#!/bin/bash\nif [ "$1 $2" = "pr list" ]; then exit 0; fi\necho https://example.org/pull/1\n', { mode: 0o755 });
  const out = execFileSync('bash', ['tools/push-with-loops.sh'], { cwd: work, encoding: 'utf8', env: { ...env, PATH: `${bin}${path.delimiter}${process.env.PATH}` } });
  assert.match(out, /PUSHED/, 'the push went ahead');
  assert.equal(JSON.parse(git(work, 'show', `${BRANCH}:${F}`)).Things.data.length, 3, 'and the file kept the third row');
});
