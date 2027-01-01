// Every world's terms have addresses (IRIs) in the namespace of the world's TYPE (2026-12-19): __meta__ type-namespaces says which, laying a world sets
// model_namespace / model_iri / model_prefix from it (app/lib/layworld.mjs layNamespace), and tools/publish-namespace.py publishes each type's page.
// A Town keeps towns:, an Administration world is exported as admin:, a Process world (2026-12-20: A Brake Job) as process:. A type is declared in four
// places and they are held level here: WORLD_TYPES (worldfile.mjs), type-namespaces, the catalog's WorldType individuals (each with the visualizer it opens
// in), and the published page of its namespace.
// Run: node --test testing/app/namespaces.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows, readWorldFile, builtInWorlds, WORLD_TYPES } from '../../app/lib/worldfile.mjs';
import { visualizersFor } from '../../app/lib/catalog.mjs';
import { Workspace } from '../../app/lib/workspace.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { upgraded, upgradedFile } from '../../app/lib/upgrades.mjs';

const TOWNS = 'https://effortlessapi.github.io/effortless-open-worlds/ns/towns#';
const ADMIN = 'https://effortlessapi.github.io/effortless-open-worlds/ns/administration#';
const PROCESS = 'https://effortlessapi.github.io/effortless-open-worlds/ns/process#';
const GARAGES = 'https://effortlessapi.github.io/effortless-open-worlds/ns/garages#';
const PIZZA = 'https://effortlessapi.github.io/effortless-open-worlds/ns/pizza#';
const RAILWAYS = 'https://effortlessapi.github.io/effortless-open-worlds/ns/railways#';
const WORLD = 'https://effortlessapi.github.io/effortless-open-worlds/ns/world#';

const turtleOf = async (port) => {
  const res = await fetch(`http://127.0.0.1:${port}/api/owl/ontology.ttl`, { headers: { 'X-ERB-Backend': 'typescript' } });
  if (!res.ok) throw new Error(`GET /api/owl/ontology.ttl: ${(await res.json()).error}`);
  return { text: await res.text(), disposition: res.headers.get('content-disposition') };
};
const world = async (port, name) => {
  const hubPath = path.join(tempDir('namespaces-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', `${name}.world.json`), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: hubPath } });
};
const administration = (port) => world(port, 'administration');

test('the rulebook says the namespace of each type of world, as data', () => {
  const doc = JSON.parse(fs.readFileSync(committedHub(), 'utf8'));
  const row = doc.__meta__.data.find((r) => r.MetaKey === 'type-namespaces');
  assert.ok(row, '__meta__ has the row type-namespaces');
  assert.deepEqual(JSON.parse(row.JsonValue), { Town: { iri: TOWNS, prefix: 'towns' }, Administration: { iri: ADMIN, prefix: 'admin' }, Process: { iri: PROCESS, prefix: 'process' }, Garages: { iri: GARAGES, prefix: 'garages' }, Pizza: { iri: PIZZA, prefix: 'pizza' }, Railways: { iri: RAILWAYS, prefix: 'railways' }, World: { iri: WORLD, prefix: 'world' } });
  for (const t of doc.WorldTemplates.data) assert.ok(JSON.parse(row.JsonValue)[t.WorldType], `${t.WorldTemplateId} is of type ${t.WorldType}, which has a namespace`);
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
    const published = path.join(PROJECT, 'docs', 'ns', 'administration', 'admin.ttl');
    assert.equal(fs.readFileSync(published, 'utf8'), text, 'docs/ns/administration/admin.ttl is not the export: python3 tools/publish-namespace.py');
    const page = fs.readFileSync(path.join(PROJECT, 'docs', 'ns', 'administration', 'index.html'), 'utf8');
    assert.ok(page.includes(`id="Street"`) && page.includes(`${ADMIN}Street`));
  } finally { app.stop(); }
});

