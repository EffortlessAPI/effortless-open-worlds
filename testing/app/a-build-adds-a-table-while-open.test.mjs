// Owner, 2027-01-01, of a running app whose project was built again with a table more (ViewTerms): every request answered "Cannot read properties of undefined
// (reading 'map')" or "evaluate() was not given these tables (pass [] for an empty one): ViewTerms", until the app was started again. A running app takes a new
// rulebook file in by itself: but what the taking changed was compared with the rows of before, which have no such table, so the taking failed, was put back, and
// was tried again by the next request, for ever. And the clock, the facts and home computed without looking whether there was a file to take.
// Run: node --test testing/app/a-build-adds-a-table-while-open.test.mjs        (port 44919)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { Workspace } from '../../app/lib/workspace.mjs';

const without = (text, table) => { const doc = JSON.parse(text); delete doc[table]; return JSON.stringify(doc); };

test('a table the rulebook file gained is no edit of the reader\'s, and comparing with the rows of before does not fail on it', () => {
  const today = fs.readFileSync(committedHub(), 'utf8'), hub = path.join(tempDir('gains-a-table-'), 'effortless-rulebook.json');
  fs.writeFileSync(hub, without(today, 'ViewTerms'));
  const ws = new Workspace(hub);
  ws.patch('Rules', ws.rows('Rules')[0].RuleId, { Explanation: 'mine' });
  const before = ws.snapshot();
  fs.writeFileSync(hub, today);
  ws.takeFile({ keepRows: true });
  assert.ok(ws.rows('ViewTerms').length > 300, 'the table is here, with the file\'s rows');
  assert.deepEqual(ws.diffSince(before), [], 'and nothing of it is a change somebody made, for Undo to take back');
  ws.patch('Rules', ws.rows('Rules')[1].RuleId, { Explanation: 'mine too' });
  assert.deepEqual(ws.diffSince(before).map((e) => e.table), ['Rules'], 'a change made since still is');
});

test('an app that was running when the project was built again answers, whatever is asked first', { timeout: 120000 }, async () => {
  const today = fs.readFileSync(committedHub(), 'utf8');
  for (const first of ['/api/world/clock', '/api/tables/facts', '/api/home', '/api/world']) {
    const hub = path.join(tempDir('built-again-'), 'effortless-rulebook.json');
    fs.writeFileSync(hub, without(today, 'ViewTerms'));
    const app = await startApp({ engine: 'typescript', port: 44919, env: { RULEBOOK_PATH: hub, RUN_AS: '' } });
    try {
      const signed = await fetch('http://localhost:44919/api/auth/simulated/sign-in', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: 'donny@towns.test' }) });
      const cookie = signed.headers.get('set-cookie').split(';')[0];
      fs.writeFileSync(hub, today); fs.utimesSync(hub, new Date(), new Date(Date.now() - 5000));
      const r = await fetch(`http://localhost:44919${first}`, { headers: { cookie } }), said = await r.json();
      assert.equal(r.status, 200, `${first}, asked first after the build: ${said.error}`);
    } finally { app.stop(); }
  }
});
