// The stored rulebook is the town. The town model's file beside it is never laid over it, and a look moves no row.
//
// Until 2026-12-18 the app's first look laid the town model's file over the stored rulebook's rows ("the town model is the
// whole truth", 2026-12-02), and a build began by doing the same (the step townfacts). The model's file is also where its
// rulebook editor saves a town in progress, so on the owner's machine it said another town than the stored rulebook did,
// one whose properties the stored rulebook's no longer matched: the laying was refused, the first look was taken again on
// EVERY request, and each try copied all the rows, failed and put them back. Every request paid for that, and the rows'
// version moved with every look though nothing changed: the street, which asks the town's tables about the rows as they
// stand, answered "The town changed six times while its tables were being computed" with nobody editing.
//
// Run: node --test testing/app/stored-rulebook-is-the-town.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, tempDir, townHub, townModel } from '../her-app/lib.mjs';

const PORT = 43876;
// The tests' town, and beside it a model file that says another one: a newcomer, a friendship, and a property the stored rulebook has taken out.
function files() {
  const dir = tempDir('towns-stored-first-');
  const hub = path.join(dir, path.basename(townHub()));
  fs.copyFileSync(townHub(), hub);
  const model = JSON.parse(fs.readFileSync(townModel(), 'utf8'));
  const world = model.Reasoning.data[0].ReasoningId;
  model.Individuals.data.push({ IndividualId: 'Zed', Label: 'Zed', Reasoning: world, SortOrder: 99 });
  model.Friendships.data.push({ FriendshipId: 'Dax|isFriendOf|Zed', Reasoning: world, FriendA: 'Dax', FriendB: 'Zed' });
  model.OtherProperties.data = model.OtherProperties.data.slice(1);
  fs.writeFileSync(path.join(dir, path.basename(townModel())), JSON.stringify(model, null, 1));
  return hub;
}

test('a town model file that says another town changes nothing: the rows are the stored rulebook\'s, and a look moves none', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: { RULEBOOK_PATH: files() } });
  try {
    const first = await app.api('GET', '/api/town-admin/changes');
    assert.equal(first.unsavedTotal, 0, 'nothing is unsaved: the model\'s file is not laid over the stored rulebook');
    const things = (await app.api('GET', '/api/town-admin/tables/Things')).rows.map((t) => t.ThingId);
    assert.ok(things.includes('Dax') && !things.includes('Zed'), 'who is in town is who the stored rulebook says');
    const town = await app.api('GET', '/api/town');
    assert.ok(!town.links.some((l) => l.object === 'Zed') && town.links.length > 5, 'and so are the facts the street is told');
    // Looks, the town asked about, the town asked about again: the rows stand, so their version does.
    const looks = [];
    for (let i = 0; i < 4; i++) { looks.push((await app.api('GET', '/api/town-admin/changes')).revision); await app.api('GET', '/api/town'); }
    assert.deepEqual(looks, looks.map(() => first.revision), 'a look changes no row, so the rows\' version stands');
    assert.ok(!/must say what her ontology|could not be laid/.test(app.log()), `no laying was tried and refused: ${app.log().split('\n').filter((l) => /must say|refus/.test(l)).slice(0, 2).join(' | ')}`);
  } finally { app.stop(); }
});
