// Owner, 2026-12-31: publishing needs no asking, "make sure they're getting tagged ... so that we can always go back and re-publish that previous
// functionality". world-copy/publish-image.sh builds the HEAD commit (never uncommitted work) and tags it image/<tag>, pushed. Here it runs in a
// throwaway repository with docker and cpln stood in for, so nothing is built or sent anywhere.
// Run: node --test testing/app/publish-image-tags.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { PROJECT, tempDir } from '../her-app/lib.mjs';

test('the image published is the tagged commit, with the ignored build outputs and without uncommitted work', () => {
  const root = tempDir('publish-image-'), repo = path.join(root, 'repo'), bare = path.join(root, 'origin.git'), bin = path.join(root, 'bin'), seen = path.join(root, 'seen');
  const git = (...a) => execFileSync('git', ['-C', repo, ...a], { encoding: 'utf8' }).trim();
  const put = (f, text, mode) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, text, { mode }); };
  execFileSync('git', ['init', '-q', '--bare', bare]);
  execFileSync('git', ['init', '-q', repo]);
  put(path.join(repo, 'world-copy/publish-image.sh'), fs.readFileSync(path.join(PROJECT, 'world-copy/publish-image.sh'), 'utf8'), 0o755);
  put(path.join(repo, 'world-copy/Dockerfile'), 'FROM scratch\n');
  put(path.join(repo, '.gitignore'), 'out/\n.env\n');
  put(path.join(repo, 'page.js'), 'committed\n');
  git('add', '-A'); git('-c', 'user.name=t', '-c', 'user.email=t@t', 'commit', '-qm', 'one'); git('remote', 'add', 'origin', bare);
  put(path.join(repo, 'page.js'), 'half written\n');
  put(path.join(repo, 'out/docs.html'), 'generated\n');
  put(path.join(repo, '.env'), 'K=1\n');
  // docker keeps a copy of the build context it was given (its last argument)
  put(path.join(bin, 'docker'), `#!/bin/sh\n[ "$1 $2" = "buildx build" ] || exit 0\nfor last; do :; done\ncp -R "$last" "${seen}"\n`, 0o755);
  put(path.join(bin, 'cpln'), '#!/bin/sh\nexit 0\n', 0o755);
  const env = { ...process.env, PATH: `${bin}:${process.env.PATH}`, GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t' };
  const run = () => execFileSync('bash', [path.join(repo, 'world-copy/publish-image.sh'), '2099-01-01a'], { env, encoding: 'utf8', stdio: 'pipe' });
  assert.match(run(), /southpark-town-copy:2099-01-01a/);
  assert.equal(fs.readFileSync(path.join(seen, 'page.js'), 'utf8'), 'committed\n', 'uncommitted work stays out');
  assert.equal(fs.readFileSync(path.join(seen, 'out/docs.html'), 'utf8'), 'generated\n', 'the ignored build outputs go in');
  assert.ok(!fs.existsSync(path.join(seen, '.env')), 'no settings of this machine');
  assert.equal(execFileSync('git', ['-C', bare, 'rev-parse', 'image/2099-01-01a^{commit}'], { encoding: 'utf8' }).trim(), git('rev-parse', 'HEAD'), 'the commit is tagged, on the server');
  assert.throws(run, /is taken/, 'a tag is never used twice');
});
