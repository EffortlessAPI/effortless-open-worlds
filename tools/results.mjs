// The figures this project publishes, and the one place that writes them into its documents.
//
// Owner's rule (2026-12-25, after an outside review): no number in a document is typed by hand. A test that measures something
// writes the figure to testing/results/<name>.json (with the date, the commit, the tools and the machine it ran on), and the
// documents get their figures from those files, between markers:
//
//   <!--results:begin NAME-->  ...written by tools/write-results.mjs...  <!--results:end NAME-->     a block
//   <!--r:KEY-->text<!--/r-->                                                                          one figure inside a line
//
// Files (testing/results/):
//   owl-reasoner.json   written by testing/app/owl-reasoner.test.mjs (its walk against HermiT), only by a passing run with the default seed and size
//   scale.json          written by testing/scale/scale.test.mjs, one entry per size, merged with what is there
//
// The two tests write their file only when asked: RECORD_RESULTS=1 in the environment. Any other run measures and leaves the file as it is
// (each measurement names the day and the commit, so a plain run on a new commit used to rewrite the file, the documents no longer matched it,
// and results-figures.test.mjs went red on every full run). Without it, owl-reasoner.test.mjs holds its walk's figures (which are the same on
// every run of one model, the walk being seeded) to the recorded ones and fails when they moved: then record them and write the documents.
//   RECORD_RESULTS=1 node --test testing/app/owl-reasoner.test.mjs && node tools/write-results.mjs
//   conformance.json    made by `node tools/write-results.mjs --collect` from testing/_conformance_grades.json (the harness's last grades; not regraded)
//   session-tests.json  made by --collect from session-tests/*/results.json
//   tests.json          made by --collect from testing/test-record.json (how many tests pass in each file, and how long the whole suite takes)
//
//   (the command line is tools/write-results.mjs)
//   node tools/write-results.mjs            write every document's marked figures from the files
//   node tools/write-results.mjs --collect  first remake conformance.json, session-tests.json and tests.json from their sources
//   node tools/write-results.mjs --check    say which documents differ from what would be written; exit 1 if any (testing/app/results-figures.test.mjs)
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

export const PROJECT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const RESULTS = path.join(PROJECT, 'testing/results');
export const HUB = 'effortless-rulebook/effortless-rulebook.json';
export const SCALE_LIMIT_SECONDS = 10;
// A test writes its figures to testing/results/ only when this is set (above).
export const recording = () => process.env.RECORD_RESULTS === '1';

// ------------------------------------------------------------------ the files
export function readResult(name) {
  const file = path.join(RESULTS, `${name}.json`);
  if (!fs.existsSync(file)) throw new Error(`${path.relative(PROJECT, file)} is missing: it is written by ${WRITERS[name] ?? 'a test'} (tools/results.mjs says which)`);
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}
const WRITERS = {
  'owl-reasoner': 'testing/app/owl-reasoner.test.mjs',
  scale: 'testing/scale/scale.test.mjs',
  conformance: 'node tools/write-results.mjs --collect',
  'session-tests': 'node tools/write-results.mjs --collect',
  tests: 'node tools/write-results.mjs --collect',
};
export function writeResult(name, value, text = JSON.stringify(value, null, 2)) {
  fs.mkdirSync(RESULTS, { recursive: true });
  fs.writeFileSync(path.join(RESULTS, `${name}.json`), `${text}\n`);
}

const run = (cmd, args, opts = {}) => execFileSync(cmd, args, { encoding: 'utf8', cwd: PROJECT, ...opts }).trim();
const day = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

