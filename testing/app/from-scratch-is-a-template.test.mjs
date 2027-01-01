// Owner, 2026-12-31: "In addition to the 'import file' template, there needs to be a from scratch template", "we just need to be able to start a new project
// without all of the student, bigschool, empty building types of things", and "100% of the town stuff should be gone from the default world". From scratch is
// the first template at home: a world of type World with nobody in it, no class, no kind of fact but the one that states a class, no class it works out, and a
// handful of pictures to give to whoever is added. (It took the place of 2026-12-30's empty town, which was Bob over the whole of a town's taxonomy.) What
// somebody adds is the world's own, on each engine, and goes out in its file.
// Run: node --test testing/app/from-scratch-is-a-template.test.mjs        (port 44895)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, PROJECT, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows, worldFile } from '../../app/lib/worldfile.mjs';
import { openPage } from './browser.mjs';
import { Workspace } from '../../app/lib/workspace.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { taxonomyOf } from '../../app/lib/taxonomy.mjs';
import { worldOf, change, are } from './world.mjs';

const launcher = { WORLD_COPY_START: path.join(PROJECT, 'testing/app/copy-as-process/start-copy.mjs'), WORLD_COPY_STOP: path.join(PROJECT, 'testing/app/copy-as-process/stop-copy.mjs') };
const TOWN = taxonomyOf('Town');
const townTerms = [...TOWN.Things.map((t) => t.ThingId), ...TOWN.Properties.filter((p) => p.PropertyKind !== 'type').map((p) => p.PropertyId), ...TOWN.ClassDefinitions.map((d) => d.ClassDefinitionId)];

test('from scratch is the first template, and a world made from it has nobody, no class and no kind of fact in it', { timeout: 300000 }, async () => {
  const port = 44895, app = await startApp({ engine: 'typescript', port, env: launcher });
  let cookie = null;
  const ask = async (method, url, body) => {
    const r = await fetch(`http://localhost:${port}${url}`, { method, headers: { 'content-type': 'application/json', ...(cookie ? { cookie } : {}) }, body: body ? JSON.stringify(body) : undefined });
    const set = r.headers.get('set-cookie'); if (set) cookie = set.split(';')[0];
    const j = await r.json().catch(() => null);
    if (!r.ok) throw new Error(`${method} ${url}: ${r.status} ${j?.error ?? ''}`);
    return j;
  };
  try {
    await ask('POST', '/api/auth/simulated/sign-in', { email: 'admin@towns.test' });
    const templates = (await ask('GET', '/api/home')).templates;
    assert.equal(templates[0].name, 'Hello World', `first in the list: ${templates.map((t) => t.name).join(', ')}`);
    assert.ok(!templates.some((t) => /empty town/i.test(t.name)), 'the empty town is gone');
    const { world } = await ask('POST', '/api/worlds', { from: 'world:from-scratch', label: 'Nothing yet' });
    const house = (await ask('GET', '/api/home')).worlds.find((w) => w.id === world).houses[0];
    await ask('POST', '/api/houses/open', { facts: house.key });
    const t = await ask('GET', '/api/world');
    assert.equal(t.world.WorldType, 'World');
    assert.deepEqual([t.individuals, t.classes, t.definitions, t.links, t.isA], [[], [], [], [], []], 'nobody, no class, nothing the world works out, nothing stated');
    assert.deepEqual(t.properties.map((p) => p.PropertyId), ['isA'], 'the one kind of fact is the one that states a class');
  } finally { app.stop(); }
});

