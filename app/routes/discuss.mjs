// The conversation (the Discuss stop): a language model that changes the world with the operations the pages use.
import { createDiscuss, askModel } from '../lib/discuss.mjs';
import { AS_WORLD, WORLD } from '../core/env.mjs';
import { ws, edits, explainer, engineOf } from '../core/rows.mjs';
import { route, write, worldNow } from '../core/state.mjs';
import { changeWorld, railOf, termsNow } from './world.mjs';
import { editStep } from './admin.mjs';

// ------------------------------------------------------------------ the conversation
// The world's settings: each number a class the world works out reads (ClassDefinitions.MinCountFrom names the field of the world row), with what
// the class means, which says what the number is for.
const worldSettings = () => ws.rows('ClassDefinitions').filter((d) => d.MinCountFrom).map((d) => ({ field: String(d.MinCountFrom).split('.').pop(), says: `${d.Label}: ${d.Meaning ?? ''}`.trim() }));
// The conversation (the Discuss stop): a language model that changes the world with the operations below, which are the ones the
// pages use. Each is one write, so each is one change that can be undone and saved.
const kept = write;
// Whether the world can be computed with what was changed: its tables (what every page asks) and the stored rulebook's own engine.
const computes = async (req) => { await worldNow(req); await explainer.page(engineOf(req)); };
// An editor (a copy of the site) has no key of its own: it asks the model through the site that started it, which knows it by its token
// (routes/front.mjs, POST /api/copies/model) and asks with the site's own key.
async function throughTheSite(tools, messages) {
  const res = await fetch(`${WORLD.front}/api/copies/model`, { method: 'POST', headers: { 'content-type': 'application/json', 'X-World-Token': WORLD.token }, body: JSON.stringify({ tools, messages }) });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body.error || `The site at ${WORLD.front} answered ${res.status} when asked for the language model`);
  return body;
}
const discuss = createDiscuss({
  ask: AS_WORLD ? throughTheSite : askModel,
  actionsFor: (req) => {
    const engine = engineOf(req);
    const sentence = (f) => `${f.subject_label} ${f.property_label} ${f.object_text}`;
    // Every change the conversation makes is computed before it is kept: the world's tables (what every page asks) and the stored rulebook's own
    // engine. One the world cannot be computed with is refused, with the platform's own words for why, and undone (write restores the rows).
    // It is computed ONCE for all the changes made since the last look (settle, below; owner, 2026-12-31: every change waited for the whole world, and a
    // dozen of them was minutes), and only when that fails is each change made again by itself, to find the one the world cannot be computed with.
    const pending = [];
    // (a change that changed no row, a rule switched on that was on, is no edit: there is nothing of it to take back)
    const lastEdit = async () => (await edits.state(ws.baseline)).undo?.number ?? null;
    const write = async (fn) => { const was = await lastEdit(), said = await kept(fn); pending.push({ fn, recorded: (await lastEdit()) !== was }); return said; };
    const rowsOf = (table) => { const t = ws.table(table); return (table === 'Statements' ? ws.rows(table).filter((r) => r.IsStated) : ws.rows(table)).map((r) => Object.fromEntries(t.stored.filter((f) => r[f] !== null && r[f] !== undefined && r[f] !== '').map((f) => [f, r[f]]))); };
    const rail = (op, words) => write(async () => { await changeWorld(req, [op]); return words(); });
    return {
      // The world computed with every change since the last time. When it cannot be: the changes are taken back (Undo's own step, newest first) and made
      // again one at a time, each computed before it is kept as a page's change is, and the ones refused are answered with the platform's words.
      async settle() {
        const made = pending.splice(0);
        if (!made.length) return [];
        try { await computes(req); return []; } catch { /* which change it was is found below */ }
        for (const change of made) if (change.recorded) await editStep('undo');
        const refused = [];
        for (const [index, { fn }] of made.entries()) {
          try { await kept(async () => { const said = await fn(); await computes(req); return said; }); } catch (e) { refused.push({ index, message: e.message }); }
        }
        return refused;
      },
      // What the world's views can draw, and the one the reader is in front of (the page says which with each message: `view`); owner, 2027-01-01: "The
      // discuss tab needs to be able to see all of the predicates that the current visualizer supports, so that it can build, change/update the current
      // ontology". The same answer the popup of terms is drawn from (GET /api/world/terms).
      async viewTerms() {
        const { views, here } = await termsNow({ view: req.body?.view ?? null });
        return JSON.stringify({ reader_is_in_front_of: here, views: views.filter((v) => v.terms.length).sort((a, b) => (b.id === here) - (a.id === here)).map((v) => ({ view: v.id, name: v.label,
          terms: v.terms.filter((t) => t.state !== 'undefined').map((t) => ({ id: t.id, name: t.label, is: { class: 'a kind of thing', defined: 'a class the world works out', link: 'a link', value: 'a value' }[t.kind],
            ...(t.of ? { said_of: t.of } : {}), ...(t.to ? { to: t.to } : {}), ...(t.workedOut ? { worked_out_by_the_world: true } : {}), ...(t.about ? { says: t.about } : {}), in_this_world: t.state })) })) });
      },
      bringTerms: ({ terms }) => write(async () => {
        const { brought } = await changeWorld(req, [{ op: 'bring', terms }]);
        return `In this world now: ${brought.terms.join(', ')}${brought.added > brought.terms.length ? ` (${brought.added} terms added, with what they need)` : ''}`;
      }),
      // One of the ontology's own tables: what it is, its fields with what each means (the rulebook's own descriptions), and its rows.
      readTable: ({ table }) => { const name = railOf(table), t = ws.table(name); return JSON.stringify({ table: name, says: t.description, key: t.key,
        fields: t.fields.filter((f) => f.stored).map((f) => ({ name: f.name, holds: f.relatedTo ? `the ${ws.table(f.relatedTo).key} of a row of ${f.relatedTo}` : f.datatype, says: f.description })), rows: rowsOf(name) }); },
      addRow: ({ table, values }) => rail({ op: 'add', table, values }, () => `Added a row to ${railOf(table)}: ${JSON.stringify(values)}`),
      changeRow: ({ table, key, values }) => rail({ op: 'change', table, key, values }, () => `Changed ${key} of ${railOf(table)}: ${JSON.stringify(values)}`),
      removeRow: ({ table, key }) => rail({ op: 'remove', table, key }, () => `Removed ${key} from ${railOf(table)}`),
      // The world as it is now: who is in it and what each is, what is stated, what the rules conclude and what clashes (as the world's tables
      // answer them: worldNow, what every page asks), the rules, the kinds of fact, and the settings a class reads.
      async describe() {
        const page = await explainer.page(engine), t = await worldNow(req);
        return JSON.stringify({
          individuals: t.individuals.map((i) => ({ id: i.id, name: i.label, classes: [...new Set(t.isA.filter((m) => m.individual === i.id).map((m) => m.class))] })),
          classes: t.classes.map((c) => ({ id: c.id, name: c.label, ...(c.subClassOf ? { kind_of: c.subClassOf } : {}), ...(c.in === false ? { left_out_of_this_world: true } : {}) })),
          stated_facts: page.facts.filter((f) => f.is_in_effect).map((f) => ({ id: f.statement_id, sentence: sentence(f) })),
          rules: [...page.rules, ...page.addedRules].map((r) => ({ id: r.rule_id, name: r.label, on: r.is_enabled, says: r.explanation })),
          concluded: [...t.links.filter((l) => l.concluded && !l.stated).map((l) => `${l.subject}|${l.property}|${l.object}`), ...t.isA.filter((m) => m.concluded && !m.stated).map((m) => `${m.individual}|isA|${m.class}`)],
          contradictions: t.checks.map((c) => `${c.kind}: ${c.subject} ${c.terms}${c.object == null ? '' : ` ${c.object}`}`),
          properties: ws.rows('Properties').map((p) => ({ id: p.PropertyId, label: p.Label, holds: p.PropertyKind === 'datatype' ? 'a value' : 'a link to another individual', ...(p.ValueFormula ? { worked_out_by: p.ValueFormula } : {}) })),
          derived_values: t.values.filter((v) => v.derived).map((v) => ({ individual: v.individual, property: v.property, value: v.value })),
          clock: t.clock ? { now: t.clock.now, running: t.clock.running, speed: t.clock.speed } : null,
          settings: worldSettings().map((x) => ({ name: x.field, says: x.says, value: t.world[x.field] })),
        });
      },
      stateFact: ({ subject, property, object }) => write(async () => {
        const named = (x) => ws.get('Things', x)?.Label ?? x;      // an id from describe_world is as good as a name
        // What somebody is, is a class there is: a name that is none is refused, with how the conversation adds one.
        if (ws.get('Properties', property)?.PropertyKind === 'type' && !explainer.classSaid(object)) {
          throw new Error(`"${object}" is not a class of this world (the classes are: ${ws.rows('Things').filter((x) => x.Kind === 'class').map((x) => x.Label).join(', ')}). Nothing was stated. To make it a class, call add_class first, then state the fact again.`);
        }
        const r = await explainer.addFact(engine, { subject: named(subject), property, object: ws.get('Properties', property)?.PropertyKind === 'datatype' ? object : named(object) }, { anyProperty: true });
        return r.added ? `Stated: ${subject} ${ws.get('Properties', property).Label} ${object}${r.message ? ` (${r.message})` : ''}` : (r.message || 'Nothing was stated: a fact needs a subject, a property and an object, and a thing cannot be linked to itself');
      }),
      unstateFact: ({ statement_id }) => write(async () => { await explainer.switchFact(engine, statement_id, false); return `Switched off: ${statement_id}`; }),
      switchRule: ({ rule, on }) => write(async () => { explainer.switchRule(rule, on); return `The ${rule} rule is ${on ? 'on' : 'off'}`; }),
      // What the world includes: a class (a kind of thing) or a property (a kind of fact), the pages' own change (changeWorld, op uses).
      includes: ({ class: cls, property, on }) => write(async () => {
        await changeWorld(req, [{ op: 'uses', ...(cls != null ? { class: cls } : { property }), on: on === true }]);
        const label = cls != null ? explainer.classSaid(cls).Label : ws.need('Properties', String(property)).Label;
        return `${label} is ${on === true ? 'part of this world now' : 'left out of this world now: its facts are kept, and none holds'}`;
      }),
      addPerson: ({ name }) => write(async () => { const r = await explainer.addThing(engine, name); return r.created ? `Added ${name}` : `${name} is already in the world`; }),
      // A class the world did not have, optionally a kind of another class: the pages' own change (changeWorld, op class).
      addClass: ({ name, kind_of }) => write(async () => {
        const was = explainer.classSaid(name);
        // (a class there is already, with a kind named: that is the change the reader asked for, not a second class)
        await changeWorld(req, [was && kind_of != null ? { op: 'class', class: was.ThingId, subClassOf: kind_of } : { op: 'class', label: name, subClassOf: kind_of }]);
        const made = explainer.classSaid(name), isA = ws.rows('Properties').find((p) => p.PropertyKind === 'type');
        const kind = made.SubClassOf ? ` a kind of ${ws.need('Things', made.SubClassOf).Label}` : ' a kind of nothing';
        return was ? `${made.Label} is${kind} now` : `Added the class ${made.Label},${kind}: say somebody is one with state_fact, property ${isA.PropertyId}, object ${made.Label}`;
      }),
      // A class there is, changed: what it is a kind of (none: a kind of nothing), or its name in words.
      changeClass: ({ class: cls, kind_of, label }) => write(async () => {
        await changeWorld(req, [{ op: 'class', class: cls, ...(kind_of !== undefined ? { subClassOf: /^(none|nothing)$/i.test(String(kind_of).trim()) ? null : kind_of } : {}), ...(label !== undefined ? { newLabel: label } : {}) }]);
        const now = explainer.classSaid(label ?? cls);
        return `${now.Label} is ${now.SubClassOf ? `a kind of ${ws.need('Things', now.SubClassOf).Label}` : 'a kind of nothing'} now`;
      }),
      // A kind of fact, said of any class or of none (owner, 2026-12-19: "Remove this limit": applies_to took only person or school): a row of Properties
      // like any other, written by the rails, so the world is computed with it before it is kept.
      addProperty: ({ label, type, applies_to, range, symmetric, transitive }) => write(async () => {
        const id = String(label).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean).map((w, i) => (i ? w[0].toUpperCase() + w.slice(1) : w)).join('');
        if (!id || !/^[a-z]/.test(id)) throw new Error('A property needs a name that starts with a letter');
        if (ws.get('Properties', id)) throw new Error(`There already is a property ${id}: change it with change_row on Properties`);
        if ((symmetric || transitive) && type !== 'link') throw new Error('Only a link between individuals can be symmetric or transitive');
        const domain = applies_to ? explainer.classSaid(applies_to === 'person' ? 'Person' : applies_to === 'school' ? 'School' : applies_to) : null;
        if (applies_to && !domain) throw new Error(`"${applies_to}" is not a class of this world: add it first, or leave applies_to out`);
        const ended = range ? explainer.classSaid(range) : null;
        if (range && !ended) throw new Error(`"${range}" is not a class of this world`);
        const datatype = { text: 'xsd:string', number: 'xsd:integer', 'yes/no': 'xsd:boolean' }[type];
        await changeWorld(req, [{ op: 'add', table: 'Properties', values: { PropertyId: id, Label: label, PropertyKind: type === 'link' ? 'object' : 'datatype', Datatype: type === 'link' ? null : datatype,
          IsUserAddable: true, HasOneCurrentValue: type !== 'link', IsSymmetric: symmetric === true, IsTransitive: transitive === true, IsOutOfOntology: false, IsCarried: false,
          DomainClass: domain ? domain.ThingId : null, RangeClass: ended ? ended.ThingId : null, InputName: label } }]);
        return `Added the property ${id} ("${label}")${domain ? `, said of a ${domain.Label}` : ''}: state facts with it using the id ${id}${symmetric || transitive ? ', and switch its rule on to see what it concludes' : ''}`;
      }),
      // A value worked out by a formula, the pages' own change (changeWorld, op derive): refused with the platform's reason when the world's tables
      // cannot compute it (a name that is no value or link, a value along a link that is no number, values that read each other).
      addDerivedValue: ({ label, formula, type, applies_to }) => write(async () => {
        await changeWorld(req, [{ op: 'derive', label, formula, datatype: type, of: applies_to }]);
        const made = ws.rows('Properties').find((p) => p.Label === String(label).trim() && p.ValueFormula);
        return `Added the derived value ${made.PropertyId} ("${made.Label}") = ${made.ValueFormula}: the world works it out for everybody it applies to; read it with describe_world, and define a class with it (ClassDefinitions, OnProperty ${made.PropertyId}, HasValue) to conclude who has it`;
      }),
      // The world's own clock, the clock's own change (changeWorld, op clock).
      setClock: ({ running, speed, at, by }) => write(async () => {
        await changeWorld(req, [{ op: 'clock', running, speed, at, by }]);
        const c = (await worldNow(req)).clock;
        return `The world's clock reads ${c.now}, ${c.running ? `running at ${c.speed} times as fast as outside` : 'stopped'}`;
      }),
      setSetting: ({ name, value }) => write(async () => {
        const setting = worldSettings().find((x) => x.field === name);
        if (!setting) throw new Error(`There is no setting ${name}`);
        await changeWorld(req, [{ op: 'set', values: { [name]: Number(value) } }]);
        return `${name} is ${value}: ${setting.says}`;
      }),
    };
  },
});

