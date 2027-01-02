// The ontology as real OWL, out of the app and back into it.
//
// The rulebook holds the ontology as rows. More > "Download as OWL" hands the live rows to the platform's
// orchestration/ontology_owl.py and gives the Turtle an ontologist opens in Protege; "Import OWL" takes such a
// file in, as unsaved changes. What the platform tool itself guarantees (each mapping line, each refusal, her
// own Turtle model being a subset of ours) is held by scripts/tests/test_ontology_owl.py; this file holds the
// app's side: the live rows are what is written, a file goes round trip, an import is a reviewable change and a
// refusal changes nothing.
//
// Run: node --test testing/app/owl.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { PROJECT, startApp, committedHub, committedWorld, tempDir } from '../her-app/lib.mjs';
import { pizzaHub } from './pizza-world.mjs';
import { Workspace } from '../../app/lib/workspace.mjs';
import { hiddenFromOwl, withoutHidden } from '../../app/lib/world-kinds.mjs';
import { saidOfThisWorld } from '../../app/lib/owl.mjs';

const PORT = 43292;
const OWL = path.join(PROJECT, 'app/platform/orchestration/ontology_owl.py');
const exportOwl = (hub, out) => execFileSync('python3', [OWL, 'export', hub, out], { env: { ...process.env, ONTOLOGY_FORM_TEMPLATE: hub } });
const turtleOf = async (app, query = '') => {
  const res = await fetch(`http://127.0.0.1:${PORT}/api/owl/ontology.ttl${query}`);
  if (!res.ok) throw new Error(`GET /api/owl/ontology.ttl${query}: ${(await res.json()).error}`);
  return { text: await res.text(), type: res.headers.get('content-type'), disposition: res.headers.get('content-disposition') };
};
const importTurtle = async (text) => {
  const res = await fetch(`http://127.0.0.1:${PORT}/api/owl/import`, { method: 'POST', headers: { 'content-type': 'text/turtle' }, body: text });
  return { ok: res.ok, ...(await res.json()) };
};

// This one test is about the committed files: the app's download, from the rows of version 1, is the file the build writes from the committed
// rulebook, with every kind of the Town's taxonomy (a Town keeps it whole: world-kinds.mjs hiddenFromOwl). So its app runs on the committed files (lib.mjs committedWorld), not on the tests' own
// world as every other test here does: the build has no ontology/ file of that world to hold a download against, and the tool refuses a rulebook file with
// no computed values. (The build's file, like the published namespace, is every term of the type: see the test of it below.)
test('the download is the platform tool\'s own writing of the rows the world holds, every term in this ontology\'s namespace', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: { RULEBOOK_PATH: committedWorld() } });
  try {
    const { text, type, disposition } = await turtleOf(app);
    assert.match(type, /^text\/turtle/);
    assert.match(disposition, /^attachment; filename="towns\.ttl"$/);
    // The file the tool writes from the committed rulebook, with what the world does not hold left out by the one rule of it (world-kinds.mjs): one writer, the platform's.
    const dir = tempDir('worlds-owl-');
    const held = path.join(dir, 'held.json'), out = path.join(dir, 'file.ttl');
    const hub = new Workspace(committedHub());
    // (headed with the world's own name, and a picture's key is no page of anybody's: owl.mjs saidOfThisWorld)
    fs.writeFileSync(held, JSON.stringify(saidOfThisWorld(withoutHidden(JSON.parse(fs.readFileSync(committedHub(), 'utf8')), hiddenFromOwl(hub)).doc, hub)));
    execFileSync('python3', [OWL, 'export', held, out], { env: { ...process.env, ONTOLOGY_FORM_TEMPLATE: committedHub() } });
    assert.equal(text, fs.readFileSync(out, 'utf8'));
    // Every term is in this ontology's own namespace.
    assert.doesNotMatch(text, /chatgpt\.site|@prefix explainer:/);
    assert.match(text, /@prefix towns: <https:\/\/effortlessapi\.github\.io\/effortless-open-worlds\/ns\/towns#> \./);
    // (the committed world is the default built-in one: its teacher is a Person and a Teacher, a class the world carried)
    assert.match(text, /towns:MsCarter a owl:NamedIndividual, towns:Person, towns:Teacher ;/);
    assert.match(text, /towns:Teacher a owl:Class ;/);
    // Its own links to outside vocabularies are declared (a parent is schema.org's parent of children), and a Town keeps the Town's whole taxonomy in its
    // OWL: the family kinds it switched off and states nothing of (grandparent, ancestor) are declared, though its gear and its graph leave them out
    // (owner, 2026-12-28: "Each domain should keep that taxonomy. Towns. fairs. garages. etc."; from 846f8fa to then the file left them out).
    // (a parent is also an ancestor, the Town's own subproperty)
    assert.match(text, /towns:isParentOf a owl:ObjectProperty ;[^.]*rdfs:subPropertyOf towns:isAncestorOf, schema:children ;/);
    assert.match(text, /^schema:children a owl:ObjectProperty \./m);
    assert.match(text, /^\s*towns:isGrandparentOf a owl:ObjectProperty ;\s*rdfs:label "is grandparent of" ;\s*owl:propertyChainAxiom \( towns:isParentOf towns:isParentOf \)/m);
    assert.match(text, /^\s*towns:isAncestorOf a owl:ObjectProperty, owl:TransitiveProperty ;/m);
  } finally { app.stop(); }
});

