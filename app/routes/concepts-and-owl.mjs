// The concept form (the same ontology as ordinary tables), the ontology as OWL and a reasoner's reading of it, and the concept
// rulebook as a file of its own (loaded, or written from the rows).
import fs from 'node:fs';
import express from 'express';
import { layOut } from '../lib/hub.mjs';
import { SLUG, CONCEPT_FILE } from '../core/env.mjs';
import { ws, concepts, owl, explainer, engineOf, engineIdOf, fill } from '../core/rows.mjs';
import { route, write, takeFiles, fileState, hashOfFile, conceptFileName, writeConceptFile, seenConceptFile } from '../core/state.mjs';

// ------------------------------------------------------------------ the concept form: the same ontology as ordinary tables
// The rulebook is in the ontology form (things, properties, statements). lib/concepts.mjs shows
// the same live rows as their concept rulebook (a table of individuals, a table per class, a
// table or a column per property, ERBTables and ERBFields) and writes an edit made there as the
// matching change of the ontology's rows. One store, two forms of it.
const conceptView = async (engine) => ({ ...(await concepts.view(engine)), ...fileState() });

// ------------------------------------------------------------------ the ontology as OWL, and a reasoner's reading of it
// The same live rows as real OWL 2 in Turtle (lib/owl.mjs, the platform's orchestration/ontology_owl.py): the file an
// ontologist opens in Protege or hands to a reasoner. ?switched=1 writes only the axioms of the rules that are on.
const owlFileName = () => `${ws.get('__meta__', 'model_prefix')?.StringValue || SLUG}.ttl`;

