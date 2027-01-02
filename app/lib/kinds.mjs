// The kinds of fact of a world (Properties), how they relate (PropertyAxioms) and the values it works out (Properties.ValueFormula), made and changed by saying what they
// are: what { op: 'kind' }, { op: 'axiom' } and { op: 'derive' } of POST /api/world/edit do (routes/world.mjs; notes/the-graph-as-a-world-builder.md, 2027-01-01).
// Until then a page made one through the rails, naming the table and its columns. This is the one place a kind of fact's row and an axiom's row are made from what a
// reader says. Nothing here decides what follows from them: the engines read the rows.
import { taxonomyIds, typeOfRows } from './taxonomy.mjs';
import { AXIOM_KINDS, axiomId } from './worldfile.mjs';

// The kinds of value, by every word a change may say one with.
export const DATATYPES = { number: 'xsd:decimal', integer: 'xsd:integer', text: 'xsd:string', string: 'xsd:string', boolean: 'xsd:boolean', 'yes/no': 'xsd:boolean', datetime: 'xsd:dateTime', time: 'xsd:dateTime', moment: 'xsd:dateTime' };

const blank = (v) => v === null || v === undefined || String(v).trim() === '';
const same = (a, b) => String(a ?? '').trim().toLowerCase() === String(b ?? '').trim().toLowerCase();

// Which kinds of fact the world's type gives it, the same in every world of the type: (row) => true or false. A world's own is one a world file brought (IsCarried), or one
// that no type has. A page reads the answer as platformKinds of GET /api/world, for it cannot tell from the row alone: one made while the world ran is not marked carried.
export function ofTheType(ws) {
  const { properties } = taxonomyIds(typeOfRows(ws));
  return (p) => p.PropertyKind === 'type' || (p.IsCarried !== true && properties.has(p.PropertyId));
}