test('what is written follows the live rows: a fact stated on the page, and only the axioms of the rules that are on', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  try {
    await app.api('POST', '/api/facts', { subject: 'Dax', property: 'attends', object: 'Bremen Elementary' });
    const { text } = await turtleOf(app);
    const dax = text.split('\n\n').find((block) => block.startsWith('towns:Dax a owl:NamedIndividual'));
    assert.match(dax, /\n    towns:attends towns:BremenElementary \.$/, 'the new fact is in the file, on Dax');
    // As a reasoner is asked: with every rule off (version 1 has some on, so Start blank first), no axiom that a rule answers for.
    await app.api('POST', '/api/scenarios/blank/run', {});
    // (a definition the file states, which HermiT reads too, may read a property backwards, [ owl:inverseOf towns:attends ]: that is the definition, no
    // axiom of the Inverse rule, so the definitions' lines are not looked at here)
    const off = (await turtleOf(app, '?switched=1')).text.replace(/^.*owl:equivalentClass.*$/gm, '');
    for (const axiom of ['owl:inverseOf', 'owl:SymmetricProperty', 'owl:TransitiveProperty', 'owl:propertyChainAxiom', 'owl:propertyDisjointWith', 'rdfs:domain', 'rdfs:subPropertyOf worlds:']) {
      assert.ok(!off.includes(axiom), `${axiom} is written with its rule off`);
    }
    assert.match(off, /rdfs:range xsd:integer/, 'what a value is stays: it is no rule\'s to switch');
    await app.api('POST', '/api/rules/transitive/switch', { on: true });
    const on = (await turtleOf(app, '?switched=1')).text.replace(/^.*owl:equivalentClass.*$/gm, '');
    assert.ok(on.includes('owl:TransitiveProperty') && !on.includes('owl:inverseOf'));
  } finally { app.stop(); }
});

