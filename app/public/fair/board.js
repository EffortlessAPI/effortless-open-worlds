// The Fair's Dashboard: the second face of the Fair (owner, 2026-12-22: "a dashboard that gives an overview of the whole park, not visualized visually, but
// rather with all of the statistics. Details about 'what we know' about that customer, the rides, all of the metrics ... The whole ontology really"; and
// 2026-12-23, of the first one: "we don't have to show raw values ... something where the client has paid $5k just for that one dashboard. Most of the times
// can be represented as 'time ago' and or other friendly methods").
// It reads what the picture reads (the world's answer, GET /api/world, and the Fair's plan of it) at the same look, and lays it out as a person reads a
// dashboard: the park at a glance (a band of tiles and the world's clock), the rides (a card each: who is in its line and on it, its height check, ride and
// way out, its limits now and its day), what the world knows about the one picked (their classes and numbers, their afternoon as a story of turns, every
// fact about them), the height boards in the order they went up, the stands, and the machinery an ontologist asks for (a turn's state machine, the classes
// and how many are of each, the rules, the kinds of fact).
//
// It adds nothing up and works nothing out: every value is one the world gives (a derived value of a ride, a person, a turn, a stand or the fairground; a
// class's member count on the world's one row), titled with its formula, and a worked-out one wears the explainer's i after it (`why`, the page's: the mark
// of dropfact.js whyIcon on the cell of the world's tables that holds the value; never a mark on the value itself, into which the explainer would write its glyph). It only writes them for a
// person: a moment as a 12-hour time ("3:00:05 PM"), a length as "15 s" or "1 min 30 s", a moment against the world's now as "2 min ago" (the world's own
// seconds since, where it has them), a blank as a dash (never 0 for not known), all by the app's one time-words module. Which of a turn's stages are behind
// it, the one it is in and the ones ahead is the stage the world says, in the order the stages run. A row or a name clicked is picked, the same pick as the
// picture's and the graph's. Every word is a WorldTexts row (fair-board-*, fair-story-*, time-*) or the world's own label of a term.
import { esc } from '../street/scene/svg.js';
import { passed } from '../street/scene/countdown.js';
import { clockTime, momentWords, durationWords, fromNowWords } from '../time-words.js';

// The stages of a turn in the order they run (the plan's names of them); a turn turned away leaves the line at its check.
const RUN = ['queuing', 'qualifying', 'riding', 'exiting', 'done'];
// The properties the board reads by name (the park's tiles, a ride's day, a person's numbers): the world's own, as the Fair's rulebook names them.
const PARK = ['turnsToday', 'onRidesNow', 'inLinesNow', 'turnedAwayToday', 'ridesFinishedToday', 'parkAverageWaitSeconds', 'parkAverageTurnSeconds', 'salesToday'];
const RIDE_NOW = ['inLineNow', 'onItNow'];
const RIDE_DAY = ['turnsGiven', 'doneCount', 'turnedAwayCount', 'averageWaitSeconds', 'averageTurnSeconds'];
// (what tone a tile of the park is drawn in: how a person reads it at a glance)
const TONE = { turnsToday: 'turns', onRidesNow: 'riding', inLinesNow: 'queuing', turnedAwayToday: 'away', ridesFinishedToday: 'done', parkAverageWaitSeconds: 'time', parkAverageTurnSeconds: 'time', salesToday: 'sales' };

// How the board writes a value the world gives, for a person (exported for the test that holds every value on the board to the world's): a moment as a time
// of day on the world's day (another day says its day), a number of seconds as a length, a height of 0 cm as not known (the world's SUM over no height is 0:
// "0: not said"), yes and no in words, a blank as a dash.
export function valueText({ property, datatype, label, value, now, words }) {
  if (value == null || value === '') return '–';
  if (datatype === 'xsd:dateTime') return momentWords(value, now);
  if (/seconds/i.test(property) && Number.isFinite(Number(value))) return durationWords(Number(value), words);
  if (/\(cm\)$/.test(label ?? '') && Number.isFinite(Number(value))) return Number(value) === 0 ? '–' : words('fair-board-cm', { n: Number(value) });
  if (value === true || value === 'true') return words('derived-yes');
  if (value === false || value === 'false') return words('derived-no');
  return String(value);
}
// A label without the unit the value now carries ("average wait (seconds)" beside "6 s" reads "average wait").
const short = (text) => String(text ?? '').replace(/\s*\((seconds|cm)\)\s*$/, '').replace(/, 0 where it states none$/, '');