export function createKinds({ ws, explainer }) {
  const properties = () => ws.rows('Properties');
  const isWorkedOut = (p) => !blank(p.ValueFormula);

  // A kind of fact by its id, or by its words, whatever their case (a class is said the same two ways: explainer.classSaid).
  function kindSaid(text) {
    const p = ws.get('Properties', String(text ?? '')) ?? properties().find((x) => same(x.Label, text));
    if (!p) throw new Error(`"${text ?? ''}" is not a kind of fact of this world: say one by its id or its words`);
    return p;
  }
  // The kinds of fact a world's type gives it are the same in every world of the type, and no world file says them, so a change of one would be lost when the world goes
  // out as a file, or grows (as with the platform's own classes: explainer.changeClass).
  function own(p) {
    if (p.PropertyKind === 'type') throw new Error(`"${p.Label}" is how the world says what somebody is, the same in every world: it is not a kind of fact to change`);
    if (ofTheType(ws)(p)) throw new Error(`${p.Label} is one of the platform's own kinds of fact: it is the same in every world of this type, and a world does not change it`);
    return p;
  }
  function freeLabel(text, mine = null) {
    const label = String(text ?? '').trim();
    if (!label) throw new Error('A kind of fact needs words (label): "works at"');
    const there = properties().find((p) => p.PropertyId !== mine && same(p.Label, label));
    if (there) throw new Error(`The world has a kind of fact "${there.Label}" already (${there.PropertyId}${there.IsOutOfOntology === true ? ', switched out of the world' : ''})`);
    return label;
  }
  // The id of a new kind of fact, from its words: "works at" is worksAt. A kind that was renamed keeps its id, so words that are free can give an id that is not: the next
  // one is taken (worksAt2), as for two individuals of one name.
  function newId(label) {
    const base = label.replace(/[^A-Za-z0-9]+(.)?/g, (_, c) => (c ? c.toUpperCase() : '')).replace(/^./, (c) => c.toLowerCase());
    if (!/^[A-Za-z][A-Za-z0-9]*$/.test(base)) throw new Error(`"${label}" gives no name a property can have: use letters and digits, a letter first`);
    const taken = new Set([...properties().map((p) => p.PropertyId), ...ws.rows('Things').map((t) => t.ThingId), ...(ws.tables.ClassDefinitions ? ws.rows('ClassDefinitions').map((d) => d.ClassDefinitionId) : [])].map((id) => String(id).toLowerCase()));
    let id = base;
    for (let n = 2; taken.has(id.toLowerCase()); n++) id = `${base}${n}`;
    return id;
  }
  // The row of a new kind of fact: every stored field of the table, the ones not said blank.
  function insertKind(values) {
    const last = Math.max(0, ...properties().map((r) => Number(r.SortOrder) || 0));
    return ws.insert('Properties', { ...Object.fromEntries(ws.table('Properties').stored.map((f) => [f, null])), IsSymmetric: false, IsTransitive: false, IsOutOfOntology: false, SortOrder: last + 1, ...values });
  }
  // The rule that reads an axiom (FiringKinds says which), switched on with it: an axiom a reader says is to conclude something, whatever the world had switched off.
  function readBy(firingKind) {
    const rule = ws.need('Rules', ws.need('FiringKinds', firingKind).Rule);
    if (rule.IsEnabled !== true) explainer.switchRule(rule.RuleId, true);
  }
  // The class a kind of fact is said of, or leads to: one there is, brought into the world when it was switched out, or a new one by that name (as "is a" makes one).
  function classFor(text) {
    const there = explainer.classSaid(text);
    if (there) { explainer.bringIn(there); return there.ThingId; }
    const defined = ws.tables.ClassDefinitions ? ws.rows('ClassDefinitions').find((d) => same(d.Label, text) || same(d.ClassDefinitionId, text)) : null;
    if (defined) throw new Error(`${defined.Label} is a class the world works out, and nobody is stated to be one: a kind of fact runs between classes somebody is stated to be`);
    return explainer.classOfName(text).ThingId;
  }
  const datatypeOf = (said) => {
    const key = String(said).trim().toLowerCase();
    if (!Object.hasOwn(DATATYPES, key)) throw new Error(`A value is ${Object.keys(DATATYPES).join(', ')}, not ${JSON.stringify(said)}`);
    return DATATYPES[key];
  };
  const yesNo = (op, field) => { if (typeof op[field] !== 'boolean') throw new Error(`${field} is true or false, not ${JSON.stringify(op[field])}`); return op[field]; };

  // { op: 'kind', property?, label?, inverseLabel?, from?, to?, single?, symmetric?, transitive?, datatype? }: a kind of fact made, or (with property) changed in what is said
  // of it and nothing else. Returns its id.
  const SAYS = ['label', 'inverseLabel', 'from', 'to', 'single', 'symmetric', 'transitive', 'datatype'];
  function changeKind(op) {
    const extra = Object.keys(op).filter((k) => !['op', 'property', ...SAYS].includes(k) && op[k] !== undefined);
    if (extra.length) throw new Error(`A kind of fact does not say ${extra.join(', ')}: it says ${SAYS.join(', ')}`);
    const said = SAYS.filter((k) => op[k] !== undefined), says = (k) => said.includes(k);
    const was = op.property == null ? null : own(kindSaid(op.property));
    if (was && !said.length) throw new Error(`Say what to change of "${was.Label}": ${SAYS.join(', ')}`);
    const label = was && !says('label') ? was.Label : freeLabel(op.label, was?.PropertyId), id = was ? was.PropertyId : newId(label);
    const isValue = was ? was.PropertyKind === 'datatype' : !blank(op.datatype);
    if (was && !isValue && says('datatype')) throw new Error(`${label} is a link between two things: it does not become a value. Make a kind of fact of its own for the value`);
    if (isValue) for (const [k, what] of [['to', !blank(op.to)], ['inverseLabel', !blank(op.inverseLabel)], ['symmetric', op.symmetric === true], ['transitive', op.transitive === true]]) {
      if (what) throw new Error(`${label} holds a value, not a link to somebody or something: ${k} is said of a link`);
    }
    const values = { Label: label };
    if (says('inverseLabel')) values.InverseWording = blank(op.inverseLabel) ? null : String(op.inverseLabel).trim();
    for (const [k, field] of [['single', 'HasOneCurrentValue'], ['symmetric', 'IsSymmetric'], ['transitive', 'IsTransitive']]) if (says(k)) values[field] = yesNo(op, k);
    if (was && isWorkedOut(was) && op.single === false) throw new Error(`${label} is worked out by its formula: it has one value at a time`);
    if (says('datatype')) values.Datatype = datatypeOf(op.datatype);        // (a value stated already that is not one of these is refused by name when the write computes the world)
    for (const [k, field] of [['from', 'DomainClass'], ['to', 'RangeClass']]) if (says(k)) values[field] = blank(op[k]) ? null : classFor(op[k]);
    if (was) ws.patch('Properties', id, { ...values, ...(says('label') && !blank(was.InputName) && was.InputName === was.Label ? { InputName: label } : {}) });
    // (a value has one at a time unless the change says otherwise, as a value added on a card has; a link may have many. A link made here is one the rules read, in the
    // step-by-step form too: IsCarried is what a world FILE's kinds are marked, and this one is known for the world's own by not being its type's)
    else insertKind({ PropertyId: id, PropertyKind: isValue ? 'datatype' : 'object', IsUserAddable: true, IsCarried: false, HasOneCurrentValue: isValue, InputName: label, ...values });
    if (values.IsSymmetric) readBy('symmetric');
    if (values.IsTransitive) readBy('transitive');
    if (values.DomainClass) readBy('domain');
    if (values.RangeClass) readBy('range');
    return id;
  }

  // { op: 'axiom', kind, property, first, second?, on }: how two kinds of fact relate (chain: three), said, or with on: false taken back.
  //   inverse      property is first the other way round; said of both, as OWL's inverse is, so either of the two gives the other
  //   subproperty  whoever has property to somebody has first to them too
  //   chain        first and then second give property
  //   disjoint     nobody has both property and first to the same one
  function sayAxiom(op) {
    const { kind } = op;
    if (!AXIOM_KINDS.includes(kind)) throw new Error(`An axiom is ${AXIOM_KINDS.join(', ')}, not ${JSON.stringify(kind)}`);
    const on = op.on === undefined ? true : yesNo(op, 'on');
    for (const part of ['property', 'first', ...(kind === 'chain' ? ['second'] : [])]) if (blank(op[part])) throw new Error(`An axiom of kind ${kind} is about ${kind === 'chain' ? 'three kinds of fact' : 'two kinds of fact'}: send ${part}`);
    if (kind !== 'chain' && !blank(op.second)) throw new Error(`Only a chain has a second link: an axiom of kind ${kind} says property and first`);
    const link = (text) => {
      const p = kindSaid(text);
      if (p.PropertyKind === 'type') throw new Error(`"${p.Label}" is how the world says what somebody is: an axiom relates links between two things`);
      if (p.PropertyKind !== 'object') throw new Error(`${p.Label} holds a value: an axiom relates links between two things`);
      return p;
    };
    const property = link(op.property), first = link(op.first), second = kind === 'chain' ? link(op.second) : null;
    if (kind === 'inverse' && property === first) throw new Error(`${property.Label} as its own inverse is a link that goes both ways: say { op: 'kind', property, symmetric: true }`);
    if (kind !== 'chain' && property === first) throw new Error(`${property.Label} cannot be ${kind === 'disjoint' ? 'never together with' : 'a kind of'} itself`);
    if (kind === 'chain' && property === first && property === second) throw new Error(`${property.Label} that follows from itself twice is a link that carries on: say { op: 'kind', property, transitive: true }`);
    const row = (p, f) => ({ Kind: kind, Property: p.PropertyId, First: f.PropertyId, Second: second?.PropertyId ?? null });
    const wanted = kind === 'inverse' ? [row(property, first), row(first, property)] : [row(property, first)];
    const label = (id) => (id == null ? '' : ws.get('Properties', id)?.Label ?? id);
    const words = (a) => (kind === 'inverse' ? `the inverse of ${label(a.First)}` : `what follows from ${label(a.First)}${a.Second == null ? '' : ` and then ${label(a.Second)}`}`);
    const says = (a, w) => a.Kind === kind && a.Property === w.Property && a.First === w.First && (a.Second ?? null) === w.Second && blank(a.Through) && blank(a.From);
    const there = (w) => ws.rows('PropertyAxioms').find((a) => says(a, w) || (kind === 'disjoint' && says(a, { ...w, Property: w.First, First: w.Property }))) ?? null;
    for (const w of wanted) {
      // (a kind of fact has one inverse and one chain: another is refused by name, never put in its place)
      const other = there(w) ? null : ws.get('PropertyAxioms', axiomId({ kind, property: w.Property, first: w.First }));
      if (other && on) throw new Error(`${label(w.Property)} is already ${words(other)}: take that back first (the two may be one change)`);
      if (other && w === wanted[0]) throw new Error(`${label(w.Property)} is ${words(other)}, not ${words(w)}: there is nothing to take back`);
      const is = there(w);
      if (on && !is) ws.insert('PropertyAxioms', { ...Object.fromEntries(ws.table('PropertyAxioms').stored.map((f) => [f, null])), ...w, PropertyAxiomId: axiomId({ kind, property: w.Property, first: w.First }), IsCarried: true });
      if (!on && is) {
        if (is.IsCarried !== true) throw new Error(`${is.PropertyAxiomId} is one of the platform's own axioms, and is there again each time the world is opened: switch its rule off (${ws.need('Rules', ws.need('FiringKinds', kind).Rule).Label}) to conclude nothing from it`);
        ws.remove('PropertyAxioms', is.PropertyAxiomId);
      }
    }
    if (!on) return;
    for (const p of [property, first, second]) if (p?.IsOutOfOntology === true) ws.patch('Properties', p.PropertyId, { IsOutOfOntology: false });      // (a kind the world keeps out concludes nothing)
    readBy(kind);
  }

  // { op: 'derive', label, formula, datatype?, of?, id? }: a value worked out by a formula, a kind of fact like any other and the world's own. With property (one the world
  // works out already), its formula or its words changed. A formula the platform cannot compute is refused in words with the whole change, when the write computes the world.
  // Returns its id.
  function derive(op) {
    const formula = op.formula === undefined ? undefined : String(op.formula ?? '').trim(), written = (f) => (f.startsWith('=') ? f : `=${f}`);
    if (op.property != null) {
      const was = own(kindSaid(op.property));
      if (!isWorkedOut(was)) throw new Error(`${was.Label} is stated, not worked out: a value with a formula is a kind of fact of its own`);
      if (formula === undefined && op.label === undefined) throw new Error(`Say what to change of ${was.Label}: its formula or its label`);
      if (formula === '') throw new Error(`${was.Label} is worked out, so it needs a formula`);
      ws.patch('Properties', was.PropertyId, { ...(formula === undefined ? {} : { ValueFormula: written(formula) }), ...(op.label === undefined ? {} : { Label: freeLabel(op.label, was.PropertyId) }) });
      return was.PropertyId;
    }
    if (blank(op.label) || !formula) throw new Error('A derived value needs a name (label) and a formula');
    const label = freeLabel(op.label), id = op.id ? String(op.id) : newId(label);
    if (!/^[A-Za-z][A-Za-z0-9]*$/.test(id)) throw new Error(`"${id}" is no name a property can have: use letters and digits`);
    if (ws.get('Properties', id)) throw new Error(`The world has a kind of fact ${id} already`);
    const domain = op.of == null ? null : (explainer.classSaid(op.of)?.ThingId ?? (() => { throw new Error(`"${op.of}" is not a class of this world`); })());
    insertKind({ PropertyId: id, Label: label, PropertyKind: 'datatype', Datatype: datatypeOf(op.datatype ?? 'number'), IsUserAddable: false, HasOneCurrentValue: true, IsCarried: true, DomainClass: domain, ValueFormula: written(formula) });
    return id;
  }

  return { kindSaid, changeKind, sayAxiom, derive };
}
