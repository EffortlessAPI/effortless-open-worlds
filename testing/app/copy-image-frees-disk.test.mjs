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

function standIns({ hasImage }) {
  const dir = tempDir('copy-image-');
  const calls = path.join(dir, 'calls');
  for (const tool of ['docker', 'cpln']) {
    fs.writeFileSync(path.join(dir, tool), `#!/usr/bin/env bash
echo "${tool} $*" >> "${calls}"
case "$1 $2" in
  "image inspect") ${hasImage ? 'exit 0' : 'exit 1'} ;;
esac
exit 0
`, { mode: 0o755 });
  }
  return { dir, calls };
}

function publish(hasImage) {
  const { dir, calls } = standIns({ hasImage });
  const out = execFileSync('bash', [path.join(PROJECT, 'world-copy/publish-image.sh'), '2026-12-25t'],
    { env: { ...process.env, PATH: `${dir}:${process.env.PATH}` }, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  return { out, calls: fs.readFileSync(calls, 'utf8').trim().split('\n') };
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
