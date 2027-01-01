// The ontology as real OWL, in and out, and a description-logic reasoner's reading of it.
//
// The rulebook holds the ontology as rows (things, properties, axioms, statements). The platform's
// orchestration/ontology_owl.py writes those rows as OWL 2 in Turtle (classes, properties with their axioms,
// individuals, the facts in effect, the links to outside vocabularies) and reads such a file back;
// orchestration/owl_reasoner.py hands the file to HermiT and holds what it entails against what the
// rulebook concluded. This module only hands them the live rows, with the values an engine computed,
// and loads what comes back the way a concept edit is loaded (lib/concepts.mjs): one store.
//
// Nothing is decided here: which facts are in effect, which hold and which are pending are fields the
// request's engine computed; what a file may say is the platform tool's to refuse, in its own words.
import fs from 'node:fs';
import path from 'node:path';
import { ensurePythonPackages, readerOfRows } from './engines.mjs';
import { isStepByStep, syncCandidates } from './candidates.mjs';
import { Workspace } from './workspace.mjs';
import { createConcepts } from './concepts.mjs';
import { hiddenInRows, hiddenFromOwl, withoutHidden, withHidden } from './world-kinds.mjs';
import { taxonomyIds, typeOfRows } from './taxonomy.mjs';

const CHECK_LIMIT_MS = 6 * 60 * 1000;   // the reasoner's own limit is 5 minutes (owl_reasoner.TIMEOUT)
const SETTLE_MARK = '@@owl-settle ';     // owl_reasoner.SETTLE_MARK: the start of each line settle writes for its caller

// The classes the rulebook defines by a row (ClassDefinitions), of the kinds the world holds. The file HermiT reads states each definition OWL 2 DL can
// state, and the closures (owl_reasoner.py _hermit_file), so the memberships the world's tables hold of a defined class are handed to the comparison like
// any other class's; which of them HermiT can be held to is the reasoner module's to say (a definition the file leaves out: its memberships are listed,
// not held). Until 2026-12-28 the file carried no definition, and the memberships were left out here.
const definedClasses = (w) => { const hidden = hiddenInRows(w).definitions; return new Set(w.rows('ClassDefinitions').map((d) => d.ClassDefinitionId).filter((c) => !hidden.has(c))); };

// A kind of fact or a class of the platform's that a file taken in leaves out is taken out of the world's ontology, never deleted (owner, 2026-12-30: an OWL file
// without `attends` failed the whole world with "the definition of EmptyBuilding names the property attends, which the ontology does not have"): the definitions the
// platform keeps over it (an empty building, a big school) stay valid, and the world is as one that does not hold it, with the row there and switched out.
function keepPlatformKinds(back, whole, ws) {
  const ids = taxonomyIds(typeOfRows(ws));          // (the platform's own: the taxonomy of the world's type)
  const kinds = [['Properties', 'PropertyId', ids.properties], ['Things', 'ThingId', ids.classes]];
  const out = { ...back };
  for (const [table, key, platform] of kinds) {
    if (!Array.isArray(back[table]?.data) || !Array.isArray(whole[table]?.data)) continue;
    const there = new Set(back[table].data.map((r) => r[key]));
    const gone = whole[table].data.filter((r) => platform.has(r[key]) && !there.has(r[key]) && (table !== 'Things' || r.Kind === 'class'));
    if (gone.length) out[table] = { ...back[table], data: [...back[table].data, ...gone.map((r) => ({ ...r, IsOutOfOntology: true }))] };
  }
  return out;
}

// The file is about the world it was asked of: headed with that world's name (the platform's own title headed each of them), with the article the Town's model began
// from as the source of a Town alone; and a picture brought from another world, or a built-in world's own, has no page on the web to see (Portraits.Page
// `world:<id>` is this app's key for where it came from, never an address). Found in the file of a Hello World, 2027-01-01. say-what-somebody-is.test.mjs
export function saidOfThisWorld(doc, ws) {
  const name = ws.rows('Graphs')[0]?.Label, isTown = typeOfRows(ws) === 'Town';
  const meta = doc.__meta__.data.filter((m) => m.MetaKey !== 'source_article' || isTown).map((m) => (m.MetaKey === 'title' && name ? { ...m, StringValue: name } : m));
  const portraits = doc.Portraits?.data.map((p) => (String(p.Page ?? '').startsWith('world:') ? { ...p, Page: null } : p));
  return { ...doc, __meta__: { ...doc.__meta__, data: meta }, ...(portraits ? { Portraits: { ...doc.Portraits, data: portraits } } : {}) };
}