// What every measurement says about itself. workingTreeChanged: tracked files differ from the commit while it ran (the commit alone then
// does not say what was measured; it is always said, never left out).
export function stamp(tools = {}) {
  return {
    measuredOn: day(new Date()),
    commit: run('git', ['rev-parse', '--short', 'HEAD']),
    workingTreeChanged: run('git', ['status', '--porcelain', '--untracked-files=no']) !== '',
    machine: machine(),
    tools: { node: process.version, python3: run('python3', ['-V']).replace('Python ', ''), ...tools },
  };
}
export function machine() {
  const cpu = os.cpus()[0]?.model ?? os.arch();
  return `${cpu}, ${os.cpus().length} cores, ${Math.round(os.totalmem() / 2 ** 30)} GB`;
}
export const hermitTools = () => ({
  robot: run('docker', ['run', '--rm', 'obolibrary/robot', 'robot', '--version']).replace('ROBOT version ', ''),
  robotImage: run('docker', ['image', 'inspect', 'obolibrary/robot', '--format', '{{.Id}}']).replace('sha256:', '').slice(0, 12),
});

// owl-reasoner.json: what the walk compared, per engine and in all. `engines` is { name: { walks, stepsPerWalk, firstSeed, ...tally } }.
// Returns what moved against the recorded figures when not recording (an empty list when nothing did), and writes the file when recording.
export function recordOwlReasoner({ engines, seed }) {
  if (!recording()) {
    const have = readResult('owl-reasoner');
    const moved = [];
    if (have.seed !== seed) moved.push(`seed: recorded ${have.seed}, this run ${seed}`);
    for (const [name, figures] of Object.entries(engines)) for (const [k, v] of Object.entries(figures)) {
      if (have.engines?.[name]?.[k] !== v) moved.push(`${name} ${k}: recorded ${have.engines?.[name]?.[k]}, this run ${v}`);
    }
    return moved;
  }
  const keys = ['states', 'sameFactsAtFirstAsking', 'factsComparedInThose', 'selfLinksStatedAndAskedAgain', 'exactlyTheSameOnceStated', 'factsThatFollowedOnceStated', 'moreToConclude', 'contradictionsBothFound', 'refusedAsOutsideOwl2Dl', 'differing'];
  const totals = Object.fromEntries(keys.map((k) => [k, Object.values(engines).reduce((sum, e) => sum + e[k], 0)]));
  writeResult('owl-reasoner', null, JSON.stringify({ ...stamp(hermitTools()), seed, engines, totals }, null, 2));
  return [];
}

// scale.json: one entry per size, replacing that size's entry and keeping the others (each says its own date).
// Timings differ from run to run, so a run that is not recording only measures (its own assertions hold the limits). Returns whether it wrote.
export function recordScale(size, figures) {
  if (!recording()) return false;
  const have = fs.existsSync(path.join(RESULTS, 'scale.json')) ? readResult('scale') : { sizes: {}, notes: [] };
  const psql = run('psql', ['-d', 'postgres', '-qAt', '-c', 'show server_version']);
  have.sizes[String(size)] = { ...stamp({ postgres: psql }), ...figures };
  have.sizes = Object.fromEntries(Object.entries(have.sizes).sort((a, b) => Number(a[0]) - Number(b[0])));
  writeResult('scale', have);
  return true;
}

// ------------------------------------------------------------------ collecting the three that are made from other files
const CONFORMANCE_NAMES = { 'effortless-postgres': 'Postgres', 'effortless-typescript': 'TypeScript', 'effortless-python': 'Python', 'effortless-xlsx': 'Excel', 'effortless-owl': 'OWL' };
// The answer key is each rulebook's stored computed values, made by regenerate-answer-keys.sh in an ephemeral Postgres database: Postgres's own answer.
const ANSWER_KEY_ENGINE = 'effortless-postgres';

export function collectConformance() {
  const source = path.join(PROJECT, 'testing/_conformance_grades.json');
  const grades = JSON.parse(fs.readFileSync(source, 'utf8'));
  const substrates = {};
  for (const id of Object.keys(CONFORMANCE_NAMES)) {
    const g = grades[id];
    if (!g) throw new Error(`${id} is not in ${source}`);
    if (g.error || g.skipped) throw new Error(`${id} was not graded in ${source}: ${g.error ?? 'skipped'}`);
    substrates[id] = { name: CONFORMANCE_NAMES[id] ?? id, valuesGraded: g.total_fields_tested, passed: g.fields_passed, failed: g.fields_failed, byClass: Object.fromEntries(Object.entries(g.by_class).map(([k, v]) => [k, v.tested])), isTheAnswerKeysOwnEngine: id === ANSWER_KEY_ENGINE };
  }
  const stat = fs.statSync(source);
  writeResult('conformance', {
    source: 'testing/_conformance_grades.json: the conformance harness\'s last grades, as the harness left them (git-ignored, not regraded here)',
    gradedOn: day(stat.mtime),
    gradedOnIs: 'the date of that file: the harness records none',
    collectedAtCommit: run('git', ['rev-parse', '--short', 'HEAD']),
    answerKey: 'each rulebook\'s stored computed values, made by regenerate-answer-keys.sh from Postgres, so Postgres\'s own answer',
    substrates,
  });
}