test('nothing of a town is anywhere in a world started from scratch, on each engine; what somebody adds is the world\'s own', { timeout: 20 * 60 * 1000 }, async () => {
  const hubPath = path.join(tempDir('scratch-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'from-scratch.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  // its file, as it goes out: nothing but what it is
  const out = worldFile(new Workspace(hubPath));
  assert.deepEqual([out.type, out.classes, out.properties, out.definitions, out.uses, out.individuals], ['World', undefined, undefined, undefined, {}, []], 'the file says a world of type World and no term');
  assert.equal(out.portraits.length, 16, 'and the pictures it starts with');
  const app = await startApp({ port: 44896, env: { RULEBOOK_PATH: hubPath } });
  const on = (engine) => fetch(`http://127.0.0.1:44896/api/world`, { headers: { 'X-ERB-Backend': engine } }).then((r) => r.json());
  try {
    // It OPENS: its views are read and its page comes up with the Graph in front (owner, 2026-12-31, "Nope - not yet": the page was a line of error, the
    // catalog said World starts with the view it opens in, and nothing had asked for the world's views or opened its page).
    const views = await app.api('GET', '/api/views');
    assert.deepEqual(views.views.map((v) => v.id), ['Graph'], 'the one view its file names (owner, 2027-01-01: "needs to start with just Graph visualizer")');
    const page = await openPage('http://127.0.0.1:44896/', { timeoutMs: 60000 });
    try {
      await page.until(`document.querySelectorAll('#steps .line-stops .step').length === 1`, 'a tab for its one view');
      await page.until(`document.getElementById('stop-editor')?.contentDocument?.getElementById('graph')`, 'the Graph, in front');
      assert.deepEqual((await page.errors()).filter((e) => /catalog|visualizer/i.test(e)), [], 'and nothing is said of the catalog');
    } finally { await page.close(); }
    for (const engine of ['typescript', 'postgres', 'owl']) {
      const t = await on(engine);
      assert.ok(!t.error, `${engine}: ${t.error}`);
      const said = JSON.stringify([t.classes, t.properties, t.definitions, t.kinds, t.picks]);
      for (const term of townTerms) assert.ok(!new RegExp(`"${term}"`).test(said), `${engine}: the world names the town's ${term}`);
      assert.deepEqual(t.individuals, [], `${engine}: nobody`);
      assert.deepEqual([t.picks.groups, t.picks.links], [[], []], `${engine}: the gear has no heading of a town's (Family, School ...) and no pick that brings a school`);
      for (const r of t.rules) {
        assert.doesNotMatch(r.Explanation, /parent|child|spouse|friend|school|student|ancestor|attends|grade/i, `${engine}: the rule ${r.RuleId} is explained with a town: ${r.Explanation}`);
        assert.equal(r.PickGroup ?? null, null, `${engine}: the rule ${r.RuleId} stands under a town's heading`);
      }
    }
    // somebody builds: a class, two people of it, a kind of link between them that holds both ways
    await change(app, { op: 'class', label: 'Sailor' });
    await change(app, { op: 'join', label: 'Ada', portrait: 'Ada' }, { op: 'join', label: 'Ben', portrait: 'Ben' });
    await change(app, { op: 'state', subject: 'Ada', property: 'isA', objectNamed: 'Sailor' });
    await change(app, { op: 'add', table: 'Properties', values: { PropertyId: 'sailsWith', Label: 'sails with', PropertyKind: 'object', IsSymmetric: true, IsUserAddable: true, IsOutOfOntology: false, DomainClass: 'Sailor', RangeClass: 'Sailor' } });
    await change(app, { op: 'state', subject: 'Ada', property: 'sailsWith', object: 'Ben' });
    for (const engine of ['typescript', 'postgres', 'owl']) {
      const t = await on(engine);
      assert.ok(!t.error, `${engine}: ${t.error}`);
      assert.deepEqual(are(t, 'Sailor'), ['Ada', 'Ben'], `${engine}: Ada is stated a sailor, and Ben is one because somebody sails with him`);
      assert.ok(t.links.some((l) => l.subject === 'Ben' && l.property === 'sailsWith' && l.object === 'Ada'), `${engine}: sails with holds both ways`);
    }
    const t = await worldOf(app);
    assert.deepEqual(t.classes.map((c) => [c.id, c.carried]), [['Sailor', true]], 'the class is the world\'s own');
    assert.deepEqual(t.properties.map((p) => p.PropertyId), ['isA', 'sailsWith'], 'and the kind of fact is its one own');
  } finally { app.stop(); }
});
