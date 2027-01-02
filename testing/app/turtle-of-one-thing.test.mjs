// The Turtle of one thing (notes/the-graph-as-a-world-builder.md, 2027-01-01, the card's Details): GET /api/owl/ontology.ttl?of=<id> is the prefixes of the whole file and the
// statements in it whose subject is that term. It is cut from the text the one writer writes (lib/owl.mjs turtleOf), never written a second time.
// Run: node --test testing/app/turtle-of-one-thing.test.mjs        (port 44946)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { change, hubOf } from './world.mjs';
import { turtleOf } from '../../app/lib/owl.mjs';

test('an individual, a class and a kind of fact, each as the whole file says it, and a name the world does not have', { timeout: 600000 }, async () => {
  const port = 44946, app = await startApp({ port, env: { RULEBOOK_PATH: hubOf('from-scratch') } });
  const ask = (query) => fetch(`http://127.0.0.1:${port}/api/owl/ontology.ttl${query}`).then(async (r) => ({ status: r.status, type: r.headers.get('content-type'), text: await r.text() }));
  try {
    await change(app, { op: 'join', label: 'Bob' }, { op: 'join', label: 'Bobby' }, { op: 'join', label: 'Acme' }, { op: 'kind', label: 'works at', from: 'Person', to: 'Building', symmetric: true }, { op: 'kind', label: 'motto', datatype: 'text' });
    await change(app, { op: 'state', subject: 'Bob', property: 'worksAt', object: 'Acme' }, { op: 'state', subject: 'Bob', property: 'motto', value: 'First ;\nworld:Acme a lie .\n\nlast.' });
    const whole = (await ask('')).text;
    const bob = await ask('?of=Bob');
    assert.equal(bob.status, 200);
    assert.match(bob.type, /text\/turtle/);
    assert.deepEqual(bob.text.match(/^@prefix .*$/gm), whole.match(/^@prefix .*$/gm), 'every prefix of the file');
    const statements = (text) => text.split('\n').filter((l) => l && !l.startsWith('@prefix') && !l.startsWith('#'));
    assert.deepEqual(statements(bob.text).filter((l) => !l.startsWith(' ')).map((l) => l.split(' ')[0]), ['world:Bob'], 'one subject: not Bobby, not Acme, not what his motto says');
    assert.match(bob.text, /world:worksAt world:Acme/);
    assert.match(bob.text, /\.\n$/);
    for (const line of statements(bob.text)) assert.ok(whole.split('\n').includes(line), `a line of the whole file: ${line}`);
    assert.match((await ask('?of=Person')).text, /world:Person a owl:Class/);
    assert.match((await ask('?of=worksAt')).text, /world:worksAt a owl:ObjectProperty, owl:SymmetricProperty ;[^]*rdfs:domain world:Person/);
    // (with the switches: the axioms of the rules that are off are not in it, as they are not in the whole file)
    await change(app, { op: 'rule', rule: 'symmetric', on: false });
    assert.doesNotMatch((await ask('?of=worksAt&switched=1')).text, /SymmetricProperty/);
    const nobody = await ask('?of=Nobody');
    assert.equal(nobody.status, 404);
    assert.match(JSON.parse(nobody.text).error, /Nobody/);
    // "is a" is a word of RDF's own: it has no statement in the file
    const isA = await ask('?of=isA');
    assert.equal(isA.status, 404);
    assert.match(JSON.parse(isA.text).error, /rdf:type/);
  } finally { app.stop(); }
});

test('a term that is an outside term is found under the name the file gives it', () => {
  const file = '# A world\n\n@prefix w: <https://x.example/w#> .\n@prefix foaf: <http://xmlns.com/foaf/0.1/> .\n\nfoaf:Person a owl:Class ;\n    rdfs:label "Person" .\n\nw:Personal a owl:Class .\n\nw:odd a owl:Class .\nw:odd owl:equivalentClass [ a owl:Class ] .\n<https://x.example/w#a.b> a owl:Class .\n';
  const head = '@prefix w: <https://x.example/w#> .\n@prefix foaf: <http://xmlns.com/foaf/0.1/> .\n';
  assert.equal(turtleOf(file, 'http://xmlns.com/foaf/0.1/Person'), `${head}\nfoaf:Person a owl:Class ;\n    rdfs:label "Person" .\n`);
  assert.equal(turtleOf(file, 'https://x.example/w#odd'), `${head}\nw:odd a owl:Class .\nw:odd owl:equivalentClass [ a owl:Class ] .\n`);
  assert.equal(turtleOf(file, 'https://x.example/w#a.b'), `${head}\n<https://x.example/w#a.b> a owl:Class .\n`);
  assert.equal(turtleOf(file, 'https://x.example/w#Person'), null);
});
