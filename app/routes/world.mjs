// The world's tables as the request's engine computes them, the world as a page asks about it, and a change to the world, said
// as what it is (POST /api/world/edit: changeWorld).
import { syncCandidates } from '../lib/candidates.mjs';
import { dropOrphans, layWorldInto, worldTables } from '../lib/layworld.mjs';
import { closedProperties, worldFile, worldRows as rowsOfWorldFile } from '../lib/worldfile.mjs';
import { grown, growthCounts, bringsNothing, GrowError } from '../lib/grow.mjs';
import { HUB } from '../core/env.mjs';
import { ws, engines, explainer, tables, tablesEngine, engineOf, engineIdOf, worldTexts, metaList, worldRow, fill } from '../core/rows.mjs';
import { route, write, takeFiles, worldNow } from '../core/state.mjs';
import { rowAdd, rowChange } from './admin.mjs';
import { comesWith, leftBehind } from '../lib/left-behind.mjs';
import { changeViews, bringPortrait, builtIns } from './views.mjs';

// A change to the world, said as what it is: a fact stated or taken back, a rule or a kind of fact switched, a value of the one
// world row set. Each is the stored rulebook's own operation (the ones her page's Add fact form and rule switches use), all of
// a request in one write, so it is undone and saved like any other change.
//   { op: 'state' | 'unstate', subject, property, object }      a link between two individuals
//   { op: 'state' | 'unstate', subject, property, value }       a value
//   (subjectNamed in place of subject: somebody by that name, made by an earlier op of the same change; objectNamed in place of object: the same, or a newcomer)
//   { op: 'close', subject, property, on }      a closure: the links of that kind stated of the subject are all it has (on: false takes it back)
//   { op: 'rule', rule, on }    { op: 'property', property, on }    { op: 'set', values: { <a field of the world row>: value } }
//   { op: 'join', label, portrait? }    { op: 'leave', id }    { op: 'rename', id, label }    { op: 'portrait', id, portrait }
//   { op: 'clock', running?, speed?, at?, by? }    the world's clock run or stopped, sped up or slowed, set to the instant `at`, or wound on (or back) by `by` seconds
//   { op: 'derive', label, formula, datatype?, of? }    a value worked out by a formula in the ontology's own names (worlds/README.md)
//   { op: 'grow', into }        the world grown into a bigger built-in world of the same terms (lib/grow.mjs; a change of its own)
// What a page may set on the world row is what rows say it may: a street feature's switch, a defined class's switch and the
// setting it reads, and the street's own settings (__meta__ street-settings).
const settable = () => new Set([...ws.rows('StreetFeatures').map((r) => r.SwitchField), ...ws.rows('ClassDefinitions').flatMap((r) => [r.SwitchField, r.MinCountFrom ? String(r.MinCountFrom).split('.').pop() : null]),
  ...metaList('street-settings')].filter(Boolean));