// One line of what each test leaves out (the folder's README "Limits" and schema-constructs.md say it in full).
const SESSION_TEST_LIMITS = {
  'open-world': 'Five small worlds; the question lists and the rulebook are written by the script.',
  'schema-el': '13 classes, restricted profile (EL) only; no individuals.',
  'schema-alc': '5 classes: reasoning by cases is exponential in the classes; no individuals.',
  'schema-inverse': '5 classes; inverse pairs only: no number restrictions, sub-properties or chains with them.',
  'schema-number': '6 classes, one property, counts up to 2.',
  'schema-chain': '10 classes; EL with role inclusions, no negation; chains of two properties.',
  'schema-datatype': '9 classes; integer ranges only, one functional and one other data property.',
  pizza: 'A model of Pizza with each defined class written as a formula; not a general OWL interpreter.',
  'pizza-imported': 'The generic importer keeps class expressions as Turtle that no formula reads: it concludes none as published and 13 with one prototype individual per class.',
};
export function collectSessionTests() {
  const tests = {};
  for (const dir of Object.keys(SESSION_TEST_LIMITS)) {
    const r = JSON.parse(fs.readFileSync(path.join(PROJECT, 'session-tests', dir, 'results.json'), 'utf8'));
    let questions, agreed, disagreements;
    if (dir === 'pizza') {
      questions = r.pizza_classifications.questions + r.topping_classifications.questions;
      agreed = r.pizza_classifications.agree + r.topping_classifications.agree;
      disagreements = r.pizza_classifications.disagreements.length + r.topping_classifications.disagreements.length;
    } else if (dir === 'pizza-imported') {
      // The question lists are Pizza's; "agreed" is the yes answers HermiT gives that the rulebook concludes too, with one prototype per class.
      const p = r['2b_reasoning_with_one_prototype_per_class'];
      questions = p.pizza_classifications.questions + p.topping_classifications.questions;
      agreed = p.pizza_classifications.concluded_and_entailed + p.topping_classifications.concluded_and_entailed;
      disagreements = p.pizza_classifications.concluded_but_not_entailed_UNSOUND.length + p.topping_classifications.concluded_but_not_entailed_UNSOUND.length;
      tests[dir] = { test: r.test, runOn: r.run_on, questions, hermitYes: p.pizza_classifications.entailed_by_hermit + p.topping_classifications.entailed_by_hermit, concludedAsPublished: r['2a_reasoning_as_published'].pizza_classifications.concluded_and_entailed + r['2a_reasoning_as_published'].topping_classifications.concluded_and_entailed, concludedWithPrototypes: agreed, concludedThatHermitDoesNot: disagreements, limits: SESSION_TEST_LIMITS[dir] };
      continue;
    } else {
      questions = r.questions; agreed = r.agree; disagreements = r.disagreements.length;
    }
    tests[dir] = { test: r.test, runOn: r.run_on, questions, agreed, disagreements, limits: SESSION_TEST_LIMITS[dir] };
  }
  writeResult('session-tests', { source: 'session-tests/*/results.json (each test\'s own record of its last run)', collectedAtCommit: run('git', ['rev-parse', '--short', 'HEAD']), tests });
}

