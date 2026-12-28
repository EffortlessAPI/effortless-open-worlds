// The world from ONE thing's point of view, every line with who vouches for it (the HermiT validator: notes/the-validator.md).
//
// The point of view is the world's own answer (what GET /api/world says: the conclusions of the world's tables on the request's engine), read for
// one thing through the lists every page shows (WorldTools.facts of public/world-tools.js: stated, follows, defined), so this is no third reading.
// Who vouches for a line is asked of two outsiders and only looked up here:
//   - HermiT (owl.reading: the world's OWL for the rules that are on, entailed by a description-logic reasoner, in the rulebook's own ids);
//   - the engines' comparison (tablesEngine.compare: every engine of the platform computing every cell of the world's tables, held cell for cell).
// Nothing here applies a rule or decides a fact: a line is vouched for when it is in HermiT's list, or when no engine gives its cell differently.
// Both answers are for the rows as they stand (ws.version) and are kept only while they stand, as the engines keep theirs (tables-engine.mjs).
import fs from 'node:fs';

// world-tools.js is a page's script that also answers Node (module.exports): read as the page reads it, since the app's folder is a package of ES modules.
const WorldTools = (() => { const module = { exports: {} }; new Function('module', fs.readFileSync(new URL('../public/world-tools.js', import.meta.url), 'utf8'))(module); return module.exports; })();

const blank = (v) => v === null || v === undefined || v === '';
const fill = (template, values) => template.replace(/\{(\w+)\}/g, (_, k) => values[k]);
const cellOf = (at, field) => `${at.table}|${at.key}|${field}`;
// What a value is to a page that shows it: a yes or no, a number, an instant, or text (the property's datatype, said once here).
const shapeOf = (p) => ({ 'xsd:boolean': 'yes-no', 'xsd:integer': 'number', 'xsd:decimal': 'number', 'xsd:dateTime': 'instant' }[p?.Datatype] ?? 'text');