// The ontology's own tables, which the rails may write (the rulebook says which: __meta__ ontology-tables), and the ones whose rows are the
// world's own once a world wrote them.
const railOf = (name) => { const tables = metaList('ontology-tables'); if (!tables.includes(String(name))) throw new Error(`${JSON.stringify(name)} is not one of the ontology's tables: they are ${tables.join(', ')}`); return ws.table(String(name)).name; };
const OWN_WHEN_WRITTEN = new Set(['ClassDefinitions', 'PropertyAxioms']);
// Two texts of one value of a kind of fact (its Datatype): a time by its instant, a number by its value, a yes or no by what it says, a text as it is.
function sameValue(a, b, datatype) {
  if (a == null || b == null) return a == b;
  if (datatype === 'xsd:dateTime') { const x = Date.parse(String(a).replace(' ', 'T')), y = Date.parse(String(b).replace(' ', 'T')); return Number.isFinite(x) && x === y; }
  if (datatype === 'xsd:integer' || datatype === 'xsd:decimal') return String(a).trim() !== '' && Number(a) === Number(b);
  if (datatype === 'xsd:boolean') return String(a).toLowerCase() === String(b).toLowerCase();
  return String(a) === String(b);
}
// A world grown into a bigger one (owner, 2026-12-25: "start with the Pizza-Bites world that doesn't have everything, build a bunch of pizzas and facts, and
// then upgrade them to the bigger world"). Which worlds a world can grow into is the world's own say (its file's `growsInto`, held in __meta__
// world-grows-into: a part of the saved world); what growing means is lib/grow.mjs, over the two worlds as the files they are, and nothing here knows a
// type of world or a term. The world as it stands (unsaved changes and all) is read as its file by the one mapping, grown, and laid again over this build:
// one write, so Undo takes all of it back and a Save keeps it. A term the two worlds do not say the same of refuses the whole change, by name.
const growTarget = (into) => {
  const target = builtIns().find((t) => t.id === String(into));
  if (!target) throw new Error(`There is no built-in world ${JSON.stringify(into)} to grow into (the built-in worlds are ${builtIns().map((t) => t.id).join(', ')})`);
  if (target.isRandom) throw new Error(`${target.label} begins differently each time: a world grows into a world that is written down`);
  return target;
};
// (whether a kind of fact of the platform's own, which no world file brings, has one current value)
const oneValue = (id) => ws.get('Properties', id)?.HasOneCurrentValue === true;
const growthInto = (target) => grown(worldFile(ws), target.read(), { single: oneValue });
// The worlds this one says it can grow into, each with what it would bring, or why it cannot (the gear's foot asks: GET /api/world/grows).
function growsNow() {
  const named = JSON.parse(ws.get('__meta__', 'world-grows-into')?.JsonValue ?? '[]');
  return named.map((id) => {
    const target = builtIns().find((t) => t.id === id);
    if (!target) return { id, label: id, missing: true, refused: fill(explainer.text('grow-missing'), { world: id }) };
    try {
      const { brought } = growthInto(target);
      return { id, label: target.label, description: target.description, brings: growthCounts(brought), nothing: bringsNothing(brought) };
    } catch (e) {
      if (!(e instanceof GrowError)) throw e;
      return { id, label: target.label, description: target.description, refused: e.message, differences: e.differences };
    }
  });
}
function growWorld(into) {
  const target = growTarget(into);
  const { file, brought } = growthInto(target);
  if (bringsNothing(brought)) throw new Error(fill(explainer.text('grow-nothing'), { world: target.label }));
  // (who said each fact, and how it is listed, is no part of a world file: every fact this world held keeps its own)
  const KEPT = ['IsListed', 'IsBuiltIn', 'IsDetail'];
  const was = new Map(ws.rows('Statements').filter((r) => r.IsStated).map((r) => [r.StatementId, Object.fromEntries(KEPT.map((f) => [f, r[f]]))]));
  const rows = rowsOfWorldFile(file, HUB);
  layWorldInto(ws, Object.fromEntries([...worldTables(ws), 'ClassDefinitions', '__meta__'].map((name) => [name, { data: rows[name] }])));
  for (const [id, kept] of was) {
    const now = ws.get('Statements', id);
    if (!now || !now.IsStated) throw new Error(`Growing into ${target.label} would lose the stated fact ${id}`);
    if (KEPT.some((f) => now[f] !== kept[f])) ws.patch('Statements', id, kept);
  }
  engines.forgetSchema();
  return { into: brought.into, ...growthCounts(brought), switchedOn: brought.rules };
}