test('every type of world is declared in all four places: WORLD_TYPES, type-namespaces, the catalog (with the visualizer it opens in), its published page', () => {
  const doc = JSON.parse(fs.readFileSync(committedHub(), 'utf8'));
  const namespaces = JSON.parse(doc.__meta__.data.find((r) => r.MetaKey === 'type-namespaces').JsonValue);
  const catalog = readWorldFile(fs.readFileSync(path.join(PROJECT, 'worlds', 'administration.world.json'), 'utf8'));
  const stated = catalog.facts.filter(([, p, o]) => p === 'isA' && o === 'WorldType').map(([s]) => s);
  assert.deepEqual([...WORLD_TYPES].sort(), Object.keys(namespaces).sort(), 'WORLD_TYPES and type-namespaces name the same types');
  assert.deepEqual([...WORLD_TYPES].sort(), [...stated].sort(), 'and the catalog states each a WorldType');
  const ws = new Workspace(committedHub());
  for (const type of WORLD_TYPES) {
    const shown = visualizersFor(ws, path.join(PROJECT, 'worlds'), type, { file: catalog });
    assert.ok(shown.some((v) => v.id === 'Board'), `${type}: the Board shows any world`);
    if (type !== 'Town') {
      const folder = path.join(PROJECT, 'docs', new URL(namespaces[type].iri).pathname.replace(/^\/effortless-open-worlds\//, '').replace(/#$/, ''));
      for (const file of ['index.html', `${namespaces[type].prefix}.ttl`]) assert.ok(fs.existsSync(path.join(folder, file)), `${type}: ${path.relative(PROJECT, folder)}/${file} is published (python3 tools/publish-namespace.py)`);
    }
    assert.ok(doc.PageTexts.data.some((r) => r.PageTextId === `world-in-${type}`), `${type}: home's cards have its words (PageTexts world-in-${type})`);
  }
  // The type each built-in world is of has a namespace, and the one it opens in is the visualizer made for it.
  assert.deepEqual(visualizersFor(ws, path.join(PROJECT, 'worlds'), 'Process', { file: catalog }).map((v) => v.id).slice(0, 1), ['Workflow'], 'a Process opens in the Workflow');
  assert.equal(visualizersFor(ws, path.join(PROJECT, 'worlds'), 'Town', { file: catalog })[0].id, 'Street', 'a Town opens in the Street');
  assert.equal(builtInWorlds(ws, path.join(PROJECT, 'worlds')).find((t) => t.id === 'brake-job').worldType, 'Process', 'A Brake Job is a world of type Process');
});

test('a catalog that names a type no visualizer opens it in, or one that does not show it, is refused in words', () => {
  const ws = new Workspace(committedHub()), dir = path.join(PROJECT, 'worlds');
  const catalog = readWorldFile(fs.readFileSync(path.join(dir, 'administration.world.json'), 'utf8'));
  const without = { ...catalog, facts: catalog.facts.filter(([s, p]) => !(s === 'Process' && p === 'opensIn')) };
  assert.throws(() => visualizersFor(ws, dir, 'Process', { file: without }), /states 0 visualizers a world of type Process opens in/);
  const elsewhere = { ...catalog, facts: catalog.facts.map((f) => (f[0] === 'Process' && f[1] === 'opensIn' ? ['Process', 'opensIn', 'Garage'] : f)) };
  assert.throws(() => visualizersFor(ws, dir, 'Process', { file: elsewhere }), /opens in Garage, which is no visualizer that shows Process/);
});

test('a Process world (A Brake Job) is exported with every term under the process namespace, and the published page is its export', { timeout: 20 * 60 * 1000 }, async () => {
  const app = await world(44124, 'brake-job');
  try {
    const { text, disposition } = await turtleOf(44124);
    assert.match(disposition, /filename="process\.ttl"/);
    assert.ok(text.includes(`@prefix process: <${PROCESS}> .`));
    assert.doesNotMatch(text, /@prefix (towns|admin):/);
    assert.match(text, /^process:Step a owl:Class/m);
    assert.match(text, /^process:leadsTo a owl:ObjectProperty/m);
    assert.match(text, /^process:Inspect a owl:NamedIndividual ;/m);
    const subjects = [...text.matchAll(/^(process|admin|towns):(\w+) a /gm)];
    // (its own 18 terms: Step, Skill and Done step, five kinds of fact, ten steps and skills; until 2026-12-27 the Town's kinds it does not hold were written too)
    assert.ok(subjects.length >= 18 && subjects.every((m) => m[1] === 'process'), 'no term of the world is written in another namespace');
    assert.doesNotMatch(text, /process:(Person|School|isParentOf|isSpouseOf|Juggles)\b|\b(foaf|rel):/, 'no kind of the Town\'s the world does not hold');
    assert.ok(!text.includes(`<${TOWNS}`) && !text.includes(`<${ADMIN}`));
    const published = path.join(PROJECT, 'docs', 'ns', 'process', 'process.ttl');
    assert.equal(fs.readFileSync(published, 'utf8'), text, 'docs/ns/process/process.ttl is not the export: python3 tools/publish-namespace.py');
    const page = fs.readFileSync(path.join(PROJECT, 'docs', 'ns', 'process', 'index.html'), 'utf8');
    assert.ok(page.includes('id="Step"') && page.includes(`${PROCESS}Step`));
    // The terms the catalog's Workflow widgets read are this namespace's.
    const catalog = JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds', 'administration.world.json'), 'utf8'));
    const terms = catalog.facts.filter(([s, p]) => ['StepCard', 'FlowArrows', 'SkillChips'].includes(s) && ['requiresTerm', 'supportsTerm'].includes(p)).map((f) => f[2]);
    assert.equal(terms.length, 10);
    // (A class the world works out is a row of its definitions, and a definition that counts over the facts in hand (closed world: Not done, Waiting, Ready) is
    // no OWL, so the export does not declare it: it is named by the world's own definitions, which brake-job.world.json holds. 2026-12-23: the Workflow's states.)
    const brakeJob = JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds', 'brake-job.world.json'), 'utf8'));
    const defined = new Set(brakeJob.definitions.map((d) => d.ClassDefinitionId));
    for (const iri of terms) {
      assert.ok(iri.startsWith(PROCESS), `${iri}: a term of the Process namespace`);
      const name = iri.slice(PROCESS.length);
      if (defined.has(name)) continue;
      assert.ok(text.includes(`process:${name} a `), `${iri}: a term of the Process namespace, declared in the export`);
    }
    assert.deepEqual([...defined].sort(), ['DoneStep', 'OpenStep', 'ReadyStep', 'WaitingStep']);
  } finally { app.stop(); }
});

// 2026-12-25 (owner: a domain's terms are minted in a namespace of the domain, never in towns): the garage worlds are of type Garages, and every term of them is garages:.
test('the garage worlds are of type Garages: every term is under the garages namespace (none under towns), the catalog says so, and the published page is the export', { timeout: 20 * 60 * 1000 }, async () => {
  const doc = JSON.parse(fs.readFileSync(committedHub(), 'utf8'));
  for (const id of ['rosas-garage', 'anns-brakes']) {
    assert.equal(doc.WorldTemplates.data.find((t) => t.WorldTemplateId === id).WorldType, 'Garages', `${id} is a world template of type Garages`);
    assert.equal(readWorldFile(fs.readFileSync(path.join(PROJECT, 'worlds', `${id}.world.json`), 'utf8')).type, 'Garages', `${id}.world.json says its type is Garages`);
  }
  const catalog = JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds', 'administration.world.json'), 'utf8'));
  assert.ok(catalog.facts.some(([s, p, o]) => s === 'Garages' && p === 'opensIn' && o === 'Garage'), 'a Garages world opens in the Garage');
  const garageTerms = catalog.facts.filter(([s, p]) => ['Workshop', 'ParkedVehicle', 'Repair', 'Hoist', 'WaitingRoom', 'Supplier', 'JobClock', 'StepSchedule'].includes(s) && ['requiresTerm', 'supportsTerm'].includes(p)).map((f) => f[2]);
  assert.ok(garageTerms.length > 25);
  for (const iri of garageTerms) assert.ok(iri.startsWith(GARAGES), `${iri}: a term of the garages namespace`);
  const app = await world(44125, 'anns-brakes');
  try {
    const { text, disposition } = await turtleOf(44125);
    assert.match(disposition, /filename="garages\.ttl"/);
    assert.ok(text.includes(`@prefix garages: <${GARAGES}> .`));
    assert.doesNotMatch(text, /@prefix (towns|admin|process):/);
    assert.match(text, /^garages:Mechanic a owl:Class/m);
    assert.match(text, /^garages:isParkedIn a owl:ObjectProperty/m);
    const subjects = [...text.matchAll(/^(garages|process|admin|towns):(\w+) a /gm)];
    assert.ok(subjects.length > 40 && subjects.every((m) => m[1] === 'garages'), 'no term of the world is written in another namespace');
    assert.ok(!text.includes(`<${TOWNS}`));
    const published = path.join(PROJECT, 'docs', 'ns', 'garages', 'garages.ttl');
    assert.equal(fs.readFileSync(published, 'utf8'), text, 'docs/ns/garages/garages.ttl is not the export: python3 tools/publish-namespace.py');
    const page = fs.readFileSync(path.join(PROJECT, 'docs', 'ns', 'garages', 'index.html'), 'utf8');
    assert.ok(page.includes('id="Mechanic"') && page.includes(`${GARAGES}isParkedIn`));
  } finally { app.stop(); }
});

// 2026-12-25: a pizza world is of type Pizza from its first day, and every term of it is pizza: (a domain's terms live in a namespace of the domain).
test('the pizza worlds are of type Pizza: every term is under the pizza namespace (none under towns), the catalog binds only pizza terms, and the published page is the export', { timeout: 20 * 60 * 1000 }, async () => {
  const doc = JSON.parse(fs.readFileSync(committedHub(), 'utf8'));
  for (const id of ['open-crust', 'open-crust-menu', 'pizza-bites', 'roccos-rope-crust']) {
    assert.equal(doc.WorldTemplates.data.find((t) => t.WorldTemplateId === id).WorldType, 'Pizza', `${id} is a world template of type Pizza`);
    assert.equal(readWorldFile(fs.readFileSync(path.join(PROJECT, 'worlds', `${id}.world.json`), 'utf8')).type, 'Pizza', `${id}.world.json says its type is Pizza`);
  }
  const catalog = JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds', 'administration.world.json'), 'utf8'));
  assert.ok(catalog.facts.some(([s, p, o]) => s === 'Pizza' && p === 'opensIn' && o === 'Pizzeria'), 'a Pizza world opens in the Pizzeria');
  const widgets = catalog.facts.filter(([s, p]) => s === 'Pizzeria' && p === 'implements').map((f) => f[2]).filter((w) => w !== 'Unknowns');
  const terms = catalog.facts.filter(([s, p]) => widgets.includes(s) && ['requiresTerm', 'supportsTerm'].includes(p)).map((f) => f[2]);
  assert.ok(terms.length > 30);
  for (const iri of terms) assert.ok(iri.startsWith(PIZZA), `${iri}: a term of the pizza namespace`);
  // (the published page is the biggest Pizza world's export: the shop, which has every term of the type; tools/publish-namespace.py WORLDS)
  const app = await world(44126, 'roccos-rope-crust');
  try {
    const { text, disposition } = await turtleOf(44126);
    assert.match(disposition, /filename="pizza\.ttl"/);
    assert.ok(text.includes(`@prefix pizza: <${PIZZA}> .`));
    assert.doesNotMatch(text, /@prefix (towns|admin|process|garages):/);
    assert.match(text, /^pizza:PizzaTopping a owl:Class/m);
    assert.match(text, /^pizza:hasTopping a owl:ObjectProperty/m);
    assert.match(text, /^pizza:hasIngredient a owl:ObjectProperty,\s+owl:TransitiveProperty/m);
    const subjects = [...text.matchAll(/^(pizza|garages|process|admin|towns):(\w+) a /gm)];
    assert.ok(subjects.length > 60 && subjects.every((m) => m[1] === 'pizza'), 'no term of the world is written in another namespace');
    assert.ok(!text.includes(`<${TOWNS}`));
    // Every term the catalog binds for the Pizzeria is a term the world's export defines.
    // (two kinds of class are never written as OWL, so the export has no term for them: one the world defines over the facts in hand, closed world, and one
    // defined on a value a formula works out, the oven's two: a reasoner computes no value)
    const menu = JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds', 'roccos-rope-crust.world.json'), 'utf8')), worked = new Set(menu.properties.filter((p) => p.formula).map((p) => p.id));
    const notOwl = new Set(menu.definitions.filter((d) => d.IsClosedWorld === true || worked.has(d.OnProperty)).map((d) => d.ClassDefinitionId));
    for (const iri of terms) if (!notOwl.has(iri.slice(PIZZA.length))) assert.match(text, new RegExp(`^pizza:${iri.slice(PIZZA.length)} a `, 'm'), `${iri} is a term of the world`);
    const published = path.join(PROJECT, 'docs', 'ns', 'pizza', 'pizza.ttl');
    assert.equal(fs.readFileSync(published, 'utf8'), text, 'docs/ns/pizza/pizza.ttl is not the export: python3 tools/publish-namespace.py');
    const page = fs.readFileSync(path.join(PROJECT, 'docs', 'ns', 'pizza', 'index.html'), 'utf8');
    assert.ok(page.includes('id="PizzaTopping"') && page.includes(`${PIZZA}hasTopping`));
  } finally { app.stop(); }
});

// 2027-01-01: a railroad's world is of type Railways from its first day, and every term of it is railways: (a domain's terms live in a namespace of the domain). The Valley Line's
// worlds are Towns still, their terms towns:, until they are moved.
test('the railroad world is of type Railways: every term is under the railways namespace (none under towns), it opens in the Railway, and the published page is the export', { timeout: 20 * 60 * 1000 }, async () => {
  const doc = JSON.parse(fs.readFileSync(committedHub(), 'utf8')), id = 'railroad-open-world';
  assert.equal(doc.WorldTemplates.data.find((t) => t.WorldTemplateId === id).WorldType, 'Railways');
  assert.equal(readWorldFile(fs.readFileSync(path.join(PROJECT, 'worlds', `${id}.world.json`), 'utf8')).type, 'Railways');
  const catalog = JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds', 'administration.world.json'), 'utf8'));
  assert.ok(catalog.facts.some(([s, p, o]) => s === 'Railways' && p === 'opensIn' && o === 'Railway'), 'a Railways world opens in the Railway');
  const app = await world(44127, id);
  try {
    const { text, disposition } = await turtleOf(44127);
    assert.match(disposition, /filename="railways\.ttl"/);
    assert.ok(text.includes(`@prefix railways: <${RAILWAYS}> .`));
    assert.ok(!text.includes(`<${TOWNS}`) && !/@prefix (towns|admin|process|garages|pizza):/.test(text));
    assert.match(text, /^railways:HeavyEngine a owl:Class/m);
    assert.match(text, /^railways:isPulledBy a owl:ObjectProperty/m);
    assert.equal(fs.readFileSync(path.join(PROJECT, 'docs', 'ns', 'railways', 'railways.ttl'), 'utf8'), text, 'docs/ns/railways/railways.ttl is not the export: python3 tools/publish-namespace.py');
  } finally { app.stop(); }
});

test('a garage saved before the move (a Town, its namespace rows towns) is read as a world of type Garages, and a Town of any other id stays', () => {
  const saved = (id, type) => ({ Graphs: [{ WorldId: id, WorldType: type }], __meta__: [{ MetaKey: 'model_namespace', StringValue: TOWNS }, { MetaKey: 'model_iri', StringValue: TOWNS.slice(0, -1) }, { MetaKey: 'model_prefix', StringValue: 'towns' }] });
  const now = upgraded(saved('anns-brakes', 'Town'));
  assert.equal(now.Graphs[0].WorldType, 'Garages');
  assert.deepEqual(now.__meta__.map((m) => m.StringValue), [GARAGES, GARAGES.slice(0, -1), 'garages']);
  assert.equal(upgraded(saved('rosas-garage', undefined)).Graphs[0].WorldType, 'Garages');
  assert.equal(upgraded(saved('plainville', 'Town')).Graphs[0].WorldType, 'Town');
  assert.equal(upgradedFile({ id: 'rosas-garage', type: 'Town' }).type, 'Garages');
  assert.equal(upgradedFile({ id: 'plainville', type: 'Town' }).type, 'Town');
});
