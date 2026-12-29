// The session tests download one pinned published file (the Pizza ontology). raw.githubusercontent.com answered 503 in the
// nightly of 87db646, and both Pizza session tests failed on a server that was only busy. The download asks again on a 5xx,
// and still refuses a file whose hash is not the pinned one.
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import { tempDir } from '../her-app/lib.mjs';

const PROJECT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const run = promisify(execFile);
const BODY = 'the pinned file\n';
const SHA = crypto.createHash('sha256').update(BODY).digest('hex');

async function serve(failures) {
  let asked = 0;
  const server = http.createServer((req, res) => {
    asked += 1;
    if (asked <= failures) { res.writeHead(503); res.end('busy'); return; }
    res.writeHead(200); res.end(BODY);
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  return { url: `http://127.0.0.1:${server.address().port}/pizza.owl`, asked: () => asked, close: () => server.close() };
}

function download(url, sha, file) {
  const code = `import sys; sys.path.insert(0, 'session-tests/lib'); import erb; from pathlib import Path; erb.download_pinned(${JSON.stringify(url)}, ${JSON.stringify(sha)}, Path(${JSON.stringify(file)}), attempts=4, wait=0.05)`;
  return run('python3', ['-c', code], { cwd: PROJECT });
}

test('a server that answers 503 twice is asked again, and the file is kept', async () => {
  const s = await serve(2);
  const file = path.join(tempDir('download-'), 'pizza.owl');
  try {
    await download(s.url, SHA, file);
    assert.equal(fs.readFileSync(file, 'utf8'), BODY);
    assert.equal(s.asked(), 3);
  } finally { s.close(); }
});

test('a server that never answers is given up on by name, after the tries', async () => {
  const s = await serve(99);
  const file = path.join(tempDir('download-'), 'pizza.owl');
  try {
    await assert.rejects(download(s.url, SHA, file), (e) => /Could not download .* in 4 tries/.test(e.stderr));
    assert.equal(s.asked(), 4);
    assert.equal(fs.existsSync(file), false);
  } finally { s.close(); }
});

test('a file that is not the pinned one is refused at once', async () => {
  const s = await serve(0);
  const file = path.join(tempDir('download-'), 'pizza.owl');
  try {
    await assert.rejects(download(s.url, 'f'.repeat(64), file), (e) => /is not the published file/.test(e.stderr));
    assert.equal(s.asked(), 1);
  } finally { s.close(); }
});
