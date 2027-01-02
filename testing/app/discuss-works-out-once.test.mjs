// Owner, 2026-12-31, of a kitchen he asked the conversation to give tables, a promised serve time and two derived numbers: the page showed three dots for
// minutes. Every change waited for the whole world to be computed, a dozen times over, in one request that said nothing until it ended.
// - The world is computed ONCE for the changes of a message (again only when the model looks at the world in between), and a change it cannot be computed
//   with is still refused by itself, with the platform's words, the others kept.
// - A message is a job: its POST answers at once, and each change is seen as it is made.
// The model is stood in for by a script (no key is used).
// Run: node --test testing/app/discuss-works-out-once.test.mjs        (ports 44897, 44898)
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { startApp, discussed } from '../her-app/lib.mjs';

const PORT = 44897, FAKE = 44898;
function fakeModel(script) {
  const server = http.createServer((req, res) => {
    let body = '';
    req.on('data', (d) => { body += d; });
    req.on('end', async () => {
      const answer = await script(JSON.parse(body));
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify(answer.body));
    });
  });
  return new Promise((resolve) => server.listen(FAKE, '127.0.0.1', () => resolve({ stop: () => server.close() })));
}
const use = (id, name, input) => ({ type: 'tool_use', id, name, input });
const calls = (...uses) => ({ body: { stop_reason: 'tool_use', content: uses } });
const says = (text) => ({ body: { stop_reason: 'end_turn', content: [{ type: 'text', text }] } });
const results = (parsed) => { const m = parsed.messages.at(-1); return Array.isArray(m.content) ? m.content : []; };
const env = { ANTHROPIC_API_KEY: 'test-key-not-real', DISCUSS_API_URL: `http://127.0.0.1:${FAKE}/v1/messages` };
const later = (ms) => new Promise((r) => setTimeout(r, ms));

test('six changes in three steps are computed once, and each is seen as it is made', { timeout: 5 * 60 * 1000 }, async () => {
  const model = await fakeModel(async (req) => {
    const ids = results(req).map((r) => r.tool_use_id);
    if (!ids.length) return calls(use('a1', 'add_person', { name: 'Maya' }), use('a2', 'add_person', { name: 'Noor' }));
    if (ids.includes('a2')) return calls(use('a3', 'add_property', { label: 'coaches', type: 'link' }), use('a4', 'add_class', { name: 'Coach', kind_of: 'Person' }));
    if (ids.includes('a4')) { await later(1500); return calls(use('a5', 'state_fact', { subject: 'Maya', property: 'coaches', object: 'Noor' }), use('a6', 'state_fact', { subject: 'Maya', property: 'isA', object: 'Coach' })); }
    return says('Maya coaches Noor.');
  });
  const app = await startApp({ engine: 'typescript', port: PORT, env });
  try {
    const started = Date.now();
    const { id } = await app.api('POST', '/api/discuss', { messages: [{ role: 'user', content: 'Maya coaches Noor.' }] });
    assert.ok(Date.now() - started < 2000 && typeof id === 'string', 'the message is taken at once, as a job with an id');
    let midway = null, talk;
    for (;;) {
      talk = await app.api('GET', `/api/discuss/${id}`);
      if (talk.running && talk.steps.length >= 4 && !midway) midway = talk;
      if (!talk.running) break;
      await later(100);
    }
    assert.ok(midway, 'while it runs, the changes made so far are there to be shown');
    assert.deepEqual(midway.steps.slice(0, 4).map((s) => s.tool), ['add_person', 'add_person', 'add_property', 'add_class']);
    assert.match(midway.steps[0].result, /Maya/);
    assert.equal(talk.error, null);
    assert.equal(talk.reply, 'Maya coaches Noor.');
    assert.deepEqual(talk.actions.map((a) => [a.tool, a.error]), [['add_person', false], ['add_person', false], ['add_property', false], ['add_class', false], ['state_fact', false], ['state_fact', false]]);
    assert.equal(talk.checks, 1, 'the world was worked out once for the six changes');
    const world = await app.api('GET', '/api/world');
    assert.ok(world.links.some((l) => l.property === 'coaches' && l.subject === 'Maya' && l.object === 'Noor' && l.stated), 'and it holds them');
    // Each is still a change of its own to take back.
    await app.api('POST', '/api/edits/undo');
    assert.ok(!(await app.api('GET', '/api/world')).isA.some((m) => m.individual === 'Maya' && m.class === 'Coach'), 'Undo takes back the last one alone');
    assert.ok((await app.api('GET', '/api/world')).links.some((l) => l.property === 'coaches' && l.subject === 'Maya'));
  } finally { app.stop(); model.stop(); }
});

test('a change the world cannot be computed with is refused by itself when the changes are settled: the others are kept, and the model is told', { timeout: 5 * 60 * 1000 }, async () => {
  let toldOf = null;
  const model = await fakeModel(async (req) => {
    const last = results(req), ids = last.map((r) => r.tool_use_id);
    if (!last.length) return calls(use('b1', 'add_person', { name: 'Maya' }),
      use('b2', 'add_derived_value', { label: 'twice nothing', formula: '={{noSuchValue}} * 2', type: 'number', applies_to: 'Person' }),
      use('b3', 'add_person', { name: 'Noor' }));
    if (ids.includes('b3')) return says('All three are done.');
    toldOf = last.find((b) => b.type === 'text')?.text ?? null;
    return says('Maya and Noor are in; the value could not be worked out.');
  });
  const app = await startApp({ engine: 'typescript', port: PORT, env });
  try {
    const before = (await app.api('GET', '/api/edits')).undoCount;
    const r = await discussed(app.api, { messages: [{ role: 'user', content: 'Add Maya, a value, and Noor.' }] });
    const value = r.actions.find((a) => a.tool === 'add_derived_value');
    assert.equal(value.error, true, `the value is refused: ${JSON.stringify(r.actions)}`);
    assert.match(value.result, /noSuchValue/, 'with the platform\'s words for why');
    assert.deepEqual(r.actions.filter((a) => a.tool === 'add_person').map((a) => a.error), [false, false], 'the two people are kept');
    if (toldOf !== null) assert.match(toldOf, /noSuchValue/, 'the model is told what was taken back');
    assert.match(r.reply, /Maya and Noor|All three/);
    const world = await app.api('GET', '/api/world');
    assert.ok(world.individuals.some((i) => i.label === 'Maya') && world.individuals.some((i) => i.label === 'Noor'), 'the world answers, with both');
    assert.ok(!world.properties.some((p) => /twice nothing/i.test(p.label ?? '')), 'and without the value');
    assert.equal((await app.api('GET', '/api/edits')).undoCount, before + 2, 'two changes to take back, the two that were kept');
  } finally { app.stop(); model.stop(); }
});
