// The HermiT validator (see index.html, notes/the-validator.md): the world from one thing's point of view, walked from thing to thing.
//
// This page decides nothing. What it shows of the thing in the middle is the server's answer about that one thing (GET /api/validator?thing=): its lines
// (what it is, what is on record, what follows, what is worked out, a contradiction it is in), its blanks, what the reasoner alone holds, the questions
// asked of the world about it; and, once the check is back (&check=1), who vouches for each line and every sentence said about it. The page lays them
// out: the thing in the middle, each thing it is linked to once as a door with the lines between the two, doors of the same kinds of link together.
// What it changes is said as the fact it is (POST /api/world/edit), through the pieces every visualizer shares: the State a fact popup (fact-pop.js),
// the card (street/scene/card.js) and the world's bar (street/scene/worldbar.js). It names no class, no property and no table.
import { cardPopup, visibleBox } from '../street/scene/card.js';
import { worldBar } from '../street/scene/worldbar.js';
import { momentWords, instantMs, clockTime } from '../time-words.js';
import { tellOtherPages, onOtherPages } from '../world-changes.js';

const $ = (id) => document.getElementById(id);
const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const params = new URLSearchParams(location.search);
const WINDOW = params.get('frame') === 'window';            // opened over another page by the header's Ask HermiT
const Tools = window.WorldTools;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

let backend = params.get('backend') || '';                  // the engine the point of view is worked out on ('': the one the app runs)
let world = null;            // the world's own answer (GET /api/world): its words, its cast with their pictures, what the shared pieces read
let pov = null;              // the server's answer about the thing in the middle
let checked = null;          // { thing, rowsAt, boot }: what the marks on the page were checked for; null while a check is out
let questions = null;        // { thing, rowsAt, answer | error }: the questions asked of the world about the thing
let engines = [];            // the platform's engines (GET /api/engines)
let parts = null;            // the widgets the catalog says the validator implements
let trail = [];              // the way here: the things walked through, the last the one in the middle
let asking = 0, looking = false, lit = null, slow = null;
const marks = new Map();     // line id -> vouch, of the last check (kept while the rows stand, so a look between checks keeps its marks)

const words = (key, values) => {
  const t = world?.texts?.[key];
  if (t == null) throw new Error(`The world has no page text ${key}`);
  return values ? t.replace(/\{(\w+)\}/g, (_, k) => values[k]) : t;
};
const say = (text, bad = true) => { const m = $('message'); m.textContent = text || ''; m.classList.toggle('bad', !!text && bad); };
const draws = (part) => parts === null || parts.has(part);     // (what the catalog says it implements; before the catalog answered, nothing is held back)

async function api(method, url, body) {
  const res = await fetch(url, { method, headers: { 'content-type': 'application/json', ...(backend ? { 'X-ERB-Backend': backend } : {}) }, body: body ? JSON.stringify(body) : undefined });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || `${method} ${url} answered ${res.status}`);
  return json;
}
const person = (id) => world.individuals.find((i) => i.id === id) ?? null;
const nameOf = (id) => person(id)?.label ?? world.classes.find((c) => c.id === id)?.label ?? id;
const face = (id, size = '') => {
  const row = person(id), initial = [...String(row?.label || id)][0].toUpperCase();
  return row?.image ? `<span class="face ${size}"><img src="${esc(row.image)}" alt="" referrerpolicy="no-referrer"></span>` : `<span class="face nopic ${size}">${esc(initial)}</span>`;
};

// ------------------------------------------------------------------ who vouches: the mark a line wears
const GLYPH = { stated: '●', hermit: '✓', engines: '≡', 'hermit-only': '↺', difference: '≠', nobody: '?', open: '?', pending: '' };
// (a line on record wears its mark before the check is back: that somebody stated it is the world's own answer, and needs nobody else)
const ON_RECORD = { by: 'stated', hermit: null, engines: null };
const vouchOf = (line) => line.vouch ?? marks.get(line.id) ?? (line.stated === true ? ON_RECORD : null);
function markTitle(line, v) {
  if (!v) return words('validator-mark-pending');
  if (v.by === 'open') return words(v.hermit === true ? 'validator-mark-open-hermit' : 'validator-mark-open');
  if (v.by === 'difference') {
    // (both sides are said: what each produced, never only that they differ)
    const d = v.detail ?? {}, list = (xs, none) => (xs === null || xs === undefined ? words(none) : xs.length ? xs.join(', ') : words('validator-detail-none'));
    const side = { subject: d.subject ?? '', property: d.property ?? '', world: list(d.world, 'validator-detail-none'), hermit: list(d.hermit, line.kind === 'value' ? 'validator-detail-no-say' : 'validator-detail-not-asked') };
    if (v.engines === false) return words('validator-mark-difference-engines', { ...side, values: v.values ? Object.entries(v.values).map(([k, x]) => `${world.engineLabels?.[k] ?? k}: ${JSON.stringify(x)}`).join(', ') : '' });
    return words(line.part === 'reasoner' ? 'validator-mark-difference-reasoner' : 'validator-mark-difference-hermit', side);
  }
  if (v.by === 'hermit') return words(pov?.audit?.hermit?.aside ? 'validator-mark-hermit-aside' : 'validator-mark-hermit');
  // (why the engines alone vouch for the line is the server's: a definition the file HermiT reads does not state, a formula's value, or no answer)
  if (v.by === 'engines' && v.why === 'beyond-owl') { const d = v.detail ?? {}; return words('validator-mark-engines-beyond-owl', { subject: d.subject ?? '', property: d.property ?? '', hermit: d.hermit?.length ? d.hermit.join(', ') : words('validator-detail-none') }); }
  if (v.by === 'engines' && v.why) return words(`validator-mark-engines-${v.why}`, v.why === 'definition' ? { why: v.notInOwl } : undefined);
  return words(`validator-mark-${v.by}`);
}
const differs = (line) => { const v = vouchOf(line); return v?.by === 'difference' ? `<small class="differs">${esc(markTitle(line, v))}</small>` : ''; };
const mark = (line) => { const v = vouchOf(line), by = v ? v.by : 'pending'; return `<span class="mark" data-by="${by}" title="${esc(markTitle(line, v))}" role="img" aria-label="${esc(markTitle(line, v))}">${GLYPH[by]}</span>`; };
// A line's "why": the explainer's own mark on the cell that holds it (the rule behind it and the values it came from, down to what was stated).
const why = (line) => (line.at ? `<span class="why-icon" role="img" aria-label="${esc(words('explain-icon'))}" data-er-dag="${esc(line.at.table)}.${esc(line.at.field)}" data-er-row="${esc(line.at.key)}">i</span>` : '');
const cross = (line) => (line.takeBack ? `<button type="button" class="x" data-take-back="${esc(line.id)}" title="${esc(words('validator-take-back'))}" aria-label="${esc(words('validator-take-back'))}">×</button>` : '');
const ring = (line) => (line.putOnRecord ? `<button type="button" class="ring" data-put-on-record="${esc(line.id)}" title="${esc(words('validator-put-on-record'))}" aria-label="${esc(words('validator-put-on-record'))}"></button>` : '');
const how = (line) => (line.rules?.length ? words('validator-rule', { rule: line.rules.map((r) => r.label).join(', ') }) : line.definition ? words('validator-definition') : line.formula ? words('validator-formula') : '');
const byOf = (line) => vouchOf(line)?.by ?? 'pending';

