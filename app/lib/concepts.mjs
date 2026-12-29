// The concept form of the live rows.
//
// The rulebook is in the ontology form: things, properties and statements as rows.
// The same ontology has a concept form: a table of individuals, a table per class, a
// table or a column per property, with ERBTables and ERBFields for what structure
// cannot say. The platform's orchestration/ontology_form.py is the one mapping
// between the two; this module only hands it the live rows and loads what it gives
// back. There is one store (the workspace): the concept form is a view of it, and an
// edit made there is written as the matching change of the ontology's rows.
//
// The mapping reads two things an engine computes: which facts are in effect
// (Statements.IsInEffect) and the next numbers a new fact takes (Graphs). They are
// read from the request's engine and handed over with the rows; nothing is
// recomputed here or there.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFile, execFileSync, spawn } from 'node:child_process';
import { rulebookWithRows } from './hub.mjs';
import { keepStatedSpellings } from './instants.mjs';
import { syncCandidates, withoutCandidates } from './candidates.mjs';
import { pythonEnv, readerWithout } from './engines.mjs';

export function createConcepts({ ws }) {
  // This repository's own Python (app/platform/), everywhere the app runs. The form's definition is the rulebook
  // the app runs on.
  const ownFolder = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../platform/orchestration');
  // One of the scripts about the ontology form (the mapping itself, the form as OWL, a reasoner's reading of it).
  const scriptOf = (name) => path.join(ownFolder, name);
  const script = scriptOf('ontology_form.py');
  const env = { ...process.env, ONTOLOGY_FORM_TEMPLATE: ws.hub.path };

  // Whether the mapping can run here at all: python3 has to be there. Looked at once. (CONCEPTS_UNAVAILABLE=1 says no, for the tests.)
  let can = null;
  function available() {
    if (can === null) {
      can = !process.env.CONCEPTS_UNAVAILABLE && fs.existsSync(script);
      if (can) { try { execFileSync('python3', ['--version'], { stdio: 'ignore', timeout: 10000 }); } catch { can = false; } }
    }
    return can;
  }

  // One run of one of those scripts. What it refuses it says on stderr in plain words (exit 1).
  function platform(name, args, { timeout = 0, packages = false } = {}) {
    return new Promise((resolve, reject) => {
      // packages: the script reads RDF (rdflib), found where the OWL engine installs it when Python has none (engines.mjs).
      execFile('python3', [scriptOf(name), ...args], { maxBuffer: 256 * 1024 * 1024, env: packages && pythonEnv().PYTHONPATH ? { ...env, PYTHONPATH: pythonEnv().PYTHONPATH } : env, timeout }, (error, stdout, stderr) => {
        if (!error) return resolve(stdout);
        // A published stage has no python3 and no orchestration/ folder: the concept form is not there.
        if (error.code === 'ENOENT' || /can't open file|No such file/.test(stderr)) return reject(new Error('the concept form needs Python and the platform\'s mapping, which this published site does not have'));
        if (error.killed) return reject(new Error(`orchestration/${name} ${args[0]} did not finish within ${timeout / 1000} s`));
        if (error.code === 1 && stderr.trim()) return reject(new Error(stderr.trim()));
        reject(new Error(`orchestration/${name} ${args[0]} failed: ${(stderr || error.message).trim().split('\n').slice(-3).join(' ')}`));
      });
    });
  }
  const mapping = (args) => platform('ontology_form.py', args);
  // One run of one of those scripts that asks its caller along the way (owl_reasoner.py settle: the rows with HermiT's self links stated). Each line
  // of its output that starts with `mark` is a message in JSON; answer(message) gives the reply, written back as one line (an error as
  // { error }, which the script says in its answer). The message holding `result` is what this returns. What the script refuses it says
  // on stderr (exit 1), as for platform().
  function converse(name, args, { mark, answer, timeout = 0, packages = false }) {
    return new Promise((resolve, reject) => {
      const child = spawn('python3', [scriptOf(name), ...args], { env: packages && pythonEnv().PYTHONPATH ? { ...env, PYTHONPATH: pythonEnv().PYTHONPATH } : env });
      let stderr = '', buffer = '', result, killed = false, replies = Promise.resolve();
      const timer = timeout ? setTimeout(() => { killed = true; child.kill(); }, timeout) : null;
      child.stdin.on('error', () => {});          // (a script that ended before its reply was written: its exit says why)
      child.stderr.on('data', (d) => { stderr += d; });
      child.stdout.on('data', (d) => {
        buffer += d;
        for (let at = buffer.indexOf('\n'); at >= 0; at = buffer.indexOf('\n')) {
          const line = buffer.slice(0, at);
          buffer = buffer.slice(at + 1);
          if (!line.startsWith(mark)) continue;
          const message = JSON.parse(line.slice(mark.length));
          if ('result' in message) { result = message.result; continue; }
          replies = replies.then(async () => {
            let reply;
            try { reply = await answer(message); } catch (e) { reply = { error: e.message }; }
            child.stdin.write(`${JSON.stringify(reply)}\n`);
          });
        }
      });
      child.on('error', (e) => { clearTimeout(timer); reject(e.code === 'ENOENT' ? new Error('the concept form needs Python and the platform\'s mapping, which this published site does not have') : e); });
      child.on('close', (code) => replies.then(() => {
        clearTimeout(timer);
        if (killed) return reject(new Error(`orchestration/${name} ${args[0]} did not finish within ${timeout / 1000} s`));
        if (code === 0 && result !== undefined) return resolve(result);
        if (code === 1 && stderr.trim()) return reject(new Error(stderr.trim()));
        reject(new Error(`orchestration/${name} ${args[0]} failed: ${(stderr || `exit ${code}, no result`).trim().split('\n').slice(-3).join(' ')}`));
      }));
    });
  }
  async function inTemp(fn) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'worlds-concepts-'));
    try { return await fn(dir); } finally { fs.rmSync(dir, { recursive: true, force: true }); }
  }
  const put = (dir, name, value) => { const file = path.join(dir, name); fs.writeFileSync(file, JSON.stringify(value)); return file; };

  // The live ontology, with the computed values the mapping reads.
  // facts: for a caller that reads only the facts in effect (the world's tables: the platform writes them from those), the ontology with no candidate in it. An
  // engine that computes a copy of the rows by their number (TypeScript) is asked for that copy; the others compute the live rows as ever (a copy in Postgres
  // is written into its tables and rolled back, and in the OWL rules it is a run of its own). Its `nextCandidate` is then null: the candidates are not there to count.
  async function ontology(engine, { facts = false } = {}) {
    const data = facts ? withoutCandidates(ws.data) : ws.data;
    const doc = rulebookWithRows(ws.hub, data);
    const computed = facts ? await readerWithout(engine, ws, withoutCandidates) : engine;
    const inEffect = new Map((await computed.read('Statements', ['StatementId', 'IsInEffect'])).map((r) => [r.StatementId, r.IsInEffect === true]));
    for (const row of doc.Statements.data) {
      if (!inEffect.has(row.StatementId)) throw new Error(`The engine gave no IsInEffect for the fact ${row.StatementId}`);
      row.IsInEffect = inEffect.get(row.StatementId);
    }
    const graphs = await computed.read('Graphs', ['GraphId', 'NextActivationSeq', 'NextListedSortOrder', 'NextCandidateSortOrder']);
    for (const row of doc.Graphs.data) {
      const computed = graphs.find((g) => g.GraphId === row.GraphId);
      if (!computed) throw new Error(`The engine gave no next numbers for the graph ${row.GraphId}`);
      for (const f of ['NextActivationSeq', 'NextListedSortOrder']) row[f] = Number(computed[f]);
    }
    return { doc, nextCandidate: facts ? null : Number(graphs[0].NextCandidateSortOrder) };
  }

  // The ontology the mapping gave back becomes the live rows, then the candidate
  // facts its things and properties imply (the generator's job, as after any edit).
  function load(back, nextCandidate) {
    keepStatedSpellings(back, ws.rows('Statements'));   // (the same instant is the same stated fact, whatever a file spelled)
    const rows = {};
    for (const [name, table] of Object.entries(ws.tables)) {
      if (!back[name] || !Array.isArray(back[name].data)) throw new Error(`The ontology that came back has no table ${name}`);
      rows[name] = back[name].data.map((row) => Object.fromEntries(table.stored.map((f) => [f, row[f] ?? null])));
    }
    ws.replaceAll(rows);
    const candidates = syncCandidates(ws, nextCandidate);
    return { candidates: { added: candidates.added, removed: candidates.removed } };
  }

  // { concepts, description }: the concept rulebook of the live rows, and what each of its tables is.
  const view = (engine) => inTemp(async (dir) => JSON.parse(await mapping(['view', put(dir, 'ontology.json', (await ontology(engine)).doc)])));

  return {
    available,
    view,
    // For the ontology's other forms (lib/owl.mjs): the live ontology as the platform's scripts read it, one
    // run of one of them, and the one way an ontology that came back becomes the live rows.
    ontology, platform, converse, load, inTemp, put,

    // Edits made in the concept form ([{ op, ... }], the mapping's own vocabulary), applied to the live rows.
    edit: (engine, edits) => inTemp(async (dir) => {
      if (!Array.isArray(edits) || !edits.length) throw new Error('Send the edits as a list of { op, ... }');
      const { doc, nextCandidate } = await ontology(engine);
      const out = await mapping(['edit', put(dir, 'ontology.json', doc), put(dir, 'edits.json', edits)]);
      return load(JSON.parse(out).ontology, nextCandidate);
    }),

    // A whole concept rulebook from elsewhere (a workbook, the rulebook editor's file) laid over the live rows.
    lay: (engine, concepts) => inTemp(async (dir) => {
      const { doc, nextCandidate } = await ontology(engine);
      const back = path.join(dir, 'back.json');
      await mapping(['inject', put(dir, 'concepts.json', concepts), back, '--base', put(dir, 'ontology.json', doc)]);
      return load(JSON.parse(fs.readFileSync(back, 'utf8')), nextCandidate);
    }),
  };
}