test('a downloaded file imported again changes nothing; an edited one is the matching change, to review', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  try {
    const { text } = await turtleOf(app);
    const same = await importTurtle(text);
    assert.ok(same.ok, same.error);
    assert.equal(same.rows, 0, 'the file says what the rows say');
    assert.equal(same.changes.total, 0);

    // Edited the way an ontologist would in a text editor: a new person, a fact about him, a property made transitive.
    const edited = text
      .replace('towns:Dax a owl:NamedIndividual ;', 'towns:Milo a owl:NamedIndividual ;\n    rdfs:label "Milo" ;\n    towns:isFriendOf towns:Dax .\n\ntowns:Dax a owl:NamedIndividual ;')
      .replace('towns:isFriendOf a owl:ObjectProperty, owl:SymmetricProperty ;', 'towns:isFriendOf a owl:ObjectProperty, owl:SymmetricProperty, owl:TransitiveProperty ;');
    assert.notEqual(edited, text);
    const taken = await importTurtle(edited);
    assert.ok(taken.ok, taken.error);
    assert.ok(taken.rows > 0 && taken.changes.total > 0);
    assert.match(taken.message, /Review/);
    assert.deepEqual(taken.imported.Things.added, ['Milo']);
    const page = await app.api('GET', '/api/page');
    assert.ok(page.things.some((t) => t.label === 'Milo'), 'Milo is in the world');
    assert.ok(page.facts.some((f) => f.subject_label === 'Milo' && f.property_label === 'is friend of' && f.object_text === 'Dax' && f.is_in_effect), 'and his fact is stated');
    const friend = (await app.api('GET', '/api/world-admin/tables/Properties')).rows.find((r) => r.PropertyId === 'isFriendOf');
    assert.equal(friend.IsTransitive, true);
    assert.ok((await app.api('GET', '/api/world-admin/changes')).unsavedTotal > 0, 'unsaved, like an Excel import');
    // The rules read the new axiom at once: Milo, Dax and Donny are friends all round (symmetric, then transitive).
    await app.api('POST', '/api/rules/symmetric/switch', { on: true });
    const after = (await app.api('POST', '/api/rules/transitive/switch', { on: true })).page;
    assert.ok(after.edges.some((e) => e.subject_label === 'Milo' && e.property === 'isFriendOf' && e.object_text === 'Donny' && e.is_conclusion));
    assert.equal(after.graph.is_complete, true);
    // And the file written now, imported, is again no change.
    assert.equal((await importTurtle((await turtleOf(app)).text)).rows, 0, 'a reader\'s unsaved changes are not the file\'s');
    await app.api('POST', '/api/world-admin/discard');
    assert.ok(!(await app.api('GET', '/api/page')).things.some((t) => t.label === 'Milo'), 'Discard puts the world back');
  } finally { app.stop(); }
});

// The classes the rulebook defines (its ClassDefinitions rows: a big school, somebody at one) are in the file an ontologist opens, as the
// equivalences they are, since 2026-12-18 (until then only the model written by hand said them, in a file nobody was shown). The number a
// definition takes from the world's setting is pinned at its value; the individuals are declared distinct, because a least number counts
// them; a definition that counts over the facts in hand (an empty building) is no OWL and is left out. Read back, the file is the same
// rows; a number edited in it is the world's setting; and the file HermiT reads states the same definitions (since 2026-12-28).
test('the file says the classes the rulebook defines, and a number edited in it is the world\'s setting', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  try {
    const world = async () => (await app.api('GET', '/api/world')).world;
    const definitions = async () => (await app.api('GET', '/api/world-admin/tables/ClassDefinitions')).rows;
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'set', values: { BigSchoolMinSize: 2 } }] });
    await app.api('POST', '/api/world-admin/save', { name: 'Two make a big school' });
    const before = await definitions();
    const { text } = await turtleOf(app);
    assert.match(text, /towns:BigSchool owl:equivalentClass \[ a owl:Class ; owl:intersectionOf \( towns:School \[ a owl:Restriction ; owl:onProperty \[ owl:inverseOf towns:attends \] ; owl:minQualifiedCardinality "2"\^\^xsd:nonNegativeInteger ; owl:onClass towns:Student \] \) \] \./, 'Big school, as OWL says it');
    assert.match(text, /towns:BigSchoolStudent owl:equivalentClass \[ a owl:Restriction ; owl:onProperty towns:attends ; owl:someValuesFrom towns:BigSchool \] \./);
    assert.match(text, /a owl:AllDifferent/, 'the individuals are declared distinct: the definition counts them');
    assert.doesNotMatch(text, /EmptyBuilding/, 'a count over the facts in hand is no OWL');
    // The file HermiT reads (Ask HermiT, the validator) states the definitions too, and leaves out the same one: so HermiT says who is a big school.
    // (Until 2026-12-28 it stated no definition, and every defined class was "by the engines alone": testing/app/validator-defined-classes.test.mjs.)
    const switchedText = (await turtleOf(app, '?switched=1')).text;
    assert.match(switchedText, /towns:BigSchool owl:equivalentClass \[ a owl:Class ; owl:intersectionOf \( towns:School /, 'the file HermiT reads states the definitions');
    assert.match(switchedText, /a owl:AllDifferent/, 'and declares the individuals distinct');
    assert.doesNotMatch(switchedText, /EmptyBuilding owl:equivalentClass/, 'a count over the facts in hand is no OWL there either');

    const same = await importTurtle(text);
    assert.ok(same.ok, same.error);
    assert.equal(same.rows, 0, 'read back, the file says what the rows say');
    assert.deepEqual(await definitions(), before);

    const edited = text.replace('owl:minQualifiedCardinality "2"^^xsd:nonNegativeInteger', 'owl:minQualifiedCardinality "4"^^xsd:nonNegativeInteger');
    assert.notEqual(edited, text);
    const taken = await importTurtle(edited);
    assert.ok(taken.ok, taken.error);
    assert.equal((await world()).BigSchoolMinSize, 4, 'the number edited in the file is the world\'s setting');
    assert.deepEqual(await definitions(), before, 'and the definition still takes its number from the setting');
    assert.ok(taken.changes.total > 0, 'an unsaved change, to review');
    assert.match((await turtleOf(app)).text, /owl:minQualifiedCardinality "4"\^\^xsd:nonNegativeInteger/, 'and the file written now says 4');
  } finally {
    app.stop();
  }
});