// ------------------------------------------------------------------ the top: the way here, the engine, the check
function drawTop() {
  const crumbs = trail.map((id, i) => (i === trail.length - 1
    ? `<span class="crumb here" aria-current="true">${face(id, 'mini')}<b>${esc(nameOf(id))}</b></span>`
    : `<button type="button" class="crumb" data-walk="${esc(id)}" data-back="${i}" title="${esc(words('validator-door-walk', { name: nameOf(id) }))}">${face(id, 'mini')}<span>${esc(nameOf(id))}</span></button>`));
  $('trail').setAttribute('aria-label', words('validator-trail-label'));
  $('trail').innerHTML = `<button type="button" id="back" title="${esc(words('validator-back'))}" aria-label="${esc(words('validator-back'))}"${trail.length > 1 ? '' : ' disabled'}>‹</button>${crumbs.join('<i class="sep">›</i>')}`;
  $('lede').textContent = words('validator-lede');
  $('engine-label').textContent = words('validator-engine-label');
  const now = pov?.engine ?? backend;
  const took = new Map((pov?.audit?.engines?.engines ?? []).map((e) => [e.id, e.ms]));
  $('engines').innerHTML = engines.map((e) => {
    const ms = e.id === now ? pov?.ms : took.get(e.id);
    return `<button type="button" data-engine="${esc(e.id)}" aria-pressed="${e.id === now}"${e.ok ? '' : ' disabled'} title="${esc(e.ok ? `${e.label}: ${e.description}` : words('validator-engine-unavailable', { engine: e.label, reason: e.reason }))}">${esc(world.engineLabels?.[e.id] ?? e.label)}${ms != null ? ` <small>${esc(words('validator-ms', { ms }))}</small>` : ''}</button>`;
  }).join('');
  const clock = pov?.clock ?? world.clock;
  $('clock').hidden = !clock?.now;
  if (clock?.now) { $('clock').textContent = words(clock.running ? 'validator-clock-running' : 'validator-clock-stopped', { time: clockTime(clock.now) }); $('clock').title = words('hall-clock', { time: momentWords(clock.now, null) }); }
  $('again').textContent = words('validator-again');
  $('again').title = words('validator-again-title');
  $('again').disabled = checked === null;
}

// ------------------------------------------------------------------ the verdict: the count, who vouches for how many, what was said
function drawVerdict() {
  const a = pov.audit, name = pov.thing.label;
  const clashes = pov.lines.filter((l) => l.part === 'contradiction').length;
  // What the seal says is the server's word (audit.state): good, clash, bad, partial (the engines alone: HermiT gave no answer), empty (nothing is said
  // of the thing, so nothing was checked). Until the check is back it turns, unless there is nothing to check.
  const state = a ? a.state : pov.lines.length ? 'checking' : 'empty';
  // (a contradiction the thing is part of is the world's own finding, a line of the answer before anybody else is asked: the red is there at once, on the
  // press that made it, and what turns meanwhile is the check of who else finds it)
  const early = !a && clashes > 0;
  $('verdict').dataset.state = early ? 'clash' : state;
  $('verdict').classList.toggle('still-checking', early);
  $('seal').textContent = { good: '✓', bad: '≠', clash: '!', partial: '~', empty: '–', checking: '' }[early ? 'clash' : state];
  $('seal').title = words(`validator-seal-${early ? 'clash' : state}`);
  $('headline').textContent = a ? a.headline : early ? words(clashes === 1 ? 'validator-headline-clash' : 'validator-headline-clash-many', { name, count: clashes }) : !pov.lines.length ? words('validator-headline-none', { name }) : words(pov.lines.length === 1 ? 'validator-checking-one' : 'validator-checking', { lines: pov.lines.length, name });
  if (!draws('Vouchers')) { $('tally').innerHTML = ''; $('says').innerHTML = ''; return; }
  // (a contradiction has a chip of its own, and is not counted a second time under whoever finds it too)
  const all = [...pov.lines.filter((l) => l.part !== 'contradiction'), ...(pov.reasonerOnly ?? [])];
  const n = (by) => all.filter((l) => byOf(l) === by).length;
  // (a chip is a count of lines that wear that mark: a count of none is no chip, so nobody reads "0 the engines agree" as the engines not agreeing)
  const item = (by, key) => { const c = n(by); return c ? `<li data-by="${by}"${lit === by ? ' class="lit"' : ''} tabindex="0" title="${esc(by === 'pending' ? words('validator-mark-pending') : by === 'difference' ? '' : markTitle({}, { by }))}"><span class="mark" data-by="${by}">${GLYPH[by]}</span><b>${c}</b> ${esc(words(key))}</li>` : ''; };
  $('tally').innerHTML = (clashes ? `<li class="clash" data-by="contradiction"><span class="mark" data-by="difference">!</span><b>${clashes}</b> ${esc(words('validator-tally-contradiction'))}</li>` : '') + item('stated', 'validator-tally-stated') + item('hermit', 'validator-tally-hermit') + item('engines', 'validator-tally-engines')
    + item('difference', 'validator-tally-difference') + item('nobody', 'validator-tally-nobody') + item('pending', 'validator-tally-pending') + item('hermit-only', 'validator-tally-hermit-only');
  $('says').innerHTML = a
    ? a.says.map((s) => `<li class="${esc(s.tone)}" data-about="${esc(s.about)}">${esc(s.text)}</li>`).join('')
      + (a.hermit.ms != null && a.engines.ms != null ? `<li class="quiet" data-about="timing">${esc(words('validator-checked', { engine: world.engineLabels?.[pov.engine] ?? pov.engine, hermit: a.hermit.ms, engines: a.engines.ms }))}${pov.clock?.running && a.engines.compared ? ` ${esc(words('validator-clock-runs'))}` : ''}</li>` : '')
    : pov.lines.length ? `<li class="quiet working">${esc(words('validator-checking-who'))}</li><li class="quiet slow" hidden>${esc(words('validator-checking-first'))}</li>` : '';
  // (a check that is still out after three seconds is the first of this world since the app started: each engine's part is being made, and the page says so)
  clearTimeout(slow);
  if (!a && pov.lines.length) slow = setTimeout(() => { const li = document.querySelector('#says .slow'); if (li) li.hidden = false; }, 3000);
}

