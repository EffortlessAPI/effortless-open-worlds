// Owner, 2027-01-01: "The discuss tab needs to be able to see all of the predicates that the current visualizer supports, so that it can build, change/update the
// current ontology/taxonomy in order to interact with that world". The page says with each message which view the reader is in front of; the conversation's tool
// view_terms answers what every view of the world can draw, that one first, and bring_terms takes a set of them into the world as one change. A world started from
// scratch with the Garage in it is asked for Ann's car: the model (a small server that answers with a script, so no key is used) finds "owns" there and states it.
// Run: node --test testing/app/discuss-knows-what-a-view-draws.test.mjs        (ports 44910, 44911)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { startApp, discussed, PROJECT, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { worldOf, change } from './world.mjs';

const PORT = 44910, FAKE = 44911;
const use = (id, name, input) => ({ type: 'tool_use', id, name, input });
const calls = (...uses) => ({ stop_reason: 'tool_use', content: uses });

test('the conversation sees what the view in front can draw, takes a set of it into the world, and states facts with it', { timeout: 300000 }, async () => {
  const hubPath = path.join(tempDir('discuss-terms-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'from-scratch.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  let listed = null;
  const model = http.createServer((req, res) => {
    let body = '';
    req.on('data', (d) => { body += d; });
    req.on('end', () => {
      const last = JSON.parse(body).messages.at(-1), results = Array.isArray(last.content) ? last.content.filter((b) => b.type === 'tool_result') : [];
      const ids = results.map((r) => r.tool_use_id);
      let answer;
      if (!results.length) answer = calls(use('look', 'view_terms', {}));
      else if (ids.includes('look')) { listed = JSON.parse(results[0].content); answer = calls(use('bring', 'bring_terms', { terms: ['Car', 'owns', 'isParkedIn'] }), use('bad', 'bring_terms', { terms: ['hasWings'] })); }
      else if (ids.includes('bring')) answer = calls(use('a', 'state_fact', { subject: 'Ann', property: 'owns', object: 'The red car' }));
      else answer = { stop_reason: 'end_turn', content: [{ type: 'text', text: 'Ann owns the red car.' }] };
      res.writeHead(200, { 'content-type': 'application/json' }); res.end(JSON.stringify(answer));
    });
  });
  await new Promise((resolve) => model.listen(FAKE, '127.0.0.1', resolve));
  const app = await startApp({ engine: 'typescript', port: PORT, env: { RULEBOOK_PATH: hubPath, ANTHROPIC_API_KEY: 'test-key-not-real', DISCUSS_API_URL: `http://127.0.0.1:${FAKE}/v1/messages` } });
  try {
    await change(app, { op: 'view', id: 'Street', on: true });
    await change(app, { op: 'view', id: 'Garage', on: true });
    const r = await discussed(app.api, { view: 'Garage', messages: [{ role: 'user', content: 'Ann owns a red car.' }] });
    // what it was shown: the view in front first, each term with what it is, what it joins and how it stands in this world
    assert.equal(listed.reader_is_in_front_of, 'Garage');
    assert.deepEqual(listed.views.map((v) => v.view), ['Garage', 'Street']);
    const owns = listed.views[0].terms.find((t) => t.id === 'owns');
    assert.deepEqual([owns.is, owns.said_of, owns.to, owns.in_this_world], ['a link', 'Customer', 'Vehicle', 'absent']);
    assert.ok(listed.views[1].terms.some((t) => t.id === 'Juggles'), 'and what the other views draw');
    // what it did: the set in one change, a term no view draws refused by name, the fact stated
    assert.deepEqual(r.actions.map((a) => [a.tool, a.error]), [['bring_terms', false], ['bring_terms', true], ['state_fact', false]]);
    assert.match(r.actions[0].result, /In this world now: Car, owns, is parked in/);
    assert.match(r.actions[1].result, /draws a term hasWings/);
    const t = await worldOf(app), id = (l) => t.individuals.find((i) => i.label === l)?.id;
    assert.ok(t.links.some((l) => l.subject === id('Ann') && l.property === 'owns' && l.object === id('The red car')), 'Ann owns the red car');
    assert.ok(t.isA.some((m) => m.individual === id('The red car') && m.class === 'Vehicle'), 'and the world concludes it is a vehicle: the Garage draws it');
    // with no view said, none is in front; a page that is in front of one sends it
    assert.equal((await app.api('GET', '/api/world/terms')).here, null);
  } finally { app.stop(); model.close(); }
  const page = fs.readFileSync(path.join(PROJECT, 'app/public/stop-discuss.js'), 'utf8');
  assert.match(page, /'\/api\/discuss', \{ view: viewInFront\(\)/, 'the page says which view is in front with each message');
});