test('a file that says what this ontology cannot hold is refused whole, in words, and nothing changes', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  try {
    const { text } = await turtleOf(app);
    const before = (await app.api('GET', '/api/rows'));
    const refused = await importTurtle(text + '\ntowns:Person rdfs:subClassOf [ a owl:Restriction ; owl:onProperty towns:hasGradeLevel ; owl:someValuesFrom xsd:integer ] .\ntowns:Otto owl:sameAs towns:Martin .\n');
    assert.equal(refused.ok, false);
    assert.match(refused.error, /cannot hold/);
    assert.match(refused.error, /sameAs/);
    assert.match(refused.error, /nothing was imported/);
    assert.deepEqual(await app.api('GET', '/api/rows'), before);
    assert.equal((await app.api('GET', '/api/world-admin/changes')).unsavedTotal, 0);
    const notTurtle = await importTurtle('this is not turtle');
    assert.equal(notTurtle.ok, false);
  } finally { app.stop(); }
});

// A world of another type is laid over the platform's own rows (the Town's people, schools, families and their links to schema.org, FOAF and
// RELATIONSHIP), and the kinds it does not hold are not part of it (lib/world-kinds.mjs). Until 2026-12-27 the OWL view and the download wrote them
// all the same: Pizza Bites' file declared pizza:Juggles, pizza:School, pizza:isSpouseOf and, under "Terms of other vocabularies", foaf:Person,
// schema:School and rel:spouseOf, none of which anything in the world names. Read back, the file it writes is still no change.
test('a Pizza world\'s file declares only what the world holds: no town kind, and no outside term it does not link to', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: { RULEBOOK_PATH: pizzaHub('pizza-bites') } });
  try {
    const { text, disposition } = await turtleOf(app);
    assert.match(disposition, /filename="pizza\.ttl"/);
    // (what the world holds is still there)
    for (const term of ['Pizza', 'PizzaTopping', 'Guest', 'VegetarianPizza', 'RoccosPizza', 'hasTopping', 'isFor', 'readyAt', 'PriyasPizza']) assert.match(text, new RegExp(`^pizza:${term} a `, 'm'), `pizza:${term} is declared`);
    // (and nothing of the Town's)
    for (const term of ['Person', 'Building', 'School', 'Student', 'House', 'BigSchool', 'BigSchoolStudent', 'Juggles', 'ChildAtHome', 'HasNoHomeStated',
      'isParentOf', 'isChildOf', 'isSpouseOf', 'isFriendOf', 'isGrandparentOf', 'isAncestorOf', 'isSiblingOf', 'attends', 'hasRole', 'isJuggler', 'hasHome', 'livesAt', 'spouseHome', 'parentHome']) {
      assert.doesNotMatch(text, new RegExp(`pizza:${term}\\b`), `pizza:${term} is a kind of the Town's, which Pizza Bites does not hold`);
    }
    assert.doesNotMatch(text, /\b(foaf|schema|rel):/, 'no term of schema.org, FOAF or RELATIONSHIP, and no prefix for one: nothing of the world links to one');
    assert.doesNotMatch(text, /# Terms of other vocabularies/);
    // Read back, the file is the world's rows: nothing changes (the platform's rows the world does not hold stay, as they were).
    const same = await importTurtle(text);
    assert.ok(same.ok, same.error);
    assert.equal(same.rows, 0, `the file says what the rows say (it changed ${JSON.stringify(same.imported)})`);
    assert.equal(same.changes.total, 0);
  } finally { app.stop(); }
});