export function collectTests() {
  const source = path.join(PROJECT, 'testing/test-record.json');
  const record = JSON.parse(fs.readFileSync(source, 'utf8'));
  const files = Object.entries(record.files).sort((a, b) => a[0].localeCompare(b[0]));
  const lines = files.map(([name, f]) => `    ${JSON.stringify(name)}: ${JSON.stringify({ pass: f.pass, fail: f.fail, skipped: f.skipped, seconds: f.seconds })}`);
  const value = {
    source: 'testing/test-record.json: what `node testing/run-all.mjs --record` last wrote',
    recordedOn: day(fs.statSync(source).mtime),
    recordedOnIs: 'the date of that file: the record keeps none',
    files: files.length,
    green: files.filter(([, f]) => f.green).length,
    totalSeconds: files.reduce((s, [, f]) => s + f.seconds, 0),
    appSeconds: files.filter(([name]) => name.startsWith('testing/app/')).reduce((s, [, f]) => s + f.seconds, 0),
  };
  const head = JSON.stringify(value, null, 2).replace(/\n}$/, '');
  writeResult('tests', value, `${head},\n  "perFile": {\n${lines.join(',\n')}\n  }\n}`);
}

// ------------------------------------------------------------------ rendering
const n = (x) => x.toLocaleString('en-US');
const seconds = (s) => (typeof s === 'string' ? `under ${s.replace('<', '')} s` : s < 0.05 ? 'under 0.05 s' : `${s.toFixed(1)} s`);
const ENGINE_NAMES = { typescript: 'TypeScript', postgres: 'Postgres', owl: 'the OWL engine' };

function hermitSentences(r) {
  const t = r.totals;
  const per = Object.entries(r.engines).map(([e, x]) => `${n(x.states)} on ${ENGINE_NAMES[e]}`).join(', ');
  const walks = Object.entries(r.engines).map(([e, x]) => `${x.walks} walk${x.walks > 1 ? 's' : ''} of up to ${x.stepsPerWalk} steps on ${ENGINE_NAMES[e]}`).join(', ');
  return { t, per, walks };
}
function renderHermitReadme(r) {
  const { t } = hermitSentences(r);
  return `- **Against HermiT**, a reasoner that knows nothing of this project. On ${r.measuredOn} it read the OWL of ${n(t.states)} random small worlds (at most twelve
  individuals, random axioms and rules). In ${n(t.sameFactsAtFirstAsking)} it and the rulebook held the same facts at once. In ${n(t.selfLinksStatedAndAskedAgain)} it also
  concluded links from a thing to itself, which this rulebook never does; stated, they left the two agreeing in ${n(t.exactlyTheSameOnceStated)}.
  ${n(t.contradictionsBothFound)} were contradictions both found, ${n(t.refusedAsOutsideOwl2Dl)} were refused by HermiT as outside OWL 2 DL, ${n(t.differing)} differed: small worlds only
  ([the limits](docs/ontologists.md#checked-against-hermit)). The defined classes are also held to HermiT, at every
  setting, on every built-in world.`;
}
function renderHermitDoc(r) {
  const { t, per, walks } = hermitSentences(r);
  return `On ${r.measuredOn} (commit ${r.commit}, seed ${r.seed}; ${walks}; ROBOT ${r.tools.robot}) it compared ${n(t.states)} states (${per}), ${n(t.factsComparedInThose)} facts in all.
In ${n(t.sameFactsAtFirstAsking)} HermiT and the rulebook held exactly the same facts at the first asking. In ${n(t.selfLinksStatedAndAskedAgain)} HermiT also concluded links from a
thing to itself; Ask HermiT stated them on a copy and asked again, and in ${n(t.exactlyTheSameOnceStated)} of those the two then held exactly the same facts
(${n(t.factsThatFollowedOnceStated)} fact${t.factsThatFollowedOnceStated === 1 ? '' : 's'} HermiT had drawn from a self link held here too once the link was stated). In ${n(t.moreToConclude)} states the rulebook said its
rounds did not reach everything, and every fact HermiT held beyond it was one the rulebook named as still to come. ${n(t.contradictionsBothFound)} states were contradictions
both found, and in ${n(t.refusedAsOutsideOwl2Dl)} HermiT refused the file as outside OWL 2 DL. In ${n(t.differing)} did the two differ.`;
}

