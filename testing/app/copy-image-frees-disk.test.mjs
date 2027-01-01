// Publishing the copy's image gives its disk back once the image is pushed: this machine's copy of that one image
// (if the build kept one) and Docker's build cache. Owner, 2026-12-25, after the disk filled (475 MB free) with the
// images and build cache that publishes had left behind. Only the image just pushed is removed: another session's
// image may be built and not pushed yet, and the tests' ROBOT image is in use. Docker and cpln are stand-ins here
// that record their calls; nothing is built or pushed.
//
// Run: node --test testing/app/copy-image-frees-disk.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, tempDir } from '../her-app/lib.mjs';

// The script tags the commit it built and pushes the tag (owner, 2026-12-31: "make sure they're getting tagged ... so that we can always go back"), so it
// runs here in a throwaway repository of its own: run in this one, it put a tag of a test's run on the server.
function throwaway({ hasImage = false } = {}) {
  const dir = tempDir('copy-image-'), calls = path.join(dir, 'calls'), seen = path.join(dir, 'seen'), repo = path.join(dir, 'repo'), bare = path.join(dir, 'origin.git');
  const put = (f, text, mode) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, text, { mode }); };
  const env = { ...process.env, PATH: `${dir}:${process.env.PATH}`, GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t' };
  const git = (where, ...a) => execFileSync('git', ['-C', where, ...a], { env, encoding: 'utf8' }).trim();
  execFileSync('git', ['init', '-q', '--bare', bare]);
  execFileSync('git', ['init', '-q', repo]);
  put(path.join(repo, 'world-copy/publish-image.sh'), fs.readFileSync(path.join(PROJECT, 'world-copy/publish-image.sh'), 'utf8'), 0o755);
  put(path.join(repo, 'world-copy/Dockerfile'), 'FROM scratch\n');
  put(path.join(repo, '.gitignore'), 'out/\n.env\n');
  put(path.join(repo, 'page.js'), 'committed\n');
  git(repo, 'add', '-A'); git(repo, 'commit', '-qm', 'one'); git(repo, 'remote', 'add', 'origin', bare);
  // docker records its calls and keeps a copy of the build context it was given (its last argument)
  for (const tool of ['docker', 'cpln']) {
    put(path.join(dir, tool), `#!/usr/bin/env bash
echo "${tool} $*" >> "${calls}"
case "$1 $2" in
  "image inspect") ${hasImage ? 'exit 0' : 'exit 1'} ;;
  "buildx build") cp -R "\${@: -1}" "${seen}" ;;
esac
exit 0
`, 0o755);
  }
  const run = (tag) => execFileSync('bash', [path.join(repo, 'world-copy/publish-image.sh'), tag], { env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  return { repo, bare, seen, put, git, run, calls: () => fs.readFileSync(calls, 'utf8').trim().split('\n') };
}

function publish(hasImage) {
  const t = throwaway({ hasImage });
  const out = t.run('2026-12-25t');
  return { out, calls: t.calls() };
}

const IMAGE = 'effortlessapi.registry.cpln.io/southpark-town-copy:2026-12-25t';

test('after the push, the image just pushed is removed from this machine and the build cache is cleared', () => {
  const { out, calls } = publish(true);
  const pushed = calls.findIndex((c) => c.startsWith('docker buildx build') && c.includes('--push'));
  assert.ok(pushed >= 0, calls.join('\n'));
  const removed = calls.indexOf(`docker image rm ${IMAGE}`);
  const pruned = calls.indexOf('docker builder prune -af');
  assert.ok(removed > pushed, `the image is removed after the push:\n${calls.join('\n')}`);
  assert.ok(pruned > pushed, `the build cache is cleared after the push:\n${calls.join('\n')}`);
  assert.ok(!calls.some((c) => c.startsWith('docker image prune')), 'no other image is touched');
  assert.equal(out.trim().split('\n').pop(), '//image/southpark-town-copy:2026-12-25t', 'the last line is still the image to name');
});

test('a build that kept no local copy has nothing to remove, and the cache is still cleared', () => {
  const { calls } = publish(false);
  assert.ok(!calls.some((c) => c.startsWith('docker image rm')), calls.join('\n'));
  assert.ok(calls.includes('docker builder prune -af'), calls.join('\n'));
});

test('the image published is the tagged commit, with the ignored build outputs and without uncommitted work', () => {
  const t = throwaway();
  t.put(path.join(t.repo, 'page.js'), 'half written\n');
  t.put(path.join(t.repo, 'out/docs.html'), 'generated\n');
  t.put(path.join(t.repo, '.env'), 'K=1\n');
  t.run('2099-01-01a');
  assert.equal(fs.readFileSync(path.join(t.seen, 'page.js'), 'utf8'), 'committed\n', 'uncommitted work stays out');
  assert.equal(fs.readFileSync(path.join(t.seen, 'out/docs.html'), 'utf8'), 'generated\n', 'the ignored build outputs go in');
  assert.ok(!fs.existsSync(path.join(t.seen, '.env')), 'no settings of this machine');
  assert.equal(t.git(t.bare, 'rev-parse', 'image/2099-01-01a^{commit}'), t.git(t.repo, 'rev-parse', 'HEAD'), 'the commit is tagged, on the server');
  assert.throws(() => t.run('2099-01-01a'), /is taken/, 'a tag is never used twice');
});

// 2027-01-01: the image of that day was not made: an app a test had started wrote its working folder (.run/<its process>) and took it away between the listing and
// the copy. What a running app keeps for itself is this machine's and no part of the image.
test('the working folders of the apps and tests running on this machine are not in the image', () => {
  const t = throwaway();
  fs.writeFileSync(path.join(t.repo, '.gitignore'), 'out/\n.env\n.run/\n.run-all/\n');
  t.git(t.repo, 'commit', '-qam', 'ignores');
  t.put(path.join(t.repo, 'out/page.html'), 'built\n');
  t.put(path.join(t.repo, '.run/43871/tables/summary.json'), '{}\n');
  t.put(path.join(t.repo, 'testing/.run-all/a.log'), 'ok\n');
  t.run('2027-01-01t');
  assert.ok(fs.existsSync(path.join(t.seen, 'out/page.html')), 'what the build made and git ignores is');
  assert.deepEqual(['.run', 'testing/.run-all'].filter((d) => fs.existsSync(path.join(t.seen, d))), []);
});
