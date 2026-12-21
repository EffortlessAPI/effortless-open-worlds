// The catalog names a widget a story uses that no picture draws (owner, 2026-12-21, of video 08): Pets is a widget the story Family history uses (a pet, and
// whose pet it is), and in the built-in catalog no visualizer implements it, so the Family Tree draws no pet (film 06 stays true). The defined class
// Undrawn widget (a widget no visualizer implements, counted over the facts in hand: a closed world question) concludes it, beside Unused widget (no story
// uses it). One sentence, "Family Tree implements Pets", takes it out, and the inverse rule says it is implemented by the Family Tree.
// Run: node --test testing/app/catalog-undrawn-widget.test.mjs        (port 43452)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { townRows } from '../../app/lib/townfile.mjs';
import { layTown } from '../../app/lib/laytown.mjs';

function world(file) {
  const hubPath = path.join(tempDir('undrawn-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = townRows(fs.readFileSync(path.join(PROJECT, 'towns', file), 'utf8'), hubPath);
  layTown({ hubPath, town: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}

test('Pets is the catalog\'s undrawn widget until a picture is said to implement it', { timeout: 240000 }, async () => {
  const port = 43452, app = await startApp({ port, env: { RULEBOOK_PATH: world('administration.town.json') } });
  try {
    const undrawn = (t) => t.isA.filter((m) => m.class === 'UndrawnWidget').map((m) => m.individual).sort();
    let town = await app.api('GET', '/api/town');
    assert.deepEqual(undrawn(town), ['Pets'], 'Pets, and only Pets, is a widget no visualizer implements');
    assert.ok(town.links.some((l) => l.subject === 'Pets' && l.property === 'usedBy' && l.object === 'FamilyHistory'), 'the story Family history uses it');
    const tree = await app.api('GET', '/api/visualizers/FamilyTree');
    assert.ok(!('Pets' in tree.widgets), 'the built-in catalog: the Family Tree does not implement Pets');
    const pets = (await app.api('GET', '/api/visualizers/FamilyTree')) && (await import('../../app/lib/catalog.mjs')).widgetBindings(JSON.parse(fs.readFileSync(path.join(PROJECT, 'towns/administration.town.json'), 'utf8'))).Pets;
    assert.deepEqual(pets.roles, { pet: 'Pet', petOf: 'isPetOf' }, 'its slots: a pet, and whose pet it is');
    await app.api('POST', '/api/town/edit', { ops: [{ op: 'state', subject: 'FamilyTree', property: 'implements', object: 'Pets' }] });
    town = await app.api('GET', '/api/town');
    assert.deepEqual(undrawn(town), [], 'said to be implemented, it is no longer undrawn');
    assert.ok(town.links.some((l) => l.subject === 'Pets' && l.property === 'implementedBy' && l.object === 'FamilyTree' && l.concluded), 'the inverse: implemented by the Family Tree, concluded');
  } finally { app.stop(); }
});