// The statements of a Turtle file the writer wrote whose subject is one term (its IRI), under the file's prefixes: what the whole file says of that term, cut out of it and
// written nowhere else (GET /api/owl/ontology.ttl?of=). The writer's form is a statement to a block: it starts at the margin with its subject, its further lines are indented,
// and a text in it has no line break of its own (ontology_owl.py `block`, `_string`). null: the file says nothing of the term.
export function turtleOf(text, iri) {
  const lines = text.split('\n'), prefixes = lines.filter((l) => l.startsWith('@prefix '));
  const names = new Map(prefixes.map((l) => { const m = /^@prefix ([^:]*): <([^>]*)> \.$/.exec(l); if (!m) throw new Error(`The ontology's file has a prefix line this cannot read: ${l}`); return [m[1], m[2]]; }));
  const iriOf = (subject) => { if (subject.startsWith('<')) return subject.slice(1, -1); const at = subject.indexOf(':'); return at >= 0 && names.has(subject.slice(0, at)) ? names.get(subject.slice(0, at)) + subject.slice(at + 1) : null; };
  const out = [];
  let mine = false;
  for (const line of lines) {
    if (!/^\s/.test(line)) mine = line !== '' && !line.startsWith('#') && !line.startsWith('@') && iriOf(line.split(' ')[0]) === iri;
    if (mine) out.push(line);
  }
  return out.length ? `${prefixes.join('\n')}\n\n${out.join('\n')}\n` : null;
}