export function makeBoard({ root, words, onPick, heldBy = () => [], why = () => '' }) {
  let view = null, plan = null, lookedAt = 0, html = '';
  root.addEventListener('click', (e) => {
    const el = e.target.closest?.('[data-pick]');
    if (el) { e.preventDefault(); onPick(el.dataset.pick); return; }
    const rule = e.target.closest?.('[data-rule]');
    if (rule && rule.tagName === 'INPUT') onPick(null, { rule: rule.dataset.rule, on: rule.checked });
  });

  const prop = (id) => view.properties.find((p) => p.PropertyId === id);
  const label = (id) => prop(id)?.Label ?? id;
  const classLabel = (id) => view.classes.find((c) => c.id === id)?.label ?? view.definitions.find((d) => d.ClassDefinitionId === id)?.Label ?? id;
  const person = (id) => view.individuals.find((i) => i.id === id);
  const name = (id) => person(id)?.label ?? id;
  const raw = (id, property) => view.values.filter((v) => v.individual === id && v.property === property).pop() ?? null;
  const now = () => view.clock?.now ?? null;
  const shown = (property, value) => valueText({ property, datatype: prop(property)?.Datatype, label: label(property), value, now: now(), words });
  // A value of the world, titled with its name and formula; a dash when the world says none. One the world worked out has the explainer's i after it (where
  // it is held): a press on the i opens the rule and this row's values, down to what was stated.
  const cell = (id, property, { cls = '', text = null } = {}) => {
    const v = raw(id, property);
    const formula = prop(property)?.ValueFormula;
    const title = `${label(property)}${formula ? ` ${formula}` : ''}`;
    const value = `<span class="v${cls ? ` ${cls}` : ''}${v && v.value !== '' && v.value != null ? '' : ' none'}" data-value="${esc(id)}|${esc(property)}" title="${esc(title)}">${esc(text ?? shown(property, v?.value))}</span>`;
    return v?.at ? `<span class="marked">${value}${why(v.at)}</span>` : value;      // (the value and its i stay on one line, wherever the value stands)
  };
  const has = (id, property) => { const v = raw(id, property); return v != null && v.value != null && v.value !== ''; };
  const num = (id, property) => { const v = Number(raw(id, property)?.value); return Number.isFinite(v) ? v : null; };
  const face = (id, size = '') => { const i = person(id); return i?.image ? `<img class="face${size}" src="${esc(i.image)}" alt="">` : `<span class="face${size} initial">${esc(String(name(id)).slice(0, 1))}</span>`; };
  const pickable = (id, text = name(id), cls = '') => `<a href="#" class="pick${cls ? ` ${cls}` : ''}${plan.picked === id ? ' picked' : ''}" data-pick="${esc(id)}">${esc(text)}</a>`;
  const who = (id) => `<a href="#" class="who-chip${plan.picked === id ? ' picked' : ''}" data-pick="${esc(id)}">${face(id)}<span>${esc(name(id))}</span></a>`;
  // A row's words with values in it: the row's text, its {names} each one of the board's marked values (or plain words).
  const told = (key, parts) => esc(words(key)).replace(/\{(\w+)\}/g, (_, k) => parts[k] ?? '');
  const T = () => plan.terms;
  const members = (c) => view.totals?.members?.[c];
  const chainOf = (id) => {             // a thing's most specific class, then what it is a kind of, each stated or concluded
    const mine = view.isA.filter((m) => m.individual === id && view.classes.some((c) => c.id === m.class));     // (its classes; a defined class is a badge beside them)
    const sub = (c) => view.classes.find((x) => x.id === c)?.subClassOf ?? null;
    const start = mine.map((m) => m.class).find((c) => !mine.some((o) => sub(o.class) === c)) ?? mine[0]?.class;
    const out = [];
    for (let c = start; c && !out.includes(c); c = sub(c)) out.push(c);
    return out.map((c) => { const m = mine.find((x) => x.class === c); return `<span class="cls ${m?.stated ? 'stated' : 'concluded'}" title="${esc(m?.stated ? words('fair-board-stated') : words('fair-board-concluded', { rules: (m?.rules ?? []).join(', ') }))}">${esc(classLabel(c))}</span>`; }).join('<span class="sub">⊂</span>');
  };

  // The park at a glance: who is here and what is happening now, the day so far, and the world's clock.
  function park() {
    const p = plan.park;
    const tile = (tone, value, caption) => `<div class="tile" data-tone="${esc(tone)}">${value}<span class="caption">${esc(caption)}</span></div>`;
    const tiles = [
      tile('people', `<b class="big" data-members="${esc(T().person)}">${esc(members(T().person) ?? '–')}</b>`, words('fair-board-people-here')),
      tile('rides', `<b class="big" data-members="${esc(T().ride)}">${esc(members(T().ride) ?? '–')}</b>`, words('fair-board-rides-count')),
      ...(p ? PARK.filter((x) => prop(x)).map((x) => tile(TONE[x], cell(p, x, { cls: 'big' }), short(label(x)).replace(/ in the park$/, ''))) : []),
    ];
    const clock = view.clock;
    const state = !clock ? '' : clock.running ? words('fair-board-clock-running', { n: clock.speed }) : words('fair-board-clock-stopped');
    return `<section class="park"><div class="park-head"><div><span class="eyebrow">${esc(words('fair-board-park'))}</span><h2>${p ? pickable(p) : ''}</h2></div>
      <div class="clock-tile" data-running="${clock?.running ? 'yes' : 'no'}"><span class="eyebrow">${esc(words('fair-board-world-clock'))}</span><b class="clock" data-clock>${esc(clock?.now ? clockTime(clock.now) : '–')}</b><span class="caption">${esc(state)}</span></div></div>
      <div class="tiles">${tiles.join('')}</div></section>`;
  }

  // A card for each ride: what it is, who is in its line and on it now, the three stages it times, its limits now, and its day.
  function rides() {
    const card = (r) => {
      const limits = [has(r.id, T().minHeight) && num(r.id, T().minHeight) ? told('fair-board-at-least', { cm: cell(r.id, T().minHeight) }) : '',
        has(r.id, T().maxHeight) && num(r.id, T().maxHeight) ? told('fair-board-at-most', { cm: cell(r.id, T().maxHeight) }) : ''].filter(Boolean);
      const step = (property, stage) => `<span class="step" data-stage="${stage}"><small>${esc(words(`fair-board-step-${stage}`))}</small>${cell(r.id, property)}</span>`;
      const riders = r.riders.length ? r.riders.map(who).join('') : `<span class="quiet">${esc(words('fair-board-nobody-on'))}</span>`;
      const queue = r.queue.length ? `<div class="line-up"><small>${esc(words('fair-board-in-its-line'))}</small>${r.queue.map(who).join('')}</div>` : '';
      return `<article class="ride-card${plan.picked === r.id ? ' picked' : ''}" data-ride="${esc(r.id)}">
        <header>${pickable(r.id, name(r.id), 'ride-name')}${r.busy ? `<span class="busy">${esc(classLabel(T().busy))}</span>` : ''}<div class="chain">${chainOf(r.id)}</div></header>
        <div class="now">${RIDE_NOW.filter((x) => prop(x)).map((x) => `<div class="stat" data-tone="${x === 'onItNow' ? 'riding' : 'queuing'}">${cell(r.id, x, { cls: 'big' })}<span class="caption">${esc(short(label(x)))}</span></div>`).join('')}
          <div class="riders">${riders}</div></div>${queue}
        <div class="steps">${step(T().qualifySeconds, 'qualifying')}<i class="arrow">→</i>${step(T().rideSeconds, 'riding')}<i class="arrow">→</i>${step(T().exitSeconds, 'exiting')}</div>
        <div class="limits"><span class="caption">${esc(words('fair-board-limits-now'))}</span>${limits.length ? limits.join('<span class="dot-sep">·</span>') : `<span class="quiet">${esc(words('fair-board-no-limit'))}</span>`}</div>
        <dl class="day">${RIDE_DAY.filter((x) => prop(x)).map((x) => `<div><dt>${esc(short(label(x)))}</dt><dd>${cell(r.id, x)}</dd></div>`).join('')}</dl></article>`;
    };
    return `<section class="rides"><h2>${esc(words('fair-board-rides'))}</h2><div class="ride-cards">${plan.rides.map(card).join('')}</div></section>`;
  }

  // Each ride's height boards, in the order they went up: what each said and from when until when (what the world was told). The limits a turn was checked
  // against are the turn's own values (the person's), worked out by the world from the board in force at its check.
  function boards() {
    const withBoards = plan.rides.filter((r) => r.boards.length);
    if (!withBoards.length) return '';
    const board = (b) => `<li class="board-step${plan.picked === b.id ? ' picked' : ''}" data-board="${esc(b.id)}">
      <a href="#" class="limit" data-pick="${esc(b.id)}" title="${esc(name(b.id))}">${has(b.id, T().boardMin) ? told('fair-board-at-least', { cm: cell(b.id, T().boardMin) }) : ''}${has(b.id, T().boardMax) ? ` ${told('fair-board-at-most', { cm: cell(b.id, T().boardMax) })}` : ''}</a>
      <span class="when">${has(b.id, T().boardUntil) ? told('fair-board-board-span', { from: cell(b.id, T().boardFrom), until: cell(b.id, T().boardUntil) }) : `<span class="open">${told('fair-board-board-since', { from: cell(b.id, T().boardFrom) })}</span>`}</span></li>`;
    return `<section class="boards"><h2>${esc(words('fair-board-boards'))}</h2>${withBoards.map((r) => `<div class="board-line" data-board-of="${esc(r.id)}">${pickable(r.id, name(r.id), 'ride-name')}<ol>${r.boards.map(board).join('<li class="then" aria-hidden="true">→</li>')}</ol></div>`).join('')}</section>`;
  }

  function stands() {
    const row = (v) => `<div class="stand" data-vendor="${esc(v.id)}">${pickable(v.id, name(v.id), 'ride-name')}<div class="chain">${chainOf(v.id)}</div>
      ${prop('sales') ? `<div class="stat">${cell(v.id, 'sales', { cls: 'big' })}<span class="caption">${esc(label('sales'))}</span></div>` : ''}<div class="riders">${v.customers.map(who).join('') || `<span class="quiet">${esc(words('fair-board-none'))}</span>`}</div></div>`;
    return `<section class="stands"><h2>${esc(words('fair-board-stands'))}</h2>${plan.vendors.map(row).join('')}</section>`;
  }

  // One turn as a story: the ride and the stage it is in now, when they joined (and how long ago), a bar of its stages (each as long as the world says it
  // lasts: behind it, the one it is in, the ones ahead), the whole turn, and one sentence of what happened.
  function turn(t) {
    const away = t.stage === 'turnedAway', at = RUN.indexOf(t.stage);
    const where = (stage) => (away ? (stage === 'queuing' || stage === 'qualifying' ? 'past' : 'skipped') : at < 0 ? 'ahead' : RUN.indexOf(stage) < at ? 'past' : RUN.indexOf(stage) === at ? 'now' : 'ahead');
    const seg = (stage, property) => {
      const n = num(t.id, property) ?? 0;
      return `<span class="seg" data-seg="${stage}" data-where="${where(stage)}" style="flex-grow:${Math.max(n, 1)}"><small>${esc(words(`fair-board-step-${stage}`))}</small>${cell(t.id, property)}</span>`;
    };
    const segs = [seg('queuing', 'queueSeconds'), seg('qualifying', 'checkSeconds'),
      ...(away ? [`<span class="seg" data-seg="turnedAway" data-where="now"><small>${esc(words('fair-stage-turnedAway'))}</small></span>`] : [seg('riding', 'turnRideSeconds'), seg('exiting', 'turnExitSeconds')])];
    const ago = has(t.id, 'waitedSeconds') ? `<span class="ago" title="${esc(label('waitedSeconds'))}">${esc(fromNowWords(-num(t.id, 'waitedSeconds'), words))}</span>` : '';
    const left = t.left && !away && t.stage !== 'done' ? `<span class="left" data-countdown="${esc(t.id)}" data-left="${esc(t.left)}">${esc(words('fair-board-left', { d: durationWords(t.left, words) }))}</span>` : '';
    const parts = { rider: cell(t.id, 'riderHeightCm'), min: cell(t.id, T().checkedMin), max: cell(t.id, T().checkedMax), ahead: cell(t.id, T().ahead),
      wait: cell(t.id, 'queueSeconds'), front: cell(t.id, T().front), checked: cell(t.id, T().checked), ends: cell(t.id, T().ends), out: cell(t.id, T().out) };
    const story = !t.stage ? words('fair-no-time')
      : away ? told(t.tooTall && !t.tooShort ? 'fair-story-too-tall' : 'fair-story-too-short', parts)
        : told(`fair-story-${t.stage}`, parts);
    const checked = !away && t.stage && t.stage !== 'queuing' ? `<span class="checked">${told(has(t.id, T().checkedMax) ? 'fair-story-measured-both' : 'fair-story-measured', parts)}</span>` : '';
    return `<li class="turn${plan.picked === t.id ? ' picked' : ''}" data-turn="${esc(t.id)}" data-stage="${esc(t.stage ?? '')}">
      <div class="turn-head"><span class="dot" aria-hidden="true"></span>${pickable(t.id, name(t.on), 'ride-name')}<span class="stage" data-stage="${esc(t.stage ?? '')}">${esc(t.stage ? words(`fair-stage-${t.stage}`) : words('fair-no-time'))}</span>${left}
        <span class="joined">${told('fair-board-joined', { time: cell(t.id, T().joined) })} ${ago}</span></div>
      <div class="segments">${segs.join('')}<span class="whole"><small>${esc(words('fair-board-whole'))}</small>${cell(t.id, 'wholeTurnSeconds')}</span></div>
      <p class="story">${story}${checked}</p></li>`;
  }

  // What the world knows about one person: who they are (their face, classes and numbers), their afternoon (each turn, in the order they joined), and every
  // fact about them, stated or concluded (and by which rules).
  function dossier() {
    const people = `<nav class="people" aria-label="${esc(words('fair-board-people'))}">${plan.people.map((p) => who(p.id)).join('')}</nav>`;
    const turnPicked = plan.turns.find((x) => x.id === plan.picked);
    const id = turnPicked ? turnPicked.of : plan.people.some((p) => p.id === plan.picked) ? plan.picked : null;
    if (!id) return `<section class="dossier"><h2>${esc(words('fair-board-people'))}</h2>${people}<p class="hint">${esc(words('fair-board-pick'))}</p></section>`;
    const ruleName = (r) => view.rules.find((x) => x.RuleId === r)?.Label ?? r;
    const how = (f) => (f.stated ? `<i class="how stated">${esc(words('fair-board-stated'))}</i>` : `<i class="how concluded" title="${esc(words('fair-board-concluded', { rules: (f.rules ?? []).map(ruleName).join(', ') }))}">${esc((f.rules ?? []).map(ruleName).join(' · ') || words('fair-board-concluded', { rules: '' }))}</i>`);
    const isAs = view.isA.filter((m) => m.individual === id);
    const links = view.links.filter((l) => l.subject === id && !plan.turns.some((t) => t.id === l.object));
    const fact = (f, text) => `<li class="fact ${f.stated ? 'stated' : 'concluded'}"${f.key ? ` data-fact="${esc(f.key)}"` : ''}><span>${text}</span>${how(f)}</li>`;
    const facts = [
      ...isAs.map((m) => fact({ ...m, key: `${id}|isA|${m.class}` }, `<span class="cls">${esc(classLabel(m.class))}</span>`)),
      ...links.map((l) => fact({ ...l, key: `${l.subject}|${l.property}|${l.object}` }, `${esc(l.words || l.property)} ${pickable(l.object)}`)),
    ];
    const stated = view.values.filter((v) => v.individual === id && !v.derived);
    const derived = view.values.filter((v) => v.individual === id && v.derived);
    const stats = [...stated, ...derived].map((v) => `<div class="stat${v.derived ? ' derived' : ''}">${cell(id, v.property, { cls: 'big' })}<span class="caption">${esc(short(v.words || label(v.property)))}</span></div>`).join('');
    const p = plan.people.find((x) => x.id === id);
    const turns = (p?.turns ?? []).map(turn).join('');
    return `<section class="dossier" data-person="${esc(id)}">${people}
      <header class="who">${face(id, ' huge')}<div class="who-text"><h2>${esc(words('fair-board-person', { person: name(id) }))}</h2><div class="chain">${chainOf(id)}</div></div></header>
      <div class="stats">${stats}</div>
      <h3>${esc(words('fair-board-their-turns'))}</h3>${turns ? `<ol class="turns">${turns}</ol>` : `<p class="quiet">${esc(words('fair-board-no-turns'))}</p>`}
      <h3>${esc(words('fair-board-facts'))}</h3><ul class="facts">${facts.join('')}</ul></section>`;
  }

  // The machinery: a turn's state machine, the classes as a tree with their member counts and the defined classes, the rules (their switches are the gear's),
  // the kinds of fact with how they follow from each other, and what is stated against what is concluded.
  function machinery() {
    const kids = (c) => view.classes.filter((x) => x.subClassOf === c);
    const tree = (c) => `<li><span class="cls" data-class="${esc(c.id)}">${esc(c.label)}</span><b class="n" data-members="${esc(c.id)}">${esc(members(c.id) ?? 0)}</b>${kids(c.id).length ? `<ul>${kids(c.id).map(tree).join('')}</ul>` : ''}</li>`;
    const roots = view.classes.filter((c) => c.in !== false && (!c.subClassOf || !view.classes.some((x) => x.id === c.subClassOf)));
    const axioms = (view.axioms ?? []).filter((a) => a.kind === 'chain' || a.kind === 'inverse');
    const axiomWords = (a) => (a.kind === 'inverse' ? words('fair-board-inverse', { other: label(a.first) }) : words('fair-board-chain', { first: label(a.first), second: label(a.second) }) + (a.through ? ` ${words('fair-board-through', { class: classLabel(a.through) })}` : ''));
    const props = view.properties.filter((p) => p.PropertyKind !== 'type' && !p.ValueFormula && p.IsOutOfOntology !== true).map((p) => `<tr><td class="kind">${esc(p.Label)}</td><td>${p.DomainClass || p.RangeClass || p.Datatype ? `${esc(p.DomainClass ? classLabel(p.DomainClass) : '')}<span class="to">→</span>${esc(p.RangeClass ? classLabel(p.RangeClass) : p.Datatype ?? '')}` : ''}</td>
      <td>${[p.IsSymmetric ? words('fair-board-symmetric') : '', p.IsTransitive ? words('fair-board-transitive') : '', ...axioms.filter((a) => a.property === p.PropertyId).map(axiomWords)].filter(Boolean).map((x) => `<span class="axiom">${esc(x)}</span>`).join('')}</td></tr>`).join('');
    const defs = view.definitions.map((d) => `<li><div><span class="cls defined">${esc(d.Label)}</span><b class="n" data-members="${esc(d.ClassDefinitionId)}">${esc(members(d.ClassDefinitionId) ?? 0)}</b></div><span class="meaning">${esc(d.Meaning ?? '')}</span></li>`).join('');
    // (a rule that a link the world keeps needs is locked here as it is in the gear: one rule, one switch; heldBy is the gear's own reading, world-tools.js picks)
    const rules = view.rules.map((r) => { const by = r.IsEnabled ? heldBy(view, r.RuleId) : []; return `<label class="rule${by.length ? ' held' : ''}"${by.length ? ` title="${esc(words('pick-locked', { links: by.join(', ') }))}"` : ''}><input type="checkbox" data-rule="${esc(r.RuleId)}"${r.IsEnabled ? ' checked' : ''}${by.length ? ' disabled' : ''}><span class="track" aria-hidden="true"></span><span>${esc(r.Label ?? r.RuleId)}</span></label>`; }).join('');
    const counts = `<span class="count stated"><b>${esc(view.totals?.CountOfStatedFacts ?? '–')}</b> ${esc(words('fair-board-stated'))}</span><span class="count concluded"><b>${esc(view.totals?.CountOfConclusions ?? '–')}</b> ${esc(words('fair-board-concluded-count'))}</span>`;
    return `<section class="machinery"><div class="machinery-head"><h2>${esc(words('fair-board-machinery'))}</h2><div class="counts">${counts}</div></div><div class="cols">
      <div class="panel machine-panel"><h3>${esc(words('fair-board-machine'))}</h3>${machine()}<p class="hint">${esc(words('fair-board-machine-note'))}</p></div>
      <div class="panel"><h3>${esc(words('fair-board-classes'))}</h3><ul class="tree">${roots.map(tree).join('')}</ul><h3>${esc(words('fair-board-definitions'))}</h3><ul class="defs">${defs}</ul></div>
      <div class="panel"><h3>${esc(words('fair-board-rules'))}</h3><div class="rules">${rules}</div><h3>${esc(words('fair-board-properties'))}</h3><table class="props">${props}</table></div></div></section>`;
  }

  // The stage formula, laid out one IF to a line (its text, as the world says it).
  const laidOut = (f) => {
    let out = '', depth = 0;
    for (let i = 0; i < f.length; i++) {
      const c = f[i];
      if (f.startsWith('IF(', i) && i > 1) { out += `\n${'  '.repeat(depth)}`; }
      if (c === '(') depth++;
      if (c === ')') depth--;
      out += c;
    }
    return out.trim();
  };
  // A turn's stages as boxes, each with how many turns are in it now; an arrow from one to the next carries the moment that ends the stage, its formula
  // on hover; under them the stage's own formula.
  function machine() {
    const t = T(), W = 236, H = 58;
    const box = (role, x, y) => `<g class="state" data-stage="${esc(role)}" transform="translate(${x} ${y})"><rect class="body" x="${-W / 2}" y="${-H / 2}" width="${W}" height="${H}" rx="14"/><rect class="stripe" x="${-W / 2}" y="${-H / 2}" width="8" height="${H}" rx="4"/>
      <text class="name" x="${-W / 2 + 20}" y="6">${esc(classLabel(t[role]))}</text><circle class="badge" cx="${W / 2 - 24}" cy="0" r="15"/><text class="n" x="${W / 2 - 24}" y="6">${esc(members(t[role]) ?? 0)}</text></g>`;
    const arrow = (x1, y1, x2, y2, text, property, cls = '') => {
      // (words across go over the boxes' tops: they are wider than the gap; words down go beside the arrow, on its left in the last column, clear of the edge)
      const across = y1 === y2, left = !across && x1 > 600, tx = across ? (x1 + x2) / 2 : left ? x1 - 12 : x1 + 12, ty = across ? y1 - H / 2 - 10 : (y1 + y2) / 2 + 5;
      return `<g class="move${cls ? ` ${cls}` : ''}"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#board-arrow${cls ? `-${cls}` : ''})"/><text x="${tx}" y="${ty}" class="${across ? '' : left ? 'side left' : 'side'}"><title>${esc(prop(property)?.ValueFormula ?? '')}</title>${esc(text)}</text></g>`;
    };
    const stage = prop(t.stage)?.ValueFormula ?? '';
    const X = [128, 450, 772], Y = [70, 180, 290];
    return `<svg class="machine" viewBox="0 0 900 330" role="img" aria-label="${esc(words('fair-board-machine'))}"><defs>
      <marker id="board-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z"/></marker>
      <marker id="board-arrow-no" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z"/></marker></defs>
      ${arrow(X[0] + W / 2, Y[0], X[1] - W / 2 - 4, Y[0], label(t.front), t.front)}${arrow(X[1] + W / 2, Y[0], X[2] - W / 2 - 4, Y[0], words('fair-board-fits'), t.checked)}
      ${arrow(X[1], Y[0] + H / 2, X[1], Y[1] - H / 2 - 4, words('fair-board-does-not-fit'), t.checked, 'no')}${arrow(X[2], Y[0] + H / 2, X[2], Y[1] - H / 2 - 4, label(t.ends), t.ends)}${arrow(X[2], Y[1] + H / 2, X[2], Y[2] - H / 2 - 4, label(t.out), t.out)}
      ${box('queuing', X[0], Y[0])}${box('qualifying', X[1], Y[0])}${box('riding', X[2], Y[0])}${box('turnedAway', X[1], Y[1])}${box('exiting', X[2], Y[1])}${box('done', X[2], Y[2])}</svg>
      <figure class="formula"><figcaption>${esc(label(t.stage))}</figcaption><pre>${esc(laidOut(stage))}</pre></figure>`;
  }

  return {
    render(v, p, picked) {
      view = v; plan = { ...p, picked };
      const next = `${park()}<div class="middle"><div class="lhs">${rides()}<div class="pair">${boards()}${stands()}</div></div>${dossier()}</div>${machinery()}`;
      if (next === html) return;                       // (drawn again only when it says something else: a look every couple of seconds must not undo a hover)
      const scrolled = root.querySelector('.dossier')?.scrollTop ?? 0;      // (the person's panel scrolls inside itself, and stays where it was scrolled to)
      html = next; root.innerHTML = next; lookedAt = Date.now();
      const d = root.querySelector('.dossier'); if (d) d.scrollTop = scrolled;
    },
    // Between two looks a turn's time left goes down at the clock's speed (drawing only, as the picture's rings do).
    tick() {
      if (!view) return;
      for (const el of root.querySelectorAll('[data-countdown]')) {
        const left = Math.max(0, Math.ceil(Number(el.dataset.left) - passed(view.clock, lookedAt)));
        el.textContent = words('fair-board-left', { d: durationWords(left, words) });
      }
    },
  };
}