export function mount(app) {
app.get('/api/concepts', route(async (req) => { await takeFiles(engineOf(req)); return conceptView(engineOf(req)); }));
app.post('/api/concepts/edit', route((req) => write(async () => {
  const engine = engineOf(req);
  const result = await concepts.edit(engine, req.body);
  return { ...result, ...(await conceptView(engine)) };
})));
// The concept rulebook as a file of its own: what the tools that take a rulebook are handed.
app.get('/api/concepts/rulebook.json', async (req, res) => {
  try {
    const { concepts: document } = await concepts.view(engineOf(req));
    res.type('application/json').send(layOut(document));
  } catch (e) {
    console.error(e.message);
    res.status(400).json({ error: e.message });
  }
});
// A whole concept rulebook laid over the live rows (the body is the rulebook).
app.post('/api/concepts/rulebook', route((req) => write(async () => {
  const engine = engineOf(req);
  const result = await concepts.lay(engine, req.body);
  return { ...result, ...(await conceptView(engine)) };
})));
app.get('/api/owl/ontology.ttl', async (req, res) => {
  try {
    const whole = await owl.turtle(engineOf(req), { switched: req.query.switched === '1' });
    // (of: what the file says of one thing, a class or a kind of fact, by its id; a card's Details)
    const of = req.query.of === undefined ? null : String(req.query.of), text = of === null ? whole : owl.of(of, whole);
    res.type('text/turtle').set('Content-Disposition', `${req.query.view === '1' ? 'inline' : 'attachment'}; filename="${owlFileName()}"`).send(text);
  } catch (e) {
    console.error(e.message);
    res.status(e.status ?? 400).json({ error: e.message });
  }
});
// A Turtle file taken in: its classes, properties, axioms, individuals and facts become the ontology's, as unsaved
// changes to review. What the model cannot hold refuses the whole file, in the tool's own words.
app.post('/api/owl/import', express.text({ type: () => true, limit: '10mb' }), route((req) => write(async () => {
  const result = await owl.take(engineOf(req), req.body);
  // What the file changed, by the tool's own account (per table, the keys added, removed and changed): not the
  // count of everything unsaved, which may hold a reader's earlier changes.
  const rows = Object.values(result.imported).reduce((n, t) => n + t.added.length + t.removed.length + t.changed.length, 0);
  return { message: rows ? fill(explainer.text('owl-imported'), { rows }) : explainer.text('owl-imported-same'), rows, changes: ws.changes(), imported: result.imported, candidates: result.candidates };
})));
// HermiT reads the ontology as OWL (the axioms of the rules that are on) and its conclusions are held against this
// engine's, fact for fact. The words are the rulebook's; what is compared is the platform's (orchestration/owl_reasoner.py).
app.post('/api/owl/check', route(async (req) => {
  const engine = engineOf(req), r = await owl.check(engine, engineIdOf(req));
  const T = (key, values = {}) => fill(explainer.text(key), values);
  const some = (list) => list.slice(0, 6).join('; ') + (list.length > 6 ? '…' : '');
  let message;
  if (!r.ran) message = T('owl-check-unavailable', { reason: r.reason });
  else if (!r.consistent) message = r.agree ? T('owl-check-agree-contradiction') : T('owl-check-differ-contradiction');
  else if (!r.here.consistent) message = T('owl-check-differ-consistent');
  else {
    // (with HermiT's self links stated and HermiT asked again: r is that last comparison, and what it says is of the rows with them stated. "The same N
    // facts" is the page's own count, before anything was stated, and is said only when nothing but the self links stood between the two; when facts
    // HermiT drew from them hold here once they are stated, r.followedOnceStated lists them: owl-check-followed says so)
    const plainAgree = r.agree && !r.followedOnceStated.length;
    message = [plainAgree ? T('owl-check-agree', { facts: r.firstAsking.here.facts }) : null,
      r.agree ? null : T('owl-check-differ', { count: r.onlyHere.length + r.onlyReasoner.length, reasoner: some(r.onlyReasoner) || T('concepts-none'), here: some(r.onlyHere) || T('concepts-none') }),
      r.pending.length ? T('owl-check-pending', { count: r.pending.length, facts: some(r.pending) }) : null,
      r.selfLinks.length ? T('owl-check-self', { count: r.selfLinks.length, facts: some(r.selfLinks.map((f) => f.join(' '))) }) : null,
      r.followedOnceStated.length ? T('owl-check-followed', { count: r.followedOnceStated.length, facts: some(r.followedOnceStated) }) : null].filter(Boolean).join(' ');
  }
  return { ...r, message };
}));

// The competency questions, written from her explainer, asked of the ontology as it is now (orchestration/owl_reasoner.py ask).
app.post('/api/owl/ask', route(async (req) => owl.ask(engineOf(req), engineIdOf(req))));

app.post('/api/concepts/load-file', route((req) => write(async () => {
  if (!fs.existsSync(CONCEPT_FILE)) throw new Error(fill(explainer.text('concepts-file-missing'), { file: conceptFileName }));
  const engine = engineOf(req);
  const seen = hashOfFile(CONCEPT_FILE);
  const result = await concepts.lay(engine, JSON.parse(fs.readFileSync(CONCEPT_FILE, 'utf8')));
  seenConceptFile(seen);
  return { ...result, message: fill(explainer.text('concepts-file-loaded'), { file: conceptFileName, rows: ws.changes().mine }), ...(await conceptView(engine)) };
})));
// The concept file is the concept form of version 1, like the rulebook file: overwriting it from the
// rows here is putting it back to what version 1 says, so the rows must be version 1, all saved.
app.post('/api/concepts/write-file', route((req) => write(async () => {
  const engine = engineOf(req);
  if (ws.rulebookVersion() !== 1 || ws.changes().total) throw new Error(`The concept rulebook file is the concept form of version 1, the rulebook file, and the rows here are ${ws.changes().total ? 'not saved' : `version ${ws.rulebookVersion()}`}: switch to version 1 to write it, or make this version the new version 1 on the Versions page (Make v1), which writes it.`);
  await writeConceptFile(engine);
  return { message: fill(explainer.text('concepts-file-written'), { file: conceptFileName }), ...(await conceptView(engine)) };
})));

}
