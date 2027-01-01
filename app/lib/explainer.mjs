// The explainer page's data and its clicks, on whichever engine the request names.
// Reads go to the engine (computed values) or the workspace (stored values);
// writes go to the workspace. No rule lives here: a conclusion, card, alert,
// count, button state or next number is always a field some engine computed.
import { syncCandidates, stepByStepOf, withoutRuleApplications } from './candidates.mjs';
import { readerWithout } from './engines.mjs';

const snake = (name) => name.replace(/([a-z0-9])([A-Z])/g, '$1_$2').toLowerCase();
const snakeRow = (row) => Object.fromEntries(Object.entries(row).map(([k, v]) => [snake(k), v]));
const fill = (template, values) => template.replace(/\{(\w+)\}/g, (_, k) => {
  if (!(k in values)) throw new Error(`Page text ${JSON.stringify(template)} names {${k}} but no value was given`);
  return values[k];
});
const bySort = (a, b) => a.SortOrder - b.SortOrder;

const FACT_FIELDS = ['StatementId', 'Subject', 'Property', 'SubjectLabel', 'PropertyLabel', 'ObjectText', 'ObjectLabel', 'IsLiteral',
  'PropertyDatatype', 'IsInEffect', 'IsBuiltIn', 'Source', 'SortOrder'];
const EDGE_FIELDS = ['StatementId', 'SubjectNodeKey', 'ObjectNodeKey', 'SubjectLabel', 'PropertyLabel', 'ObjectText', 'IsLiteral', 'Property',
  'PropertyDatatype', 'ObjectNodeKind', 'ObjectValueNodeLabel', 'IsConclusion', 'IsInContradiction', 'Source', 'SortOrder', 'FirstFiredOrderKey'];
const THING_FIELDS = ['ThingId', 'Label', 'Kind', 'NodeKey', 'NodeKind', 'IsInGraph', 'CountOfChildren', 'CountOfGrandchildren', 'CountOfDescendants',
  'PortraitName', 'PortraitPage', 'PortraitImage', 'SortOrder'];
const CONCLUSION_FIELDS = ['FiringId', 'Rule', 'Target', 'TargetSubjectLabel', 'TargetPropertyLabel', 'TargetObjectText', 'TargetSubjectNodeKey',
  'TargetObjectNodeKey', 'CardText', 'OrderKey'];