// Where Docker has no ROBOT image, HermiT runs on a private Java the runner keeps in the temporary folder (take-test.py _local_robot). macOS empties that
// folder of files nobody has read for three days, file by file: on 2026-12-27 the JRE fetched on 12-22 still had its bin/java and no lib/jvm.cfg, the
// runner took the java because the file was there, and every Ask HermiT said "could not open jvm.cfg" until somebody deleted the folder by hand. A java
// that cannot start is no Java: the runner fetches a whole one again.
test('a private Java the temporary folder\'s cleaning left in pieces is fetched again, not run', () => {
  const home = tempDir('worlds-robot-home-');
  const script = `
import importlib.util, io, os, sys, tarfile
from pathlib import Path
home = Path(sys.argv[1])
(home / 'robot-v1.9.11.jar').write_bytes(b'jar')
broken = home / 'jre' / 'jdk-17' / 'Contents' / 'Home' / 'bin' / 'java'
broken.parent.mkdir(parents=True)
broken.write_text('#!/bin/sh\\necho "Error: could not open jvm.cfg" >&2\\nexit 1\\n')
broken.chmod(0o755)
spec = importlib.util.spec_from_file_location('take_test', sys.argv[2])
take = importlib.util.module_from_spec(spec)
spec.loader.exec_module(take)
def download(url, to):                  # a whole JRE, as the fetch would bring one (no network in a test)
    body = b'#!/bin/sh\\necho "openjdk version 17" >&2\\nexit 0\\n'
    with tarfile.open(to, 'w:gz') as archive:
        info = tarfile.TarInfo('jdk-17-whole/bin/java'); info.size = len(body); info.mode = 0o755
        archive.addfile(info, io.BytesIO(body))
take._download = download
java, jar = take._local_robot()
print(java)
`;
  const java = execFileSync('python3', ['-c', script, home, path.join(PROJECT, 'app/platform/execution-substrates/owl/take-test.py')],
    { env: { ...process.env, ROBOT_LOCAL_HOME: home }, encoding: 'utf8' }).trim();
  assert.match(java, /jdk-17-whole\/bin\/java$/, `the runner handed back ${java}, a java that cannot start`);
  execFileSync(java, ['-version'], { stdio: 'ignore' });
});

test('the build\'s ontology/ file and the published namespace are the export of the committed rulebook', () => {
  const dir = tempDir('worlds-owl-');
  const out = path.join(dir, 'file.ttl');
  exportOwl(committedHub(), out);
  const expected = fs.readFileSync(out, 'utf8');
  assert.equal(fs.readFileSync(path.join(PROJECT, 'ontology/effortless-rulebook.ttl'), 'utf8'), expected, 'run tools/build.sh (the ontologytoowl step)');
  assert.equal(fs.readFileSync(path.join(PROJECT, 'docs/ns/towns/towns.ttl'), 'utf8'), expected, 'run python3 tools/publish-namespace.py');
  // (the namespace document is every term of the type, a kind a world may leave out included: what .../ns/towns#isAncestorOf answers)
  assert.match(expected, /towns:isAncestorOf a owl:ObjectProperty, owl:TransitiveProperty ;/);
  assert.match(expected, /rdfs:subPropertyOf towns:isAncestorOf, schema:children ;/);
});