// ------------------------------------------------------------------ the middle: the thing itself
const valueText = (line) => {
  const v = line.value;
  if (v === true || v === 'true') return words('derived-yes');
  if (v === false || v === 'false') return words('derived-no');
  if (line.shape === 'instant' && Number.isFinite(instantMs(v))) return momentWords(v, world.clock?.now ?? null);
  return String(v);
};
function valueRow(line) {
  const label = `${pov.thing.label} ${line.words}`;
  if (line.part === 'worked-out') {
    return `<li class="line" data-line="${esc(line.id)}" data-by="${byOf(line)}"><span class="wording">${esc(line.words)}</span><b class="value worked" title="${esc(line.formula ? words('derived-title', { formula: line.formula }) : '')}">${esc(valueText(line))}</b>${mark(line)}${why(line)}${differs(line)}</li>`;
  }
  // (a value on record is changed where it stands: a yes is a ticked box, anything else is typed; a moment is typed as the world reads it and said beside the box as a person reads it)
  const box = line.shape === 'yes-no'
    ? `<input type="checkbox" data-value="${esc(line.property)}" data-was="${String(line.value) === 'true' ? 'true' : ''}"${String(line.value) === 'true' ? ' checked' : ''} aria-label="${esc(label)}">`
    : `${line.shape === 'instant' && Number.isFinite(instantMs(line.value)) ? `<small class="as-time">${esc(valueText(line))}</small>` : ''}<input type="${line.shape === 'number' ? 'number' : 'text'}" data-shape="${esc(line.shape)}" data-value="${esc(line.property)}" data-was="${esc(line.value)}" value="${esc(line.value)}" aria-label="${esc(label)}">`;
  return `<li class="line" data-line="${esc(line.id)}" data-by="${byOf(line)}"><span class="wording">${esc(line.words)}</span>${box}${mark(line)}${differs(line)}</li>`;
}
function drawMe() {
  const id = pov.thing.id, name = pov.thing.label;
  const of = (part) => pov.lines.filter((l) => l.part === part);
  const section = (part, title, body, extra = '') => (body ? `<section class="part" data-part="${part}"><h3>${esc(title)}${extra}</h3>${body}</section>` : '');
  const is = of('is').map((l) => `<span class="chip is ${esc(l.state)}" data-line="${esc(l.id)}" data-by="${byOf(l)}" title="${esc([how(l), l.definition?.meaning].filter(Boolean).join(': '))}">${esc(l.words)}<small>${esc(words(l.state === 'stated' ? 'stated-tag' : l.state === 'defined' ? 'defined-tag' : 'concluded-tag'))}</small>${mark(l)}${l.stated ? '' : why(l)}${cross(l)}${ring(l)}</span>`).join('');
  const record = of('record').filter((l) => l.kind === 'value');
  // (as on a card: a helper value the world's arithmetic reads is folded, and so is a yes or no worked out as no: in an open world a fact is true or
  // not known, and a list of every "no" hides the lines that say something. Folded lines are checked and counted like the others.)
  const isNo = (l) => l.shape === 'yes-no' && String(l.value) === 'false';
  const worked = of('worked-out'), shown = worked.filter((l) => !l.working && !isNo(l)), noes = worked.filter((l) => !l.working && isNo(l)), workings = worked.filter((l) => l.working);
  const clashes = of('contradiction');
  const only = pov.reasonerOnly ?? [];
  const near = pov.blanks.filter((b) => b.near), far = pov.blanks.filter((b) => !b.near);
  const blank = (b) => (b.fill
    ? `<button type="button" class="blank" data-blank="${esc(b.property)}" data-line="${esc(b.id)}" title="${esc(words('validator-fill', { name }))}"><span class="plus">+</span>${esc(b.words)}${vouchOf(b) ? mark(b) : ''}</button>`
    : `<span class="blank worked" data-line="${esc(b.id)}" title="${esc(b.formula ? words('derived-title', { formula: b.formula }) : '')}">${esc(b.words)}${vouchOf(b) ? mark(b) : ''}</span>`);
  const q = questions && questions.thing === id ? questions : null;
  const answer = (a) => `<b class="answer" data-answer="${esc(a)}">${esc(words(`validator-answer-${a}`))}</b>`;
  const asked = (row) => {
    const got = q?.answer?.questions?.find((x) => x.id === row.id);
    if (q?.error) return `<p class="q-said bad">${esc(q.error)}</p>`;
    if (q?.answer && !q.answer.ran) return `<p class="q-said">${esc(words('validator-q-not-asked', { reason: q.answer.reason }))}</p>`;
    if (!got) return `<p class="q-said working">${esc(words('validator-q-asking'))}</p>`;
    if (!got.asked) return `<p class="q-said quiet">${esc(got.needs?.rules ? words('validator-q-needs-rules', { rules: got.needs.rules.join(', ') }) : got.needs?.kind ? words('validator-q-needs-kind', { kind: got.needs.kind }) : words('validator-q-not-asked', { reason: got.reason }))}</p>`;
    return `<dl class="answers" data-agree="${got.hermitAgrees && got.engineAgrees}"><div><dt>${esc(words('validator-q-world'))}</dt><dd>${answer(got.engine)}</dd></div><div><dt>${esc(words('validator-q-hermit'))}</dt><dd>${answer(got.hermit)}</dd></div>`
      + `<div><dt>${esc(words('validator-q-closed'))}</dt><dd>${answer(got.closedWorld)}</dd></div><div><dt>${esc(words('validator-q-closed-rl'))}</dt><dd>${answer(got.afterRL)}</dd></div></dl>`
      // (an open world never says no, and HermiT can: the pair "not known" and "does not hold" is the expected one, said so it is not read as a disagreement)
      + (got.engine === 'not-known' && got.hermit === 'does-not-hold' ? `<p class="q-said quiet">${esc(words('validator-q-open-world'))}</p>` : '');
  };
  // (what was expected of a question is said as it stands while the world still answers so; a world that has since been told more says the question is behind it)
  const expected = (row) => { const got = q?.answer?.questions?.find((x) => x.id === row.id); const moved = got?.asked && !(got.hermitAgrees && got.engineAgrees);
    return `<small${moved ? ' class="moved"' : ''}>${esc(words(moved ? 'validator-q-expected-other' : 'validator-q-expected', { answer: words(`validator-answer-${row.expected}`) }))}</small>`; };
  $('me').dataset.thing = id;
  $('me').innerHTML = `
    <div class="me-top${clashes.length ? ' clash' : ''}">
      <div class="me-face" id="me-face" data-thing="${esc(id)}">${face(id, 'big')}<button type="button" id="pencil" title="${esc(words('validator-pencil', { name }))}" aria-label="${esc(words('validator-pencil', { name }))}"><svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M11.2 2.3l2.5 2.5-8 8-3.2.7.7-3.2 8-8z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg></button></div>
      <h2 id="me-name">${esc(name)}</h2>
      ${is && draws('PointOfView') ? `<div class="me-is" data-part="is"><span class="wording">${esc(words('validator-part-is'))}</span>${is}</div>` : ''}
    </div>
    ${clashes.map((c) => `<section class="part clash" data-part="contradiction" data-line="${esc(c.id)}" data-by="${byOf(c)}"><h3>${esc(words('validator-part-contradiction'))}${mark(c)}${why(c)}</h3><p class="sentence">${esc(c.sentence)}</p>${c.axiom ? `<p class="axiom">${esc(c.axiom)}</p>` : ''}${vouchOf(c) ? `<p class="who">${esc(words(`validator-contradiction-${vouchOf(c).by}`))}</p>` : ''}</section>`).join('')}
    ${draws('Questions') ? section('questions', words('validator-part-questions'), pov.questions.length ? `<ul class="questions">${pov.questions.map((row) => `<li data-question="${esc(row.id)}"><p class="q">${esc(row.question)} ${expected(row)}</p>${asked(row)}</li>`).join('')}</ul>` : '') : ''}
    ${draws('PointOfView') ? section('record', words('validator-part-record'), record.length ? `<ul class="lines">${record.map(valueRow).join('')}</ul>` : '') : ''}
    ${draws('PointOfView') ? section('worked-out', words('validator-part-worked-out'), worked.length ? `<ul class="lines">${shown.map(valueRow).join('')}</ul>${noes.length ? `<details class="fold" data-fold="noes"><summary>${esc(words('validator-noes', { n: noes.length }))}</summary><ul class="lines">${noes.map(valueRow).join('')}</ul></details>` : ''}${workings.length ? `<details class="fold" data-fold="workings"><summary>${esc(words('validator-workings', { n: workings.length }))}</summary><ul class="lines">${workings.map(valueRow).join('')}</ul></details>` : ''}` : '') : ''}
    ${draws('Vouchers') ? section('reasoner', words('validator-part-reasoner'), only.length ? `<ul class="lines">${only.map((l) => `<li class="line" data-line="${esc(l.id)}" data-by="${byOf(l)}"><span class="said">${l.kind === 'class' ? `${esc(nameOf(l.subject))} ${esc(Tools.isWording('is a', l.words))} ${esc(l.words)}` : `${l.subject === id ? esc(nameOf(l.subject)) : `<button type="button" class="to" data-walk="${esc(l.subject)}">${esc(nameOf(l.subject))}</button>`} ${esc(l.words)} ${l.object === id ? esc(nameOf(l.object)) : `<button type="button" class="to" data-walk="${esc(l.object)}">${esc(nameOf(l.object))}</button>`}`}</span><small>${esc(words(`validator-why-${l.why}`))}</small>${mark(l)}${differs(l)}</li>`).join('')}</ul>` : '') : ''}
    ${draws('Blanks') ? section('not-known', words('validator-part-not-known'), `<div class="blanks">${near.map(blank).join('')}<button type="button" class="blank state" id="state" title="${esc(words('validator-state-title', { name }))}"><span class="plus">+</span>${esc(words('validator-state'))}</button></div>${far.length ? `<details class="fold"><summary>${esc(words('validator-more-kinds', { n: far.length }))}</summary><div class="blanks">${far.map(blank).join('')}</div></details>` : ''}`) : ''}`;
}

