// The Fair's board: the second face of the Fair (owner, 2026-12-22: "a dashboard that gives an overview of the whole park, not visualized visually, but
// rather with all of the statistics. Details about 'what we know' about that customer, the rides, all of the metrics ... The whole ontology really").
// It reads what the picture reads (the world's answer, GET /api/world, and the Fair's plan of it) at the same look, and draws it as tables: the park, the
// rides, what the world knows about the one picked, the stands, and the machinery an ontologist asks for (the classes and how many are of each, the kinds
// of fact and how they follow from each other, the defined classes, the rules, and a turn's state machine).
//
// It adds nothing up and works nothing out: every number is a value the world gives (a derived value of a ride, a person, a stand or the fairground; a
// class's member count of the world's one row), marked for the explainer with where it is held and titled with its formula. A row or a name clicked
// is picked, the same pick as the picture's and the graph's. Every word is a WorldTexts row (fair-board-*) or the world's own label of a term.
import { esc } from '../street/scene/svg.js';
import { clockText, passed } from '../street/scene/countdown.js';

export function makeBoard({ root, words, onPick, heldBy = () => [] }) {
  let view = null, plan = null, lookedAt = 0;
  root.addEventListener('click', (e) => {
    const el = e.target.closest?.('[data-pick]');
    if (el) { e.preventDefault(); onPick(el.dataset.pick); return; }
    const rule = e.target.closest?.('[data-rule]');
    if (rule && rule.tagName === 'INPUT') onPick(null, { rule: rule.dataset.rule, on: rule.checked });
  });

  const prop = (id) => view.properties.find((p) => p.PropertyId === id);
  const label = (id) => prop(id)?.Label ?? id;
  const classLabel = (id) => view.classes.find((c) => c.id === id)?.label ?? view.definitions.find((d) => d.ClassDefinitionId === id)?.Label ?? id;
  const name = (id) => view.individuals.find((i) => i.id === id)?.label ?? id;
  const raw = (id, property) => view.values.filter((v) => v.individual === id && v.property === property).pop() ?? null;
  const isSeconds = (property) => /Seconds/.test(property);
  const isInstant = (property) => prop(property)?.Datatype === 'xsd:dateTime';
  const shown = (property, value) => {
    if (value == null || value === '') return '–';
    if (isInstant(property)) { const t = new Date(String(value).replace(' ', 'T')); return Number.isFinite(t.getTime()) ? t.toISOString().slice(11, 19) : String(value); }
    if (isSeconds(property) && Number.isFinite(Number(value))) return clockText(Number(value));
    if (value === true || value === 'true') return '✓';
    if (value === false || value === 'false') return '✗';
    return String(value);
  };
  // A value of the world, marked for the explainer (where it is held) and titled with its formula; '–' when the world says none.
  const cell = (id, property, extra = '') => {
    const v = raw(id, property);
    const formula = prop(property)?.ValueFormula;
    const title = `${label(property)}${formula ? ` ${formula}` : ''}`;
    const mark = v?.at ? ` data-er-dag="${esc(v.at.table)}.${esc(v.at.field)}" data-er-row="${esc(v.at.key)}"` : '';
    return `<span class="v${v ? '' : ' none'}" data-value="${esc(id)}|${esc(property)}"${mark} title="${esc(title)}"${extra}>${esc(shown(property, v?.value))}</span>`;
  };
  const pickable = (id, text = name(id)) => `<a href="#" class="pick${plan.picked === id ? ' picked' : ''}" data-pick="${esc(id)}">${esc(text)}</a>`;
  const T = () => plan.terms;
  const members = (c) => view.totals?.members?.[c];
  const chainOf = (id) => {             // a thing's most specific class, then what it is a kind of, each stated or concluded
    const mine = view.isA.filter((m) => m.individual === id && view.classes.some((c) => c.id === m.class));     // (its classes; a defined class is a badge beside them)
    const sub = (c) => view.classes.find((x) => x.id === c)?.subClassOf ?? null;
    const start = mine.map((m) => m.class).find((c) => !mine.some((o) => sub(o.class) === c)) ?? mine[0]?.class;
    const out = [];
    for (let c = start; c && !out.includes(c); c = sub(c)) out.push(c);
    return out.map((c) => { const m = mine.find((x) => x.class === c); return `<span class="cls ${m?.stated ? 'stated' : 'concluded'}" title="${esc(m?.stated ? words('fair-board-stated') : words('fair-board-concluded', { rules: (m?.rules ?? []).join(', ') }))}">${esc(classLabel(c))}</span>`; }).join(' ⊂ ');
  };

  function park() {
    const p = plan.park, list = ['turnsToday', 'onRidesNow', 'inLinesNow', 'turnedAwayToday', 'ridesFinishedToday', 'parkAverageWaitSeconds', 'parkAverageTurnSeconds', 'salesToday'];
    const tiles = [
      `<div class="tile"><b data-members="${esc(T().person)}">${esc(members(T().person) ?? '–')}</b><span>${esc(words('fair-board-people-here'))}</span></div>`,
      `<div class="tile"><b data-members="${esc(T().ride)}">${esc(members(T().ride) ?? '–')}</b><span>${esc(classLabel(T().ride))}</span></div>`,
      ...(p ? list.filter((x) => prop(x)).map((x) => `<div class="tile">${cell(p, x).replace('class="v', 'class="v big')}<span>${esc(label(x))}</span></div>`) : []),
      `<div class="tile clock"><b>${esc(view.clock?.now ? new Date(view.clock.now).toISOString().slice(11, 19) : '–')}</b></div>`,
    ];
    return `<section class="park"><h2>${esc(words('fair-board-park'))}${p ? ` · ${pickable(p)}` : ''}</h2><div class="tiles">${tiles.join('')}</div></section>`;
  }

  function ridesTable() {
    const cols = ['inLineNow', 'onItNow', 'turnsGiven', 'doneCount', 'turnedAwayCount', 'averageWaitSeconds', 'averageTurnSeconds'].filter((x) => prop(x));
    const head = `<tr><th>${esc(words('fair-board-ride'))}</th><th>${esc(words('fair-board-kind'))}</th><th>${esc(words('fair-board-limits'))}</th><th>${esc(words('fair-board-timings'))}</th>${cols.map((c) => `<th>${esc(label(c))}</th>`).join('')}<th>${esc(words('fair-board-on-it'))}</th></tr>`;
    const rows = plan.rides.map((r) => `<tr data-ride="${esc(r.id)}" class="${plan.picked === r.id ? 'picked' : ''}"><td>${pickable(r.id)}${r.busy ? ` <span class="busy">${esc(classLabel(T().busy))}</span>` : ''}</td><td class="chain">${chainOf(r.id)}</td>
      <td>${cell(r.id, T().minHeight)} – ${cell(r.id, T().maxHeight)}</td><td>${cell(r.id, T().qualifySeconds)} · ${cell(r.id, T().rideSeconds)} · ${cell(r.id, T().exitSeconds)}</td>
      ${cols.map((c) => `<td>${cell(r.id, c)}</td>`).join('')}<td>${r.riders.map((id) => pickable(id)).join(', ') || esc(words('fair-board-none'))}</td></tr>`).join('');
    return `<section class="rides"><h2>${esc(words('fair-board-rides'))}</h2><table>${head}${rows}</table></section>`;
  }

  // Each ride's height boards, in the order they went up: when each was in force from and until (what the world was told), and its limits. The limits
  // a turn was checked against are the turn's own values (the dossier's), worked out by the world from the board in force at its check.
  function boards() {
    const rows = plan.rides.filter((r) => r.boards.length).flatMap((r) => r.boards.map((b, k) => `<tr data-board="${esc(b.id)}" data-board-of="${esc(r.id)}" class="${plan.picked === b.id ? 'picked' : ''}">
      <td>${k === 0 ? pickable(r.id) : ''}</td><td>${pickable(b.id)}</td><td>${cell(b.id, T().boardFrom)}</td><td>${cell(b.id, T().boardUntil)}</td>
      <td>${cell(b.id, T().boardMin)} · ${cell(b.id, T().boardMax)}</td></tr>`)).join('');
    if (!rows) return '';
    return `<section class="boards"><h2>${esc(words('fair-board-boards'))}</h2><table><tr><th>${esc(words('fair-board-ride'))}</th><th></th><th>${esc(words('fair-board-board-from'))}</th>
      <th>${esc(words('fair-board-board-until'))}</th><th>${esc(words('fair-board-board-limits'))}</th></tr>${rows}</table></section>`;
  }

  function stands() {
    const rows = plan.vendors.map((v) => `<tr data-vendor="${esc(v.id)}"><td>${pickable(v.id)}</td><td class="chain">${chainOf(v.id)}</td><td>${prop('sales') ? cell(v.id, 'sales') : ''}</td><td>${v.customers.map((id) => pickable(id)).join(', ') || esc(words('fair-board-none'))}</td></tr>`).join('');
    return `<section class="stands"><h2>${esc(words('fair-board-stands'))}</h2><table><tr><th></th><th>${esc(words('fair-board-kind'))}</th><th>${esc(label('sales'))}</th><th>${esc(words('fair-board-bought'))}</th></tr>${rows}</table></section>`;
  }

  // What the world knows about one person: every fact about them, stated or concluded (and by which rules), the classes they are of, what is worked out
  // of them, and each of their turns with each stage's moments and seconds.
  function dossier() {
    const turnPicked = plan.turns.find((t) => t.id === plan.picked);
    const id = turnPicked ? turnPicked.of : plan.people.some((p) => p.id === plan.picked) ? plan.picked : null;
    if (!id) return `<section class="dossier"><h2>${esc(words('fair-board-people'))}</h2><p class="hint">${esc(words('fair-board-pick'))}</p><p>${plan.people.map((p) => pickable(p.id)).join(' · ')}</p></section>`;
    const how = (f) => (f.stated ? `<span class="how stated">${esc(words('fair-board-stated'))}</span>` : `<span class="how concluded">${esc(words('fair-board-concluded', { rules: (f.rules ?? []).join(', ') }))}</span>`);
    const facts = [
      ...view.isA.filter((m) => m.individual === id).map((m) => `<li data-fact="${esc(`${id}|isA|${m.class}`)}"><span class="cls">${esc(classLabel(m.class))}</span> ${how(m)}</li>`),
      ...view.links.filter((l) => l.subject === id && !plan.turns.some((t) => t.id === l.object)).map((l) => `<li data-fact="${esc(`${l.subject}|${l.property}|${l.object}`)}">${esc(l.words || l.property)} ${pickable(l.object)} ${how(l)}</li>`),
      ...view.values.filter((v) => v.individual === id && !v.derived).map((v) => `<li>${esc(v.words || label(v.property))} <b>${esc(shown(v.property, v.value))}</b> ${how({ stated: true })}</li>`),
    ];
    const derived = view.values.filter((v) => v.individual === id && v.derived).map((v) => `<li>${esc(label(v.property))} ${cell(id, v.property)}</li>`);
    const p = plan.people.find((x) => x.id === id);
    const away = (t) => t.stage === 'turnedAway';            // (a turn the ride turned away never rode nor walked out: those moments are not drawn)
    const turns = (p?.turns ?? []).slice().reverse().map((t) => `<tr data-turn="${esc(t.id)}" class="${plan.picked === t.id ? 'picked' : ''}"><td>${pickable(t.id, name(t.on))}</td>
      <td><span class="stage" data-stage="${esc(t.stage ?? '')}">${esc(t.stage ? words(`fair-stage-${t.stage}`) : words('fair-no-time'))}</span>${t.left ? ` <span class="left" data-countdown="${esc(t.id)}" data-left="${esc(t.left)}">${esc(clockText(t.left))}</span>` : ''}</td>
      <td>${[T().joined, T().front, T().checked, T().ends, T().out].map((x, k) => (away(t) && k > 2 ? '–' : cell(t.id, x))).join(' · ')}</td>
      <td>${cell(t.id, T().checkedMin)} · ${cell(t.id, T().checkedMax)}</td>
      <td>${['queueSeconds', 'checkSeconds', 'turnRideSeconds', 'turnExitSeconds', 'wholeTurnSeconds'].filter((x) => prop(x)).map((x) => (away(t) && /Ride|Exit/.test(x) ? '–' : cell(t.id, x))).join(' · ')}</td></tr>`).join('');
    return `<section class="dossier" data-person="${esc(id)}"><h2>${esc(words('fair-board-person', { person: name(id) }))}</h2>
      <ul class="facts">${facts.join('')}</ul>${derived.length ? `<ul class="derived">${derived.join('')}</ul>` : ''}
      <h3>${esc(words('fair-board-their-turns'))}</h3><table class="turns"><tr><th>${esc(words('fair-board-ride'))}</th><th>${esc(words('fair-board-turn-stage'))}</th><th>${esc(words('fair-board-turn-times'))}</th><th>${esc(words('fair-board-checked-against'))}</th><th>${esc(words('fair-board-turn-seconds'))}</th></tr>${turns || `<tr><td colspan="5">${esc(words('fair-board-none'))}</td></tr>`}</table></section>`;
  }

  // The machinery: the classes as a tree with their member counts, the kinds of fact with how they follow from each other, the defined classes, the
  // rules (their switches are the gear's), what is stated against what is concluded, and a turn's state machine.
  function machinery() {
    const kids = (c) => view.classes.filter((x) => x.subClassOf === c);
    const tree = (c) => `<li><span class="cls" data-class="${esc(c.id)}">${esc(c.label)}</span> <b class="n" data-members="${esc(c.id)}">${esc(members(c.id) ?? 0)}</b>${kids(c.id).length ? `<ul>${kids(c.id).map(tree).join('')}</ul>` : ''}</li>`;
    const roots = view.classes.filter((c) => c.in !== false && (!c.subClassOf || !view.classes.some((x) => x.id === c.subClassOf)));
    const axioms = (view.axioms ?? []).filter((a) => a.kind === 'chain' || a.kind === 'inverse');
    const axiomWords = (a) => (a.kind === 'inverse' ? words('fair-board-inverse', { other: label(a.first) }) : words('fair-board-chain', { first: label(a.first), second: label(a.second) }) + (a.through ? ` ${words('fair-board-through', { class: classLabel(a.through) })}` : ''));
    const props = view.properties.filter((p) => p.PropertyKind !== 'type' && !p.ValueFormula && p.IsOutOfOntology !== true).map((p) => `<tr><td>${esc(p.Label)}</td><td>${esc(p.DomainClass ? classLabel(p.DomainClass) : '')}</td><td>${esc(p.RangeClass ? classLabel(p.RangeClass) : p.Datatype ?? '')}</td>
      <td>${[p.IsSymmetric ? words('fair-board-symmetric') : '', p.IsTransitive ? words('fair-board-transitive') : '', ...axioms.filter((a) => a.property === p.PropertyId).map(axiomWords)].filter(Boolean).map(esc).join('; ')}</td></tr>`).join('');
    const defs = view.definitions.map((d) => `<li><span class="cls">${esc(d.Label)}</span> <b class="n" data-members="${esc(d.ClassDefinitionId)}">${esc(members(d.ClassDefinitionId) ?? 0)}</b> <span class="meaning">${esc(d.Meaning ?? '')}</span></li>`).join('');
    // (a rule that a link the world keeps needs is locked here as it is in the gear: one rule, one switch; heldBy is the gear's own reading, world-tools.js picks)
    const rules = view.rules.map((r) => { const by = r.IsEnabled ? heldBy(view, r.RuleId) : []; return `<label class="rule${by.length ? ' held' : ''}"${by.length ? ` title="${esc(words('pick-locked', { links: by.join(', ') }))}"` : ''}><input type="checkbox" data-rule="${esc(r.RuleId)}"${r.IsEnabled ? ' checked' : ''}${by.length ? ' disabled' : ''}> ${esc(r.Label ?? r.RuleId)}</label>`; }).join('');
    const counts = words('fair-board-counts', { stated: view.totals?.CountOfStatedFacts ?? '–', concluded: view.totals?.CountOfConclusions ?? '–' });
    return `<section class="machinery"><h2>${esc(words('fair-board-machinery'))} <span class="counts">${esc(counts)}</span></h2><div class="cols">
      <div><h3>${esc(words('fair-board-classes'))}</h3><ul class="tree">${roots.map(tree).join('')}</ul><h3>${esc(words('fair-board-definitions'))}</h3><ul class="defs">${defs}</ul></div>
      <div><h3>${esc(words('fair-board-properties'))}</h3><table class="props">${props}</table><h3>${esc(words('fair-board-rules'))}</h3><div class="rules">${rules}</div></div>
      <div><h3>${esc(words('fair-board-machine'))}</h3>${machine()}<p class="hint">${esc(words('fair-board-machine-note'))}</p></div></div></section>`;
  }

  // A turn's stages as boxes, each with how many turns are in it now; an arrow from one to the next carries the moment that ends the stage, its formula
  // on hover; under them the stage's own formula.
  function machine() {
    const t = T(), box = (role, x, y) => `<g class="state" data-stage="${esc(role)}" transform="translate(${x} ${y})"><rect x="-80" y="-22" width="160" height="44" rx="12"/><text y="-3">${esc(classLabel(t[role]))}</text><text class="n" y="14">${esc(members(t[role]) ?? 0)}</text></g>`;
    // (an arrow across carries its words above it; one down, beside it)
    const arrow = (x1, y1, x2, y2, text, property) => `<g class="move"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#board-arrow)"/><text x="${y1 === y2 ? (x1 + x2) / 2 : x1 > 400 ? x1 - 8 : x1 + 8}" y="${y1 === y2 ? y1 - 30 : (y1 + y2) / 2 + 4}" class="${y1 === y2 ? '' : x1 > 400 ? 'side left' : 'side'}"><title>${esc(prop(property)?.ValueFormula ?? '')}</title>${esc(text)}</text></g>`;
    const stage = prop(t.stage)?.ValueFormula ?? '';
    return `<svg class="machine" viewBox="0 0 640 310" role="img"><defs><marker id="board-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z"/></marker></defs>
      ${box('queuing', 85, 60)}${box('qualifying', 320, 60)}${box('riding', 555, 60)}${box('turnedAway', 320, 170)}${box('exiting', 555, 170)}${box('done', 555, 280)}
      ${arrow(165, 60, 238, 60, label(t.front), t.front)}${arrow(400, 60, 473, 60, words('fair-board-fits'), t.checked)}
      ${arrow(320, 82, 320, 146, words('fair-board-does-not-fit'), t.checked)}${arrow(555, 82, 555, 146, label(t.ends), t.ends)}${arrow(555, 192, 555, 256, label(t.out), t.out)}
      <text class="note" x="320" y="18">${esc(label(t.checked))}</text></svg>
      <pre class="formula" title="${esc(label(t.stage))}">${esc(label(t.stage))} ${esc(stage)}</pre>`;
  }

  return {
    render(v, p, picked) {
      view = v; plan = { ...p, picked }; lookedAt = Date.now();
      root.innerHTML = `${park()}<div class="middle"><div>${ridesTable()}${boards()}${stands()}</div>${dossier()}</div>${machinery()}`;
    },
    // Between two looks a turn's seconds left go down at the clock's speed (drawing only, as the picture's rings do).
    tick() {
      if (!view) return;
      for (const el of root.querySelectorAll('[data-countdown]')) {
        const left = Math.max(0, Math.ceil(Number(el.dataset.left) - passed(view.clock, lookedAt)));
        el.textContent = clockText(left);
      }
    },
  };
}