// ------------------------------------------------------------------ the point of view (no outsider asked)
// view: the world's answer (worldNow). Returns the thing, its lines (what it is, what is on record, what follows, what is worked out, any
// contradiction it is in), its blanks (what is not known) and the competency questions about it.
export function pointOfView(view, id, { questions = [] } = {}) {
  const T = (key, values = {}) => { if (view.texts[key] == null) throw new Error(`The rulebook has no world text "${key}"`); return fill(view.texts[key], values); };
  const me = view.individuals.find((i) => i.id === id);
  if (!me) {
    // (a class or a kind of fact picked on the page around is said as what it is: the validator shows the world from one of its things)
    const cls = view.classes.find((c) => c.id === id), kind = view.properties.find((p) => p.PropertyId === id);
    throw new Error(cls ? T('validator-is-a-class', { name: cls.label ?? id }) : kind ? T('validator-is-a-kind', { name: kind.Label ?? id }) : T('validator-no-such-thing', { id }));
  }
  const label = new Map([...view.individuals.map((i) => [i.id, i.label]), ...view.classes.map((c) => [c.id, c.label])]);
  const nameOf = (x) => label.get(x) ?? x;
  const property = new Map(view.properties.map((p) => [p.PropertyId, p]));
  const typeId = view.properties.find((p) => p.PropertyKind === 'type')?.PropertyId;
  if (!typeId) throw new Error('The rulebook has no property that says what something is (PropertyKind type)');
  const linkOf = new Map(view.links.map((l) => [`${l.subject}|${l.property}|${l.object}`, l]));
  const classOf = new Map(view.isA.map((m) => [`${m.individual}|${m.class}`, m]));
  const valueOf = new Map(view.values.map((v) => [`${v.individual}|${v.property}|${v.value}`, v]));
  const lists = WorldTools.facts(view);
  const statable = new Set(WorldTools.statable(view).map((k) => k.id));
  const mine = (f) => f.subject === id || (f.kind === 'link' && f.object === id);
  const lines = [];
  const add = (f, state) => {
    const stated = state === 'stated';
    if (f.kind === 'link') {
      const raw = linkOf.get(f.key);
      lines.push({ id: `link:${f.key}`, part: stated ? 'record' : 'follows', kind: 'link', subject: f.subject, property: f.property, object: f.object, words: f.words,
        way: f.subject === id ? 'out' : 'in', other: f.subject === id ? f.object : f.subject, stated, rules: stated ? [] : f.rules,
        at: { table: raw.at.table, key: raw.at.key, field: stated ? raw.at.holds : raw.at.concluded ?? raw.at.holds, cells: [raw.at.holds, raw.at.concluded].filter((x) => !blank(x)) },
        hermitKey: `${f.subject}|${f.property}|${f.object}`, takeBack: stated ? WorldTools.unstateOp(f) : null,
        // (a concluded line can be put on record from where it stands, when its kind is one a reader may state)
        putOnRecord: !stated && statable.has(f.property) ? { op: 'state', subject: f.subject, property: f.property, object: f.object } : null });
    } else if (f.kind === 'isA') {
      const raw = classOf.get(`${f.subject}|${f.object}`), defined = state === 'defined';
      lines.push({ id: `is:${f.subject}|${f.object}`, part: 'is', kind: 'class', subject: f.subject, property: typeId, class: f.object, words: f.objectLabel, state,
        stated, rules: stated || defined ? [] : f.rules, definition: defined && f.definition ? { label: f.definition.Label ?? f.objectLabel, meaning: f.definition.Meaning ?? '', closedWorld: f.definition.IsClosedWorld === true } : null,
        at: { table: raw.at.table, key: raw.at.key, field: stated || defined ? raw.at.holds : raw.at.concluded ?? raw.at.holds, cells: [raw.at.holds, raw.at.concluded].filter((x) => !blank(x)) },
        // (a class the world works out by a definition: HermiT is held to it where the file it reads states the definition, which vouch() reads off its answer)
        hermitKey: `${f.subject}|${typeId}|${f.object}`, takeBack: stated ? { op: 'unstate', subject: f.subject, property: typeId, object: f.object } : null,
        putOnRecord: state === 'concluded' ? { op: 'state', subject: f.subject, property: typeId, object: f.object } : null });
    } else {
      const raw = valueOf.get(f.key), p = property.get(f.property);
      const derived = raw.derived === true;
      // (a line keeps its id while its value moves, a count worked out from the clock: only a property said several times of one thing names the value too)
      const several = view.values.filter((v) => v.individual === f.subject && v.property === f.property).length > 1;
      lines.push({ id: `value:${f.subject}|${f.property}${several ? `|${raw.value}` : ''}`, part: derived ? 'worked-out' : 'record', kind: 'value', subject: f.subject, property: f.property, value: raw.value, words: f.words,
        stated: !derived, rules: [], shape: shapeOf(p), formula: derived ? p?.ValueFormula ?? null : null, working: p?.IsAWorking === true,
        at: derived && raw.at ? { table: raw.at.table, key: raw.at.key, field: raw.at.field, cells: [raw.at.field] } : null, hermitKey: null,
        takeBack: derived ? null : { op: 'unstate', subject: f.subject, property: f.property, value: raw.value } });
    }
  };
  for (const f of lists.stated.filter(mine)) add(f, 'stated');
  for (const f of lists.follows.filter(mine)) add(f, 'concluded');
  for (const f of lists.defined.filter(mine)) add(f, 'defined');
  // A contradiction it is part of: the world's own check, with the words the pages say it in (graph.js readFacts).
  for (const c of view.checks) {
    if (c.subject !== id && c.object !== id) continue;
    const terms = String(c.terms).split(/,\s*/);
    const sentence = c.object == null
      ? T('check-disjoint-classes', { name: nameOf(c.subject), a: nameOf(terms[0]), b: nameOf(terms[1]) })
      : c.kind === 'closure' ? T('check-closure', { name: nameOf(c.subject), kind: property.get(terms[0])?.Label ?? terms[0], other: nameOf(c.object) })
      : `${nameOf(c.subject)} ${view.texts[`check-${c.kind}-${terms.join('-')}`] ?? terms.map((t) => property.get(t)?.Label ?? t).join(' and ')} ${nameOf(c.object)}`;
    // (which axiom found it, in the world's words: the rule by its label, the two kinds of fact or the two classes it holds apart)
    const rule = view.rules.find((r) => r.RuleId === c.kind)?.Label ?? c.kind;
    const said = (t) => property.get(t)?.Label ?? nameOf(t);
    const axiom = terms.length === 2 ? T(c.object == null ? 'validator-contradiction-axiom-class' : 'validator-contradiction-axiom', { rule, a: said(terms[0]), b: said(terms[1]) }) : `${rule}: ${terms.map(said).join(', ')}`;
    lines.push({ id: `check:${c.at.table}|${c.at.key}`, part: 'contradiction', kind: 'check', check: c.kind, terms, subject: c.subject, object: c.object ?? null, other: c.object == null ? null : (c.subject === id ? c.object : c.subject),
      sentence, axiom, stated: false, rules: [], at: { table: c.at.table, key: c.at.key, field: c.at.field, cells: [c.at.field] }, hermitKey: null, takeBack: null });
  }

  // What is not known: a kind of fact the world keeps and a reader may state of which nothing is said of this thing (near: its domain is one of
  // the thing's classes, or, of a link, is not said; far: the rest, which a page folds), and a value the world works out that came out blank.
  const classes = new Set(view.isA.filter((m) => m.individual === id).map((m) => m.class));
  const fits = (p) => !blank(p?.DomainClass) && classes.has(p.DomainClass);
  const blanks = [];
  for (const k of WorldTools.statable(view)) {
    if (view.links.some((l) => l.subject === id && l.property === k.id)) continue;
    blanks.push({ id: `blank:${k.id}`, part: 'not-known', kind: 'link', property: k.id, words: k.label, near: blank(k.domain) || classes.has(k.domain), fill: true });
  }
  for (const p of view.properties) {
    if (p.PropertyKind !== 'datatype' || p.IsOutOfOntology === true) continue;
    if (view.values.some((v) => v.individual === id && v.property === p.PropertyId)) continue;
    if (!blank(p.ValueFormula)) { if (fits(p) && p.IsAWorking !== true) blanks.push({ id: `blank:${p.PropertyId}`, part: 'not-known', kind: 'value', property: p.PropertyId, words: p.Label, near: true, fill: false, formula: p.ValueFormula }); continue; }
    if (p.IsUserAddable !== true) continue;
    blanks.push({ id: `blank:${p.PropertyId}`, part: 'not-known', kind: 'value', property: p.PropertyId, words: p.Label, near: fits(p), fill: true, shape: shapeOf(p) });
  }
  return {
    thing: { id: me.id, label: me.label },
    lines, blanks,
    questions: questions.filter((q) => q.Subject === id || q.Object === id).sort((a, b) => (Number(a.SortOrder) || 0) - (Number(b.SortOrder) || 0))
      .map((q) => ({ id: q.CompetencyQuestionId, question: q.Question, expected: q.Expected, rulesOn: String(q.RulesOn ?? '').split(/,\s*/).filter(Boolean) })),
  };
}