// ------------------------------------------------------------------ the doors: every thing it is linked to, once, with the lines between the two
function drawDoors() {
  const id = pov.thing.id, name = pov.thing.label;
  // (a part the catalog does not say the validator implements is not drawn, and the page says so where it would stand)
  if (!draws('Doors')) { $('left').innerHTML = ''; $('right').innerHTML = `<p class="none">${esc(words('validator-not-drawn'))}</p>`; return; }
  const order = new Map(world.properties.map((p, i) => [p.PropertyId, i]));
  const doors = new Map();
  for (const l of pov.lines) {
    if (l.kind !== 'link') continue;
    if (!doors.has(l.other)) doors.set(l.other, { id: l.other, lines: [], clash: false });
    doors.get(l.other).lines.push(l);
  }
  for (const c of pov.lines) if (c.part === 'contradiction' && c.other && doors.has(c.other)) doors.get(c.other).clash = true;
  for (const d of doors.values()) {
    d.lines.sort((a, b) => (a.way === b.way ? 0 : a.way === 'out' ? -1 : 1) || (order.get(a.property) ?? 0) - (order.get(b.property) ?? 0));
    d.kinds = d.lines.map((l) => `${l.way}:${l.property}`).join(' ');
    d.rank = Math.min(...d.lines.map((l) => order.get(l.property) ?? 0));
  }
  // Doors linked by the same kinds of fact stand together, under those kinds' words said from the middle's side.
  const groups = new Map();
  for (const d of doors.values()) { if (!groups.has(d.kinds)) groups.set(d.kinds, { kinds: d.kinds, rank: d.rank, doors: [], title: [...new Map(d.lines.map((l) => [`${l.way}:${l.property}`, words(l.way === 'out' ? 'validator-out' : 'validator-in', { name, words: l.words })])).values()] }); groups.get(d.kinds).doors.push(d); }
  const sorted = [...groups.values()].sort((a, b) => a.rank - b.rank || a.kinds.localeCompare(b.kinds));
  for (const g of sorted) g.doors.sort((a, b) => world.individuals.findIndex((i) => i.id === a.id) - world.individuals.findIndex((i) => i.id === b.id));
  // The groups are shared between the two sides, in their order, so each side carries about half of the lines. A group that is most of them by itself
  // (a school and everybody who attends it) stands on both sides, half of its doors on each.
  const weight = (g) => 1.2 + g.doors.reduce((n, d) => n + 0.8 + d.lines.length * 0.5, 0);
  const total = sorted.reduce((n, g) => n + weight(g), 0);
  for (let i = 0; i < sorted.length; i++) {
    const g = sorted[i];
    if (g.doors.length < 6 || weight(g) < total * 0.6) continue;
    const half = Math.ceil(g.doors.length / 2);
    sorted.splice(i, 1, { ...g, doors: g.doors.slice(0, half) }, { ...g, doors: g.doors.slice(half) });
    break;
  }
  const left = [], right = [];
  let at = 0;
  for (const g of sorted) { (at + weight(g) / 2 <= total / 2 ? left : right).push(g); at += weight(g); }
  if (!left.length && right.length > 1) left.push(right.shift());
  const came = trail.length > 1 ? trail[trail.length - 2] : null;
  const door = (d) => {
    const solid = d.lines.some((l) => l.stated);
    return `<div class="door ${solid ? 'stated' : 'concluded'}${d.clash ? ' clash' : ''}${d.id === came ? ' came' : ''}" role="button" tabindex="0" data-door="${esc(d.id)}" data-thing="${esc(d.id)}" data-walk="${esc(d.id)}" title="${esc(words('validator-door-walk', { name: nameOf(d.id) }))}">
      ${face(d.id)}
      <div class="door-text"><b class="door-name">${esc(nameOf(d.id))}${d.id === came ? `<small class="came-tag">${esc(words('validator-door-came'))}</small>` : ''}</b>
      ${d.lines.map((l) => `<span class="door-line ${l.stated ? 'stated' : 'concluded'}" data-line="${esc(l.id)}" data-by="${byOf(l)}" title="${esc([l.way === 'out' ? `${name} ${l.words} ${nameOf(l.other)}` : `${nameOf(l.other)} ${l.words} ${name}`, how(l)].filter(Boolean).join(', '))}"><i class="way">${l.way === 'out' ? '→' : '←'}</i><span class="words">${esc(l.words)}</span>${mark(l)}${l.stated ? '' : why(l)}${cross(l)}${ring(l)}</span>`).join('')}
      </div></div>`;
  };
  const side = (list) => list.map((g) => `<section class="group" data-kinds="${esc(g.kinds)}"><h3>${g.title.map(esc).join('<i class="sep">·</i>')}</h3><div class="group-doors">${g.doors.map(door).join('')}</div></section>`).join('');
  $('left').innerHTML = side(left);
  $('right').innerHTML = side(right) || (left.length ? '' : `<p class="none">${esc(words('validator-doors-none', { name }))}</p>`);
}