function renderEnginesReadme(c) {
  const all = Object.values(c.substrates);
  const values = all[0].valuesGraded;
  if (!all.every((s) => s.valuesGraded === values && s.failed === 0)) throw new Error('the substrates were graded on different values, or one failed: say so by hand');
  const names = all.map((s) => s.name);
  const key = all.find((s) => s.isTheAnswerKeysOwnEngine).name;
  return `- **Across the engines.** The harness last graded ${names.slice(0, -1).join(', ')} and ${names.at(-1)} on ${n(values)} computed values each (${c.gradedOn}); every
  value passed. The key is ${key}'s own answer, so its 100% says nothing; the other ${names.length - 1} are the check
  ([the run](docs/checks.md#conformance)).`;
}
function renderConformanceTable(c) {
  const rows = Object.values(c.substrates).map((s) => `| ${s.name} | ${n(s.valuesGraded)} | ${n(s.passed)} | ${s.isTheAnswerKeysOwnEngine ? 'The answer key is this engine\'s own answer, so this is not a check' : 'Graded against the answer key'} |`);
  return `Graded ${c.gradedOn} (${c.gradedOnIs}), as the harness left it in \`${c.source.split(':')[0]}\`; ${c.answerKey}.

| Substrate | Values graded | Passed | |
|---|---:|---:|---|
${rows.join('\n')}`;
}

