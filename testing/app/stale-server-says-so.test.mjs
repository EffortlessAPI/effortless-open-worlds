// Owner, 2027-01-01, adding a kind of fact in new words from the Add a thing dialog: "Unknown change "kind": it is state, unstate, ..." and "I should be able
// to add a new predicate from the screen without it failing first." His app had been started before the server learned that change: the pages are read from
// the folder each time they are asked for, and the server's own code once, when it starts. A change the running server does not know is now refused with
// what to do about it when the server's code in the folder is newer than the server that is running.
// Run: node --test testing/app/stale-server-says-so.test.mjs        (port 44935)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, tempDir } from '../her-app/lib.mjs';
import { changedSince, unknownChange } from '../../app/lib/stale-code.mjs';

test('code changed after a moment is found by its file, and a change nobody knows says to start the app again when that is why', () => {
  const dir = tempDir('stale-'), routes = path.join(dir, 'routes');
  fs.mkdirSync(routes);
  fs.writeFileSync(path.join(routes, 'old.mjs'), '');
  fs.writeFileSync(path.join(routes, 'new.mjs'), '');
  fs.writeFileSync(path.join(routes, 'notes.txt'), '');
  const started = Date.now();
  fs.utimesSync(path.join(routes, 'old.mjs'), new Date(started - 60000), new Date(started - 60000));
  for (const f of ['new.mjs', 'notes.txt']) fs.utimesSync(path.join(routes, f), new Date(started + 60000), new Date(started + 60000));
  assert.deepEqual(changedSince([routes], started), ['routes/new.mjs']);
  assert.deepEqual(changedSince([routes], started + 120000), []);
  const known = 'state, unstate';
  assert.equal(unknownChange('kind', known, []), 'Unknown change "kind": it is state, unstate');
  assert.equal(unknownChange('kind', known, ['routes/new.mjs']),
    'This app was started before its own code last changed (routes/new.mjs), and the app that is running does not know the change "kind". Stop it and start it again (./start.sh), then do this once more.');
});

test('an app that runs the code in its folder says only that the change is unknown', { timeout: 120000 }, async () => {
  const app = await startApp({ port: 44935 });
  try {
    await assert.rejects(app.api('POST', '/api/world/edit', { ops: [{ op: 'nonesuch' }] }), (e) => /Unknown change "nonesuch"/.test(e.message) && !/started before/.test(e.message));
  } finally { app.stop(); }
});
