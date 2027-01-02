// Two versions of a world, side by side (notes/comparing-versions.md). The page decides nothing: what is on record in one version and not in
// the other, which rules and settings differ, each conclusion that differs with its cause, which difference decides each line of the headline
// and what each of the four worlds holds are the server's answer, computed by the engine named here. The page writes that answer down, in
// the rulebook's words (PageTexts compare-*), and asks for one of the four worlds to be opened.
//   at home:           /compare/<world>/v<a>/<world>/v<b>     GET /api/houses/compare      a house opens by POST /api/houses/open
//   in an open world:  /compare.html?a=v2&b=v3 (or b=now)     GET /api/versions/compare    a version opens by POST /api/versions/open
(async function () {
  const $ = (id) => document.getElementById(id);
  const { esc } = window.RulebookAdmin;
  const address = /^\/compare\/([^/]+)\/v(\d+)\/([^/]+)\/v(\d+)\/?$/.exec(location.pathname);
  const query = new URLSearchParams(location.search);
  const mode = address ? 'houses' : 'versions';
  const refs = address ? { a: `${address[1]}/v${address[2]}`, b: `${address[3]}/v${address[4]}` } : { a: query.get('a') ?? '', b: query.get('b') ?? '' };
  let engine = query.get('backend'), texts = {}, R = null;
  const T = (key, values) => { if (texts[key] == null) throw new Error(`The rulebook has no page text "${key}": the app was started before this page was made, so stop it and start it again (./start.sh)`); return values ? texts[key].replace(/\{(\w+)\}/g, (_, k) => values[k]) : texts[key]; };
  async function api(method, url, body) {
    const res = await fetch(url, { method, headers: { 'content-type': 'application/json', ...(engine ? { 'X-ERB-Backend': engine } : {}) }, body: body ? JSON.stringify(body) : undefined });
    const json = await res.json();
    if (res.status === 401) { location.href = '/worlds'; throw new Error('Sign in first'); }
    if (!res.ok) throw new Error(json.message || json.error || `${method} ${url} answered ${res.status}`);
    return json;
  }
  const say = (text, bad = false) => { const el = $('said'); el.hidden = !text; el.textContent = text || ''; el.classList.toggle('bad', bad); };

  // ------------------------------------------------------------------ the words
  let H = null;
  if (mode === 'versions') { H = window.RulebookAdmin.header({ el: $('app-header'), form: 'ontology', reload: () => load() }); await H.ready; }
  texts = (await api('GET', '/api/frame?form=ontology')).texts;
  if (mode === 'houses') { $('app-header').hidden = true; $('band').hidden = false; $('front-name').textContent = T('brand'); $('front-sub').textContent = T('brand-tagline'); document.body.classList.add('front', 'signed-in'); }
  if (H) H.title(T('compare-title')); else document.title = T('compare-title');
  $('title').textContent = T('compare-title'); $('lede').textContent = T('compare-lede');
  $('back').textContent = T(mode === 'houses' ? 'compare-home' : 'compare-back'); $('back').href = mode === 'houses' ? '/worlds' : '/versions.html';
  $('swap').title = T('compare-swap'); $('swap').setAttribute('aria-label', T('compare-swap'));

  const ICON = {
    rules: '<svg class="cmp-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 12.5V3.2c0-.7.5-1.2 1.2-1.2h7.8v9H4.7c-.7 0-1.2.6-1.2 1.3s.5 1.2 1.2 1.2h7.8M6.2 5h3.8M6.2 7.2h3.8"/></svg>',
    facts: '<svg class="cmp-icon" viewBox="0 0 16 16" aria-hidden="true"><ellipse cx="8" cy="3.6" rx="5" ry="2"/><path d="M3 3.6v8.8c0 1.1 2.2 2 5 2s5-.9 5-2V3.6M3 8c0 1.1 2.2 2 5 2s5-.9 5-2"/></svg>',
    follows: '<svg class="cmp-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 4h4.2c1.6 0 2.6 1 2.6 2.4V11M6.6 8.6 9.3 11.3 12 8.6M2.5 8h2.2"/></svg>',
  };
  // A version, as the page names it: its number (or "the unsaved changes"), and in full its name.
  const short = (side) => (R[side].number == null ? T('compare-unsaved') : `v${R[side].number}`);
  const long = (side) => [short(side), R[side].name].filter(Boolean).join(' · ');
  const other = (side) => (side === 'a' ? 'b' : 'a');
  const chip = (side, text = T('compare-in-only', { version: short(side) })) => `<span class="cmp-chip ${side}">${esc(text)}</span>`;
  const shown = (v) => (v === null || v === undefined || v === '' ? T('compare-blank') : String(v));
  const two = (a, b) => `<span class="cmp-two"><span class="cmp-chip a">${esc(T('compare-value-in', { value: a, version: short('a') }))}</span><span class="cmp-chip b">${esc(T('compare-value-in', { value: b, version: short('b') }))}</span></span>`;
  // A sentence of the world: who, the kind of fact's own words, whom or what ("is a" takes its article from the class's name).
  const isA = (label) => window.WorldTools.isWording(R.isA ?? '', label);
  const fact = (i) => [i.subject.label, i.isA ? isA(i.object?.label) : i.words, i.object ? i.object.label : i.flag ? '' : i.value].filter((x) => x !== '' && x != null).join(' ');
  // (a class the world itself works out is named after what it finds, often an adjective, Ready, Elected: it is said as the name and the class, with no "is a")
  const sentence = (l) => (l.kind === 'class' ? (l.defined ? `${l.subject.label}: ${l.words}` : `${l.subject.label} ${isA(l.words)} ${l.words}`) : l.kind === 'link' ? `${l.subject.label} ${l.words} ${l.object.label}`
    : l.kind === 'check' ? T('compare-check', { name: l.subject.label }) : `${l.subject.label} ${l.words}${l.said !== undefined ? ` ${l.said}` : ''}`);
  const STATE = { rule: ['compare-state-on', 'compare-state-off'], switch: ['compare-state-on', 'compare-state-off'], kind: ['compare-state-in', 'compare-state-out'], class: ['compare-state-in', 'compare-state-out'] };
  const state = (kind, v) => (v === null || v === undefined ? T('compare-state-none') : T(STATE[kind][v ? 0 : 1]));
  // (a time is said by the one place every page says one: time-words.js)
  const { clockTime, momentWords } = await import('/time-words.js');
  const clock = (c) => T(c.running ? 'compare-clock-running' : 'compare-clock-stopped', { time: c.instant ? momentWords(c.instant) : T('compare-blank') });
  // One difference of the two sides: what it is, and how the two versions stand on it.
  function item(i) {
    const there = i.in === 'both' ? null : chip(i.in);
    const named = (key, more = {}) => esc(T(key, { name: i.label, ...more }));
    const fields = (i.fields ?? []).join(', ');
    switch (i.kind) {
      case 'fact': return [esc(fact(i)), there, i.concludedAnyway ? `<span class="cmp-note">${esc(T('compare-concluded-anyway', { version: short(other(i.in)) }))}</span>` : ''];
      case 'value': return [esc(`${i.subject.label} ${i.words}`), two(shown(i.a), shown(i.b))];
      case 'thing': return [named('compare-item-thing'), there];
      case 'class': return i.what === 'said' ? [named('compare-item-class-said', { fields }), ''] : [named('compare-item-class'), there ?? two(state('class', i.a), state('class', i.b))];
      case 'rule': return [esc(i.label), two(state('rule', i.a), state('rule', i.b))];
      case 'kind': return [named('compare-item-kind'), two(state('kind', i.a), state('kind', i.b))];
      case 'property': return [named('compare-item-property', { fields }), ''];
      case 'axiom': return [named(`compare-item-axiom-${i.axiom}${i.through ? '-through' : ''}`, { first: i.first, second: i.second, through: i.through }), there ?? ''];
      case 'definition': return [named(i.in === 'both' ? 'compare-item-definition' : 'compare-item-definition-only'), there ?? ''];
      case 'switch': return [named('compare-item-switch'), two(state('switch', i.a), state('switch', i.b))];
      case 'setting': return [named('compare-item-setting'), two(shown(i.a), shown(i.b))];
      case 'clock': return [esc(T('compare-item-clock')), two(clock(i.a), clock(i.b))];
      case 'type': return [esc(T('compare-item-type')), two(shown(i.a), shown(i.b))];
      default: throw new Error(`The comparison says a difference of a kind this page does not know: ${i.kind}`);
    }
  }
  const itemLine = (i) => { const [what, where, note = ''] = item(i); return `<li class="cmp-line" data-item="${esc(i.kind)}" data-key="${esc(i.key)}"><span class="cmp-what">${what}</span>${where}${note}</li>`; };
  // A difference named in a sentence (what decides a headline line): the fact itself, or the rule or setting by its name.
  const itemName = (i) => (i.kind === 'fact' ? fact(i) : i.kind === 'value' ? `${i.subject.label} ${i.words}` : i.kind === 'clock' ? T('compare-item-clock') : i.kind === 'setting' ? T('compare-item-setting', { name: i.label }) + ` ${shown(i.a)} / ${shown(i.b)}` : i.label);
  // A list that does not become a wall: the first few, and the rest behind "N more" (a rest of four lines or fewer is shown: the line that hides it would save too little).
  const some = (lines, most) => (lines.length <= most + 4 ? lines.join('') : `${lines.slice(0, most).join('')}<li class="cmp-rest"><details><summary>${esc(T('compare-more', { count: lines.length - most }))}</summary><ul class="cmp-lines">${lines.slice(most).join('')}</ul></details></li>`);
  // A conclusion that differs: its sentence, and where it holds (a value: what it is in each).
  const concluded = (l) => `<li class="cmp-line${l.defined ? ' defined' : ''}" data-line="${esc(l.key)}" data-cause="${esc(l.cause ?? 'unknown')}"><span class="cmp-what">${esc(sentence(l))}</span>${l.holds ? chip(l.holds) : two(shown(l.a), shown(l.b))}${l.onRecord ? `<span class="cmp-note">${esc(T('compare-on-record-both'))}</span>` : ''}</li>`;
  const causeChip = (cause) => `<span class="cmp-cause ${esc(cause ?? 'unknown')}">${esc(T(`compare-cause-${cause ?? 'unknown'}`))}</span>`;

  function render() {
    const facts = R.record.facts, rules = R.rules.differ, lines = R.conclusions.lines, items = new Map([...facts, ...rules].map((i) => [i.key, i]));
    for (const side of ['a', 'b']) $(`version-${side}`).innerHTML = `<span class="cmp-tag">${esc(short(side))}</span><b>${esc(R[side].name ?? (R[side].number == null ? '' : T('worlds-unnamed')))}</b><span class="cmp-world">${esc(R[side].world ?? '')}</span>`;
    $('engine').innerHTML = `<span class="runs-label">${esc(T('compare-engine'))}</span><span class="switch engine-pick" role="radiogroup" aria-label="${esc(T('compare-engine'))}">${R.engines.map((e) =>
      `<button type="button" role="radio" aria-checked="${e.id === R.engine}" aria-pressed="${e.id === R.engine}" data-engine="${esc(e.id)}"${e.ok ? '' : ' disabled'} title="${esc(e.ok ? e.label : `${e.label}: ${e.reason}`)}">${esc(texts[`engine-short-${e.id}`] ?? e.label)}</button>`).join('')}</span>`;
    const engineName = texts[`engine-short-${R.engine}`] ?? R.engine;
    say([T('compare-took', { engine: engineName, ms: R.ms }), R.at ? T('compare-at', { time: clockTime(R.at) }) : ''].filter(Boolean).join(' · '));
    if (R.same) { $('answer').innerHTML = `<p class="cmp-same">${esc(T('compare-same'))}</p>${worlds()}`; return; }

    // the headline: what the world works out that differs, each with its cause and the difference that decides it
    const decided = (h) => {
      if (!h.decidedBy) return '';
      if (h.decidedBy.how === 'many') return `<span class="cmp-decided">${esc(T('compare-decided-many', { count: h.decidedBy.count }))}</span>`;
      const names = h.decidedBy.items.map((key) => itemName(items.get(key))).join(' · ');
      return `<span class="cmp-decided">${esc(T(h.decidedBy.how === 'alone' ? 'compare-decided-alone' : 'compare-decided-together', { items: names }))}</span>`;
    };
    // (the lines of one group stand as the page's columns do: what holds in the first version, then what holds in the second; a line that holds in neither
    // alone, a value that differs, after them. Among one side's lines the answer's own order is kept.)
    const sideOrder = { a: 0, b: 1 }, inPageOrder = (group) => group.map((h, i) => [h, i]).sort(([x, i], [y, j]) => (sideOrder[x.holds] ?? 2) - (sideOrder[y.holds] ?? 2) || i - j).map(([h]) => h);
    // (lines that have one cause and are decided by the same differences are said together: the cause and what decides it once, the lines under it)
    const together = new Map();
    for (const h of R.headline) { const key = `${h.cause}|${JSON.stringify(h.decidedBy)}`; if (!together.has(key)) together.set(key, []); together.get(key).push(h); }
    const headline = `<section class="cmp-headline" id="headline"><h2>${esc(T('compare-headline-title'))}</h2>${R.headline.length
      ? [...together.values()].map((group) => `<div class="cmp-decides" data-cause="${esc(group[0].cause ?? 'unknown')}"><p class="cmp-why">${causeChip(group[0].cause)}${decided(group[0])}</p>
          <ul class="cmp-lines heads">${inPageOrder(group).map((h) => `<li class="cmp-line head" data-line="${esc(h.key)}" data-cause="${esc(h.cause ?? 'unknown')}"><span class="cmp-what">${esc(sentence(h))}</span>${chip(h.holds)}</li>`).join('')}</ul></div>`).join('')
      : `<p class="cmp-quiet">${esc(T('compare-headline-none'))}</p>`}</section>`;

    // the facts side and the rules side
    const col = (id, icon, title, body) => `<section class="cmp-col" id="${id}"><h2>${icon}${esc(title)}</h2>${body}</section>`;
    const onRecord = col('on-record', ICON.facts, T('compare-facts-title'),
      (facts.length ? `<ul class="cmp-lines">${some(facts.map(itemLine), 8)}</ul>` : '') + `<p class="cmp-quiet">${esc(facts.length ? T('compare-facts-same', { count: R.record.same }) : T('compare-facts-none'))}</p>`);
    const rulesCol = col('rules', ICON.rules, T('compare-rules-title'),
      rules.length ? `<ul class="cmp-lines">${some(rules.map(itemLine), 8)}</ul><p class="cmp-quiet">${esc(T('compare-rules-rest'))}</p>` : `<p class="cmp-quiet">${esc(T('compare-rules-none'))}</p>`);
    // the conclusions that differ, each group under its cause; the workings on the way to them (a kind of fact the world marks as one) behind a line
    const groups = ['facts', 'rules', 'both', 'either', 'unknown'].map((cause) => {
      const mine = lines.filter((l) => (l.cause ?? 'unknown') === cause);
      if (!mine.length) return '';
      const main = mine.filter((l) => !l.working), workings = mine.filter((l) => l.working);
      return `<div class="cmp-group ${cause}" data-group="${cause}"><h3>${causeChip(cause === 'unknown' ? null : cause).replace(esc(T(`compare-cause-${cause}`)), esc(T(`compare-group-${cause}`)))}<span class="cmp-count">${mine.length}</span></h3>
        <p class="cmp-about">${esc(T(`compare-group-${cause}-about`))}</p><ul class="cmp-lines">${some(main.map(concluded), 7)}${workings.length
          ? `<li class="cmp-rest"><details><summary>${esc(T('compare-workings', { count: workings.length }))}</summary><ul class="cmp-lines">${workings.map(concluded).join('')}</ul></details></li>` : ''}</ul></div>`;
    }).join('');
    const conclusions = col('conclusions', ICON.follows, T('compare-conclusions-title'),
      (lines.length ? groups : '') + `<p class="cmp-quiet">${esc(lines.length ? T('compare-conclusions-same', { count: R.conclusions.same }) : T('compare-conclusions-none'))}</p>`);
    $('answer').innerHTML = `${headline}<div class="cmp-columns">${onRecord}${rulesCol}${conclusions}${worlds()}</div>`;
  }
  // The four worlds: each version's facts under each version's rules, with what each states and concludes, which lines of the headline it holds, and the way in.
  function worlds() {
    const head = new Map(R.headline.map((h) => [h.key, h]));
    const cell = (name) => {
      const w = R.worlds[name], itself = w.facts === w.rules;
      const title = itself ? T('compare-world-itself', { version: short(w.facts) }) : T('compare-world-mix', { facts: short(w.facts), rules: short(w.rules) });
      if (w.error) return `<div class="cmp-world-cell failed" data-world="${name}"><h3>${esc(title)}</h3><p class="cmp-quiet">${esc(T('compare-world-cannot', { reason: w.error }))}</p></div>`;
      const holds = w.holds.map((key) => `<li data-holds="${esc(key)}">${esc(sentence(head.get(key)))}</li>`).join('');
      const canOpen = R[w.facts].number != null && R[w.rules].number != null;
      return `<div class="cmp-world-cell${itself ? ' itself' : ''}" data-world="${name}"><h3>${esc(title)}</h3>
        <p class="cmp-counts">${esc(T('compare-world-counts', { stated: w.stated, concluded: w.concluded }))}${w.contradictions ? ` · <span class="bad">${esc(T('compare-world-contradictions', { count: w.contradictions }))}</span>` : ''}</p>
        ${holds ? `<ul class="cmp-holds">${holds}</ul>` : ''}
        ${canOpen ? `<button type="button" class="${itself ? '' : 'primary '}small" data-open="${name}">${esc(T(itself ? 'compare-world-open' : 'compare-world-open-mix'))}</button>` : ''}</div>`;
    };
    return `<section class="cmp-worlds" id="worlds"><h2>${esc(T('compare-worlds-title'))}</h2><p class="cmp-quiet">${esc(T('compare-worlds-lede'))}</p>
      <div class="cmp-grid"><span></span><span class="cmp-axis rules a" title="${esc(long('a'))}">${ICON.rules}${esc(T('compare-worlds-rules', { version: short('a') }))}</span><span class="cmp-axis rules b" title="${esc(long('b'))}">${ICON.rules}${esc(T('compare-worlds-rules', { version: short('b') }))}</span>
        <span class="cmp-axis facts a" title="${esc(long('a'))}">${ICON.facts}${esc(T('compare-worlds-facts', { version: short('a') }))}</span>${cell('aa')}${cell('ab')}
        <span class="cmp-axis facts b" title="${esc(long('b'))}">${ICON.facts}${esc(T('compare-worlds-facts', { version: short('b') }))}</span>${cell('ba')}${cell('bb')}</div></section>`;
  }

  async function load() {
    document.body.classList.add('computing');
    say(T('compare-computing', { engine: texts[`engine-short-${engine}`] ?? engine ?? '' }).replace(/\s+:/, ':'));
    try {
      R = await api('GET', `/api/${mode}/compare?a=${encodeURIComponent(refs.a)}&b=${encodeURIComponent(refs.b)}`);
      engine = R.engine;
      render();
    } catch (e) { console.error(e); say(e.message, true); }
    document.body.classList.remove('computing');
  }
  // One of the four, opened: at home the house itself, or the mix a house dropped on another opens (its facts into the other's rules, settings left behind);
  // in an open world the version itself, or the other's fact tables over it.
  async function open(name, button) {
    const w = R.worlds[name];
    button.disabled = true; button.textContent = T('compare-opening');
    try {
      if (mode === 'houses') {
        const body = w.facts === w.rules ? { facts: R[w.facts].key } : { into: R[w.rules].key, from: R[w.facts].key, take: { settings: false, view: false } };
        const r = await api('POST', '/api/houses/open', { ...body, engine: R.engine });
        location.href = `/worlds/${encodeURIComponent(r.at.world)}/v${r.at.number}`;
      } else {
        await api('POST', '/api/versions/open', { facts: R[w.facts].number, rules: R[w.rules].number });
        // (the world as it now is, on its first view, as a Switch on the versions page goes: the site's bare address is home)
        const { views } = await api('GET', '/api/views');
        location.href = `/?stop=${encodeURIComponent(views[0].id)}`;
      }
    } catch (e) { console.error(e); say(e.message, true); render(); }
  }
  document.addEventListener('click', (e) => {
    const picked = e.target.closest('[data-engine]');
    if (picked && !picked.disabled) { engine = picked.dataset.engine; load(); return; }
    const opened = e.target.closest('[data-open]');
    if (opened) { open(opened.dataset.open, opened); return; }
    if (e.target.closest('#swap')) {
      location.href = mode === 'houses' ? `/compare/${address[3]}/v${address[4]}/${address[1]}/v${address[2]}${engine ? `?backend=${encodeURIComponent(engine)}` : ''}`
        : `/compare.html?a=${encodeURIComponent(refs.b)}&b=${encodeURIComponent(refs.a)}${engine ? `&backend=${encodeURIComponent(engine)}` : ''}`;
    }
  });
  await load();
})().catch((e) => { console.error(e); const el = document.getElementById('said'); el.hidden = false; el.classList.add('bad'); el.textContent = e.message; });