function scaleFacts(s) {
  const sizes = Object.entries(s.sizes).map(([k, v]) => ({ size: Number(k), ...v }));
  const within = (v) => v.changeSeconds <= SCALE_LIMIT_SECONDS && ['typescript', 'postgres', 'owl'].every((e) => (typeof v.engineSeconds[e] === 'string' ? 0 : v.engineSeconds[e]) <= SCALE_LIMIT_SECONDS);
  const heldUpTo = Math.max(...sizes.filter(within).map((v) => v.size));
  const beyond = sizes.filter((v) => v.size > heldUpTo && !within(v)).map((v) => v.size);
  return { sizes, heldUpTo, firstOver: beyond.length ? Math.min(...beyond) : null, smallest: sizes[0].size, largest: sizes.at(-1).size };
}
function renderScaleReadme(s) {
  const f = scaleFacts(s);
  const big = s.largeRun;
  const dates = [...new Set(f.sizes.map((v) => v.measuredOn))].sort();
  const machines = [...new Set(f.sizes.map((v) => v.machine.split(',')[0]))].join(' and ');
  return `- **Scale.** Worlds of ${n(f.smallest)} to ${n(f.largest)} individuals in one line of ancestors, on an ${machines}
  (${dates.length > 1 ? `${dates[0]} to ${dates.at(-1)}` : dates[0]}): up to ${n(f.heldUpTo)} every engine answers a change inside ten seconds; at ${n(f.firstOver)}, Postgres takes ${seconds(s.sizes[f.firstOver].engineSeconds.postgres)} and the OWL rules
  ${seconds(s.sizes[f.firstOver].engineSeconds.owl)}. The engines agreed at every size; at ${n(big.individuals)} all ${n(big.cellsCompared)} OWL-rule cells matched TypeScript
  ([\`scale.test.mjs\`](testing/scale/scale.test.mjs); [each size](docs/checks.md#scale)).`;
}
// The time follows the conclusions: from the last size every engine held to the next, how much each grew.
function ratioLine(s, f) {
  const a = s.sizes[f.heldUpTo], b = s.sizes[f.firstOver];
  const num = (x) => (typeof x === 'string' ? 0.05 : x);
  const times = ['typescript', 'postgres', 'owl'].map((e) => num(b.engineSeconds[e]) / num(a.engineSeconds[e]));
  const round = (x) => (Math.round(x * 10) / 10).toString();
  return `- **The time follows the conclusions, not the individuals.** From ${n(f.heldUpTo)} to ${n(f.firstOver)} the conclusions grow ${round(b.conclusions / a.conclusions)} times and each engine's time ${round(Math.min(...times))} to ${round(Math.max(...times))} times. A world of the same size whose families are not one unbroken line concludes far less and answers sooner; that was not measured here.`;
}
const whole = (x) => (Number.isInteger(x) ? `${x} s` : seconds(x));
function firstAskLine(f) {
  const v = [...f.sizes].reverse().find((x) => x.firstAskSeconds);
  if (!v) return null;
  const t = v.firstAskSeconds;
  return `- **The first asking of a new set of fields is slower**, because the engine's part is made then (generated code, a database schema): at ${n(v.size)}, TypeScript ${whole(t.typescript)}, the OWL rules ${whole(t.owl)}, Postgres ${whole(t.postgres)}${v.firstAskSecondsAre ? ` (${v.firstAskSecondsAre})` : ''}. It happens once for every world of those fields.`;
}
function renderScaleTable(s) {
  const f = scaleFacts(s);
  const rows = f.sizes.map((v) => `| ${n(v.size)} | ${n(v.conclusions)} | ${seconds(v.changeSeconds)} | ${seconds(v.engineSeconds.typescript)} | ${seconds(v.engineSeconds.postgres)} | ${seconds(v.engineSeconds.owl)} | ${v.measuredOn}${v.commit ? ` (${v.commit})` : ''} |`);
  const machines = [...new Set(f.sizes.map((v) => v.machine))];
  const lines = [
    `| Individuals | Conclusions | The change | TypeScript | Postgres | OWL rules | Measured |`,
    `|---:|---:|---:|---:|---:|---:|---|`,
    ...rows,
    '',
    `Every size was measured on ${machines.join(' and ')}${s.machineNote ? ` (${s.machineNote})` : ''}. The engines said the same at every size${f.sizes.every((v) => v.enginesAgreed) ? '' : ' EXCEPT where a row says otherwise'}.`,
    '',
    `- **The limit is between ${n(f.heldUpTo)} and ${n(f.firstOver)} individuals of this shape.** Up to ${n(f.heldUpTo)} every engine answers a change inside ${SCALE_LIMIT_SECONDS} seconds; at ${n(f.firstOver)} only ${['typescript', 'postgres', 'owl'].filter((e) => s.sizes[f.firstOver].engineSeconds[e] <= SCALE_LIMIT_SECONDS).map((e) => ENGINE_NAMES[e]).join(' and ')} ${['typescript', 'postgres', 'owl'].filter((e) => s.sizes[f.firstOver].engineSeconds[e] <= SCALE_LIMIT_SECONDS).length > 1 ? 'are' : 'is'} inside it.`,
    ratioLine(s, f),
    firstAskLine(f),
    `- **The ${n(s.largeRun.individuals)}-individual run also compared the cells**: ${n(s.largeRun.cellsCompared)} cells the OWL rules computed against TypeScript's, ${s.largeRun.differing} differing (${s.largeRun.ancestorLinks != null ? `${n(s.largeRun.ancestorLinks)} ancestor links; ` : ''}${s.largeRun.measuredOn}; ${s.largeRun.source}).`,
    ...s.notes.map((x) => `- ${x}`),
  ].filter((x) => x !== null);
  return lines.join('\n');
}

function renderSchemaTests(t) {
  const rows = Object.entries(t.tests).map(([dir, x]) => {
    const link = `[\`${dir}/\`](../session-tests/${dir}/)`;
    if (dir === 'pizza-imported') return `| ${link} | ${x.runOn} | ${n(x.questions)} | HermiT says yes to ${n(x.hermitYes)}; the rulebook concludes ${n(x.concludedAsPublished)} as published, ${n(x.concludedWithPrototypes)} with one prototype individual per class, ${n(x.concludedThatHermitDoesNot)} that HermiT does not | ${x.limits} |`;
    return `| ${link} | ${x.runOn} | ${n(x.questions)} | ${n(x.agreed)} of ${n(x.questions)}${x.disagreements ? ` (${x.disagreements} disagreements)` : ''} | ${x.limits} |`;
  });
  return `| Test | Run on | Questions | Agree with HermiT | What it leaves out |
|---|---|---:|---|---|
${rows.join('\n')}`;
}
function renderSchemaTestsLine(t) {
  const x = t.tests;
  return `The session's scripts were not kept, so [\`session-tests/\`](../session-tests/README.md) tests the
same claims again: ${n(x['open-world'].agreed)} of ${n(x['open-world'].questions)} open-world answers, ${n(x['schema-el'].agreed)} of ${n(x['schema-el'].questions)} and ${n(x['schema-alc'].agreed)} of ${n(x['schema-alc'].questions)}
schema-level questions, and ${n(x.pizza.agreed)} of ${n(x.pizza.questions)} Pizza classifications agree with HermiT, computed by
\`compile-rulebook\` and by the generated TypeScript (every test, with its date and what it leaves out:
[How it is checked](checks.md#the-schema-level-tests)).`;
}