// The thing a validator opens on when nobody named one: somebody in a contradiction, else the first of the world's own order.
export function firstThing(view) {
  const inOne = view.checks.map((c) => c.subject).find((s) => view.individuals.some((i) => i.id === s));
  return inOne ?? view.individuals[0]?.id ?? null;
}

// ------------------------------------------------------------------ who vouches (the two outsiders' answers, looked up line by line)
// reading: owl.reading's answer, or { failed: reason } when the asking itself failed. compared: tablesEngine.compare's (whole), or { failed }.
// Each line of `pov` gets `vouch`: { by, hermit, engines, values? }. Returns the lines the reasoner alone holds, the counts and what there is to say.
export function vouch(view, pov, reading, compared) {
  const T = (key, values = {}) => { if (view.texts[key] == null) throw new Error(`The rulebook has no world text "${key}"`); return fill(view.texts[key], values); };
  const id = pov.thing.id, name = pov.thing.label;
  const label = new Map([...view.individuals.map((i) => [i.id, i.label]), ...view.classes.map((c) => [c.id, c.label])]);
  const nameOf = (x) => label.get(x) ?? x;
  const property = new Map(view.properties.map((p) => [p.PropertyId, p]));
  const typeId = view.properties.find((p) => p.PropertyKind === 'type').PropertyId;

  // HermiT: its list (the first asking's, or the second's, made without the axioms that only forbid), and what it said of the whole.
  const asked = !reading.failed && reading.ran === true;
  const list = asked && reading.consistent ? reading : (reading.aside?.ran && reading.aside.consistent ? reading.aside : null);
  const aside = list !== null && list === reading.aside;
  const holds = list ? new Set(list.facts.map((f) => f.join('|'))) : null;
  // The defined classes the file HermiT read states, and why each other one is not in it (owl_reasoner.py _hermit_file: OWL 2 DL cannot state it, or it
  // reads a kind switched out of the ontology). A line of a class whose definition is not in the file is the engines' to vouch for, and says why.
  const written = new Set(list?.definitions?.written ?? []), notInOwl = list?.definitions?.leftOut ?? {};
  const notInOwlOf = (cls) => {
    if (list.definitions?.asked !== true) throw new Error('HermiT was asked without the definitions, and the validator holds it to them');
    if (notInOwl[cls] == null) throw new Error(`The file HermiT read neither states the definition of ${cls} nor says why it leaves it out`);
    return notInOwl[cls];
  };
  // A kind of fact whose conclusions come, one way or another, from a defined class the file HermiT reads leaves out (a chain through it, or from it), or from
  // a kind that does (the Fair: isWatching is a chain over isRiding, which is a chain through RidingTurn, a class its stage and clock define): HermiT cannot
  // reach what the world reaches there, so what it does not conclude is not a difference of the two.
  const leftOutClasses = new Set(Object.keys(notInOwl));
  const seen = new Map();
  const beyondOf = (p, path = new Set()) => {
    if (seen.has(p)) return seen.get(p);
    if (path.has(p)) return false;
    path.add(p);
    const yes = (view.axioms ?? []).filter((a) => a.property === p).some((a) => (a.through && leftOutClasses.has(a.through)) || (a.from && leftOutClasses.has(a.from))
      || (a.kind === 'chain' || a.kind === 'inverse' || a.kind === 'subproperty') && [a.first, a.second].some((q) => q && beyondOf(q, path)));
    path.delete(p);
    seen.set(p, yes);
    return yes;
  };
  // What the world itself holds, as HermiT would say it: every link, and every class somebody is of.
  const here = new Set([...view.links.map((l) => `${l.subject}|${l.property}|${l.object}`), ...view.isA.map((m) => `${m.individual}|${typeId}|${m.class}`)]);

  // What each side has for one subject and property (a difference says both, never only that they differ): the world's own objects, and the objects HermiT worked out.
  const objectsOf = (keys, s, p) => (keys ? [...keys].map((k) => k.split('|')).filter((k) => k[0] === s && k[1] === p).map((k) => nameOf(k.slice(2).join('|'))) : null);
  const propertyWords = (p) => (p === typeId ? 'is a' : property.get(p)?.Label ?? p);
  const detailOf = (s, p) => ({ subject: nameOf(s), property: propertyWords(p), world: objectsOf(here, s, p), hermit: objectsOf(holds, s, p) });
  // The engines: which cells differ, and which rows an engine lacks.
  const engines = !compared.failed;
  const differing = new Map(), missing = new Set();
  if (engines) {
    for (const d of compared.differing) differing.set(`${d.table}|${d.key}|${d.field}`, d.values);
    for (const m of compared.missingRows) missing.add(`${m.table}|${m.key}`);
  }
  const cellsAgree = (at) => {
    if (!at) return { agree: null };
    if (!engines) return { agree: null };
    if (missing.has(`${at.table}|${at.key}`)) return { agree: false, values: null };
    const off = at.cells.find((f) => differing.has(cellOf(at, f)));
    return off ? { agree: false, values: differing.get(cellOf(at, off)) } : { agree: true };
  };

  let cells = 0;
  for (const line of pov.lines) {
    const e = cellsAgree(line.at);
    if (line.at) cells += 1;
    let h = null;
    if (line.part === 'contradiction') h = asked ? reading.consistent === false : null;      // (HermiT's own word for a contradiction: the ontology is inconsistent)
    else if (line.state === 'defined' && !written.has(line.class)) h = null;
    else if (line.hermitKey && holds) h = holds.has(line.hermitKey);
    // (a conclusion the world works out from its own formulas, lookups and aggregations, which OWL 2 DL cannot state, is extra information when HermiT's
    // file leaves such things out and every engine agrees on it: owner, 2026-12-28, "not a red error, a green EXTRA piece of information, based on the
    // SDLAF model + world now". It stays a difference when the file states every definition, so there is nothing HermiT could not see.)
    const beyondOwl = h === false && e.agree !== false && !line.stated && line.kind === 'link' && beyondOf(line.property);
    const by = e.agree === false ? 'difference'
      : beyondOwl ? 'engines'
      : h === false ? 'difference'
      : line.stated ? 'stated'
      : h === true ? 'hermit'
      : e.agree === true ? 'engines' : 'nobody';
    // (why the engines alone vouch, when they do: a definition the file HermiT reads does not state, with the reason; a value a formula works out, which
    // OWL 2 DL has no way to say; or HermiT gave no list to hold the line to)
    const notInFile = line.state === 'defined' && list && !written.has(line.class);
    line.vouch = { by, hermit: h, engines: e.agree, ...(by === 'difference' || beyondOwl ? { detail: line.hermitKey ? detailOf(line.subject, line.property) : { subject: nameOf(id), property: line.words ?? '', world: null, hermit: null } } : {}), ...(e.values ? { values: e.values } : {}), ...(notInFile ? { notInOwl: notInOwlOf(line.class) } : {}),
      ...(by === 'engines' ? { why: beyondOwl ? 'beyond-owl' : notInFile ? 'definition' : line.kind === 'value' ? 'formula' : 'no-answer' } : {}) };
  }
  // A blank link: HermiT concludes none of that kind of this thing either (when it gave a list).
  for (const b of pov.blanks) b.vouch = { by: 'open', hermit: b.kind === 'link' && holds ? ![...holds].some((k) => k.startsWith(`${id}|${b.property}|`)) : null };

  // What the reasoner holds and this world does not, about this thing: a link from the thing to itself, a fact that may follow from one (this
  // module applies no rule, so it cannot say which: owl_reasoner.py compare), or, with no self link among HermiT's conclusions, a difference.
  const reasonerOnly = [];
  if (holds) {
    const extra = list.facts.filter((f) => !here.has(f.join('|')));
    const selfLinks = extra.filter((f) => f[0] === f[2]);
    for (const [s, p, o] of extra) {
      if (s !== id && o !== id) continue;
      const isClass = p === typeId;
      const kind = s === o ? 'self' : selfLinks.length ? 'after-self' : 'difference';
      reasonerOnly.push({ id: `reasoner:${s}|${p}|${o}`, part: 'reasoner', kind: isClass ? 'class' : 'link', subject: s, property: p, object: o, other: isClass || s === o ? null : (s === id ? o : s),
        words: isClass ? nameOf(o) : property.get(p)?.Label ?? p, why: kind, vouch: { by: kind === 'difference' ? 'difference' : 'hermit-only', hermit: true, engines: null, ...(kind === 'difference' ? { detail: detailOf(s, p) } : {}) } });
    }
  }

  const all = [...pov.lines, ...reasonerOnly.filter((l) => l.vouch.by === 'difference')];
  const count = (by) => all.filter((l) => l.vouch.by === by).length;
  const counts = { lines: all.length, stated: count('stated'), hermit: count('hermit'), engines: count('engines'), difference: count('difference'), nobody: count('nobody'),
    hermitOnly: reasonerOnly.filter((l) => l.vouch.by === 'hermit-only').length, cells };
  counts.verified = counts.stated + counts.hermit + counts.engines;
  counts.contradictions = pov.lines.filter((l) => l.part === 'contradiction').length;

  // What there is to say, in the world's words. tone: good | note | clash (a contradiction both find) | warn (somebody could not be asked) | bad (a difference,
  // or nobody to ask). A sentence that counts has a form for one (its key with -one): "the one conclusion", never "the 1 conclusions".
  const says = [];
  const N = (key, n, values = {}) => T(n === 1 ? `${key}-one` : key, { count: n, ...values });
  const contradictions = pov.lines.filter((l) => l.part === 'contradiction');
  // (the conclusions HermiT vouches for: the contradiction itself is HermiT's first answer, never one of the list it gives when asked again)
  const conclusions = pov.lines.filter((l) => l.vouch.by === 'hermit' && l.part !== 'contradiction').length;
  // HermiT was heard on the world as it stands when it answered about the whole file: a list, or "inconsistent". A file it refused (outside OWL 2 DL) or
  // could not be reached for is not an answer, and an answer about the file without the axioms that only forbid says nothing of what those forbid: the
  // lines may each be vouched for, and nobody outside has said the world holds together. The seal is then amber, never green.
  const heard = asked;
  const without = () => (reading.aside?.rules ?? []).map((r) => view.rules.find((x) => x.RuleId === r)?.Label ?? r).join(', ');
  const whyNot = (r) => (r.violations?.length ? r.violations.join('; ') : r.reason);
  const again = () => (conclusions ? N('validator-say-aside', conclusions, { rules: without(), name }) : T('validator-say-aside-nothing', { rules: without(), name }));
  if (reading.failed) says.push({ tone: 'warn', about: 'hermit', text: T('validator-say-unavailable', { reason: reading.failed }) });
  else if (!reading.ran) {
    // (refused: the file is outside OWL 2 DL, which is the world's own doing and is said as that; anything else is HermiT not reached)
    says.push({ tone: 'warn', about: 'hermit', text: T(reading.refused ? 'validator-say-refused' : 'validator-say-unavailable', { reason: whyNot(reading) }) });
    if (aside) says.push({ tone: 'good', about: 'hermit', text: again() });
    else if (reading.aside && !reading.aside.ran) says.push({ tone: 'warn', about: 'hermit', text: T('validator-say-aside-refused', { rules: without(), reason: whyNot(reading.aside) }) });
  } else if (!reading.consistent) {
    // (the thing's own contradiction is red; one somewhere else in the world is a note: this thing's lines are still each vouched for)
    says.push({ tone: view.totals.IsConsistent === true ? 'bad' : contradictions.length ? 'clash' : 'note', about: 'hermit', text: T(view.totals.IsConsistent === true ? 'validator-say-inconsistent-only-hermit' : contradictions.length ? 'validator-say-inconsistent-here' : 'validator-say-inconsistent-elsewhere', { name }) });
    if (aside) says.push({ tone: 'good', about: 'hermit', text: again() });
  } else {
    if (view.totals.IsConsistent !== true) says.push({ tone: 'bad', about: 'hermit', text: T('validator-say-consistent-only-hermit') });
    says.push(counts.difference && all.some((l) => l.vouch.by === 'difference' && l.vouch.hermit !== null && l.vouch.engines !== false)
      ? { tone: 'bad', about: 'hermit', text: T('validator-say-hermit-differs', { name }) }
      : { tone: 'good', about: 'hermit', text: conclusions ? N('validator-say-hermit-agrees', conclusions, { name }) : T('validator-say-hermit-nothing', { name }) });
  }
  // (and how many there are in the whole world, so one page can say it of every thing: HermiT's facts the world does not hold, the links from a thing to
  // itself among them counted apart)
  const beyond = holds ? list.facts.filter((f) => !here.has(f.join('|'))) : [];
  const selfInWorld = beyond.filter((f) => f[0] === f[2]).length;
  counts.selfLinksInWorld = selfInWorld; counts.afterSelfLinksInWorld = selfInWorld ? beyond.length - selfInWorld : 0;
  if (counts.hermitOnly) says.push({ tone: 'note', about: 'self', text: `${N('validator-say-self', counts.hermitOnly, { name })} ${T('validator-say-self-world', { self: selfInWorld, after: beyond.length - selfInWorld })}` });
  if (compared.failed) says.push({ tone: 'warn', about: 'engines', text: T('validator-say-engines-unavailable', { reason: compared.failed }) });
  else {
    const who = compared.engines.map((e) => e.label).join(', ');
    const off = all.filter((l) => l.vouch.engines === false).length;
    if (off) says.push({ tone: 'bad', about: 'engines', text: T('validator-say-engines-differ', { engines: who, count: off, name }) });
    else {
      // What the engines agree on here is said in lines, the unit of the headline: a line the engines work out has a cell, a value somebody typed has none.
      // The whole world is claimed only when the whole world agreed: a cell that differs somewhere else is said, with how many.
      const elsewhere = compared.differingCount + compared.missingRowCount;
      const mine = pov.lines.length === 0 ? T('validator-say-engines-nothing', { engines: who, name })
        : cells === 0 ? T('validator-say-engines-none', { engines: who, name })
        : cells === pov.lines.length ? T('validator-say-engines-agree', { engines: who, name })
        : T('validator-say-engines-agree-some', { engines: who, name, cells, lines: pov.lines.length });
      const rest = elsewhere ? T('validator-say-engines-elsewhere', { count: elsewhere, all: compared.cells }) : T('validator-say-engines-whole', { all: compared.cells });
      const left = compared.skipped?.length ? ` ${T('validator-say-engines-skipped', { engines: compared.skipped.map((e) => e.label).join(', ') })}` : '';
      // (of a thing nothing is said about there is no "the same goes for": only a difference elsewhere is added)
      says.push({ tone: elsewhere ? 'note' : 'good', about: 'engines', text: `${mine}${pov.lines.length || elsewhere ? ` ${rest}` : ''}${left}` });
    }
  }
  if (counts.nobody) says.push({ tone: 'bad', about: 'nobody', text: N('validator-say-nobody', counts.nobody) });

  // What the seal says, decided here and only drawn by the page:
  //   empty: nothing is said about the thing, so nothing was checked (never a green seal over nothing);
  //   bad: a difference, or a line nobody else could be asked about;  clash: a contradiction the thing is part of;
  //   partial: every line is vouched for, by the engines alone, because HermiT gave no answer (unreachable, or it refused the file both times);
  //   good: every line is vouched for and HermiT was heard.
  const state = counts.lines === 0 ? 'empty'
    : counts.verified !== counts.lines || says.some((s) => s.tone === 'bad') ? 'bad'
    : contradictions.length ? 'clash'
    : !heard ? 'partial' : 'good';
  // (a contradiction is the headline, with no count: "12 of 12" beside a red seal read as a better score than the "9 of 9" before the mistake)
  const headline = state === 'empty' ? T('validator-headline-none', { name })
    : state === 'clash' ? T(contradictions.length === 1 ? 'validator-headline-clash' : 'validator-headline-clash-many', { name, count: contradictions.length })
    : counts.verified !== counts.lines ? T('validator-headline-short', { verified: counts.verified, lines: counts.lines, name })
    : state === 'partial' && list === null ? N('validator-headline-engines-only', counts.lines, { verified: counts.verified, lines: counts.lines, name })
    : N('validator-headline', counts.lines, { verified: counts.verified, lines: counts.lines, name });

  return {
    reasonerOnly, counts, says, state, headline,
    hermit: reading.failed ? { asked: false, reason: reading.failed } : { asked: true, ran: reading.ran, refused: reading.refused === true, reason: reading.reason ?? null, consistent: reading.ran ? reading.consistent : null,
      reasoner: reading.reasoner ?? reading.aside?.reasoner ?? null, aside: aside ? reading.aside.rules : null, facts: list ? list.facts.length : null, ms: reading.ms ?? null },
    engines: compared.failed ? { compared: false, reason: compared.failed } : { compared: true, engines: compared.engines, skipped: compared.skipped, cells: compared.cells, differing: compared.differingCount, missingRows: compared.missingRowCount, ms: compared.elapsedMs, at: compared.at ?? null },
  };
}