// The threads: a line from the middle to each row of doors (to the door of the row that stands nearest the middle; the others of the row stand beside it),
// solid where something between the middle and a door of the row is stated, dashed where all of it is concluded, red where they contradict.
function drawThreads() {
  const svg = $('threads'), stage = $('stage'), me = document.querySelector('#me-face .face');
  svg.replaceChildren();
  if (!me || getComputedStyle(svg).display === 'none') return;
  const box = stage.getBoundingClientRect(), m = me.getBoundingClientRect();
  svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`); svg.setAttribute('width', box.width); svg.setAttribute('height', box.height);
  const card = document.querySelector('#me .me-top').getBoundingClientRect();
  const my = m.top + m.height / 2 - box.top;
  for (const group of document.querySelectorAll('.group')) {
    const rows = new Map();
    for (const d of group.querySelectorAll('.door')) { const r = d.getBoundingClientRect(), key = Math.round(r.top); if (!rows.has(key)) rows.set(key, []); rows.get(key).push({ d, r }); }
    for (const row of rows.values()) {
      const onLeft = row[0].r.left < card.left;
      const near = row.reduce((a, b) => ((onLeft ? b.r.right > a.r.right : b.r.left < a.r.left) ? b : a));
      const x = (onLeft ? near.r.right : near.r.left) - box.left, y = near.r.top + near.r.height / 2 - box.top;
      const sx = (onLeft ? card.left : card.right) - box.left, bend = (x - sx) * 0.5;
      const any = (name) => row.some(({ d }) => d.classList.contains(name));
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', `M ${sx} ${my} C ${sx + bend} ${my}, ${x - bend} ${y}, ${x} ${y}`);
      path.setAttribute('class', `thread ${any('stated') ? 'stated' : 'concluded'}${any('clash') ? ' clash' : ''}${any('came') ? ' came' : ''}`);
      path.dataset.to = row.map(({ d }) => d.dataset.door).join(' ');
      svg.append(path);
    }
  }
}

// "Everybody in the world" is a button (owner, 2026-12-28: "so that we can always click it and switch to any node in the tree"): it opens everybody in the world
// under their classes, the class tree, and a click on anybody goes there, however many the strip beside it leaves out.
let treeOpen = false;
function castTree() {
  const classes = new Map(world.classes.map((c) => [c.id, c])), mine = new Map();
  for (const m of world.isA ?? []) if (classes.has(m.class)) (mine.get(m.individual) ?? mine.set(m.individual, new Set()).get(m.individual)).add(m.class);
  const above = (c, seen = new Set()) => { const up = classes.get(c)?.subClassOf; if (up && !seen.has(up)) { seen.add(up); above(up, seen); } return seen; };
  const direct = (i) => { const set = mine.get(i.id) ?? new Set(); return [...set].filter((c) => ![...set].some((d) => d !== c && above(d).has(c))); };
  const members = new Map();
  for (const i of world.individuals) for (const c of (direct(i).length ? direct(i) : [''])) (members.get(c) ?? members.set(c, []).get(c)).push(i);
  const kids = new Map();
  for (const c of classes.values()) { const up = classes.has(c.subClassOf) ? c.subClassOf : ''; (kids.get(up) ?? kids.set(up, []).get(up)).push(c); }
  const has = (c) => (members.get(c.id)?.length ?? 0) > 0 || (kids.get(c.id) ?? []).some(has);
  const one = (i) => `<li><button type="button" class="tree-one${i.id === pov.thing.id ? ' here' : ''}" data-walk="${esc(i.id)}">${face(i.id, 'mini')}<span>${esc(i.label)}</span></button></li>`;
  const node = (c) => `<li class="tree-class"><span class="tree-name">${esc(c.label ?? c.id)}</span><ul>${(kids.get(c.id) ?? []).filter(has).map(node).join('')}${(members.get(c.id) ?? []).map(one).join('')}</ul></li>`;
  const loose = members.get('') ?? [];
  return `<nav id="everybody-tree" aria-label="${esc(words('validator-cast', { world: world.world.Label ?? '' }))}"><ul>${(kids.get('') ?? []).filter(has).map(node).join('')}${loose.map(one).join('')}</ul></nav>`;
}
// The cast: everybody in the world, for a jump to anybody.
function drawCast() {
  if (!draws('Cast')) { $('cast').innerHTML = ''; return; }
  const MOST = 60, all = world.individuals, id = pov.thing.id;
  const shown = all.length > MOST ? all.filter((i) => i.id === id || trail.includes(i.id)).concat(all.filter((i) => i.id !== id && !trail.includes(i.id)).slice(0, MOST - trail.length)) : all;
  $('cast').innerHTML = `<button type="button" class="cast-title" id="everybody" aria-expanded="${treeOpen}" aria-controls="everybody-tree">${esc(words('validator-cast', { world: world.world.Label ?? '' }))}</button>${treeOpen ? castTree() : ''}<div class="cast-row">${shown.map((i) => `<button type="button" class="cast-one${i.id === id ? ' here' : ''}${trail.includes(i.id) ? ' walked' : ''}" data-walk="${esc(i.id)}" data-thing="${esc(i.id)}" title="${esc(i.label)}">${face(i.id, 'mini')}<span>${esc(i.label)}</span></button>`).join('')}</div>`
    + `<input type="text" id="go" list="cast-names" placeholder="${esc(words('validator-go'))}" aria-label="${esc(words('validator-go'))}" autocomplete="off"><datalist id="cast-names">${all.map((i) => `<option value="${esc(i.label)}">`).join('')}</datalist>`;
}

let drawn = null;
function draw() {
  // (a look every few seconds draws only when what is shown differs: a drawing would shut what the pointer has open and start the marks again)
  const key = JSON.stringify([{ ...pov, ms: null, clock: null }, [...marks], trail, !!checked, questions, engines.map((e) => [e.id, e.ok]), backend, world.individuals.map((i) => [i.id, i.label, i.image?.length])]);
  if (key === drawn) return;
  drawn = key;
  document.title = `${words('validator-title')}: ${pov.thing.label}`;
  document.body.dataset.thing = pov.thing.id;
  document.body.dataset.checked = checked ? '1' : '0';
  // (what somebody is typing or has open stays as it is across a drawing: a look at the world every few seconds draws again)
  const open = new Set([...document.querySelectorAll('#me details[open] > summary')].map((s) => s.textContent));
  const held = document.activeElement?.matches?.('#me input[data-value]') ? { property: document.activeElement.dataset.value, value: document.activeElement.value } : null;
  drawTop(); drawVerdict(); drawMe(); drawDoors(); drawCast();
  for (const s of document.querySelectorAll('#me details > summary')) if (open.has(s.textContent)) s.parentElement.open = true;
  if (held) { const box = document.querySelector(`#me input[data-value="${CSS.escape(held.property)}"]`); if (box) { box.value = held.value; box.focus(); } }
  if (lit) document.body.dataset.lit = lit; else delete document.body.dataset.lit;
  requestAnimationFrame(drawThreads);
  explain().catch((e) => { console.error(e); });
}