// ------------------------------------------------------------------ the documents
function committedHubMegabytes() {
  const bytes = Number(run('git', ['cat-file', '-s', `HEAD:${HUB}`]));
  return Math.round(bytes / 1e6);
}
const inline = {
  'record-date': () => readResult('tests').recordedOn,
  minutes: () => String(Math.round(readResult('tests').totalSeconds / 60)),
  'minutes-app': () => String(Math.round(readResult('tests').appSeconds / 60)),
  'test-files': () => String(readResult('tests').files),
  'rulebook-mb': () => String(committedHubMegabytes()),
};
function testCount(key) {
  const t = readResult('tests');
  const f = t.perFile[key];
  // A test the record has not run yet is said so: the record is `node testing/run-all.mjs --record`'s, and a new test is not in it until it is next run.
  if (!f) return 'not in the record yet';
  const total = f.pass + f.fail + f.skipped;
  return `${f.pass} of ${total}${f.fail ? `, ${f.fail} failing` : ''}${f.skipped ? `, ${f.skipped} skipped` : ''}`;
}

export const DOCUMENTS = {
  'README.md': { hermit: () => renderHermitReadme(readResult('owl-reasoner')), engines: () => renderEnginesReadme(readResult('conformance')), scale: () => renderScaleReadme(readResult('scale')) },
  'docs/ontologists.md': { 'hermit-walk': () => renderHermitDoc(readResult('owl-reasoner')) },
  'docs/checks.md': { conformance: () => renderConformanceTable(readResult('conformance')), scale: () => renderScaleTable(readResult('scale')), 'schema-tests': () => renderSchemaTests(readResult('session-tests')) },
  'docs/origin.md': { 'schema-tests-line': () => renderSchemaTestsLine(readResult('session-tests')) },
};
// Every document that holds inline figures.
export const INLINE_DOCUMENTS = ['docs/checks.md', 'docs/building.md', 'docs/ontologists.md'];

export function fill(text, file) {
  let out = text;
  for (const [name, render] of Object.entries(DOCUMENTS[file] ?? {})) {
    const re = new RegExp(`(<!--results:begin ${name}-->\\n)[\\s\\S]*?(\\n<!--results:end ${name}-->)`);
    if (!re.test(out)) throw new Error(`${file} has no <!--results:begin ${name}--> ... <!--results:end ${name}--> block`);
    const body = render();
    out = out.replace(re, (_, a, b) => `${a}${body}${b}`);
  }
  if (INLINE_DOCUMENTS.includes(file)) {
    out = out.replace(/<!--r:([^>]+?)-->[\s\S]*?<!--\/r-->/g, (_, key) => {
      const text = key.startsWith('tests:') ? testCount(key.slice(6)) : inline[key]?.();
      if (text === undefined) throw new Error(`${file}: <!--r:${key}--> is not a figure this tool writes`);
      return `<!--r:${key}-->${text}<!--/r-->`;
    });
  }
  return out;
}
export const documentFiles = () => [...new Set([...Object.keys(DOCUMENTS), ...INLINE_DOCUMENTS])];

// What each document would say: { file: { now, wanted } }.
export function compare() {
  return Object.fromEntries(documentFiles().map((file) => {
    const now = fs.readFileSync(path.join(PROJECT, file), 'utf8');
    return [file, { now, wanted: fill(now, file) }];
  }));
}