async function changeWorld(req, ops) {
  const engine = engineOf(req);
  if (!Array.isArray(ops) || !ops.length) throw new Error('Send the changes as a list of { op, ... }');
  // A world grows in a change of its own: the whole world is laid again, so nothing else is said in the same breath.
  if (ops.some((op) => op?.op === 'grow')) {
    if (ops.length !== 1) throw new Error('A world grows in a change of its own: send { op: \'grow\', into } alone');
    return { grown: growWorld(ops[0].into) };
  }
  const next = await explainer.nextNumbers(engine);
  const spaced = (id) => String(id).replace(/([a-z0-9])([A-Z])/g, '$1 $2');       // a portrait's id as a name (BremenHigh: Bremen High)
  const unwornPortrait = (typed) => {
    const k = typed.toLowerCase(), worn = new Set(ws.rows('Things').map((t) => t.Portrait).filter(Boolean));
    return ws.rows('Portraits').find((r) => !worn.has(r.PortraitId) && (spaced(r.PortraitId).toLowerCase() === k || String(r.DisplayName || '').toLowerCase() === k));
  };
  const individual = (id) => { const t = ws.need('Things', String(id)); if (t.Kind !== 'individual') throw new Error(`${id} is a ${t.Kind}, not somebody or something in the world`); return t.ThingId; };
  const factOf = (op) => {
    const prop = ws.need('Properties', String(op.property)), literal = prop.PropertyKind === 'datatype';
    if (literal && op.value == null) throw new Error(`${prop.Label} is said of a value: send value`);
    const value = literal ? String(op.value).trim() : null;
    if (literal && value === '') throw new Error(`${prop.Label} needs a value`);
    if (literal && prop.Datatype === 'xsd:integer' && !/^-?\d+$/.test(value)) throw new Error(`${prop.Label} is a whole number, and "${value}" is not one`);
    // The other end may be said by a name a reader typed (objectNamed): somebody in the world by that name, or else a newcomer, made as her Add fact
    // form makes one (with the portrait that answers to the name), whose candidate rows follow at once.
    // A name that is a portrait nobody wears, whatever its case, is that individual wearing it (owner, 2026-12-13: "the dropdown when setting an
    // object should assume that it is an individual if it matches one of the named portraits in the rulebook").
    const named = (label) => {
      const text = String(label ?? '').trim();
      if (!text) throw new Error(`${prop.Label} needs somebody or something to be said of`);
      const portrait = ws.rows('Things').some((t) => t.Label === text) ? null : unwornPortrait(text);
      const { thing, created } = explainer.thingNamed(portrait ? spaced(portrait.PortraitId) : text);
      if (created) { next.candidate = syncCandidates(ws, next.candidate).nextSortOrder; if (portrait) ws.patch('Things', thing.ThingId, { Portrait: portrait.PortraitId }); }
      return thing.ThingId;
    };
    if (!literal && op.object == null && op.objectNamed == null) throw new Error(`${prop.Label} is said of somebody or something in the world: send object`);
    // (the object of is a is a class: one there is, by its id, or by its name when a reader typed it; never a newcomer. stateFact holds both ends.)
    const isClass = prop.PropertyKind === 'type';
    const typed = () => { const c = explainer.classSaid(op.objectNamed); if (!c) throw new Error(`"${String(op.objectNamed ?? '').trim()}" is not a class of this world: add the class first ({ op: 'class', label })`); return c.ThingId; };
    // (the subject may be said by its name too, subjectNamed: somebody in the world by that name, an earlier op of the same change included, as
    // when the Fair's drop makes a turn and says whose it is and on which ride in one change; never a newcomer)
    const subjectNamed = () => { const t = ws.rows('Things').find((x) => x.Label === String(op.subjectNamed ?? '').trim()); if (!t) throw new Error(`Nobody in the world is named "${op.subjectNamed}"`); return individual(t.ThingId); };
    const subject = op.subject == null && op.subjectNamed != null ? subjectNamed() : individual(op.subject), object = literal ? null : (op.object != null ? ws.need('Things', String(op.object)).ThingId : (isClass ? typed() : named(op.objectNamed)));
    if (!literal && object === subject) throw new Error(`${prop.Label} is said of two different individuals`);
    return { prop, subject, object, value };
  };
  // (a list that grows while it is read: somebody who joins may bring what is said of them, right after they come)
  const todo = [...ops];
  for (const [at, op] of todo.entries()) {
    if (op.op === 'state') { const f = factOf(op); explainer.stateFact(next, f.subject, f.prop, f.object, f.value); }
    else if (op.op === 'unstate') {
      // A value is named as a page READ it from an engine, which spells it its own way (a time "2026-12-20T14:59:20+00:00" for one stated as
      // "2026-12-20 14:59:20+00:00"): the stated fact it means is the one whose value is the same value (sameValue). One nobody stated is refused.
      const f = factOf(op), id = `${f.subject}|${f.prop.PropertyId}|${f.object ?? f.value}`;
      const row = ws.get('Statements', id)?.IsStated ? ws.get('Statements', id)
        : f.object == null ? ws.rows('Statements').find((r) => r.IsStated && r.Subject === f.subject && r.Property === f.prop.PropertyId && r.ObjectThing == null && sameValue(r.ObjectValue, f.value, f.prop.Datatype)) : null;
      if (!row) throw new Error(`"${ws.get('Things', f.subject)?.Label ?? f.subject} ${f.prop.Label} ${f.object != null ? ws.get('Things', f.object)?.Label ?? f.object : f.value}" is not stated: there is nothing to take back`);
      ws.patch('Statements', row.StatementId, { IsStated: false });
    } else if (op.op === 'close') {
      // A closure, stated or taken back (Things.ClosedProperties): "these are all of this pizza's toppings". It is a statement about one individual and
      // one kind of link, and what lets an open world conclude "only" and "none" of it (a definition's AllValuesFrom; an open-world NotIn). Nothing here
      // decides what follows: the tables read the row.
      const who = individual(op.subject ?? (() => { throw new Error("A closure is said of somebody or something in the world: send subject"); })());
      const kind = ws.need('Properties', String(op.property));
      if (kind.PropertyKind !== 'object') throw new Error(`${kind.Label} holds values: a closure says the links stated are all there are, so it is said of a kind of link`);
      if (!ws.table('Things').byName.ClosedProperties) throw new Error("This build's Things has no ClosedProperties to hold a closure");
      const had = closedProperties(ws.need('Things', who)), has = op.on === false ? had.filter((p) => p !== kind.PropertyId) : [...new Set([...had, kind.PropertyId])];
      ws.patch('Things', who, { ClosedProperties: has.length ? has.join(', ') : null });
    } else if (op.op === 'view') await changeViews(op);
    else if (op.op === 'rule') explainer.switchRule(ws.need('Rules', String(op.rule)).RuleId, op.on === true);
    else if (op.op === 'property') ws.patch('Properties', ws.need('Properties', String(op.property)).PropertyId, { IsOutOfOntology: op.on !== true });
    // What the world includes (owner, 2026-12-20: a world that is no school has no School and no Student): a class or a kind of fact, in or out of
    // its ontology. A class that is out has nobody in it, stated or concluded, and its facts are kept (the tables' <Class>ClassIsIn).
    else if (op.op === 'uses') {
      if ((op.class == null) === (op.property == null)) throw new Error('Say what the world includes or leaves out: { op: \'uses\', class, on } or { op: \'uses\', property, on }');
      if (op.property != null) ws.patch('Properties', ws.need('Properties', String(op.property)).PropertyId, { IsOutOfOntology: op.on !== true });
      else {
        const cls = explainer.classSaid(op.class);
        if (!cls) throw new Error(`"${op.class}" is not a class of this world: the classes are ${ws.rows('Things').filter((t) => t.Kind === 'class').map((t) => t.Label).join(', ')}`);
        ws.patch('Things', cls.ThingId, { IsOutOfOntology: op.on !== true });
      }
    }
    else if (op.op === 'set') {
      const may = settable(), world = worldRow(), fields = ws.table('Graphs');
      for (const [name, value] of Object.entries(op.values || {})) {
        if (!may.has(name) || !fields.byName[name]) throw new Error(`${name} is not a setting of the world a page may change`);
      }
      ws.patch('Graphs', world[fields.key], op.values);
    } else if (op.op === 'join') {
      // Somebody or something new in the world, by the name a reader gives (the stored rulebook's own way: thingNamed, as her Add fact form
      // makes one), with a portrait when one is named; a name that is in the world already is that individual.
      // A portrait of another world (portraitFrom: '<world>/<portrait>', the + after the portraits: otherWorldsPortraits) is brought into this one first.
      if (op.portraitFrom != null) Object.assign(op, bringPortrait(String(op.portraitFrom), op.label));
      const label = String(op.label ?? '').trim();
      if (!label) throw new Error('Somebody new in the world needs a name');
      const { thing, created } = explainer.thingNamed(label);
      if (thing.Kind !== 'individual') throw new Error(`${label} is a ${thing.Kind} of the rulebook; an individual cannot take its name`);
      if (created) next.candidate = syncCandidates(ws, next.candidate).nextSortOrder;
      if (op.portrait != null) {
        const portrait = ws.need('Portraits', String(op.portrait));
        ws.patch('Things', thing.ThingId, { Portrait: portrait.PortraitId });
        // (somebody this world was made without comes back as who they are in the built-in world: lib/left-behind.mjs)
        const left = created ? leftBehind(portrait.Page) : null, from = left && builtIns().find((t) => t.id === left.world);
        if (from && thing.ThingId === left.id) {
          const back = comesWith(from.read(), left.id, (id) => ws.get('Things', id)?.Kind === 'individual'), isNamedLater = todo.slice(at + 1).some((o) => o.subjectNamed === label || o.objectNamed === label);
          if (back.label && !isNamedLater && !ws.rows('Things').some((t) => t.Label === back.label)) ws.patch('Things', thing.ThingId, { Label: back.label });
          const says = ([subject, property, object]) => {
            const kind = ws.get('Properties', property);
            if (!kind || kind.ValueFormula) return [];
            if (subject !== left.id && kind.HasOneCurrentValue === true && ws.rows('Statements').some((r) => r.IsStated && r.Subject === subject && r.Property === property)) return [];
            return [{ op: 'state', subject, property, ...(kind.PropertyKind === 'datatype' ? { value: object } : { object }) }];
          };
          todo.splice(at + 1, 0, ...back.facts.flatMap(says), ...back.parts.filter((id) => ws.get('Portraits', id)).map((id) => ({ op: 'join', label: spaced(id), portrait: id })));
        }
      }
    } else if (op.op === 'class') {
      // A class the world did not have (explainer.classNamed: a row like the ones a world file brings, optionally a kind of another class);
      // somebody is then stated to be one like any other class.
      // A class there is already is changed (what it is a kind of, its name in words: explainer.changeClass), when the change says which.
      const there = explainer.classSaid(op.class ?? op.label);
      if (there && (op.subClassOf !== undefined || op.newLabel !== undefined)) explainer.changeClass(there.ThingId, { subClassOf: op.subClassOf, label: op.newLabel });
      else if (op.class != null && !there) throw new Error(`"${op.class}" is not a class of this world`);
      else explainer.classNamed(op.label, { subClassOf: op.subClassOf });
      next.candidate = syncCandidates(ws, next.candidate).nextSortOrder;
    } else if (op.op === 'add' || op.op === 'change' || op.op === 'remove') {
      // The rails (owner, 2026-12-19: "Why can't we open up the rails, and basically train that bot to update anything about the ontology. Nothing
      // should break, right?"): a row of one of the ontology's own tables (__meta__ ontology-tables: the classes, the kinds of fact, how they relate,
      // the classes the world works out, the rules) added, changed or removed the way the ontology form does it. What keeps it from breaking is
      // whoever calls this computing the world in the same write (the route below, and each tool of the conversation): a change the world cannot be
      // computed with is refused in words and undone. A definition or an axiom written here is the world's own (IsCarried): it goes with the world.
      const table = railOf(op.table), t = ws.table(table), key = op.key == null ? null : String(op.key);
      const platforms = (row) => table === 'Things' && row && row.Kind === 'class' && row.IsCarried !== true;
      const mine = OWN_WHEN_WRITTEN.has(table) ? { IsCarried: true } : {};
      if (op.op !== 'add' && key === null) throw new Error(`Say which row of ${table}: its ${t.key}`);
      if (op.op !== 'add' && platforms(ws.need(table, key))) throw new Error(`${ws.get(table, key).Label} is one of the platform's own classes: it is the same in every world, and a world does not change or remove it`);
      if (op.op === 'add') {
        const values = { ...(op.values ?? {}), ...mine };
        if (t.stored.includes('SortOrder') && values.SortOrder == null) values.SortOrder = Math.max(0, ...ws.rows(table).map((r) => Number(r.SortOrder) || 0)) + 1;
        await rowAdd(engine, table, values, next);
      } else if (op.op === 'change') await rowChange(engine, table, key, { ...(op.values ?? {}), ...mine }, next);
      else if (table === 'Things') explainer.removeThings([key]);
      else if (table === 'Statements') ws.patch(table, key, { IsStated: false });            // (a fact is taken back, its candidate row stays)
      else if (table === 'Properties') {
        // A kind of fact goes with the facts stated with it (owner, 2026-12-19: "removing a property and its statements"), and the rows that name it.
        for (const row of ws.rows('Statements').filter((r) => r.Property === key && r.IsStated)) ws.patch('Statements', row.StatementId, { IsStated: false });
        ws.remove(table, key);
        dropOrphans(ws, ['PropertyAxioms', 'VocabularyLinks', 'ScenarioPicks'].filter((n) => ws.tables[n]));
        // (and the closures said of it: a kind of fact that is gone is closed of nobody)
        for (const t of ws.rows('Things')) { const had = closedProperties(t); if (had.includes(key)) ws.patch('Things', t.ThingId, { ClosedProperties: had.filter((p) => p !== key).join(', ') || null }); }
      }
      else ws.remove(table, key);
      const synced = syncCandidates(ws, next.candidate);
      next.candidate = synced.nextSortOrder;
      if (synced.lostStated?.length) throw new Error(`That would leave ${synced.lostStated.length} stated fact(s) with nothing to stand on (${synced.lostStated.slice(0, 4).join(', ')}): take them back first`);
    } else if (op.op === 'rename') {
      const label = String(op.label ?? '').trim();
      if (!label) throw new Error('A name cannot be blank');
      ws.patch('Things', individual(op.id), { Label: label });
    } else if (op.op === 'portrait') {
      // The picture somebody wears: one of the rulebook's portraits, or none.
      ws.patch('Things', individual(op.id), { Portrait: op.portrait == null || op.portrait === '' ? null : ws.need('Portraits', String(op.portrait)).PortraitId });
    } else if (op.op === 'picture') {
      // A picture by its address: the portrait of this individual's own (<id>-picture), made or changed, and worn.
      const id = individual(op.id), image = String(op.image ?? '').trim(), key = `${id}-picture`;
      if (!/^https?:\/\/\S+$/i.test(image)) throw new Error('A picture is the address of an image (https://...)');
      if (ws.get('Portraits', key)) ws.patch('Portraits', key, { Image: image });
      else ws.insert('Portraits', { PortraitId: key, DisplayName: ws.need('Things', id).Label, Page: null, Image: image, SortOrder: Math.max(0, ...ws.rows('Portraits').map((r) => Number(r.SortOrder) || 0)) + 1 });
      ws.patch('Things', id, { Portrait: key });
    } else if (op.op === 'clock') {
      // The world's clock (Graphs ClockInstant, ClockSetAt, ClockIsRunning, ClockSpeed): its time now is what the engine computed it to be
      // (the tables' WorldNow, at the instant `at` of that look), so stopping it, running it or changing its speed keeps the time where it
      // is, from that same instant on. `at` sets it to another time of the world's (winding it back puts riders back on their rides).
      // Nothing here works the world's now out: it is WorldNow's formula, computed by every engine alike.
      const clock = (await tablesEngine.facts(engine, engineIdOf(req))).clock;
      if (!clock) throw new Error("This world has no clock: its world row (Graphs) has no ClockInstant, ClockSetAt, ClockIsRunning and ClockSpeed");
      const values = { ClockInstant: clock.now ?? clock.instant, ClockSetAt: clock.at ?? new Date(Math.floor(Date.now() / 1000) * 1000).toISOString() };
      if (op.at != null) {
        const at = new Date(String(op.at));
        if (Number.isNaN(at.getTime())) throw new Error(`${JSON.stringify(op.at)} is no time to set the clock to (an ISO-8601 instant, such as 2026-12-20T15:30:00Z)`);
        values.ClockInstant = new Date(Math.floor(at.getTime() / 1000) * 1000).toISOString();
      }
      if (op.by != null) {
        const by = Number(op.by);
        if (!Number.isFinite(by)) throw new Error(`The clock is wound on or back by a number of seconds, not ${JSON.stringify(op.by)}`);
        values.ClockInstant = new Date(Date.parse(values.ClockInstant) + Math.round(by) * 1000).toISOString();
      }
      if (op.running != null) values.ClockIsRunning = op.running === true;
      if (op.speed != null) {
        const speed = Number(op.speed);
        if (!Number.isFinite(speed) || speed <= 0 || speed > 1000) throw new Error(`The clock's speed is a number above 0 (1: as fast as outside; 10: ten times as fast), not ${JSON.stringify(op.speed)}`);
        values.ClockSpeed = speed;
      }
      ws.patch('Graphs', worldRow()[ws.table('Graphs').key], values);
    } else if (op.op === 'derive') {
      // A value worked out by a formula (Properties.ValueFormula), a kind of fact like any other: a Properties row the ontology form holds as it
      // holds every value property, added through the rails' own rowAdd, and the world's own (IsCarried), so it goes out with the world's file.
      // The formula names the ontology's values and links ({{heightCm}}, {{isRiding.rideSeconds}}, SUM/MIN/MAX/COUNT, NOW()); the platform writes
      // it as the tables' formulas, and a formula it cannot compute is refused in words with the whole change (the write computes the world).
      const label = String(op.label ?? '').trim(), formula = String(op.formula ?? '').trim();
      if (!label || !formula) throw new Error('A derived value needs a name (label) and a formula');
      const datatypes = { number: 'xsd:decimal', integer: 'xsd:integer', text: 'xsd:string', string: 'xsd:string', boolean: 'xsd:boolean', datetime: 'xsd:dateTime', time: 'xsd:dateTime' };
      const datatype = datatypes[String(op.datatype ?? 'number').toLowerCase()];
      if (!datatype) throw new Error(`A derived value is ${Object.keys(datatypes).join(', ')}, not ${JSON.stringify(op.datatype)}`);
      const id = op.id ? String(op.id) : label.replace(/[^A-Za-z0-9]+(.)?/g, (_, c) => (c ? c.toUpperCase() : '')).replace(/^./, (c) => c.toLowerCase());
      if (!/^[A-Za-z][A-Za-z0-9]*$/.test(id)) throw new Error(`"${label}" gives no name a property can have: use letters and digits`);
      if (ws.get('Properties', id)) throw new Error(`The world has a kind of fact ${id} already`);
      const domain = op.of == null ? null : (explainer.classSaid(op.of)?.ThingId ?? (() => { throw new Error(`"${op.of}" is not a class of this world`); })());
      const blank = Object.fromEntries(ws.table('Properties').stored.map((f) => [f, null]));
      await rowAdd(engine, 'Properties', { ...blank, PropertyId: id, Label: label, PropertyKind: 'datatype', Datatype: datatype, IsUserAddable: false, HasOneCurrentValue: true,
        IsSymmetric: false, IsTransitive: false, IsOutOfOntology: false, IsCarried: true, DomainClass: domain, ValueFormula: formula.startsWith('=') ? formula : `=${formula}`,
        SortOrder: Math.max(0, ...ws.rows('Properties').map((r) => Number(r.SortOrder) || 0)) + 1 }, next);
      next.candidate = syncCandidates(ws, next.candidate).nextSortOrder;
    } else if (op.op === 'home') {
      // A new home of the world for somebody (the street's empty lot): a House whose number is the world's next (Graphs.NextHouseNumber, worked out by
      // the engine from the houses' numbers: 101 when none is higher), on the street the page names, and the person's has home. One a change: the next
      // number is the world's answer to the rows as they were before it.
      if (ops.filter((o) => o.op === 'home').length > 1) throw new Error('One new home a change: the next one takes the number the world works out after this one');
      const who = individual(op.of), street = String(op.street ?? '').trim();
      if (!street) throw new Error('A new home is on a street: send street');
      const [g] = await engine.read('Graphs', ['NextHouseNumber']);
      const number = Number(g?.NextHouseNumber);
      if (!Number.isInteger(number)) throw new Error('The world worked out no next house number (Graphs.NextHouseNumber)');
      const { thing, created } = explainer.thingNamed(`${number} ${street}`, 'Home');
      if (!created) throw new Error(`There is something called ${number} ${street} in the world already`);
      next.candidate = syncCandidates(ws, next.candidate).nextSortOrder;
      const prop = (id) => ws.need('Properties', id), type = ws.rows('Properties').find((p) => p.PropertyKind === 'type');
      explainer.stateFact(next, thing.ThingId, type, 'House', null);
      explainer.stateFact(next, thing.ThingId, prop('houseNumber'), null, String(number));
      explainer.stateFact(next, thing.ThingId, prop('onStreet'), null, street);
      explainer.stateFact(next, who, prop('hasHome'), thing.ThingId, null);
    } else if (op.op === 'leave') {
      // Whoever leaves takes the rows that name them (explainer.removeThings), and the candidate rows follow the cast.
      explainer.removeThings([individual(op.id)]);
      next.candidate = syncCandidates(ws, next.candidate).nextSortOrder;
    } else throw new Error(`Unknown change ${JSON.stringify(op.op)}: it is state, unstate, close, rule, property, set, clock, derive, grow, join, class, rename, portrait, picture, home, leave, or add, change, remove (a row of one of the ontology's tables)`);
  }
  // The candidate rows follow what is stated now (candidates.mjs: none for a fact a stated fact rules out, a house as somebody's parent; they come back when
  // that fact is taken back).
  next.candidate = syncCandidates(ws, next.candidate).nextSortOrder;
  return {};
}