// ------------------------------------------------------------------ the explainer (the same one every page of the world opens)
let explainerReady = false, handed = null;
const pageWindow = () => { let w = window; for (;;) { let up = null; try { up = w.parent !== w && w.parent.document ? w.parent : null; } catch { up = null; } if (!up) return w; w = up; } };
async function explain() {
  const X = window.EffortlessExplainer;
  if (!X) return;
  const served = (await api('GET', '/world-tables/explainer/rulebook-explainer-dag/stamp.json')).stamp;
  if (served !== window.__EFFORTLESS_EXPLAINER__?.stamp) { handed = null; await X.refresh(); }
  if (served !== window.__EFFORTLESS_EXPLAINER__?.stamp) return;
  if (!explainerReady) { X.init({ mode: 'modal', corner: 'bottom-right', cardWindow: pageWindow, routing: { navigateTable: (table) => X.openModal(table || null) } }); explainerReady = true; } else X.enhanceCells(document);
  const { rows, at } = await api('GET', '/api/tables/rows');
  const these = JSON.stringify([rows, at]);
  if (these === handed) return;
  handed = these;
  X.setRows(rows, { now: at });
}

// ------------------------------------------------------------------ looking, checking, walking
const tellParent = (message) => { if (window.parent !== window) window.parent.postMessage(message, location.origin); };
const address = (id) => { const q = new URLSearchParams(location.search); q.set('thing', id); if (backend) q.set('backend', backend); else q.delete('backend'); return `${location.pathname}?${q}`; };
const sameRows = (a, b) => a && b && a.boot === b.boot && a.rowsAt === b.rowsAt;