const talks = new Map(), KEPT_TALKS = 20;

export function mount(app) {
// A message is a job: POST /api/discuss starts it and answers at once with its id, and GET /api/discuss/<id> says how it is going: each change as it is
// made, whether the world is being computed, and at the end the reply (or the error). The page asks every second, so a person sees the conversation
// working, and a request that takes minutes is never one the hosting cuts off (owner, 2026-12-31: the page showed three dots for minutes).
app.post('/api/discuss', route((req) => {
  const id = `c${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
  const talk = { id, running: true, checking: false, checks: 0, steps: [], reply: null, actions: null, error: null };
  talks.set(id, talk);
  for (const old of [...talks.keys()].slice(0, -KEPT_TALKS)) if (!talks.get(old).running) talks.delete(old);
  const onStep = (step) => {
    if (step.checking) { talk.checking = true; talk.checks += 1; }      // (checks: how many times the world was worked out for this message)
    else if (step.checked) talk.checking = false;
    else talk.steps.push(step);            // (a change's entry is the one the conversation marks refused later: the page sees that too)
  };
  discuss.chat(req.body.messages, req, { onStep }).then(
    (said) => Object.assign(talk, said, { running: false, checking: false }),
    (e) => { console.error(e.message); Object.assign(talk, { error: e.message, actions: talk.steps.filter((x) => !x.look), running: false, checking: false }); });
  return { id };
}));
app.get('/api/discuss/:id', route((req) => {
  const talk = talks.get(req.params.id);
  if (!talk) throw Object.assign(new Error('There is no such conversation under way here: it ended a while ago, or the site was started again since'), { status: 404 });
  return { ...talk, steps: talk.steps.map(({ tool, result, error, look }) => (look ? { tool, look: true } : { tool, result, error })) };
}));
}