export function createOwl({ ws, concepts, worldFacts }) {
  // The IRI of a term of the world by its id, as the writer gives it (ontology_owl.py `_Ontology`): the outside term it IS (VocabularyLinks), or its id in the world's own namespace.
  const iriOfTerm = (id) => {
    const is = ws.tables.VocabularyLinks ? ws.rows('VocabularyLinks').find((l) => l.Relation === 'is' && (l.Thing === id || l.Property === id)) : null;
    return is ? `${ws.need('Vocabularies', is.Vocabulary).Namespace}${is.LocalName}` : `${ws.need('__meta__', 'model_namespace').StringValue}${encodeURIComponent(id)}`;
  };

  // Whether what this app concludes of a world is what its tables hold: a world past the step-by-step size, or one that brings a kind of fact of its own.
  // (a kind of link a world brought that the platform does not model has no candidate rows, so the stored rulebook's own engine concludes nothing of it
  // (candidates.mjs, Properties.IsCarried): a small world that brings one is read from its tables too, which is what its pages show. Until 2026-12-24
  // the check of such a world said HermiT and the page differ on every fact of those kinds: the Corner Kitchen, 18.)
  const fromTables = (w) => !isStepByStep(w) || w.rows('Properties').some((p) => p.PropertyKind === 'object' && p.IsCarried === true && p.IsOutOfOntology !== true);

  // The live ontology, and with `conclusions` what the engine concluded from it (for the reasoner's comparison).
  // tables: the conclusions are the world's tables' whatever the world's size (what every page shows: the stored rulebook's own engine concludes nothing
  // for a kind of fact a world brings, so in a small world of such kinds it holds less than the pages do).
  // on: the rows (a workspace) and their concept form, when they are not the live ones (a scratch copy: restated, below).
  async function live(engine, { conclusions = false, id, tables = false, on = { ws, concepts } } = {}) {
    const { doc, nextCandidate } = await on.concepts.ontology(engine);
    if (conclusions && (tables || fromTables(on.ws))) {
      if (on.ws !== ws) throw new Error('a world reasoned from its tables cannot have them computed for rows other than its own yet, so its conclusions with HermiT\'s self links stated cannot be had');
      // A world past the step-by-step size has no candidate rows: the stored rulebook holds what was stated, and what this app concludes is
      // what holds in the world's tables (candidates.mjs, stepByStepUpTo). So the facts handed to the reasoner's comparison are those: a row for
      // each link and each class membership the tables hold, stated or concluded, the classes the rulebook defines among them (the file HermiT
      // reads states their definitions where OWL 2 DL can: check, below, asks with --definitions).
      const facts = await worldFacts(engine, id);
      const label = new Map([...ws.rows('ClassDefinitions').map((d) => [d.ClassDefinitionId, d.Label ?? d.ClassDefinitionId]), ...ws.rows('Things').map((t) => [t.ThingId, t.Label ?? t.ThingId])]);
      const classes = new Set(ws.rows('Things').filter((t) => t.Kind === 'class').map((t) => t.ThingId));
      const type = ws.rows('Properties').find((p) => p.PropertyKind === 'type').PropertyId;
      const defined = definedClasses(on.ws);
      const rows = new Map(doc.Statements.data.map((r) => [r.StatementId, r]));
      for (const row of rows.values()) Object.assign(row, { Name: row.Name ?? row.StatementId, Holds: null, PendingUnit: 0 });
      const holds = (subject, property, object, words) => {
        const key = [subject, property, object].join('|');
        if (!rows.has(key)) { const row = { StatementId: key, Subject: subject, Property: property, ObjectThing: object, ObjectValue: null, IsStated: false, IsInEffect: false, PendingUnit: 0 }; rows.set(key, row); doc.Statements.data.push(row); }
        Object.assign(rows.get(key), { Name: `${label.get(subject) ?? subject} ${words} ${label.get(object) ?? object}`, Holds: true });
      };
      for (const l of facts.links) holds(l.subject, l.property, l.object, l.words ?? l.property);
      for (const c of facts.classes) if (classes.has(c.class) || defined.has(c.class)) holds(c.individual, type, c.class, 'is a');
      // A chain from or through a class the rulebook defines over the closed world (where people live when nobody states it: a spouse with no home stated
      // lives at the other's) holds where the tables say an individual is of that class, which OWL cannot say. So the memberships the tables hold of such
      // a class are handed to HermiT as given, a class of the file and facts of it, and HermiT is held to everything that follows from them; the engines
      // vouch for the memberships themselves (the validator says so). Without them HermiT concludes none of what follows (owl-reasoner.test.mjs, a world of 33).
      const premises = new Set(ws.rows('PropertyAxioms').filter((a) => a.Kind === 'chain').flatMap((a) => [a.From, a.Through]).filter((c) => c && defined.has(c) && !classes.has(c)));
      if (premises.size) {
        const shape = doc.Things.data.find((t) => t.Kind === 'class');
        for (const c of premises) {
          const d = ws.get('ClassDefinitions', c);
          if (!doc.Things.data.some((t) => t.ThingId === c)) doc.Things.data.push({ ...Object.fromEntries(Object.keys(shape).map((k) => [k, null])), ThingId: c, Label: d.Label ?? c, Kind: 'class' });
          label.set(c, d.Label ?? c);
        }
        for (const m of facts.classes) if (premises.has(m.class)) { holds(m.individual, type, m.class, 'is a'); Object.assign(rows.get([m.individual, type, m.class].join('|')), { IsStated: true, IsInEffect: true }); }
      }
      // (the tables' transitive rule is a closure, with no rounds to run out of: nothing is left to conclude)
      for (const row of doc.Graphs.data) Object.assign(row, { IsConsistent: facts.totals.IsConsistent === true, IsComplete: true });
      return { doc, nextCandidate };
    }
    if (conclusions) {
      const computed = new Map((await engine.read('Statements', ['StatementId', 'Name', 'Holds', 'PendingUnit'])).map((r) => [r.StatementId, r]));
      for (const row of doc.Statements.data) {
        const c = computed.get(row.StatementId);
        if (!c) throw new Error(`The engine gave no conclusion for the fact ${row.StatementId}`);
        Object.assign(row, { Name: c.Name, Holds: c.Holds === true ? true : null, PendingUnit: Number(c.PendingUnit) });
      }
      // (the stored rulebook's own engine concludes no membership of a class the rulebook defines: such a world is asked without the definitions
      // (check, below), and a membership it holds of one is listed by the reasoner module, not held)
      const graphs = new Map((await engine.read('Graphs', ['GraphId', 'IsConsistent', 'IsComplete'])).map((r) => [r.GraphId, r]));
      for (const row of doc.Graphs.data) {
        const c = graphs.get(row.GraphId);
        if (!c) throw new Error(`The engine gave no answer for the graph ${row.GraphId}`);
        Object.assign(row, { IsConsistent: c.IsConsistent === true, IsComplete: c.IsComplete === true });
      }
    }
    return { doc, nextCandidate };
  }

  // The live rows with these self links stated ([[subject, property, object], ...]), on a scratch copy, with what the engine computes for them: the
  // rows HermiT is asked about again (settle, in owl_reasoner.py). Nothing of the person's world is touched: no row, no edit, nothing to save or undo.
  // A stated self link is read by the rules here (her reasoner reads one a reader stated): the candidate rule applications it is a premise of are made
  // for the copy by the one generator (candidates.mjs), and the engine computes the copy by evaluateRows (Postgres in a transaction it rolls back).
  async function restated(engine, links) {
    if (typeof engine.evaluateRows !== 'function') throw new Error(`the engine ${engine.id ?? ''} computes only the live rows, not a copy with HermiT's self links stated`);
    const scratch = new Workspace(ws.hubPath);
    scratch.restore(ws.snapshot());
    scratch.now = ws.now;
    const statements = scratch.rows('Statements');
    let seq = Math.max(0, ...statements.map((r) => Number(r.ActivationSeq) || 0)) + 1;
    let sort = Math.max(0, ...statements.map((r) => Number(r.SortOrder) || 0)) + 1;
    const graph = scratch.rows('Graphs')[0].GraphId;
    for (const [subject, property, object] of links) {
      const key = [subject, property, object].join('|');
      if (scratch.get('Statements', key)) scratch.patch('Statements', key, { IsStated: true, ActivationSeq: seq++ });
      else scratch.insert('Statements', { StatementId: key, Graph: graph, Subject: subject, Property: property, ObjectThing: object, ObjectValue: null,
        IsListed: false, IsBuiltIn: false, IsDetail: false, IsStated: true, ActivationSeq: seq++, SortOrder: sort++ });
    }
    syncCandidates(scratch, sort);
    const tables = await engine.evaluateRows(scratch.data, { only: ['Statements', 'Graphs'] });     // (all that is read of them: live() and concepts.ontology)
    return (await live(readerOfRows(scratch, tables), { conclusions: true, on: { ws: scratch, concepts: createConcepts({ ws: scratch }) } })).doc;
  }

  return {
    available: concepts.available,

    // The Turtle of one term (an individual, a class or a kind of fact, by its id), cut from the text of the whole file (turtle, below, with the same switches).
    of: (id, text) => {
      const missing = (why) => Object.assign(new Error(why), { status: 404 });
      const property = ws.get('Properties', id), defined = ws.tables.ClassDefinitions ? ws.get('ClassDefinitions', id) : null;
      if (!ws.get('Things', id) && !property && !defined) throw missing(`This world has no individual, class or kind of fact ${id}`);
      if (property?.PropertyKind === 'type') throw missing(`"${property.Label}" is rdf:type, RDF's own word: the ontology's file says it of each individual, and nothing of the word itself`);
      const said = turtleOf(text, iriOfTerm(id));
      if (said === null) throw missing(`The ontology's file says nothing of ${id}: this world keeps it out`);
      return said;
    },

    // The ontology as Turtle. switched: the file HermiT reads (Ask HermiT, the validator): only the axioms of the rules that are switched on, with the
    // definitions OWL 2 DL can state and the closures (owl_reasoner.py file, the one writer of that file).
    // (its type's taxonomy: a world of another type than the Town leaves out the platform's kinds and classes it does not hold, and the outside terms only
    // they link to; a Town declares them all (world-kinds.mjs hiddenFromOwl))
    turtle: (engine, { switched = false } = {}) => concepts.inTemp(async (dir) => {
      const out = path.join(dir, 'ontology.ttl');
      await ensurePythonPackages();   // the tool reads its own Turtle with rdflib, to give the file its version
      const doc = saidOfThisWorld(withoutHidden((await live(engine)).doc, hiddenFromOwl(ws)).doc, ws);
      if (switched) await concepts.platform('owl_reasoner.py', ['file', concepts.put(dir, 'ontology.json', doc), out], { packages: true });
      else await concepts.platform('ontology_owl.py', ['export', concepts.put(dir, 'ontology.json', doc), out], { packages: true });
      return fs.readFileSync(out, 'utf8');
    }),

    // A Turtle file laid over the live rows: its classes, properties, axioms, individuals and facts become the
    // ontology's, and what it does not name goes. What the model cannot hold refuses the whole file, by name.
    // everyRow: the file was written from every row, the kinds the world does not hold among them, and is laid over every row. The OWL the world's
    // tables state is (tables.mjs `take`): the tables are written from every row, so they define the Town's classes in a Pizza world or the Corner
    // Kitchen, and laid over the world's rows alone those definitions name classes and properties the base does not have and refuse the whole file
    // (2026-12-27, workbook-instants.test.mjs: a workbook sent out and straight back was refused on BigSchool, BigSchoolStudent and Juggles).
    take: (engine, turtle, { everyRow = false } = {}) => concepts.inTemp(async (dir) => {
      if (typeof turtle !== 'string' || !turtle.trim()) throw new Error('Send the ontology as Turtle text');
      await ensurePythonPackages();   // the tool reads the file with rdflib
      // (laid over what the world holds, as the file was written from it: the platform's rows the world does not hold are no part of the file, and are
      // given back as they were, not removed as terms the file does not name)
      const { doc: whole, nextCandidate } = await live(engine);
      const { doc, left } = everyRow ? { doc: whole, left: {} } : withoutHidden(whole, hiddenFromOwl(ws));
      const file = path.join(dir, 'upload.ttl'), back = path.join(dir, 'back.json');
      fs.writeFileSync(file, turtle, 'utf8');
      const changes = JSON.parse(await concepts.platform('ontology_owl.py', ['import', file, concepts.put(dir, 'ontology.json', doc), back], { packages: true }));
      return { ...concepts.load(keepPlatformKinds(withHidden(JSON.parse(fs.readFileSync(back, 'utf8')), left), whole, ws), nextCandidate), imported: changes };
    }),

    // The rulebook's competency questions (CompetencyQuestions rows), asked of the ontology as it is now: by this
    // engine's values, by HermiT and by SHACL's closed world. Which are asked and how each is graded is the platform's.
    // about: only the questions one thing is the subject or the object of, answered by what the world's tables hold (the validator's: lib/validator.mjs).
    ask: (engine, id, { about = null } = {}) => concepts.inTemp(async (dir) => {
      const { doc } = await live(engine, { conclusions: true, id, tables: about !== null });
      await ensurePythonPackages();
      return JSON.parse(await concepts.platform('owl_reasoner.py', ['ask', concepts.put(dir, 'ontology.json', doc), ...(about !== null ? ['--about', about] : [])], { timeout: CHECK_LIMIT_MS, packages: true }));
    }),

    // HermiT's reading alone, for the rules that are switched on, with the definitions OWL 2 DL can state and the closures: every link and every class it
    // holds, in the rulebook's own ids, with nothing compared (owl_reasoner.py reading; `definitions` in its answer names the defined classes the file
    // states and why each other one is not). An ontology it finds inconsistent or refuses is read a second time without the axioms that only forbid.
    // The file is the one the switched download writes (turtle, above): the world's rows less what its type does not hold.
    reading: (engine) => concepts.inTemp(async (dir) => {
      const { doc } = withoutHidden((await live(engine)).doc, hiddenFromOwl(ws));
      await ensurePythonPackages();
      return JSON.parse(await concepts.platform('owl_reasoner.py', ['reading', concepts.put(dir, 'ontology.json', doc)], { timeout: CHECK_LIMIT_MS, packages: true }));
    }),

    // HermiT's reading of the ontology as it is now, for the rules that are switched on, beside this engine's. When HermiT concludes links from a
    // thing to itself, which no rule here concludes, the platform's settle (owl_reasoner.py) asks for the rows with those links stated: restated()
    // makes them on a scratch copy and this engine computes them, and HermiT is asked again. The answer is the same facts, the same facts once the
    // self links are stated, or a difference: nothing is filed as "may follow from a self link" (until 2026-12-25 everything only HermiT held was,
    // as soon as it concluded one self link: testing/app/owl-self-links.test.mjs).
    // A world reasoned from its tables is asked with the definitions OWL 2 DL can state and the closures (--definitions): the tables hold the memberships
    // of the defined classes, so HermiT is held to them too. A world held to its rounds (the stored rulebook's own engine, which concludes no membership
    // of a defined class) is asked without them, as it always was: its check holds HermiT to the rules.
    check: (engine, id) => concepts.inTemp(async (dir) => {
      const { doc } = await live(engine, { conclusions: true, id });
      await ensurePythonPackages();   // the reasoner's answer is read with rdflib
      let n = 0;
      return concepts.converse('owl_reasoner.py', ['settle', concepts.put(dir, 'ontology.json', doc), ...(fromTables(ws) ? ['--definitions'] : [])], {
        mark: SETTLE_MARK, timeout: CHECK_LIMIT_MS, packages: true,
        answer: async ({ restate }) => ({ rows: concepts.put(dir, `restated-${++n}.json`, await restated(engine, restate)) }),
      });
    }),
  };
}