// The point of view of a thing, without the check: drawn at once, its marks the ones the last check gave while the rows stand.
async function see(id) {
  const next = await api('GET', `/api/validator${id ? `?thing=${encodeURIComponent(id)}` : ''}`);
  // A mark is of a cell, and stands while the rows it was checked for stand (the same line seen from the next thing keeps it); the check itself is of one thing.
  if (!sameRows(next, pov)) marks.clear();
  if (!(checked && checked.thing === next.thing.id && sameRows(checked, next))) checked = null;
  // (between checks, a look at a world whose clock runs, the answer of the last check stays on show)
  if (checked && pov?.audit) { next.audit = pov.audit; next.reasonerOnly = pov.reasonerOnly; }
  pov = next;
  if (!trail.length || trail[trail.length - 1] !== pov.thing.id) trail.push(pov.thing.id);
  tellParent({ type: 'erb-timing', ms: pov.ms, engine: pov.engine, label: world.engineLabels?.[pov.engine] ?? pov.engine });
  draw();
}
// The check: HermiT and the engines asked (once for the rows as they stand), and every line given who vouches for it.
async function check({ fresh = false } = {}) {
  const mine = ++asking, id = pov.thing.id;
  checked = null; if (pov.audit) { pov.audit = null; pov.reasonerOnly = []; }
  if (fresh) { marks.clear(); for (const l of [...pov.lines, ...pov.blanks]) delete l.vouch; }
  draw();
  try {
    const r = await api('GET', `/api/validator?thing=${encodeURIComponent(id)}&check=1${fresh ? '&fresh=1' : ''}`);
    if (mine !== asking || pov.thing.id !== id) return;
    pov = r; checked = { thing: id, rowsAt: r.rowsAt, boot: r.boot };
    marks.clear(); for (const l of [...r.lines, ...r.blanks]) marks.set(l.id, l.vouch);
    if ($('message').classList.contains('bad')) say('');
    draw();
    flourish();
    askQuestions();
  } catch (e) { if (mine === asking) { console.error(e); say(e.message); } }
}
async function askQuestions() {
  if (!draws('Questions') || !pov.questions.length) { questions = null; return; }
  const id = pov.thing.id, rowsAt = pov.rowsAt;
  if (questions && questions.thing === id && questions.rowsAt === rowsAt) return;
  questions = { thing: id, rowsAt, answer: null };
  try { const answer = await api('GET', `/api/validator/questions?thing=${encodeURIComponent(id)}`); if (questions.thing === id && questions.rowsAt === rowsAt) { questions.answer = answer; if (pov.thing.id === id) { drawMe(); requestAnimationFrame(drawThreads); explain().catch(() => {}); } } }
  catch (e) { if (questions.thing === id) { questions.error = e.message; if (pov.thing.id === id) drawMe(); } }
}
// The marks arrive one after another, in the order the lines stand on the page.
function flourish() {
  if (reduced) return;
  [...document.querySelectorAll('#stage .mark')].forEach((m, i) => { m.style.animationDelay = `${Math.min(i * 28, 900)}ms`; m.classList.add('arrive'); });
}
async function loadWorld() { world = await api('GET', '/api/world'); }
// A look at the world as it is now (every few seconds, and when the page around says it changed): a world whose rows moved is seen and checked again;
// one whose clock runs is seen again, so what it works out from the clock is the look's.
async function look({ force = false } = {}) {
  if (looking || !pov) return;
  looking = true;
  try {
    const next = await api('GET', '/api/world');
    const moved = !sameRows(next, world);
    world = next;
    if (!world.individuals.some((i) => i.id === pov.thing.id)) { trail = []; await see(null); await check(); return; }      // (the one in the middle left the world)
    trail = trail.filter((id) => person(id));
    if (moved || force) { await see(pov.thing.id); if (!checked) await check(); } else if (world.clock?.running) await see(pov.thing.id);
    Bar.lookAgain(); Card.lookAgain();
  } catch (e) { console.error(e); say(e.message); } finally { looking = false; }
}

// Through a door: the thing behind it becomes the middle. Its picture travels there while the answer is fetched; the way back stays in the trail.
async function walk(id, { from = null, push = true } = {}) {
  if (!person(id) || id === pov?.thing.id) return;
  const back = trail.indexOf(id);
  if (back >= 0) trail = trail.slice(0, back); // (a step back along the trail shortens it; see() adds the thing again as its last)
  const target = document.querySelector('#me-face .face')?.getBoundingClientRect();
  const start = (from?.querySelector?.('.face') ?? from)?.getBoundingClientRect?.();
  let travel = null;
  if (!reduced && start && target) {
    const ghost = document.createElement('div');
    ghost.className = 'ghost'; ghost.innerHTML = face(id);
    Object.assign(ghost.style, { left: `${start.left}px`, top: `${start.top}px`, width: `${start.width}px`, height: `${start.height}px` });
    document.body.append(ghost);
    document.body.classList.add('walking');
    travel = ghost.animate([{ transform: 'none' }, { transform: `translate(${target.left - start.left}px, ${target.top - start.top}px) scale(${target.width / start.width})` }], { duration: 430, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'forwards' }).finished.catch(() => {}).then(() => ghost);
  }
  if (push && !WINDOW && window.parent === window) history.pushState({ thing: id }, '', address(id)); else history.replaceState({ thing: id }, '', address(id));
  questions = null;
  try {
    const seen = see(id);
    const ghost = await travel;
    await seen;
    ghost?.remove();
  } catch (e) { console.error(e); say(e.message); document.querySelector('.ghost')?.remove(); }
  document.body.classList.remove('walking');
  $('me').classList.remove('arrived'); void $('me').offsetWidth; $('me').classList.add('arrived');
  tellParent({ type: 'erb-select', id, label: nameOf(id) });
  window.scrollTo({ top: 0 });
  if (!checked) await check(); else askQuestions();
}

// A change of the world, said as what it is; then the same check of this point of view.
async function edit(ops) {
  say('');
  const r = await api('POST', '/api/world/edit', { ops });
  world = r.view;
  tellParent({ type: 'erb-changed' });
  await see(pov.thing.id);
  await check();
  Bar.lookAgain();
  return true;
}
const changed = () => { tellParent({ type: 'erb-changed' }); if (window.parent === window) tellOtherPages(); look({ force: true }); };
const Card = cardPopup({ engine: () => backend, onChanged: changed, keepOpenOn: '#pencil' });
const Bar = worldBar({ engine: () => backend, onChanged: changed });