// A published site's Python starts with no rdflib. The export reads its own Turtle to give the file its version
// (ontology_owl.graph_version), so the download needs the packages as much as the import does. Until 2026-12-07
// only the import, Ask HermiT and the OWL engine installed and named them: on a published site "Download as OWL"
// answered 400 with JSON, which the browser saved as a failed "ontology.json", unless one of those had run first.
// The app installs them into the temporary folder, and macOS empties that folder of files nobody has read for three days, file by file, leaving the
// folders. On 2026-12-27 the folder installed on 12-22 held rdflib/, pyshacl/ and owlrl/ with not a file in them: Python imports such a folder as an empty
// namespace package, so the app's check (`import rdflib, ...`) passed, nothing was installed again, and the download failed on "No module named
// 'rdflib.compare'". So the app here finds its folder as the cleaning left it (in a temporary folder of the test's own, TMPDIR) and installs it whole.
test('the OWL download works on a Python that has no rdflib of its own, before anything else has asked for it, whatever the cleaning left of the installed folder', async () => {
  const real = execFileSync('python3', ['-c', 'import sys; print(sys.executable)'], { encoding: 'utf8' }).trim();
  const tag = execFileSync(real, ['-c', 'import sys; print(sys.implementation.cache_tag)'], { encoding: 'utf8' }).trim();
  const tmp = tempDir('worlds-pydeps-pieces-');
  for (const folder of ['rdflib/plugins/parsers', 'rdflib/namespace', 'rdflib-7.6.0.dist-info', 'pyshacl/rules', 'owlrl', 'pyoxigraph']) {
    fs.mkdirSync(path.join(tmp, `worlds-pydeps-${tag}`, folder), { recursive: true });   // the folder engines.mjs installs into for this python3, emptied
  }
  const bin = tempDir('worlds-bare-python-');
  // -S: no site-packages, so no rdflib; pip it keeps, as a site's Python has pip (engines.mjs installs with `python3 -m pip`).
  fs.writeFileSync(path.join(bin, 'python3'), `#!/bin/sh\nif [ "$1" = "-m" ] && [ "$2" = "pip" ]; then exec "${real}" "$@"; fi\nexec "${real}" -S "$@"\n`, { mode: 0o755 });
  assert.throws(() => execFileSync(path.join(bin, 'python3'), ['-c', 'import rdflib'], { stdio: 'ignore', env: { ...process.env, PYTHONPATH: '' } }),
    'this Python still finds rdflib without site-packages: the test proves nothing here');
  const app = await startApp({ port: PORT, engine: 'typescript', env: { PATH: `${bin}${path.delimiter}${process.env.PATH}`, PYTHONPATH: '', TMPDIR: `${tmp}/` } });
  try {
    const { text, disposition } = await turtleOf(app);
    assert.match(text, /a owl:Ontology/);
    assert.match(disposition, /filename="towns\.ttl"/);
  } finally { await app.stop(); }
});

// A python3 that has the packages of its own uses them and is never handed the installed folder (engines.mjs). Until
// 2026-12-11 one folder served every python3 on the machine and came first on the path: packages another python3 had
// put there (Homebrew's, which has none of its own) were read before 3.13's own, pyshacl could not be imported, and the
// walkthrough film's OWL stop stopped with "OWL needs the Python packages ...". The folder here holds packages that
// cannot be imported, under the old name and the new one.
test('a Python that has the packages of its own uses them, whatever another Python left in the installed folder', async (t) => {
  try { execFileSync('python3', ['-c', 'import rdflib, pyoxigraph, pyshacl, owlrl'], { stdio: 'ignore' }); }
  catch { return t.skip('this python3 has not the packages of its own: the case does not arise here'); }
  const tmp = tempDir('worlds-pydeps-left-');
  const tag = execFileSync('python3', ['-c', 'import sys; print(sys.implementation.cache_tag)'], { encoding: 'utf8' }).trim();
  for (const dir of ['worlds-pydeps', `worlds-pydeps-${tag}`]) {
    for (const pkg of ['rdflib', 'pyshacl']) {
      fs.mkdirSync(path.join(tmp, dir, pkg), { recursive: true });
      fs.writeFileSync(path.join(tmp, dir, pkg, '__init__.py'), 'raise ImportError("a package another python3 left here")\n');
    }
  }
  const app = await startApp({ port: PORT, engine: 'typescript', env: { TMPDIR: `${tmp}/` } });
  try {
    const { text } = await turtleOf(app);
    assert.match(text, /a owl:Ontology/);
  } finally { await app.stop(); }
});

