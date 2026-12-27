// The front (the published site that signs people in and starts each an editor elsewhere) installs no software while it runs. Its machine is small (500 MB
// on 2026-12-26), and Python with the packages a world's tables are written with does not come with it: home asked what follows in each house, which
// started a `pip install` of them, and that froze the site four times that day, a few seconds after somebody signed in.
// Holds: what follows in a house is refused in words, and nothing is installed or computed for it; the site goes on answering; home shows the house.
// Run: node --test testing/app/front-installs-nothing.test.mjs        (port 44132)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, tempDir } from '../her-app/lib.mjs';

const PORT = 44132;
// A machine whose python3 has none of the packages: every call of it is written down, and each fails as an import of a missing package does.
function bareMachine() {
  const dir = tempDir('worlds-bare-python-'), calls = path.join(dir, 'calls.txt');
  fs.writeFileSync(calls, '');
  fs.writeFileSync(path.join(dir, 'python3'), `#!/bin/sh\necho "$@" >> "${calls}"\ncase "$*" in *cache_tag*) echo bare; exit 0;; esac\necho "ModuleNotFoundError: No module named 'rdflib'" >&2\nexit 1\n`, { mode: 0o755 });
  return { PATH: `${dir}:${process.env.PATH}`, calls: () => fs.readFileSync(calls, 'utf8') };
}

test('a front without the Python packages says so, and never installs them', async () => {
  const machine = bareMachine();
  const app = await startApp({ port: PORT, env: { RUN_AS: '', PATH: machine.PATH,
    WORLD_COPY_START: path.join(PROJECT, 'testing/app/copy-as-process/start-copy.mjs'), WORLD_COPY_STOP: path.join(PROJECT, 'testing/app/copy-as-process/stop-copy.mjs') } });
  try {
    const signIn = await fetch(`http://localhost:${PORT}/api/auth/simulated/sign-in`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: 'admin@towns.test' }) });
    const cookie = signIn.headers.get('set-cookie').split(';')[0];
    const ask = async (url) => { const r = await fetch(`http://localhost:${PORT}${url}`, { headers: { cookie } }); return { status: r.status, said: await r.json() }; };
    const house = (await ask('/api/home')).said.worlds[0].houses[0];
    const follows = await ask(`/api/houses/follows?house=${encodeURIComponent(house.key)}`);
    assert.doesNotMatch(machine.calls(), /pip install/, 'nothing is installed while the site runs');
    assert.notEqual(follows.status, 200);
    assert.match(follows.said.error, /installs nothing while it runs/, 'and it says why there is no answer');
    assert.equal((await ask('/api/home')).said.worlds[0].houses[0].key, house.key, 'home is as it was');
  } finally { app.stop(); }
});