// ------------------------------------------------------------------ what a reader does
document.addEventListener('click', (e) => {
  const t = e.target;
  if (t.closest('.why-icon')) return;                        // (the explainer's own mark)
  const takeBack = t.closest('[data-take-back]');
  if (takeBack) { e.stopPropagation(); const line = pov.lines.find((l) => l.id === takeBack.dataset.takeBack); if (line?.takeBack) edit([line.takeBack]).catch((err) => say(err.message)); return; }
  const put = t.closest('[data-put-on-record]');
  if (put) { e.stopPropagation(); const line = pov.lines.find((l) => l.id === put.dataset.putOnRecord); if (line?.putOnRecord) edit([line.putOnRecord]).catch((err) => say(err.message)); return; }
  if (t.closest('#back')) { if (trail.length > 1) walk(trail[trail.length - 2], { from: document.querySelector('#trail .crumb:nth-last-of-type(2)') }); return; }
  if (t.closest('#again')) { check({ fresh: true }); return; }
  if (t.closest('#pencil')) { Card.show(pov.thing.id, $('me-face')); return; }
  const engine = t.closest('[data-engine]');
  if (engine) { pickEngine(engine.dataset.engine); return; }
  const blank = t.closest('[data-blank]');
  if (blank) { window.FactPop.open({ anchor: blank, view: world, words, edit, subject: pov.thing.id, property: blank.dataset.blank }); return; }
  if (t.closest('#state')) { window.FactPop.open({ anchor: t.closest('#state'), view: world, words, edit, subject: pov.thing.id }); return; }
  if (t.closest('#everybody')) { treeOpen = !treeOpen; drawCast(); return; }
  if (treeOpen && !t.closest('#everybody-tree')) { treeOpen = false; drawCast(); }
  const to = t.closest('[data-walk]');
  if (to && t.closest('#everybody-tree')) { treeOpen = false; drawCast(); }
  if (to && !t.closest('input, .x, .ring')) walk(to.dataset.walk, { from: to });
});
document.addEventListener('keydown', (e) => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('.door')) { e.preventDefault(); walk(e.target.dataset.walk, { from: e.target }); }
  if (e.key === 'Enter' && e.target.id === 'go') go(e.target);
  if (e.key === 'Escape' && treeOpen) { treeOpen = false; drawCast(); }
});
// Go to somebody: by the name as it is written, else by how it begins, else by a part of it, when exactly one fits. Nobody found is said.
function go(box) {
  const typed = box.value.trim().toLowerCase();
  if (!typed) return;
  const names = world.individuals.map((i) => ({ i, name: i.label.toLowerCase() }));
  const one = (list) => (list.length === 1 ? list[0].i : null);
  const found = names.find((x) => x.name === typed)?.i ?? one(names.filter((x) => x.name.startsWith(typed))) ?? one(names.filter((x) => x.name.includes(typed)));
  if (!found) { say(words('validator-go-nobody', { name: box.value.trim() }), false); box.select(); return; }
  box.value = ''; say('');
  walk(found.id, { from: document.querySelector(`.cast-one[data-walk="${CSS.escape(found.id)}"]`) });
}
document.addEventListener('change', (e) => {
  const el = e.target;
  if (el.id === 'go') return go(el);
  if (!el.dataset.value) return null;
  const text = el.type === 'checkbox' ? (el.checked ? 'true' : '') : el.value.trim(), was = el.dataset.was;
  if (text === was) return null;
  return edit(text === '' ? [{ op: 'unstate', subject: pov.thing.id, property: el.dataset.value, value: was }] : [{ op: 'state', subject: pov.thing.id, property: el.dataset.value, value: text }]).catch((err) => { say(err.message); draw(); });
});
// Pointing at a count in the header lights the lines it counts.
const light = (by) => { lit = by; if (by) document.body.dataset.lit = by; else delete document.body.dataset.lit; };
$('tally').addEventListener('pointerover', (e) => { const li = e.target.closest('li[data-by]'); if (li) light(li.dataset.by); });
$('tally').addEventListener('pointerleave', () => light(null));
$('tally').addEventListener('focusin', (e) => { const li = e.target.closest('li[data-by]'); if (li) light(li.dataset.by); });
$('tally').addEventListener('focusout', () => light(null));
// Pointing at a door lights its thread.
document.addEventListener('pointerover', (e) => { const d = e.target.closest?.('.door'); for (const p of document.querySelectorAll('#threads .thread')) p.classList.toggle('lit', !!d && p.dataset.to.split(' ').includes(d.dataset.door)); });

async function pickEngine(id) {
  if (id === (pov?.engine ?? backend)) return;
  backend = id;
  history.replaceState(history.state, '', address(pov.thing.id));
  handed = null; checked = null; marks.clear(); pov.audit = null;
  try { await loadWorld(); await see(pov.thing.id); await check(); } catch (e) { console.error(e); say(e.message); }
}
window.addEventListener('popstate', (e) => { const id = e.state?.thing ?? new URLSearchParams(location.search).get('thing'); if (id) walk(id, { push: false }); });
window.addEventListener('resize', () => requestAnimationFrame(drawThreads));
// In a stop's frame the page around scrolls its own header off, so the frame's foot can be under the window's: the cast stays at the foot of what is on
// the screen (visibleBox of street/scene/card.js: the part of this frame a person can see).
function footRoom() { document.documentElement.style.setProperty('--foot', `${Math.max(0, Math.round(innerHeight - visibleBox().y1))}px`); }
footRoom();
window.addEventListener('resize', footRoom);
for (let w = window; ;) { let up = null; try { up = w.parent !== w && w.parent.document ? w.parent : null; } catch { up = null; } if (!up) break; up.addEventListener('scroll', footRoom, { passive: true }); up.addEventListener('resize', footRoom); w = up; }
setInterval(footRoom, 1000);
new ResizeObserver(() => requestAnimationFrame(drawThreads)).observe($('stage'));
window.addEventListener('message', (e) => {
  if (e.origin !== location.origin || e.source !== window.parent || window.parent === window) return;
  if (e.data?.type === 'erb-look') look({ force: !!e.data.force });
  if (e.data?.type === 'erb-engine' && e.data.engine) pickEngine(e.data.engine);
  if (e.data?.type === 'erb-select' && e.data.id && pov) walk(String(e.data.id));           // (whoever the page around picked: the walk goes there)
  if (e.data?.type === 'erb-validator-thing' && e.data.id && pov) walk(String(e.data.id));
});
onOtherPages(() => { if (window.parent === window) look({ force: true }); });      // (on a page of its own: another page of the browser changed the world, ../world-changes.js)
setInterval(() => look(), 2500);

// (for a test or a film: where the walk stands, and a walk by id)
window.validator = { thing: () => pov?.thing.id ?? null, trail: () => [...trail], checked: () => !!checked, answer: () => pov, walk: (id) => walk(id, { from: document.querySelector(`[data-door="${CSS.escape(id)}"]`) }), check: () => check({ fresh: true }) };

(async function start() {
  try {
    const [, catalog, list] = await Promise.all([loadWorld(), api('GET', '/api/visualizers/Validator').catch(() => null), api('GET', '/api/engines')]);
    parts = catalog ? new Set(catalog.implements) : null;
    engines = list.engines;
    // (a class or a kind of fact picked on the page around, or a name nobody in this world has: the walk begins at the thing the server opens on, and says why)
    let instead = null;
    try { await see(params.get('thing')); } catch (e) { if (!params.get('thing')) throw e; instead = e.message; await see(null); }
    if (instead) say(words('validator-instead', { why: instead, name: pov.thing.label }), false);
    history.replaceState({ thing: pov.thing.id }, '', address(pov.thing.id));
    tellParent({ type: 'erb-validator-ready', thing: pov.thing.id });
    await check();
  } catch (e) { console.error(e); say(e.message); }
})();