export function createExplainer({ ws, definedSwitches = () => [] }) {
  const texts = () => Object.fromEntries(ws.rows('PageTexts').map((r) => [r.PageTextId, r.Text]));

  // The tools of one form of the rulebook (ontology or concept), in the panel's order. The
  // two forms are the same facts, so each has the same tools, made from its own rulebook.
  function tools(form) {
    const all = ws.rows('RulebookTools');
    const mine = all.filter((t) => t.Form === form);
    if (!mine.length) throw new Error(`The rulebook has no form ${JSON.stringify(form)}: its tools are listed for ${[...new Set(all.map((t) => t.Form))].join(' and ')}`);
    return mine.sort(bySort).map(snakeRow);
  }
  const text = (key) => {
    const row = ws.get('PageTexts', key);
    if (!row) throw new Error(`The rulebook has no page text "${key}"`);
    return row.Text;
  };

  // The current-record summary under the Donny buttons, from the listed facts in effect.
  function recordSummary(facts) {
    // The record's subject can leave the world like anybody (Leave world on a card, Everyone leaves the world): nothing is stated about him then,
    // and the summary says exactly that, in the same words as when he is here with nothing stated. Until 2026-12-13 this threw
    // ("Page text record-subject names "Donny", which is no thing's label"), so with Donny gone her page had nothing to show and the
    // conversation could not look at the world (describe_world reads this page): an assistant asked to build a world from nothing was
    // told of an error about Donny, and said so in its answer.
    const subject = ws.rows('Things').find((thing) => thing.Label === text('record-subject'));
    const kindOf = Object.fromEntries(ws.rows('Properties').map((p) => [p.PropertyId, p.PropertyKind]));
    const mine = subject ? facts.filter((f) => f.Subject === subject.ThingId && f.IsInEffect) : [];
    const isPerson = mine.some((f) => kindOf[f.Property] === 'type' && f.ObjectLabel === text('record-class'));
    const sentences = [isPerson ? text('record-person-yes') : text('record-person-no')];
    for (const p of ws.rows('Properties').filter((x) => x.RecordKind).sort((a, b) => a.RecordOrder - b.RecordOrder)) {
      const values = mine.filter((f) => f.Property === p.PropertyId).map((f) => f.ObjectText);
      sentences.push(values.length ? fill(text('record-value'), { kind: p.RecordKind, values: values.join(', ') }) : fill(text('record-none'), { kind: p.RecordKind }));
    }
    return sentences.join(' ');
  }

  async function page(engine) {
    const started = Date.now();
    const [graph] = await engine.read('Graphs', ['GraphId', 'CountOfStatedFacts', 'CountOfConclusions', 'CountOfViolations', 'IsConsistent', 'CountOfPendingConclusions', 'IsComplete', 'Rounds', 'ConclusionsMessage', 'HasFactsToAdd']);
    const scenarios = (await engine.read('Scenarios', ['ScenarioId', 'Label', 'ButtonGroup', 'IsPrimary', 'IsAvailable', 'SortOrder'])).sort(bySort);
    const things = (await engine.read('Things', THING_FIELDS)).sort(bySort);
    const facts = (await engine.read('Statements', FACT_FIELDS, { IsListed: true })).sort(bySort);
    const edges = (await engine.read('Statements', EDGE_FIELDS, { Holds: true }))
      .sort((a, b) => (a.IsConclusion - b.IsConclusion) || (a.IsConclusion ? a.FirstFiredOrderKey - b.FirstFiredOrderKey : a.SortOrder - b.SortOrder));
    const conclusions = (await engine.read('Firings', CONCLUSION_FIELDS, { IsChosen: true })).sort((a, b) => a.OrderKey - b.OrderKey);
    const alarms = (await engine.read('DisjointChecks', ['DisjointCheckId', 'AlarmText'], { ViolationUnit: 1 }))
      .sort((a, b) => a.DisjointCheckId.localeCompare(b.DisjointCheckId));
    const layouts = {};
    // Her page has five rules; a rule this rebuild added (Rules.IsAddition) is listed apart, so her list stays hers.
    const rules = [...ws.rows('Rules')].sort(bySort);
    for (const r of ws.rows('NodeLayouts')) (layouts[r.Layout] ||= {})[r.NodeKey] = [r.X, r.Y];
    // (whether this world is small enough to be reasoned step by step here: past that size it has no candidate rows, and this page says where
    // its conclusions are instead of showing none; candidates.mjs, stepByStepOf: past the size, or with a chain through a class that reads the clock)
    return {
      texts: texts(),
      size: stepByStepOf(ws),
      graph: snakeRow(graph),
      rules: rules.filter((r) => !r.IsAddition).map(snakeRow),
      addedRules: rules.filter((r) => r.IsAddition).map(snakeRow),
      scenarios: scenarios.map(snakeRow),
      properties: ws.rows('Properties').filter((p) => p.IsUserAddable).sort(bySort).map(snakeRow),
      things: things.map(snakeRow),
      facts: facts.map(snakeRow),
      edges: edges.map(snakeRow),
      // by_added_rule: the conclusion comes from a rule this rebuild added, so the page draws it as ours.
      conclusions: conclusions.map((c) => ({ ...snakeRow(c), by_added_rule: !!ws.need('Rules', c.Rule).IsAddition })),
      alarms: alarms.map(snakeRow),
      layouts,
      slots: [...ws.rows('LayoutSlots')].sort(bySort).map((r) => [r.X, r.Y]),
      names: [...new Set([...things.map((thing) => thing.Label), ...[...ws.rows('Portraits')].sort(bySort).map((p) => p.PortraitId)])],
      tools: tools('ontology'),
      record: recordSummary(facts),
      unsaved: ws.changes().total,
      version: ws.rulebookVersion(),
      pageMs: engine.tookMs(started),   // the engine's own time to compute these rows, not the time of a read it answered from memory
    };
  }

  // The numbers the next write needs, read once before anything changes. groups: each statement's
  // SubjectPropertyKey, whether its property keeps one current value, and IsInEffectWhenStated.
  async function nextNumbers(engine) {
    // (read from the rows without their rule applications and checks, where the engine computes a copy by its rows: none of these fields reads a round of reasoning)
    const reading = await readerWithout(engine, ws, withoutRuleApplications);
    const [g] = await reading.read('Graphs', ['NextActivationSeq', 'NextListedSortOrder', 'NextCandidateSortOrder']);
    const groups = new Map((await reading.read('Statements', ['StatementId', 'SubjectPropertyKey', 'PropertyHasOneCurrentValue', 'IsInEffectWhenStated'])).map((r) => [r.StatementId, r]));
    return { seq: g.NextActivationSeq, listed: g.NextListedSortOrder, candidate: g.NextCandidateSortOrder, groups };
  }
  const listedRow = (id) => {
    const row = ws.need('Statements', id);
    if (!row.IsListed) throw new Error(`${id} is not in the fact list`);
    return row;
  };
  // Switching a fact on puts it in effect: with the number it has when that does
  // (Statements.IsInEffectWhenStated), so a fact switched off and back on is the rows it was, and
  // the rulebook the version it was; else with a new activation number. A number given in this
  // write, for a property with one current value, ends that for the rest of its group; one given
  // to a statement the read before did not know (just added) ends it for every statement.
  const setFact = (id, on, next) => {
    listedRow(id);
    if (!on) return ws.patch('Statements', id, { IsStated: false });
    const known = next.groups.get(id);
    if (known?.IsInEffectWhenStated && ws.get('Statements', id).ActivationSeq > 0) return ws.patch('Statements', id, { IsStated: true });
    ws.patch('Statements', id, { IsStated: true, ActivationSeq: next.seq++ });
    if (!known) for (const [other, r] of next.groups) next.groups.set(other, { ...r, IsInEffectWhenStated: false });
    else if (known.PropertyHasOneCurrentValue) for (const [other, r] of next.groups) if (r.SubjectPropertyKey === known.SubjectPropertyKey) next.groups.set(other, { ...r, IsInEffectWhenStated: other === id });
  };

  const addToList = (id, next) => { if (!ws.need('Statements', id).IsListed) ws.patch('Statements', id, { IsListed: true, SortOrder: next.listed++ }); };

  async function switchFact(engine, id, on) { setFact(id, on, on ? await nextNumbers(engine) : null); }

  function switchRule(id, on) { ws.patch('Rules', id, { IsEnabled: !!on }); }

  async function removeFact(engine, id) {
    const row = listedRow(id);
    if (row.IsBuiltIn) throw new Error(`${id} is one of the page's teaching facts and cannot be removed`);
    ws.patch('Statements', id, { IsListed: false, IsStated: false, SortOrder: (await nextNumbers(engine)).candidate });
  }

  // A button: its fact baseline, then its explicit changes, then its rule settings.
  async function runScenario(engine, id) {
    const sc = ws.need('Scenarios', id);
    const next = await nextNumbers(engine);
    const listed = () => ws.rows('Statements').filter((r) => r.IsListed).sort(bySort);
    switch (sc.FactBaseline) {
      case 'keep': break;
      case 'built-in': for (const r of listed()) setFact(r.StatementId, !!r.IsBuiltIn, next); break;
      case 'built-in-detail': for (const r of listed()) setFact(r.StatementId, !!(r.IsBuiltIn && r.IsDetail), next); break;
      case 'all-off': for (const r of listed()) setFact(r.StatementId, false, next); break;
      case 'activate-all': for (const r of listed()) setFact(r.StatementId, true, next); break;
      case 'next': for (const r of await engine.read('Statements', ['StatementId'], { IsNextToAdd: true })) setFact(r.StatementId, true, next); break;
      default: throw new Error(`Scenario ${id} has an unknown fact baseline: ${sc.FactBaseline}`);
    }
    for (const c of ws.rows('ScenarioFactChanges').filter((x) => x.Scenario === id).sort(bySort)) {
      const exact = c.ObjectKey == null ? null : `${c.Subject}|${c.Property}|${c.ObjectKey}`;
      if (exact && c.AddsToList) addToList(exact, next);
      const matched = listed().filter((r) => r.Subject === c.Subject && r.Property === c.Property && (!exact || r.StatementId === exact));
      for (const r of matched) setFact(r.StatementId, c.Action === 'on', next);
    }
    for (const r of ws.rows('ScenarioRuleSettings').filter((x) => x.Scenario === id)) ws.patch('Rules', r.Rule, { IsEnabled: r.IsEnabled });
    // The picks of a template (ButtonGroup reset): every relationship (its Properties row: out of the ontology or in; the facts are kept),
    // every rule and every defined class (a switch field of the Graphs row) is on or off by the template's PicksDefault, and each ScenarioPicks
    // row of it says otherwise. A pick added later (a property an AI made) follows the default with nobody editing the template. A template
    // with no PicksDefault leaves the picks as they are.
    if (sc.PicksDefault === true || sc.PicksDefault === false) {
      const world = ws.rows('Graphs')[0], mine = ws.rows('ScenarioPicks').filter((x) => x.Scenario === id);
      const said = (kind, pick) => { const r = mine.find((x) => x.PickKind === kind && x.Pick === pick); return r ? !!r.IsOn : sc.PicksDefault; };
      for (const r of mine) {
        const known = r.PickKind === 'relationship' ? ws.get('Properties', r.Pick) : r.PickKind === 'rule' ? ws.get('Rules', r.Pick) : r.PickKind === 'defined' ? (r.Pick in world) : null;
        if (!known) throw new Error(`ScenarioPicks ${r.ScenarioPickId} names a ${r.PickKind} ${r.Pick}, which the rulebook does not have`);
      }
      for (const row of ws.rows('Properties')) ws.patch('Properties', row.PropertyId, { IsOutOfOntology: !said('relationship', row.PropertyId) });
      for (const row of ws.rows('Rules')) ws.patch('Rules', row.RuleId, { IsEnabled: said('rule', row.RuleId) });
      for (const field of definedSwitches()) ws.patch('Graphs', world.GraphId, { [field]: said('defined', field) });
    }
    // Who leaves the world: everybody, or the ones the template names.
    const leaving = sc.EveryoneLeaves ? ws.rows('Things').filter((t) => t.Kind === 'individual').map((t) => t.ThingId)
      : ws.rows('ScenarioDepartures').filter((x) => x.Scenario === id && ws.get('Things', x.Thing)).map((x) => x.Thing);
    if (leaving.length) { removeThings(leaving); syncCandidates(ws, (await nextNumbers(engine)).candidate); }
    return { note: sc.Note || '', layout: sc.Layout, clearsSelection: !!sc.ClearsSelection, clearsFormMessage: !!sc.ClearsFormMessage };
  }

  // Individuals leave the world: with them go the rows that name them elsewhere (a competency question about them, a link of
  // theirs to another vocabulary), as the ontology editor's delete of the row does. The caller then runs syncCandidates, which
  // takes their facts and candidate rows. Returns how many rows it removed.
  function removeThings(ids) {
    let removed = 0;
    for (const id of ids) {
      const thing = ws.need('Things', id);
      if (thing.Kind !== 'individual') throw new Error(`${id} is a ${thing.Kind}, not an individual who can leave the world`);
      for (const [name, t] of Object.entries(ws.tables)) {
        if (['Statements', 'Firings', 'DisjointChecks'].includes(name)) continue;     // candidate rows follow the cast
        for (const f of t.fields.filter((x) => x.relatedTo === 'Things')) {
          for (const user of ws.rows(name).filter((r) => r[f.name] === id)) { ws.remove(name, user[t.key]); removed++; }
        }
      }
      ws.remove('Things', id); removed++;
    }
    return removed;
  }

  // A class of the world's own, taken away (the class editor's Remove, 2027-01-01) with what was said with it, as a kind of fact goes with its facts: who is stated to be one (they stay in the
  // world), what it is never together with, and the class a kind of fact runs from or to. A class that was a kind of it is a kind of what it was a kind of. Its own definition goes with it;
  // one that another definition or a chain reads is refused, by the names of what reads it. class-removed.test.mjs
  function removeClass(id) {
    const cls = ws.need('Things', id), names = (list) => String(list ?? '').split(',').map((x) => x.trim()).filter(Boolean);
    const READ = ['IntersectionOf', 'UnionOf', 'NotIn', 'OnClass', 'SomeValuesFrom', 'AllValuesFrom'];
    const readers = [...ws.rows('ClassDefinitions').filter((d) => d.ClassDefinitionId !== id && READ.some((f) => names(d[f]).includes(id))).map((d) => d.Label),
      ...ws.rows('PropertyAxioms').filter((a) => a.From === id || a.Through === id).map((a) => ws.need('Properties', a.Property).Label)];
    if (readers.length) throw new Error(`${cls.Label} cannot be removed while the world works something out from it: ${[...new Set(readers)].join(', ')}. Change that first`);
    for (const r of ws.rows('Statements').filter((x) => x.ObjectThing === id && x.IsStated)) ws.patch('Statements', r.StatementId, { IsStated: false });
    for (const t of ws.rows('Things').filter((x) => x.Kind === 'class' && x.ThingId !== id)) {
      if (t.SubClassOf === id) ws.patch('Things', t.ThingId, { SubClassOf: cls.SubClassOf ?? null });
      if (names(t.DisjointWith).includes(id)) ws.patch('Things', t.ThingId, { DisjointWith: names(t.DisjointWith).filter((x) => x !== id).join(', ') || null });
    }
    for (const p of ws.rows('Properties')) for (const f of ['DomainClass', 'RangeClass']) if (p[f] === id) ws.patch('Properties', p.PropertyId, { [f]: null });
    for (const [name, field] of [['VocabularyLinks', 'Thing'], ['CompetencyQuestions', 'Subject'], ['CompetencyQuestions', 'Object'], ['ClassDefinitions', 'ClassDefinitionId']]) {
      if (ws.tables[name]) for (const r of ws.rows(name).filter((x) => x[field] === id)) ws.remove(name, r[ws.table(name).key]);
    }
    ws.remove('Things', id);
  }

  function integerValue(value) {   // the original page's own input check, unchanged
    if (!/^[+-]?\d+$/.test(value)) return null;
    const negative = value.charAt(0) === '-';
    const digits = value.replace(/^[+-]/, '').replace(/^0+(?=\d)/, '');
    return (negative && digits !== '0' ? '-' : '') + digits;
  }

  // A thing by the name a reader typed; a new name becomes a new individual,
  // with a portrait when the name is one a portrait answers to.
  // (an id begins with a letter, as every form of the world needs: a name that begins with a digit, "104 Main St", is given `lead` in front of it)
  function thingNamed(label, lead = 'Thing') {
    const found = ws.rows('Things').find((thing) => thing.Label === label);
    if (found) return { thing: found, created: false };
    const letters = label.replace(/[^A-Za-z0-9]+/g, ''), base = !letters ? 'Thing' : /^[A-Za-z]/.test(letters) ? letters : `${lead}${letters}`;
    let id = base;
    for (let n = 2; ws.get('Things', id); n++) id = `${base}-${n}`;
    const alias = ws.get('PortraitAliases', label.toLowerCase().split(/\s+/).filter(Boolean).join(' '));
    const things = ws.rows('Things');
    const thing = ws.insert('Things', { ThingId: id, Label: label, Kind: 'individual', SortOrder: (things[things.length - 1]?.SortOrder ?? 0) + 1, Portrait: alias ? alias.Portrait : null });
    return { thing, created: true };
  }

  // The classes there are, and one of them by what a reader typed: its name or its id, whatever the case.
  const classes = () => ws.rows('Things').filter((thing) => thing.Kind === 'class');
  function classSaid(text) {
    const k = String(text ?? '').trim().toLowerCase();
    return classes().find((c) => String(c.Label).toLowerCase() === k || String(c.ThingId).toLowerCase() === k) ?? null;
  }
  // A class and every class it is a kind of, in the world's ontology (Things.IsOutOfOntology): a class out of it has nobody in it.
  function bringIn(cls) {
    for (let c = cls, steps = 0; c && steps < 100; c = c.SubClassOf ? ws.get('Things', c.SubClassOf) : null, steps++) if (c.IsOutOfOntology === true) ws.patch('Things', c.ThingId, { IsOutOfOntology: false });
  }
  const notAClass = (text) => new Error(`"${text}" is not a class of this world. The classes are: ${classes().map((c) => c.Label).join(', ')}`);

  // A class a reader adds: a row like the ones a world file brings (worldfile.mjs: Kind class, carried with the world, and so written into its
  // file again), a kind of another class (SubClassOf, which the Subclass rule reads). Somebody is stated to be one like any other class.
  // A class that is not said to be a kind of anything is a kind of the class the rulebook names for that (__meta__ new-class-kind-of:
  // Person. Owner, 2026-12-19: "If the isA thing is not a building, then it is a person"): the street draws a person, a school and a
  // building, each once it is concluded, so a Mechanic is somebody in a house because a Mechanic is a kind of Person, and a Library is a
  // building because it was said to be a kind of Building. A name that is taken, by a class or by somebody in the world, is refused.
  function classNamed(label, { subClassOf = null } = {}) {
    const name = String(label ?? '').trim();
    if (!name) throw new Error('A class needs a name');
    const id = name.replace(/[^A-Za-z0-9]+/g, '');
    if (!/^[A-Za-z]/.test(id)) throw new Error(`"${name}" cannot name a class: a class's name starts with a letter`);
    if (classSaid(name) || classSaid(id)) throw new Error(`${(classSaid(name) || classSaid(id)).Label} is already a class of this world`);
    const taken = ws.rows('Things').find((thing) => thing.Label === name || thing.ThingId === id);
    if (taken) throw new Error(`${taken.Label} is somebody or something in the world; a class cannot take the name`);
    // (where the world HAS that class: a world of a type with no Person, a pizzeria or one started from scratch, gets a class that is a kind of nothing)
    const usual = ws.get('__meta__', 'new-class-kind-of')?.StringValue ?? null;
    // (and where it is the platform's: a Person somebody made in a world started from scratch is a class like the others there, and the Building made after it, for what
    // somebody works at, is no kind of it. Until 2027-01-01 it was, and Bingham Financial was concluded to be a Person: kind-of-fact-op.test.mjs)
    const person = usual == null ? null : classSaid(usual);
    const said = subClassOf != null && String(subClassOf).trim() !== '' ? subClassOf : person && person.IsCarried !== true ? usual : null;
    let broader = null;
    if (said != null) {
      broader = classSaid(said);
      if (!broader) throw notAClass(said);
    }
    const order = Math.max(0, ...ws.rows('Things').map((thing) => Number(thing.SortOrder) || 0)) + 1;
    if (broader) bringIn(broader);                       // (a Mechanic is a kind of Person: a world with no Person gets it back)
    return ws.insert('Things', { ThingId: id, Label: name, Kind: 'class', SortOrder: order, Portrait: null, SubClassOf: broader ? broader.ThingId : null, IsCarried: true });
  }

  // The class somebody is said to be, when the world has none by that name: a new one. Something in the world by that name, with nothing said of it or to it,
  // was added to be what somebody is (an "accountant" put beside Jo): it leaves as a thing and is the class, spelled as it was. One of whom something is said
  // stays who it is, and the change is refused.
  function classOfName(text, subjectId = null) {
    const k = String(text ?? '').trim().toLowerCase();
    const thing = ws.rows('Things').find((t) => t.Kind === 'individual' && String(t.Label).toLowerCase() === k);
    if (!thing) return classNamed(text);
    if (thing.ThingId === subjectId) throw new Error(`${thing.Label} cannot be what ${thing.Label} is: say a kind of thing`);
    const said = ws.rows('Statements').filter((r) => r.IsStated === true && (r.Subject === thing.ThingId || r.ObjectThing === thing.ThingId)).length;
    if (said || String(thing.ClosedProperties ?? '').trim()) throw new Error(`${thing.Label} is somebody or something in this world, with facts of its own, so it cannot be what somebody is: take those facts back first, or use another name`);
    removeThings([thing.ThingId]);
    return classNamed(thing.Label);
  }

  // A class there is, changed: what it is a kind of (SubClassOf: another class, or none), and its name in words. Owner, 2026-12-19, three
  // times in one evening: "I want to make Library a subclass of Building ... Why can't we do this?" (the conversation could only add a class).
  // A kind of itself, by any number of steps, is refused; so is a parent that is no class. The platform's own classes (the rows no world
  // brought) keep the place the build gives them: a world is laid with the build's rows for them, so a change here would be gone at the next
  // opening, and it is refused in words in place of that.
  function changeClass(said, { subClassOf, label, disjointWith } = {}) {
    const cls = classSaid(said);
    if (!cls) throw notAClass(said);
    const changes = {};
    if (subClassOf !== undefined) {
      const none = subClassOf === null || String(subClassOf).trim() === '';
      const broader = none ? null : classSaid(subClassOf);
      if (!none && !broader) throw notAClass(subClassOf);
      if (cls.IsCarried !== true) throw new Error(`${cls.Label} is one of the platform's own classes: what it is a kind of is the build's to say, and is the same in every world`);
      for (let up = broader, steps = 0; up; up = up.SubClassOf ? ws.get('Things', up.SubClassOf) : null) {
        if (up.ThingId === cls.ThingId) throw new Error(`${broader.Label} is already a kind of ${cls.Label}: ${cls.Label} cannot be a kind of it too`);
        if (++steps > 100) throw new Error(`The classes above ${broader.Label} go round in a circle`);
      }
      changes.SubClassOf = broader ? broader.ThingId : null;
    }
    if (label !== undefined) {
      const name = String(label ?? '').trim();
      if (!name) throw new Error('A class needs a name');
      const taken = ws.rows('Things').find((thing) => thing.Label === name && thing.ThingId !== cls.ThingId);
      if (taken) throw new Error(`${name} is taken: ${taken.Kind === 'class' ? 'another class' : 'somebody or something in the world'} has that name`);
      changes.Label = name;
    }
    // The classes it shares no member with (Things.DisjointWith): the whole list, each by its name or id; none clears it.
    if (disjointWith !== undefined) {
      if (cls.IsCarried !== true) throw new Error(`${cls.Label} is one of the platform's own classes: what it is never together with is the build's to say. Say it of the other class: it holds both ways`);
      const named = disjointWith === null ? [] : Array.isArray(disjointWith) ? disjointWith : String(disjointWith).split(',').filter((x) => x.trim());
      const others = [...new Set(named.map((x) => { const other = classSaid(x); if (!other) throw notAClass(x); return other.ThingId; }))];
      if (others.includes(cls.ThingId)) throw new Error(`${cls.Label} cannot be never together with itself: it would be a class nobody can be of`);
      changes.DisjointWith = others.length ? others.join(', ') : null;
      if (others.length) switchRule(ws.need('FiringKinds', 'disjoint').Rule, true);
    }
    if (!Object.keys(changes).length) throw new Error(`Say what to change of ${cls.Label}: what it is a kind of, its name, or what it is never together with`);
    const row = ws.patch('Things', cls.ThingId, changes);
    // (a class made a kind of one the world does not hold, the platform's Building in the Family Fair, brings it in, and what it is a kind of: as a
    // class added as a kind of one does (classNamed). Owner, 2026-12-22: "make all of the rides subclass of building. Then the rides will just show up
    // as generic buildings on the street")
    if (changes.SubClassOf) bringIn(ws.get('Things', changes.SubClassOf));
    return row;
  }

  // A fact stated by its keys (a subject, a property, and a thing or a value): what the rulebook
  // has no row for yet gets its rows, the fact joins the list and is switched on. next is
  // nextNumbers(), read before anything changed; it is moved on, so several facts can follow.
  // What somebody is, is a class, and a link is to somebody or something in the world: a fact that names anything else is refused here, whoever
  // asks for it, because the world's tables cannot be written from one (owner, 2026-12-19: "Mr. Carter is a Mechanic", Mechanic no class).
  function stateFact(next, subjectId, prop, objectId, value) {
    const about = ws.need('Things', subjectId);
    if (about.Kind !== 'individual') throw new Error(`${about.Label} is a ${about.Kind}, not somebody or something in the world: a fact is stated of an individual`);
    // A derived value is computed by its formula (Properties.ValueFormula): nobody states one.
    if (prop.ValueFormula != null && String(prop.ValueFormula).trim() !== '') throw new Error(`"${prop.Label}" is worked out by its formula (${prop.ValueFormula}): it is never stated`);
    if (objectId != null) {
      const object = ws.need('Things', objectId);
      if (prop.PropertyKind === 'type' && object.Kind !== 'class') throw notAClass(object.Label);
      if (prop.PropertyKind !== 'type' && object.Kind !== 'individual') throw new Error(`${object.Label} is a ${object.Kind}, not somebody or something in the world: "${prop.Label}" links two individuals`);
      // Saying that somebody IS one brings the class into the world's ontology, as pulling a kind of fact brings its property in.
      if (prop.PropertyKind === 'type') bringIn(object);
    }
    const id = `${subjectId}|${prop.PropertyId}|${objectId ?? value}`;
    let candidates = null;
    if (!ws.get('Statements', id)) {
      // No row for this fact yet: a new name, a new literal value, or a link the structural candidates do not cover.
      const first = syncCandidates(ws, next.candidate);          // a new thing's structural candidates
      next.candidate = first.nextSortOrder;
      candidates = { added: first.added, removed: first.removed };
      if (!ws.get('Statements', id)) {
        ws.insert('Statements', { StatementId: id, Graph: ws.rows('Graphs')[0].GraphId, Subject: subjectId, Property: prop.PropertyId,
          ObjectThing: objectId ?? null, ObjectValue: objectId == null ? value : null, IsListed: false, IsBuiltIn: false, IsDetail: false,
          IsStated: false, ActivationSeq: 0, SortOrder: next.candidate++ });
        // (listed before the rows are made level: a fact that a stated fact rules out, a house as somebody's ancestor, is a row only while somebody says it)
        addToList(id, next);
        const more = syncCandidates(ws, next.candidate);          // and the ways a rule can read this fact
        next.candidate = more.nextSortOrder;
        candidates = { added: candidates.added + more.added + 1, removed: candidates.removed + more.removed };
      }
    }
    addToList(id, next);
    setFact(id, true, next);
    return { id, candidates };
  }

  // The Add fact form. Any name and any value: what the rulebook has no row for yet gets its rows.
  // `anyProperty`: the conversation (app/lib/discuss.mjs) states facts with every property the ontology has, not only the ones
  // her form offers.
  async function addFact(engine, { subject, property, object }, { anyProperty = false } = {}) {
    const s = String(subject ?? '').trim(), o0 = String(object ?? '').trim();
    const prop = ws.get('Properties', property);
    if (!prop || (!prop.IsUserAddable && !anyProperty)) throw new Error(`Not a property the form offers: ${property}`);
    const literal = prop.PropertyKind === 'datatype';
    if (!s || !o0 || (s === o0 && !literal)) return { added: false, message: null };
    let o = o0;
    if (prop.Datatype === 'xsd:integer') {
      o = integerValue(o0);
      if (o === null) return { added: false, message: fill(text('integer-error'), { field: prop.InputName }) };
    }
    // What somebody is, is one of the classes there are (by name or id): a name that is none is refused before anybody is made.
    const cls = prop.PropertyKind === 'type' ? classSaid(o) : null;
    if (prop.PropertyKind === 'type' && !cls) throw notAClass(o);
    const next = await nextNumbers(engine);
    const subj = thingNamed(s);
    const obj = literal ? null : (cls ? { thing: cls } : thingNamed(o));
    const { candidates } = stateFact(next, subj.thing.ThingId, prop, literal ? null : obj.thing.ThingId, literal ? o : null);
    const message = prop.CurrentValueWording ? fill(text('form-replaced'), { subject: s, kind: prop.CurrentValueWording, value: o }) : '';
    return { added: true, message, candidates };
  }

  // An individual with no facts yet, by the name a reader gave it (the same one the Add fact form makes, with its candidates).
  async function addThing(engine, label) {
    const name = String(label ?? '').trim();
    if (!name) throw new Error('An individual needs a name');
    const next = await nextNumbers(engine);
    const { thing, created } = thingNamed(name);
    if (created) syncCandidates(ws, next.candidate);
    return { id: thing.ThingId, created };
  }

  return { page, tools, switchFact, switchRule, removeFact, removeThings, removeClass, runScenario, addFact, addThing, thingNamed, classNamed, classOfName, changeClass, classSaid, bringIn, stateFact, nextNumbers, text };
}