export function mount(app) {
app.get('/api/tables/facts', route((req) => tablesEngine.facts(engineOf(req), engineIdOf(req))));
// The world's closed-world checks as SHACL, written by the platform from the tables as they are now (the OWL stop shows them beside the ontology's Turtle).
app.get('/api/tables/shapes.ttl', async (req, res) => {
  try { res.type('text/turtle').attachment('world.shapes.ttl').send(await tables.shapes(await tablesEngine.written(engineOf(req)))); } catch (e) { console.error(e.message); res.status(500).type('text/plain').send(e.message); }
});
app.get('/api/tables/rows', route((req) => tablesEngine.rows(engineOf(req), engineIdOf(req))));
// The tables as a page lists them (the Postgres stop): each with its fields and every value, and the property a class is said with.
app.get('/api/tables/view', route(async (req) => {
  await takeFiles(engineOf(req));
  const view = await tablesEngine.view(engineOf(req), engineIdOf(req));
  const label = ws.rows('Engines').find((e) => e.EngineId === view.by)?.Label ?? view.by;
  return { ...view, computedBy: label, engine: view.by, classProperty: ws.rows('Properties').find((r) => r.PropertyKind === 'type')?.PropertyId ?? null, texts: worldTexts() };
}));
app.post('/api/tables/conformance', route((req) => tablesEngine.compare(engineOf(req))));

app.get('/api/world', route(async (req) => { await takeFiles(engineOf(req)); return worldNow(req); }));
// The world's clock alone (what the clock on every page's band reads every few seconds): the engine's WorldNow at the instant `at`, and the clock's fields.
app.get('/api/world/clock', route(async (req) => ({ clock: (await tablesEngine.facts(engineOf(req), engineIdOf(req))).clock })));
// (what the change itself has to say comes back beside the world: a growth says what it brought)
app.post('/api/world/edit', route((req) => write(async () => { const said = await changeWorld(req, req.body?.ops); return { ...said, view: await worldNow(req) }; })));
// The worlds this one can grow into, with what each would bring (the gear's foot).
app.get('/api/world/grows', route(async () => ({ worlds: growsNow() })));
}

export { changeWorld, railOf };