// ------------------------------------------------------------------ the two outsiders, asked once for the rows as they stand
// worldNow(req): the world's answer; owl, tablesEngine: the two askers; ws: the rows (their version is what an answer is for).
export function createValidator({ ws, owl, tablesEngine, worldNow, engineOf }) {
  // One reading of HermiT and one comparison of the engines, each for the rows at one version: kept while those rows stand, asked again the moment they
  // move (the engines keep their own answers the same way, tables-engine.mjs `answers`). An asking that failed is not kept.
  const kept = { reading: null, compared: null };
  const once = (slot, version, ask) => {
    const at = kept[slot];
    if (at && at.version === version) return at.promise;
    const started = Date.now();
    const promise = ask().then((answer) => ({ ...answer, ms: answer.ms ?? Date.now() - started }));
    kept[slot] = { version, promise };
    promise.catch(() => { if (kept[slot]?.promise === promise) kept[slot] = null; });
    return promise;
  };
  const failed = (e) => ({ failed: e.message });

  return {
    // The point of view of one thing (thing: its id; none: the server's first), and with `check` who vouches for each line.
    // fresh: the two outsiders are asked again even though the rows stand (the page's "Check again").
    async answer(req, { thing = null, check = false, fresh = false } = {}) {
      const engine = engineOf(req);
      for (let asked = 1; ; asked++) {
        const view = await worldNow(req);
        const id = thing ?? firstThing(view);
        if (id == null) throw new Error(fill(view.texts['validator-nobody-here'] ?? 'Nobody is in this world yet', {}));
        const pov = pointOfView(view, id, { questions: ws.rows('CompetencyQuestions') });
        const base = { ...pov, world: { label: view.world.Label, type: view.world.WorldType ?? null, consistent: view.totals.IsConsistent === true }, engine: view.engine, ms: view.ms,
          clock: view.clock, rowsAt: view.rowsAt, boot: view.boot, hash: view.hash, version: view.version, unsaved: view.unsaved };
        if (!check) return { ...base, audit: null };
        const version = view.rowsAt;
        if (fresh && asked === 1) { kept.reading = null; kept.compared = null; }
        // (a world whose clock runs works its values out anew at every look: the engines are held against each other at each check, so what a line
        // wears was compared within the moment, never when the rows last moved. HermiT reads no clock: its reading stands while the rows stand.)
        if (view.clock?.running === true) kept.compared = null;
        const [reading, compared] = await Promise.all([
          once('reading', version, () => owl.reading(engine)).catch(failed),
          once('compared', version, () => tablesEngine.compare(engine, { whole: true })).catch(failed),
        ]);
        // (the rows moved while the outsiders were asked: their answers are for rows that are gone, and all of it is asked again)
        if (ws.version !== version) { if (asked >= 6) throw new Error('The world changed six times while it was being checked: ask again in a moment'); continue; }
        const audit = vouch(view, pov, reading, compared);
        return { ...base, lines: pov.lines, blanks: pov.blanks, reasonerOnly: audit.reasonerOnly, audit: { headline: audit.headline, state: audit.state, counts: audit.counts, says: audit.says, hermit: audit.hermit, engines: audit.engines } };
      }
    },

    // The world's competency questions about one thing, answered by the world's tables, by HermiT and by the closed world (owl_reasoner.py ask).
    questions: (req, thing, engineId) => owl.ask(engineOf(req), engineId, { about: thing }),
  };
}
