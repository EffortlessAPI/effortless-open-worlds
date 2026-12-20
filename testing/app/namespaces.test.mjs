// Every world's terms have addresses (IRIs) in the namespace of the world's TYPE (2026-12-19): __meta__ type-namespaces says which, laying a world sets
// model_namespace / model_iri / model_prefix from it (app/lib/laytown.mjs layNamespace), and tools/publish-namespace.py publishes each type's page.
// A Town keeps towns:, an Administration world is exported as admin:.
// Run: node --test testing/app/namespaces.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { townRows } from '../../app/lib/townfile.mjs';
import { layTown } from '../../app/lib/laytown.mjs';

const TOWNS = 'https://effortlessapi.github.io/effortless-rulebooks/ns/towns#';
const ADMIN = 'https://effortlessapi.github.io/effortless-rulebooks/ns/administration#';
const REPO = path.resolve(PROJECT, '../..');

const turtleOf = async (port) => {
  const res = await fetch(`http://127.0.0.1:${port}/api/owl/ontology.ttl`, { headers: { 'X-ERB-Backend': 'typescript' } });
  if (!res.ok) throw new Error(`GET /api/owl/ontology.ttl: ${(await res.json()).error}`);
  return { text: await res.text(), disposition: res.headers.get('content-disposition') };
};
const administration = async (port) => {
  const hubPath = path.join(tempDir('namespaces-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = townRows(fs.readFileSync(path.join(PROJECT, 'towns', 'administration.town.json'), 'utf8'), hubPath);
  layTown({ hubPath, town: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: hubPath } });
};

test('the rulebook says the namespace of each type of world, as data', () => {
  const doc = JSON.parse(fs.readFileSync(committedHub(), 'utf8'));
  const row = doc.__meta__.data.find((r) => r.MetaKey === 'type-namespaces');
  assert.ok(row, '__meta__ has the row type-namespaces');
  assert.deepEqual(JSON.parse(row.JsonValue), { Town: { iri: TOWNS, prefix: 'towns' }, Administration: { iri: ADMIN, prefix: 'admin' } });
  for (const t of doc.TownTemplates.data) assert.ok(JSON.parse(row.JsonValue)[t.WorldType], `${t.TownTemplateId} is of type ${t.WorldType}, which has a namespace`);
});

test('a Town is exported under towns:, as before', async () => {
  const app = await startApp({ port: 43971, engine: 'typescript' });
  try {
    const { text, disposition } = await turtleOf(43971);
    assert.match(disposition, /filename="towns\.ttl"/);
    assert.ok(text.includes(`@prefix towns: <${TOWNS}> .`));
    assert.doesNotMatch(text, /@prefix admin:/);
  } finally { app.stop(); }
});

test('an Administration world is exported with every term under the administration namespace, each term one IRI', { timeout: 20 * 60 * 1000 }, async () => {
  const app = await administration(43972);
  try {
    const { text, disposition } = await turtleOf(43972);
    assert.match(disposition, /filename="admin\.ttl"/);
    assert.ok(text.includes(`@prefix admin: <${ADMIN}> .`));
    assert.doesNotMatch(text, /@prefix towns:/);
    assert.match(text, /^admin:Visualizer a owl:Class/m);
    assert.match(text, /^admin:implements a owl:ObjectProperty/m);
    assert.match(text, /^admin:Street a owl:NamedIndividual, admin:Visualizer/m);
    // One IRI for each term: every subject is written under admin: (none under towns: or a second prefix of this ontology), and none twice.
    const subjects = [...text.matchAll(/^(admin|towns):(\w+) a /gm)];
    assert.ok(subjects.length > 40);
    assert.ok(subjects.every((m) => m[1] === 'admin'), 'no term of the world is written in the towns namespace');
    const names = subjects.map((m) => m[2]);
    assert.equal(new Set(names).size, names.length, 'a term is declared once');
    assert.ok(!text.includes(`<${TOWNS}`), 'no term of the world is an IRI of the towns namespace (the towns IRIs the catalog names are values, quoted)');
  } finally { app.stop(); }
});

test('the published administration page holds the export of the committed world', { timeout: 20 * 60 * 1000 }, async () => {
  const app = await administration(43973);
  try {
    const { text } = await turtleOf(43973);
    const published = path.join(REPO, 'docs', 'ns', 'administration', 'admin.ttl');
    assert.equal(fs.readFileSync(published, 'utf8'), text, 'docs/ns/administration/admin.ttl is not the export: python3 tools/publish-namespace.py');
    const page = fs.readFileSync(path.join(REPO, 'docs', 'ns', 'administration', 'index.html'), 'utf8');
    assert.ok(page.includes(`id="Street"`) && page.includes(`${ADMIN}Street`));
  } finally { app.stop(); }
});
