// How a saved version of a world is drawn, wherever it is: a house as the street draws one, with who was in the world at its windows; the time since
// it was saved, in words; what it says, in a line each; and the engine it runs on, as a switch. Used by the site's own list of versions
// (once worlds.js, retired 2026-12-17) and by a person's worlds at home (home.js). It decides nothing about a world: every figure is handed to it.
//   const draw = window.Houses({ T, esc, texts: () => texts });        // T: the page's words; texts: every page text, for an engine's short name
window.Houses = function ({ T, esc, texts }) {
  // ------------------------------------------------------------------ the time since a save, in words
  const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const daysAgo = (iso) => Math.round((startOfDay(new Date()) - startOfDay(new Date(iso))) / 86400000);
  function ago(iso) {
    const minutes = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
    if (minutes < 1) return T('worlds-ago-now');
    if (minutes < 60) return T('worlds-ago-minutes', { n: minutes });
    if (daysAgo(iso) === 0 || minutes < 60 * 12) return T('worlds-ago-hours', { n: Math.floor(minutes / 60) });
    if (daysAgo(iso) === 1) return T('worlds-ago-yesterday');
    return T('worlds-ago-days', { n: daysAgo(iso) });
  }
  const exactly = (iso) => new Date(iso).toLocaleString(undefined, { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
  function dayOf(v) {
    if (!v.savedAt || v.isOriginal) return T('worlds-day-start');
    const n = daysAgo(v.savedAt);
    if (n === 0) return T('worlds-day-today');
    if (n === 1) return T('worlds-day-yesterday');
    return new Date(v.savedAt).toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' });
  }

  // ------------------------------------------------------------------ a house
  // Drawn as the street draws one (a coloured wall, a brown roof, a white gable with its number): four windows, and whoever was in
  // world at them. With more people than windows the last window says how many more. The house the world is on has its lights on.
  const WALLS = ['#f2b8a2', '#a9d3ff', '#c9e4a3', '#f7e08a', '#d9b8f0', '#9fe0d6'];
  // Four windows; a world of five or more has a fifth, over the door.
  const FOUR = [[40, 92], [164, 92], [40, 136], [164, 136]], FIVE = [[40, 92], [102, 92], [164, 92], [40, 136], [164, 136]];
  // A saved version of a world, seen from a distance (owner, 2026-12-20: "the ferris wheel instead of the house. Maybe you can list the avatars along
  // one of the edges or something - but the picture in the middle needs to separate the worlds, and make them easy to identify from a distance"): the
  // world's own picture, large, in the middle, its version on a plate, and who is in it in a row along the bottom edge. A version that says no picture
  // is drawn as the house it always was.
  function worldFace(v) {
    if (!v.picture) return houseSvg(v);
    const people = (v.data?.people || []).filter((p) => p.kind !== 'place'), MAX = 7, shown = people.slice(0, people.length > MAX ? MAX - 1 : MAX), more = people.length - shown.length;
    const face = (who) => `<span class="face" title="${esc(who.label)}">${who.image ? `<img src="${esc(who.image)}" alt="" draggable="false">` : `<b>${esc(who.label.slice(0, 1))}</b>`}</span>`;
    return `<span class="world-face"><img class="world-big" src="${esc(v.picture)}" alt="" draggable="false">${v.number ? `<span class="world-plate">v${esc(v.number)}</span>` : ''}` +
      `<span class="world-people">${shown.map(face).join('')}${more ? `<span class="face more" title="${esc(T('worlds-more-people', { count: more }))}">+${more}</span>` : ''}</span></span>`;
  }
  function houseSvg(v, { pending = false, model = false } = {}) {
    const people = (v.data?.people || []).filter((p) => p.kind !== 'place'), WINDOWS = people.length > 4 ? FIVE : FOUR;
    const shown = people.length > WINDOWS.length ? people.slice(0, WINDOWS.length - 1) : people;
    const more = people.length - shown.length;
    const id = `h${String(v.key ?? v.number ?? v.id).replace(/[^a-zA-Z0-9]/g, '')}${pending ? 'p' : ''}`;      // (each window's clip needs a name of its own on the page)
    const wall = model ? '#eef3f8' : WALLS[(Number(v.number) || 0) % WALLS.length];
    const windows = WINDOWS.map(([x, y], i) => {
      const who = shown[i], clip = `${id}w${i}`;
      const inside = who
        ? (who.image ? `<clipPath id="${clip}"><rect x="${x}" y="${y}" width="36" height="34" rx="3"/></clipPath><image href="${esc(who.image)}" x="${x}" y="${y}" width="36" height="34" preserveAspectRatio="xMidYMin slice" clip-path="url(#${clip})"/>`
          : `<text class="initial" x="${x + 18}" y="${y + 23}">${esc(who.label.slice(0, 1))}</text>`)
        : (i === WINDOWS.length - 1 && more ? `<text class="more-count" x="${x + 18}" y="${y + 22}">+${more}</text>` : '');
      const title = who ? who.label : (i === WINDOWS.length - 1 && more ? T('worlds-more-people', { count: more }) : T('worlds-empty-window'));
      return `<g class="window${who || (i === WINDOWS.length - 1 && more) ? ' lit' : ''}"><title>${esc(title)}</title><rect class="pane" x="${x}" y="${y}" width="36" height="34" rx="3"/>${inside}<rect class="frame" x="${x}" y="${y}" width="36" height="34" rx="3"/></g>`;
    }).join('');
    const plate = v.number ? `v${v.number}` : '';
    return `<svg class="house" viewBox="0 0 240 190" role="img" aria-hidden="true">
      <rect class="lawn" x="0" y="172" width="240" height="18"/>
      <g class="chimney"><rect x="166" y="30" width="18" height="34"/><circle class="puff p1" cx="175" cy="22" r="6"/><circle class="puff p2" cx="181" cy="10" r="8"/></g>
      <rect class="wall" x="28" y="78" width="184" height="96" fill="${wall}"/>
      <line class="floor" x1="28" x2="212" y1="130" y2="130"/>
      <polygon class="roof" points="14,82 120,16 226,82"/>
      <polygon class="gable" points="92,62 120,28 148,62"/>
      ${plate ? `<rect class="plate" x="${120 - (plate.length * 4.2 + 8)}" y="48" width="${plate.length * 8.4 + 16}" height="18" rx="4"/><text class="plate-text" x="120" y="61.5">${esc(plate)}</text>` : ''}
      <rect class="door" x="107" y="134" width="26" height="40"/><circle class="knob" cx="127" cy="155" r="1.8"/>
      ${windows}
      ${pending ? '<g class="scaffold"><line x1="20" x2="20" y1="70" y2="174"/><line x1="220" x2="220" y1="70" y2="174"/><line x1="20" x2="220" y1="104" y2="104"/><line x1="20" x2="220" y1="146" y2="146"/></g>' : ''}
    </svg>`;
  }

  const ICON = {
    rules: '<svg class="take-icon" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3.5 12.5V3.2c0-.7.5-1.2 1.2-1.2h7.8v9H4.7c-.7 0-1.2.6-1.2 1.3s.5 1.2 1.2 1.2h7.8M6.2 5h3.8M6.2 7.2h3.8"/></svg>',
    facts: '<svg class="take-icon" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><ellipse cx="8" cy="3.6" rx="5" ry="2"/><path d="M3 3.6v8.8c0 1.1 2.2 2 5 2s5-.9 5-2V3.6M3 8c0 1.1 2.2 2 5 2s5-.9 5-2"/></svg>',
  };
  // The engine a house runs on: the one it was saved with, or the one picked on the house. On the house the world is on, it is the engine it runs on now,
  // and a press changes it at once (POST /api/engine). Drawn as a switch: one of the rulebook's engines.
  const engineLabel = (e) => texts()[`engine-short-${e.id}`] ?? e.label;
  function engineSwitch(engines, current, attrs, { off = false } = {}) {
    return `<div class="runs-on" title="${esc(T('worlds-engine-hint'))}"><span class="runs-label">${esc(T('worlds-engine'))}</span><span class="switch engine-pick" role="radiogroup" aria-label="${esc(T('worlds-engine'))}">${engines.map((e) =>
      `<button type="button" role="radio" aria-checked="${e.id === current}" aria-pressed="${e.id === current}" ${attrs}="${esc(e.id)}"${e.ok && !off ? '' : ' disabled'} title="${esc(e.ok ? `${e.label}: ${e.description}` : `${e.label}: ${e.reason}`)}">${esc(engineLabel(e))}</button>`).join('')}</span></div>`;
  }
  const nameOf = (v) => v.name || (v.isOriginal ? T('worlds-original') : T('worlds-unnamed'));
  const whenOf = (v) => (v.savedAt ? ago(v.savedAt) : T('worlds-original'));
  // A house's first line: its number and how long ago it was saved (owner's sketch: "[ v2 - saved just now ] [ v1 - saved 10m ago ]").
  const savedLine = (v) => `v${v.number} · ${v.savedAt ? T('worlds-saved', { ago: ago(v.savedAt) }) : T('worlds-original')}`;
  // How many are in a world, in the words of its type ("7 in the world", "10 in the process": PageTexts world-in-<type>): a world is not always a world.
  const whoIsIn = (v, n) => { const where = T(`world-in-${v.data.type}`); return n === 0 ? T('worlds-people-none', { in: where }) : n === 1 ? T('worlds-people-one', { in: where }) : T('worlds-people', { count: n, in: where }); };
  // ------------------------------------------------------------------ what a version says, in its own world's words
  // A stated fact as a sentence: who, the kind of fact's own words, whom or what ("is a" takes its article from the class's name; a yes-or-no value said
  // to be true is the words alone: "Test drive is done").
  const fact = (i) => [i.subject.label, i.isA && window.WorldTools ? window.WorldTools.isWording(i.words, i.object?.label) : i.words, i.object ? i.object.label : i.flag ? '' : i.value].filter((x) => x !== '' && x != null).join(' ');
  // A few of a list, and how many more.
  const some = (texts, max = 2) => (texts.length <= max + 1 ? texts.join(', ') : T('worlds-since-more', { shown: texts.slice(0, max).join(', '), count: texts.length - max }));
  // Which rules are on, by name: the ones that are off when they are the few, else the ones that are on.
  function rulesLine(v) {
    const off = v.rules.all.filter((r) => !r.on), on = v.rules.all.filter((r) => r.on), names = (rules) => rules.map((r) => r.label).join(', ');
    return !off.length ? T('worlds-rules-all') : !on.length ? T('worlds-rules-none') : off.length <= 3 ? T('worlds-rules-but', { names: names(off) }) : T('worlds-rules-only', { names: names(on) });
  }
  // Each setting a class the world works out reads, under the class's own name ("Big school from 3").
  const settingsOf = (v) => v.rules.settings.map((s) => T('worlds-setting', s));
  // What changed since the version it was saved from (since: the facts side and the rules side of the two, was as `a` and this version as `b`), a part each.
  function sinceParts(s) {
    const of = (side, kind, where = () => true) => s[side].filter((i) => i.kind === kind && where(i)), names = (items) => items.map((i) => i.label).join(', ');
    const parts = [], say = (items, key) => { if (items.length) parts.push(T(key, { names: names(items) })); };
    say(of('facts', 'thing', (i) => i.in === 'b'), 'worlds-since-came');
    say(of('facts', 'thing', (i) => i.in === 'a'), 'worlds-since-left');
    const stated = of('facts', 'fact', (i) => i.in === 'b'), back = of('facts', 'fact', (i) => i.in === 'a');
    if (stated.length) parts.push(T('worlds-since-stated', { facts: some(stated.map(fact)) }));
    if (back.length) parts.push(T('worlds-since-taken-back', { facts: some(back.map(fact)) }));
    for (const i of of('facts', 'value')) parts.push(T('worlds-since-value', { fact: `${i.subject.label} ${i.words}`, a: i.a, b: i.b }));
    say(of('rules', 'rule', (i) => i.b === true), 'worlds-since-rules-on');
    say(of('rules', 'rule', (i) => i.b !== true), 'worlds-since-rules-off');
    const uses = [...of('rules', 'kind'), ...of('facts', 'class', (i) => i.what !== 'said')];
    say(uses.filter((i) => i.b === true || (i.what === 'only' && i.in === 'b')), 'worlds-since-kinds-in');
    say(uses.filter((i) => !(i.b === true || (i.what === 'only' && i.in === 'b'))), 'worlds-since-kinds-out');
    say(of('rules', 'switch', (i) => i.b === true), 'worlds-since-switch-on');
    say(of('rules', 'switch', (i) => i.b !== true), 'worlds-since-switch-off');
    for (const i of of('rules', 'setting')) parts.push(T('worlds-since-setting', { label: i.label, value: i.b }));
    say([...of('rules', 'definition'), ...of('rules', 'property'), ...of('rules', 'axiom'), ...of('facts', 'class', (i) => i.what === 'said')], 'worlds-since-said');
    if (of('rules', 'clock').length) parts.push(T('worlds-since-clock'));
    return parts;
  }
  // What a house says, in a line each: who and how much, the rules, and what changed since the version it was saved from.
  // compare: the address of the comparison of this version with the one it was saved from (the line that says what changed since is then the way to it).
  // follows: how many conclusions follow in this version, when the page knows (home asks GET /api/houses/follows).
  function saysLines(v, { compare = null, follows = null } = {}) {
    const people = v.data.people.filter((p) => p.kind !== 'place').length;
    const who = whoIsIn(v, people);
    const stated = v.data.facts === 1 ? T('worlds-facts-one') : T('worlds-facts', { stated: v.data.facts });
    // (what follows is the count of the version's own world, which the page asks for house by house: `follows`, null until its answer is there. The card
    // then says nothing of it, never the stored rulebook's count, which is not what follows in a world that brings kinds of fact of its own.)
    const follow = follows == null ? '' : follows === 1 ? T('worlds-follow-one') : T('worlds-follow', { count: follows });
    const rules = [rulesLine(v), ...settingsOf(v)].join(' · ');
    const rulesHover = v.rules.all.map((r) => `${r.on ? '✓' : '–'} ${r.label}`).join('\n');
    const factsHover = v.data.kinds.map((k) => `${k.count} × ${k.label}`).join('\n');
    let since = '';
    if (v.since && !v.mix) {              // (a mix says what it is a mix of, which is more than what it changed)
      const s = v.since, parts = sinceParts(s);
      const label = `<b>${esc(T('worlds-since', { number: s.number }))}</b>`;
      since = `<p class="since">${compare ? `<a class="since-compare" href="${esc(compare)}" draggable="false" title="${esc(T('worlds-since-compare', { number: v.number, base: s.number }))}">${label}</a>` : label} ${esc(parts.length ? parts.join(' · ') : T('worlds-since-quiet'))}</p>`;
    }
    return `<p class="says" title="${esc(factsHover)}">${esc([who, stated, follow].filter(Boolean).join(' · '))}</p><p class="says rules-line" title="${esc(rulesHover)}">${esc(rules)}</p>${since}`;
  }

  // The mix: which house gives the rules and which the facts, the engine it will run on, and the button that opens it. mix: { rules, facts, engine } (what
  // the page calls a house); find(what): that house, or nothing; empty(part): what a side nobody picked says; ready: whether it can be opened now.
  function drawMix({ bar, mix, find, engines, engine, ready, empty }) {
    const any = mix.rules !== null || mix.facts !== null;
    bar.hidden = !any;
    document.body.classList.toggle('mixing', any);
    document.body.classList.toggle('mix-wants-facts', mix.rules !== null && mix.facts === null);
    document.body.classList.toggle('mix-wants-rules', mix.facts !== null && mix.rules === null);
    if (!any) return;
    const brings = { rules: (v) => T('worlds-rules', { on: v.rules.on.length, count: v.rules.count }), facts: (v) => { const n = v.data.people.filter((x) => x.kind !== 'place').length; return `${whoIsIn(v, n)}, ${v.data.facts === 1 ? T('worlds-facts-one') : T('worlds-facts', { stated: v.data.facts })}`; } };
    const slot = (part, label) => {
      const v = mix[part] === null ? null : find(mix[part]);
      return `<span class="mix-slot${v ? ' filled' : ''}">${ICON[part]}<span class="mix-label">${esc(label)}</span> ${v
        ? `${v.number ? `<b>v${v.number}</b> ` : ''}${esc(nameOf(v))} <span class="when">${esc(whenOf(v))} · ${esc(brings[part](v))}</span><button type="button" class="mix-drop" data-drop="${part}" aria-label="${esc(T('worlds-mix-clear'))}">×</button>`
        : `<i>${esc(empty(part))}</i>`}</span>`;
    };
    bar.innerHTML = `<b class="mix-title">${esc(T('worlds-mix-title'))}</b>${slot('rules', T('worlds-mix-rules-slot'))}<span class="mix-plus" aria-hidden="true">+</span>${slot('facts', T('worlds-mix-facts-slot'))}
      ${engineSwitch(engines, engine, 'data-mix-engine')}
      <span class="mix-actions"><button type="button" class="primary" id="mix-go"${ready ? '' : ' disabled'}>${esc(T('worlds-mix-go'))}</button><button type="button" class="linkish" id="mix-clear">${esc(T('worlds-mix-clear'))}</button></span>
      <p class="mix-hint">${esc(T('worlds-mix-hint'))}</p>`;
  }
  return { ago, exactly, daysAgo, dayOf, houseSvg, worldFace, ICON, WALLS, engineSwitch, nameOf, whenOf, savedLine, saysLines, drawMix, fact, some, rulesLine, settingsOf, sinceParts };
};
