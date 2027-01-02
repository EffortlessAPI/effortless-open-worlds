// The world, as a page shows it: the graph beside a stop, the World panel, and one individual's card.
//
// This page decides nothing about facts or rules. It draws what the world answers (GET /api/world): who is in it, the
// links that hold between them, what each is and says, each as stated or as concluded and by which kinds of rule (the
// answer of the world's tables, which the platform writes from the stored rulebook), and the rules, kinds of fact and
// classes there are, which are rows of the stored rulebook. A change made here is sent as what it is (POST
// /api/world/edit: a fact stated or taken back, a rule switched, somebody joining), and every view of the world then
// shows it its own way. No table of any rulebook is named here.
//
// What the page does itself is presentation: where a portrait stands in the graph, which line is solid or dashed,
// which facts sit together on a card, what is lit while you point at something.
(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const svg = $('graph');
  let V = null;                                  // the world, as the server last answered
  let F = null;                                  // its facts, as the page draws them (readFacts)
  let G = null;                                  // the graph as last drawn: where everybody stands
  // This page is one of three things, each inside a frame of another page:
  // ?frame=graph   the world's graph, on the right of every stop, where the world is edited by hand: a drag from the ring
  //                round one person to another draws the link to be, a menu says which link; a mark on each person
  //                opens their card; whoever no link names waits under the picture to be dragged in.
  // ?frame=world    the World panel alone (what the world runs, who is in it, which version it is), which the stop's page
  //                drops from the header's version (owner, 2026-12-13).
  // ?frame=card    one individual's card, alone, in a frame of another page (the street's).
  // ?frame=bar     the graph's bar alone, + ⚙ ?, in the corner of a visualizer (street/scene/worldbar.js; owner, 2026-12-20: "This construct needs to
  //                also appear on the visualizers page"): the same plus, gear and their boxes, never a copy. It tells the page around it how big it is
  //                (erb-bar-size), closes what it has open when told (erb-bar-close), and its ? asks that page for the page's own words (erb-bar-help).
  const FRAMED = new URLSearchParams(location.search).get('frame');
  const GRAPH = FRAMED === 'graph', CARD = FRAMED === 'card', BAR = FRAMED === 'bar', BARRED = GRAPH || BAR;
  const WORLD = FRAMED === 'world', PANEL = GRAPH || WORLD;
  let popped = null;                             // ?frame=graph: the individual whose card is open over the graph
  // Beside a stop the key under the graph says what a hand does there (its own text row).
  if (GRAPH) for (const el of document.querySelectorAll('[data-text="key-help"]')) el.dataset.text = 'key-help-graph';
  let selected = null;                           // the individual picked in the graph or on a card
  let beforeHover;                               // while a person pointed at in the picture beside is shown as picked: the one picked before (erb-hover)
  const group = new Set();                       // the individuals gathered with Shift or Ctrl-click, or a box drawn on the canvas: dragged together (beside a stop)
  let lightKey = '';                             // what the pointer is on: 'rule:<id>', 'fact:<id>' or 'who:<id>'
  let drag = null;
  const moved = {};                              // individual -> [x, y], where a reader dragged it
  const drawn = new Set();                       // people and lines already shown once: a new one fades in
  let wore = new Set();                          // the badges the graph wore when it was last drawn

  // The header every page wears (the line of stops, Save, the engine, More). ?backend= names an engine for one visit. An
  // engine that cannot compute the world says why, and the page stays with the one that can (load throws; the bar goes back).
  const H = window.RulebookAdmin.header({
    el: $('app-header'), step: 4, form: 'tables', engine: new URLSearchParams(location.search).get('backend'),
    onEngine: () => load(), reload: () => load(),
    quiet: () => !!drag || !!document.getElementById('person-pop')?.open,
    drawn: () => V?.rowsAt,
  });
  // What there is to say lies over the picture's top edge (framed.css), so the picture stays where it is when a message comes and when it goes. Until 2027-01-01 the
  // tray stood above the graph, and when "Cora has joined the world" left, the graph jumped up under the pointer.
  if (GRAPH) $('stage').append($('tray'));
  const T = (key, values = {}) => {
    if (V.texts[key] == null) throw new Error(`The rulebook has no world text "${key}": the app was started before this page was made, so stop it and start it again (./start.sh)`);
    return V.texts[key].replace(/\{(\w+)\}/g, (_, k) => values[k]);
  };
  // A name of the rulebook as the page says it: its own text row when it has one, the name itself otherwise.
  const worded = (key, name) => V.texts[key] ?? name;
  // raw: a file's bytes, sent as they are.
  async function api(method, url, body, raw) {
    const headers = raw ? {} : { 'content-type': 'application/json' };
    headers['X-ERB-Backend'] = H.engine();
    const asking = fetch(url, { method, headers, body: raw || (body ? JSON.stringify(body) : undefined) }).then(async (r) => [r, await r.json()]);
    const [res, json] = await (/^\/api\/world(\/edit)?$/.test(url) ? computing.track(asking) : asking);     // a request to the world wears the cue while it is out
    if (!res.ok) throw new Error(json.error || `${method} ${url} answered ${res.status}`);
    return json;
  }
  // What came of a change is said in the header's tray, and inside a card that is open: framed as the card alone (?frame=card, beside an avatar
  // on the street) the tray is not shown, and a refusal (a formula the world cannot work out) would never be seen.
  let cardSaid = null;
  const paintSaid = (el) => { el.textContent = cardSaid?.message ?? ''; el.hidden = !cardSaid; el.classList.toggle('bad', !!cardSaid?.bad); };
  const say = (message, bad) => {
    H.say(message, bad);
    cardSaid = message ? { message, bad: !!bad } : null;
    const el = document.querySelector('#person-pop .card-said');
    if (el) paintSaid(el);
  };
  // While the world is being computed (a change on its way, a look that takes the engine's time), the stop around this page says so over the
  // graph, and the counts and lists here are dimmed (computing.js).
  const computing = window.WorldComputing({ marks: () => [$('headline'), document.querySelector('.world-main')], label: () => V?.engineLabels?.[H.engine() || V.engine] ?? '' });

  // ---- the world, as it answers
  const isBlank = (v) => v === null || v === undefined || v === '';
  const things = () => V.individuals;                                       // who is in the world, in the cast's order: { id, label, image, portrait, ... }
  const person = (id) => V?.individuals.find((r) => r.id === String(id));      // (nobody, before the world has answered: a hover or a message can come first)
  const nameOf = (id) => person(id)?.label ?? id;
  // An individual named on a card is a link to its card, whatever it is (a person, a ride, a turn): clicked, the card shows that one (see `to-card` below).
  const toCard = (id) => (person(id) ? `<a href="#" class="to-card" data-to-card="${esc(id)}">${esc(nameOf(id))}</a>` : esc(nameOf(id)));
  const world = () => V.world;                                              // the one world row: the settings, and what the pages show
  const factId = (s, p, o) => `${s}|${p}|${o}`;    // a fact's key, as the stored rulebook gives it
  // The property a class is said with (is a): the one the rulebook marks as that.
  const typeProperty = () => { const p = V.properties.find((x) => x.PropertyKind === 'type'); if (!p) throw new Error('The rulebook has no property that says what somebody is (PropertyKind type)'); return p; };
  // The kinds of thing the page draws and switches, each as rows of the rulebook say it. The id of a kind (FactPatternId) is what a
  // pick, a menu or a form names it by: a link's or a value's is its property's id, a rule's rule:<id>, a class the world works
  // out class:<id>, a setting setting:<the field of the world row>.
  const KINDS = {
    link: () => V.properties.filter((p) => p.PropertyKind === 'object').map((p) => ({ FactPatternId: p.PropertyId, Kind: 'link', Property: p.PropertyId, Wording: p.Label, InverseWording: p.InverseWording ?? null, lineage: p.Lineage ?? null })),
    value: () => V.properties.filter((p) => p.PropertyKind === 'datatype').map((p) => ({ FactPatternId: p.PropertyId, Kind: 'value', Property: p.PropertyId, Wording: p.Label, number: p.Datatype === 'xsd:integer', boolean: p.Datatype === 'xsd:boolean',
      formula: isBlank(p.ValueFormula) ? null : String(p.ValueFormula), working: p.IsAWorking === true, instant: p.Datatype === 'xsd:dateTime' })),     // (a value worked out by a formula, Properties.ValueFormula: computed by the world, never stated)
    // (a class the world leaves out of its ontology is offered nowhere: nobody is one, stated or concluded)
    class: () => { const defined = new Set(V.definitions.map((d) => d.ClassDefinitionId)); return V.classes.filter((c) => !defined.has(c.id) && c.in !== false).map((c) => ({ FactPatternId: `isA:${c.id}`, Kind: 'class', Property: typeProperty().PropertyId, ObjectClass: c.id, Label: c.label ?? c.id, Wording: typeProperty().Label, Badge: c.badge ?? null })); },
    defined: () => V.definitions.map((d) => ({ FactPatternId: `class:${d.ClassDefinitionId}`, Kind: 'defined', Property: typeProperty().PropertyId, ObjectClass: d.ClassDefinitionId, Wording: typeProperty().Label, SwitchField: d.SwitchField ?? null, Badge: d.Badge ?? null, PickGroup: d.PickGroup ?? null, row: d })),
    switch: () => V.rules.map((r) => ({ FactPatternId: `rule:${r.RuleId}`, Kind: 'switch', Property: r.RuleId, Wording: r.Label, description: r.Explanation ?? '', on: r.IsEnabled === true, IsAddition: r.IsAddition === true, RuleGlyph: r.Glyph ?? null, PickGroup: r.PickGroup ?? null, AxiomColumn: r.AxiomColumn ?? null, IsRequired: r.IsRequired === true })),
    setting: () => [...new Set(V.definitions.map((d) => d.MinCountFrom).filter((x) => !isBlank(x)).map((x) => String(x).split('.').pop()))].map((field) => ({ FactPatternId: `setting:${field}`, Kind: 'setting', ObjectField: field })),
  };
  const kind = (k) => { if (!KINDS[k]) throw new Error(`This page draws no kind of thing called ${k}`); return KINDS[k](); };
  const classText = (p) => (isBlank(p.ObjectClass) ? p.Wording : `${WorldTools.isWording(p.Wording, p.Label ?? p.ObjectClass)} ${p.Label ?? p.ObjectClass}`);
  // A change of the world, said as what it is.
  const stateOp = (subject, property, object) => ({ op: 'state', subject, property, object });
  const unstateOp = (subject, property, object) => ({ op: 'unstate', subject, property, object });
  const saidOps = new Map();          // the change that takes back each line of What is stated (its trash can), by the line's key
  const isOp = (subject, words) => ({ op: 'state', subject, property: typeProperty().PropertyId, objectNamed: words });     // (what somebody is, in words)
  const setWorld = (values) => ({ op: 'set', values });

  // An answer of the world that is older than the one drawn (it was asked before a change, and came back after the answer that followed it) is not drawn:
  // rowsAt counts the rows an answer was computed from, within one run of the app (boot).
  let askedWhichIsPicked = false;
  const takes = (view) => {
    const older = V && view.boot === V.boot && view.rowsAt < V.rowsAt;
    if (!older) V = view;
    if (!older && !askedWhichIsPicked && window.parent !== window) { askedWhichIsPicked = true; window.parent.postMessage({ type: 'erb-select?' }, location.origin); }      // (the stop answers with the thing its address names)
    return !older;
  };
  async function edit(ops) {
    say('');
    try {
      const r = await api('POST', '/api/world/edit', { ops });
      if (takes(r.view)) render();
      await H.refresh();   // the bar's count of what is unsaved
      if (WORLD) await loadVersions();      // and the panel's unsaved row
      return true;
    } catch (e) { console.error(e); say(e.message, true); await load(); return false; }
  }
  // A new property of the world, added on a card: the stored rulebook's own way of adding one (the concept form's column, for a
  // person or for a school: the platform's mapping makes it), and every card can then state it.
  const camel = (text) => text.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean).map((w, i) => (i ? w[0].toUpperCase() + w.slice(1) : w)).join('');
  // A value worked out by a formula is the world's own change for one (POST /api/world/edit { op: 'derive' }, as Discuss adds one): the formula is in
  // the ontology's own names, the platform writes it as the tables' formulas, and one it cannot compute is refused in its words.
  // Where a property added on somebody's card lives: the class the world STATES them to be, taken up its subclass line to the top (a Plum tart is a
  // Dessert, a kind of Dish: Dish). Stated to be several classes with different tops, the first by the classes' own order wins (`tops` lists them all,
  // so the card can say which). Stated to be of none: the property is a column of Things, with no domain, and nothing is concluded from stating it.
  function propertyHome(id) {
    const byId = new Map(V.classes.map((c) => [c.id, c])), stated = new Set(V.isA.filter((m) => String(m.individual) === String(id) && m.stated).map((m) => m.class));
    const topOf = (cid) => { const seen = new Set(); let c = byId.get(cid); while (c && !isBlank(c.subClassOf) && byId.has(c.subClassOf) && !seen.has(c.id)) { seen.add(c.id); c = byId.get(c.subClassOf); } return c?.id ?? cid; };
    const tops = [...new Set(V.classes.filter((c) => stated.has(c.id)).map((c) => topOf(c.id)))];
    const order = (cid) => V.classes.findIndex((c) => c.id === cid);
    tops.sort((a, b) => order(a) - order(b));
    return { home: tops[0] ?? 'Things', tops };
  }
  async function addProperty(form) {
    const label = form.querySelector('input[type="text"]').value.trim(), type = form.querySelector('input[type="radio"]:checked').value;
    const id = form.closest('.person').dataset.id, name = camel(label);
    if (!label) return;
    say('');
    // (a kind of fact the world has already, by its words or its id: the reader means to state it, so State a fact is opened on it. Owner, 2027-01-01, who typed
    // "is a" here to say what Jo is: "its saying that is a is aleady a thing")
    const there = V.properties.find((p) => p.PropertyId === name || String(p.Label ?? '').trim().toLowerCase() === label.toLowerCase());
    if (there && isBlank(there.ValueFormula)) return stateInstead(id, there);
    try {
      if (!/^[a-z]/.test(name)) throw new Error(T('add-property-name'));
      if (type === 'formula') {
        const formula = form.querySelector('[data-formula]').value.trim();
        if (!formula) throw new Error(T('add-property-formula-box'));
        if (await edit([{ op: 'derive', label, formula, datatype: form.querySelector('[data-gives]').value }])) say(T('add-property-derived-done', { name: label }));
        return;
      }
      const { home, tops } = propertyHome(id);
      await api('POST', '/api/concepts/edit', [{ op: 'addColumn', table: home, name, label, ...(type === 'link' ? { object: 'Things' } : { datatype: type }) }]);
      await load();
      await H.refresh();
      say(tops.length > 1 ? T('add-property-home-chosen', { name: label, home, classes: tops.join(', ') }) : T('add-property-done', { name: label }));
    } catch (e) { console.error(e); say(e.message, true); await load(); }
  }
  // A card's State a fact, opened on one kind of fact with the caret in its box.
  async function stateInstead(id, property) {
    if (!isDefined(property.PropertyId) && !await edit([{ op: 'uses', property: property.PropertyId, on: true }])) return;
    openChips.delete(`${id}|property`);
    openMore.add(id);
    const at = `.person[data-id="${CSS.escape(id)}"]`, chip = document.querySelector(`${at} details[data-chip$="|property"]`);
    if (chip) { for (const el of chip.querySelectorAll('input[type="text"]')) el.value = ''; chip.open = false; }
    sayFact(id, property.PropertyId);
    say(T('add-property-there', { name: property.Label }));
  }
  function sayFact(id, pattern) {
    const more = document.querySelector(`.person[data-id="${CSS.escape(id)}"] details.person-more`);
    if (!more) return;
    openMore.add(id);
    more.open = true;
    const form = more.querySelector('form[data-add]'), select = form.querySelector('select');
    if ([...select.options].some((o) => o.value === pattern)) select.value = pattern;
    offerFor(form);
    form.querySelector('input[type="text"]').focus();
  }
  // The box of State a fact offers what its kind of fact takes: the classes for "is a", the names for the rest.
  function offerFor(form) {
    const is = patternById(form.querySelector('select').value)?.Kind === 'is', input = form.querySelector('input[type="text"]');
    input.setAttribute('list', is ? 'class-names' : 'names');
    input.placeholder = T(is ? 'add-fact-class' : 'add-fact-placeholder');
  }
  async function load() {
    const view = await api('GET', '/api/world');
    if (!takes(view)) return;
    lookedAt = Date.now(); looksAtTheEnd = false;
    render();
    if (WORLD && !load.versions) { load.versions = true; loadVersions(); }
    ticking();
  }
  // While the world's clock runs and something the world works out reads it (a value whose formula says NOW()), what follows changes with no fact
  // changing: a ride ends, so "still riding" goes. The page looks again on the clock's own cadence then, as the Fair's countdown does; a change to a
  // fact (erb-changed) or the header's look still looks at once. (Found 2026-12-20: Ivy stayed "On the ride" beside the Fair a minute after it ended.)
  const CLOCK_LOOK_MS = 2000;
  let clockTimer = null;
  // A seconds-left value on a card counts down every second between two looks (owner, 2026-12-22: "THE MOST IMPORTANT THING ... the timing when someone is
  // riding a ride ... how long they still have... counting down"). The value shown is still the world's own derived value at each look; between looks the one
  // shared countdown (street/scene/countdown.js `passed`, the Fair's ring's too) moves it on at the clock's speed while the clock runs, and when it reaches zero
  // the page looks again (a reading, never a write): the world then says the ride is over. Which values count down is read from the world's own formula:
  // the seconds from NOW() to an instant (the same reading `ticking` makes of NOW()).
  // Which values count down (countsDown) and how a look that comes back a second lower is met (countsShown: down by one, each second long enough to read) are the shared
  // countdown's own (street/scene/countdown.js), the one definition the Fair's ring and the facts lists use too; the page has it before its first look.
  let CD = null;                      // the shared countdown module, loaded before the first look (the start, below)
  const countdownLoaded = import('/street/scene/countdown.js').then((m) => { CD = m; counts = m.countsShown(); });
  let TW = null;                      // the app's one way of writing a time for a person (time-words.js: a 12-hour clock), loaded with it
  const timeWordsLoaded = import('/time-words.js').then((m) => { TW = m; });
  let counts = null;                  // the counts as they stand, by 'who|property' (CD.countsShown)
  // (what to count down from, for this look, and the count shown now)
  const counted = (key, value) => counts.look(key, value, V.clock, lookedAt);
  let lookedAt = 0, looksAtTheEnd = false;
  // A moment still to come, said beside its time as the minutes to it, ticking with the world's clock: " (in 23m)" (owner, 2026-12-25: "the departs at can be 9:00 (in 23m)").
  const worldNowMs = () => TW.instantMs(V.clock?.now) + (CD ? CD.passed(V.clock, lookedAt) * 1000 : 0);
  const inMinutes = (atMs) => { const left = (atMs - worldNowMs()) / 1000; return Number.isFinite(left) && left > 0 && CD ? ` (in ${CD.minutesText(left)})` : ''; };
  setInterval(() => {
    if (!CD || !V?.clock) return;
    for (const el of document.querySelectorAll('.in-minutes')) { const t = inMinutes(Number(el.dataset.at)); if (el.textContent !== t) el.textContent = t; }
    const onIt = [...document.querySelectorAll('.count-down')];
    counts.keep(onIt.map((el) => el.dataset.key));
    for (const el of onIt) {
      const was = Number(el.dataset.left), left = counts.draw(el.dataset.key, was, V.clock, lookedAt);
      if (el.dataset.seconds !== String(left)) { el.dataset.seconds = String(left); el.textContent = CD.clockText(left); }
      if (was > 0 && left <= 0 && !looksAtTheEnd) { looksAtTheEnd = true; load().catch((e) => console.error(e)); }
    }
  }, 200);
  function ticking() {
    clearTimeout(clockTimer);
    const readsNow = (V.properties || []).some((p) => /\bNOW\s*\(/i.test(String(p.ValueFormula ?? '')));
    if (V.clock?.running && readsNow) clockTimer = setTimeout(() => { if (!document.hidden) load().catch((e) => console.error(e)); else ticking(); }, CLOCK_LOOK_MS);
  }

  // ---- which rules answer for a conclusion: the kinds of rule the world's tables say a fact of its kind can come from, that are on.
  const ruled = (ids) => kind('switch').filter((s) => (ids || []).includes(s.Property) && s.on);
  const ruleNames = (rules) => rules.map((r) => r.Wording).join(', ');
  // the rules behind a concluded chip or row, as the ids a rule switch lights (data-light="rule:<id>"): hovering a rule lights them
  const ruleAttr = (rules) => ` data-rules="${esc((rules || []).map((r) => r.Property).join(' '))}"`;
  const ruleIds = (rules) => rules.map((r) => r.Property).join(' ');

  // ---- the facts of the world: every link that holds, stated or concluded, and every contradiction, as the world's tables
  // answer them. The page only gathers them.
  function readFacts() {
    const links = new Map(kind('link').map((p) => [p.Property, p]));
    const clashes = [], clashing = new Set();
    for (const c of V.checks) {
      if (c.object == null) {
        // Two classes that share no member, and somebody who is, stated or concluded, a member of both (the Disjoint rule, a class's DisjointWith).
        if (c.kind !== 'disjoint-classes') continue;
        const [a, b] = String(c.terms).split(/,\s*/).map((t) => V.classes.find((x) => x.id === t)?.label ?? t), s = String(c.subject);
        clashes.push({ s, o: null, at: c.at, sentence: T('check-disjoint-classes', { name: nameOf(s), a, b }), rules: ruled([c.kind]) });
        continue;
      }
      const terms = String(c.terms).split(/,\s*/), s = String(c.subject), o = String(c.object);
      for (const t of terms) clashing.add(factId(s, t, o));
      // (a closure that is broken: a link of a kind whose stated facts were said to be all the subject has, that holds and that nobody stated)
      const sentence = c.kind === 'closure' ? T('check-closure', { name: nameOf(s), kind: links.get(terms[0])?.Wording ?? terms[0], other: nameOf(o) })
        : `${nameOf(s)} ${worded(`check-${c.kind}-${terms.join('-')}`, terms.map((t) => links.get(t)?.Wording ?? t).join(' and '))} ${nameOf(o)}`;
      clashes.push({ s, o, at: c.at, sentence, rules: ruled([c.kind]) });
    }
    const facts = [];
    for (const l of V.links) {
      const p = links.get(l.property);
      if (!p || !isDefined(l.property)) continue;
      const s = String(l.subject), o = String(l.object), id = factId(s, l.property, o);
      facts.push({ id, state: l.stated ? 'stated' : 'concluded', p, key: id, s, o, bad: clashing.has(id), rules: l.stated ? [] : ruled(l.rules), at: l.at });
    }
    return { facts, clashes, clashing, is: (id, state) => facts.some((f) => f.id === id && f.state === state) };
  }
  // What an individual is known to be: each class as stated, concluded or not known; and each class the world works out that it is.
  const classesOf = (id) => {
    const mine = V.isA.filter((m) => String(m.individual) === String(id));
    return [...kind('class').map((c) => {
      const m = mine.find((x) => x.class === c.ObjectClass);
      const state = m?.stated ? 'stated' : (m ? 'concluded' : 'off');
      return { c, state, at: m?.at ?? null, rules: state === 'concluded' ? ruled(m.rules) : [] };
    }),
    // A class the world defines: concluded by its definition, never stated, and only shown while it holds and its switch is on.
    ...kind('defined').filter((c) => classOn(c) && mine.some((x) => x.class === c.ObjectClass)).map((c) => ({ c, state: 'defined', at: mine.find((x) => x.class === c.ObjectClass).at, rules: [] }))];
  };
  // A class the world works out is computed from the facts whatever any switch says; the pages show it only while its switch (a field of the world row) is on.
  const classOn = (c) => isBlank(c.SwitchField) || world()?.[c.SwitchField] !== false;
  const className = (c) => worded(`class-name-${c.ObjectClass}`, c.row?.Label ?? c.ObjectClass);
  const clashesOf = (id) => F.clashes.filter((c) => c.s === id || c.o === id);
  // What an individual says in a property whose values are not individuals: the current value of each.
  // A moment is shown as a person reads it, as the Fair's Dashboard shows its moments: a 12-hour time of day on the world's day (2:59:55 PM), the day too on another.
  const timeOfDay = (p, value) => (p.instant && Number.isFinite(TW.instantMs(value)) ? TW.momentWords(value, V.clock?.now ?? null) : String(value));
  // (a value in a list or a line, by its kind of fact: a moment as a time of day, anything else as the world spells it)
  const valueSaid = (property, value) => { const p = kind('value').find((x) => x.Property === property); return p ? timeOfDay(p, value) : String(value); };
  const valuesOf = (id) => { const mine = V.values.filter((v) => String(v.individual) === String(id)); return kind('value').filter((p) => isDefined(p.Property)).map((p) => { const v = mine.find((x) => x.property === p.Property); return { p, value: v?.value ?? null, at: v?.at ?? null }; }); };

  // ---- which kinds of fact are part of the world's ontology now (a row per property; its switch is the stored rulebook's
  // IsOutOfOntology). One that is not is offered nowhere; its facts are kept, none in effect.
  // A kind of fact the world brought that the platform does not model (IsCarried) is listed in a group of its own, whatever else is said of it.
  const CARRIED = '~carried';
  const definitions = () => V.properties.map((r) => ({ id: r.PropertyId, label: r.Label, on: r.IsOutOfOntology !== true, sort: Number(r.SortOrder) || 0, group: r.IsCarried === true ? CARRIED : r.PickGroup ?? null, carried: r.IsCarried === true, kind: r.PropertyKind }));
  const isDefined = (property) => definitions().find((d) => d.id === property)?.on !== false;
  const linkKinds = () => kind('link').filter((p) => isDefined(p.Property));
  // What somebody is ("is a") is stated like any other fact: what is typed is a class the world has, or a new one it gets.
  const isKind = () => { const p = typeProperty(); return { FactPatternId: p.PropertyId, Kind: 'is', Property: p.PropertyId, Wording: p.Label }; };
  const patternById = (id) => [...kind('link'), ...kind('value'), isKind()].find((p) => p.FactPatternId === id);
  // The kinds of link the world can have but does not yet (the property is out of its ontology in this version).
  const absentKinds = () => kind('link').filter((p) => !isDefined(p.Property));
  // The explainer's visible mark (owner, 2026-12-18: "All of the concluded facts need an explainer icon"): a small i after a fact, with the same marker as the
  // fact, so pointing at it opens the rule and the facts behind it. The icon IS the marked value: the explainer puts its own mark inside it, and the stylesheet
  // lays that mark over the whole icon (style.css, .why-icon), so what is pointed at is the icon, never a smaller mark beside it (it took the owner four tries
  // on camera, 2026-12-18).
  const whyIcon = (at, field) => (at && field ? `<span class="why-icon" role="img" aria-label="${esc(worded('explain-icon', 'Why this holds'))}" data-er-dag="${esc(at.table)}.${esc(field)}" data-er-row="${esc(at.key)}">i</span>` : '');

  // ---- pictures: the linked image, with one crop for everybody: as wide as the circle, from the top. Nothing is downloaded.
  const initial = (row) => [...String(row.label || row.id)][0].toUpperCase();
  function avatar(row, size = '') {
    if (!row) return '';
    if (!row.image) return `<span class="avatar nopic ${size}" aria-hidden="true">${esc(initial(row))}</span>`;
    return `<span class="avatar ${size}" data-initial="${esc(initial(row))}" aria-hidden="true"><img src="${esc(row.image)}" alt="" referrerpolicy="no-referrer" loading="lazy"></span>`;
  }
  // (the ids of the two ends, when they are individuals, ride on their names: data-who, which a page beside a stop is told of on hover)
  const who = (id) => (id == null ? '' : ` data-who="${esc(id)}"`);
  const triple = (s, wording, o, sid = null, oid = null) => `<span class="triple"><b${who(sid)}>${esc(s)}</b><i>${esc(WorldTools.isWording(wording, o))}</i><b${who(oid)}>${esc(o)}</b></span>`;
  // A derived value the explainer opens: hover it for its rule and the values it came from, down to what was stated. The mark is
  // where the world's tables hold the fact (at: the table, the row's key, and the field that says it holds or that it is concluded).
  const dag = (at, field, inner) => (at && field ? `<span data-er-dag="${esc(at.table)}.${esc(field)}" data-er-row="${esc(at.key)}">${inner}</span>` : inner);
  // One of the world's own totals (a field of the tables' one world row).
  const worldCount = (fieldName, inner) => dag(V.totalsAt, fieldName, inner);

  // =====================================================================================
  // The graph: everybody in the world as a portrait, generations top to bottom. A stated link is
  // a solid line, a concluded one is dashed in the page's colour, a contradiction is red.
  // =====================================================================================
  // Beside the cards the graph is as wide as it is tall (a family tree); on a phone it stands taller, like hers.
  const twoColumns = window.matchMedia('(min-width: 981px)');
  const isWide = () => twoColumns.matches || $('stage').clientWidth >= 520;

  // Where each individual stands, for any kind of world (owner, 2026-12-19: "make it generic ... I want to be able to tackle lots of
  // different domains"). Until this date only the links whose property has a Lineage (is parent of, is child of) placed anybody, and a
  // world with no family (a garage, a workflow) stood in a plain grid. Now:
  //   - A stated link points DOWN the picture: its subject stands a row above its object (a mechanic above what she repairs, a car above
  //     the bay it is parked in, a parent above a child). A property's Lineage 'below' says the other way round (is child of). A link of a
  //     symmetric property (spouse, friend) stands its two ends on one row. A circle of links is cut where it closes.
  //   - Somebody who points down at others and nobody at them stands just above the highest of them (a spouse beside a spouse).
  //   - Things of one type (the narrowest class each is of) share a row when no link runs between them, and stand together in it.
  //   - The classes stand under everybody, the narrowest first and each broader class a row under the classes that are kinds of it.
  //   - In each row the order is the one that crosses the fewest lines (each in turn under the middle of what it is joined to).
  function layout(ids, edges, wide) {
    const order = new Map(ids.map((id, i) => [id, i]));
    const isClassNode = (id) => String(id).startsWith('class:');
    const props = new Map(V.properties.map((p) => [p.PropertyId, p]));
    const people = ids.filter((id) => !isClassNode(id));
    const add = (m, a, b) => { if (!m.has(a)) m.set(a, new Set()); m.get(a).add(b); };
    const down = new Map(), up = new Map(), beside = new Map(), near = new Map();
    for (const e of edges) {
      if (!order.has(e.s) || !order.has(e.o) || e.s === e.o) continue;
      add(near, e.s, e.o); add(near, e.o, e.s);
      if (e.state !== 'stated' || isClassNode(e.o) || isClassNode(e.s)) continue;
      if (props.get(e.p.Property)?.IsSymmetric === true) { add(beside, e.s, e.o); add(beside, e.o, e.s); continue; }
      const [a, b] = e.p.lineage === 'below' ? [e.o, e.s] : [e.s, e.o];
      add(down, a, b); add(up, b, a);
    }
    const of = (m, id) => [...(m.get(id) || [])];

    // The rows of the individuals.
    const layer = new Map();
    const depth = (id, trail) => {
      if (layer.has(id)) return layer.get(id);
      if (trail.has(id)) return -1;                       // a circle closes here: that link is not followed
      trail.add(id);
      const d = Math.max(-1, ...of(up, id).map((x) => depth(x, trail))) + 1;
      trail.delete(id);
      layer.set(id, d);
      return d;
    };
    const directed = people.filter((id) => down.has(id) || up.has(id));
    for (const id of directed) depth(id, new Set());
    for (const id of directed) if (!up.has(id)) layer.set(id, Math.max(0, Math.min(...of(down, id).map((c) => layer.get(c))) - 1));
    // Whoever no link points along stands on the row of the first one a symmetric link, then any line, joins them to.
    for (const via of [beside, near]) {
      for (let grew = true; grew;) {
        grew = false;
        for (const id of people) {
          if (layer.has(id)) continue;
          const to = of(via, id).find((x) => layer.has(x) && !isClassNode(x));
          if (to !== undefined) { layer.set(id, layer.get(to)); grew = true; }
        }
      }
    }
    for (const id of people) if (!layer.has(id)) layer.set(id, 0);

    // The type of each individual: the narrowest class it is of.
    const superOf = new Map(V.classes.map((c) => [String(c.id), isBlank(c.subClassOf) ? null : String(c.subClassOf)]));
    const ancestors = (c) => { const seen = []; for (let x = superOf.get(c); x && !seen.includes(x); x = superOf.get(x)) seen.push(x); return seen; };
    const classRank = new Map(V.classes.map((c, i) => [String(c.id), i]));
    const typeOf = new Map(people.map((id) => {
      const mine = of(near, id).filter(isClassNode).map((x) => x.slice('class:'.length));
      const narrowest = mine.filter((c) => !mine.some((d) => d !== c && ancestors(d).includes(c)))
        .sort((a, b) => ancestors(b).length - ancestors(a).length || (classRank.get(a) ?? 1e9) - (classRank.get(b) ?? 1e9))[0];
      return [id, narrowest ?? null];
    }));
    // One row for one type, where nothing links two of them; then everything a link points down at is under what points at it again.
    const byType = new Map();
    for (const id of people) if (typeOf.get(id)) add(byType, typeOf.get(id), id);
    for (const members of byType.values()) {
      const m = [...members];
      if (m.length < 2 || m.some((a) => of(down, a).some((b) => members.has(b)))) continue;
      const r = Math.max(...m.map((id) => layer.get(id)));
      for (const id of m) layer.set(id, r);
    }
    for (let pass = 0, moved = true; moved && pass < people.length; pass++) {
      moved = false;
      for (const a of people) for (const b of of(down, a)) if (layer.get(b) <= layer.get(a) && !(layer.get(b) < layer.get(a) && of(down, b).includes(a))) { layer.set(b, layer.get(a) + 1); moved = true; }
    }
    // Somebody who points down at others and nobody at them stands just above the highest of them again, now the rows have moved (a
    // teacher who is a parent beside the other parents); whoever is joined to nobody but a class stands on the lowest row of the others.
    for (const id of directed) if (!up.has(id)) layer.set(id, Math.max(0, Math.min(...of(down, id).map((c) => layer.get(c))) - 1));
    // ... and beside a spouse who stands higher, which is still above all they point at (a spouse who states a home and is the parent of nobody points
    // only at the house, under the children who live there, and so stood a row under her husband: 2026-12-25, the world's homes).
    for (const id of directed) if (!up.has(id)) {
      const partners = of(beside, id).filter((x) => layer.has(x)).map((x) => layer.get(x));
      if (partners.length) layer.set(id, Math.min(layer.get(id), ...partners));
    }
    const alone = people.filter((id) => !of(near, id).some((x) => !isClassNode(x)));
    const joined = people.filter((id) => !alone.includes(id));
    if (joined.length) { const lowest = Math.max(...joined.map((id) => layer.get(id))); for (const id of alone) layer.set(id, lowest); }
    // Close the rows up: a row nobody stands on is taken out.
    const used = [...new Set(people.map((id) => layer.get(id)))].sort((a, b) => a - b);
    for (const id of people) layer.set(id, used.indexOf(layer.get(id)));

    // The classes, under everybody: a class a row under every class here that is a kind of it.
    const classes = ids.filter(isClassNode), present = new Set(classes.map((x) => x.slice('class:'.length)));
    const under = new Map();
    const offset = (c) => {
      if (under.has(c)) return under.get(c);
      under.set(c, 0);
      const narrower = [...present].filter((d) => d !== c && ancestors(d).includes(c));
      const o = narrower.length ? 1 + Math.max(...narrower.map(offset)) : 0;
      under.set(c, o);
      return o;
    };
    const base = people.length ? Math.max(...people.map((id) => layer.get(id))) + 1 : 0;
    for (const id of classes) layer.set(id, base + offset(id.slice('class:'.length)));

    // The rows, each in the order that crosses the fewest lines, things of one type together.
    const rows = [];
    for (const id of ids) (rows[layer.get(id)] ||= []).push(id);
    const group = (id) => (isClassNode(id) ? id : typeOf.get(id) ?? '~');
    const groupRank = (g) => (g.startsWith('class:') ? classRank.get(g.slice(6)) : classRank.get(g)) ?? 1e9;
    for (const r of rows) if (r) r.sort((a, b) => groupRank(group(a)) - groupRank(group(b)) || order.get(a) - order.get(b));
    const at = new Map();
    const place = () => { for (const r of rows) if (r) r.forEach((id, i) => at.set(id, i - (r.length - 1) / 2)); };
    place();
    for (let sweep = 0; sweep < 8; sweep++) {
      const list = rows.filter(Boolean);
      for (const r of sweep % 2 ? list.slice().reverse() : list) {
        const bary = new Map(r.map((id) => {
          const others = of(near, id).filter((x) => at.has(x) && layer.get(x) !== layer.get(id));
          return [id, others.length ? others.reduce((n, x) => n + at.get(x), 0) / others.length : at.get(id)];
        }));
        const groupBary = new Map();
        for (const id of r) { const g = group(id), v = groupBary.get(g) || [0, 0]; groupBary.set(g, [v[0] + bary.get(id), v[1] + 1]); }
        const gb = (id) => { const [t, n] = groupBary.get(group(id)); return t / n; };
        r.sort((a, b) => gb(a) - gb(b) || groupRank(group(a)) - groupRank(group(b)) || bary.get(a) - bary.get(b) || at.get(a) - at.get(b));
        r.forEach((id, i) => at.set(id, i - (r.length - 1) / 2));
      }
    }

    // A row longer than the picture is wide goes on in the row under it.
    const per = wide ? 7 : 4;
    const lines = rows.filter(Boolean).flatMap((r) => Array.from({ length: Math.ceil(r.length / per) }, (_, k) => r.slice(k * per, (k + 1) * per)));
    const gapX = wide ? 160 : 128, gapY = 154, top = 50;
    const widest = Math.max(1, ...lines.map((l) => l.length));
    const W = Math.max(wide ? 600 : 360, (widest - 1) * gapX + 170);
    const H = top + (lines.length - 1) * gapY + 86;
    const pos = {};
    lines.forEach((l, row) => l.forEach((id, i) => { pos[id] = [W / 2 + (i - (l.length - 1) / 2) * gapX, top + row * gapY]; }));
    return { pos, W, H };
  }

  const twoLines = (name, x) => {
    const parts = name.split(' '), cut = Math.ceil(parts.length / 2);
    return `<tspan x="${x}">${esc(parts.slice(0, cut).join(' '))}</tspan><tspan x="${x}" dy="14">${esc(parts.slice(cut).join(' '))}</tspan>`;
  };
  // The street's markers, small, on a portrait (FactPatterns Badge): student, a graduation cap on blue at the lower left; bus, a white
  // bus on orange at the lower right (both as the street draws them); big, the big school's BIG sign across the bottom of its picture;
  // empty, an empty building's EMPTY sign in the same place (a school nobody attends is never big: the setting is at least one).
  const badgeSvg = (kind, x, y, r, title, fresh) => {
    // The bus badge sits off the face, at its bottom right; the student's cap is worn on the top edge of the head (owner, 2026-12-18).
    const at = (dx) => `transform="translate(${(x + dx * r * 0.98).toFixed(1)} ${(y + r * 0.98).toFixed(1)}) scale(0.72)"`;
    if (kind === 'student') return `<g class="node-badge${fresh}" data-badge="student" transform="translate(${x} ${(y - r * 0.875).toFixed(1)}) rotate(-5) scale(${(r / 16).toFixed(3)})">${title}` +
      '<path d="M-8 1 Q-8 -2.5 0 -2.5 Q8 -2.5 8 1 V4.5 Q0 7.5 -8 4.5 Z" fill="#1b2a5c" stroke="#fff" stroke-width="1" stroke-linejoin="round"/>' +
      '<path d="M-13 -3 L0 -9 L13 -3 L0 3 Z" fill="#1b2a5c" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/>' +
      '<path d="M0 -3 L10.5 -0.5 V5" fill="none" stroke="#ffc400" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10.5" cy="5.6" r="1.5" fill="#ffc400"/></g>';
    if (kind === 'bus') return `<g class="node-badge${fresh}" data-badge="bus" ${at(1)}>${title}<circle r="12.5" class="rim"/><circle r="10" fill="#ff6a00"/>` +
      '<rect x="-7.5" y="-5" width="15" height="9" rx="2.2" fill="#fff"/>' + [-5.5, -1.3, 2.9].map((wx) => `<rect x="${wx}" y="-3.4" width="3.2" height="3.2" rx="0.6" fill="#ff6a00"/>`).join('') +
      [-4.2, 4.2].map((wx) => `<circle cx="${wx}" cy="4.6" r="1.9" fill="#fff" stroke="#ff6a00" stroke-width="0.8"/>`).join('') + '</g>';
    if (kind === 'big') return `<g class="node-badge${fresh}" data-badge="big" transform="translate(${x} ${(y + r * 0.62).toFixed(1)})">${title}` +
      '<rect x="-16" y="-8.5" width="32" height="17" rx="4"/><text y="4.6" text-anchor="middle">BIG</text></g>';
    if (kind === 'empty') return `<g class="node-badge${fresh}" data-badge="empty" transform="translate(${x} ${(y + r * 0.62).toFixed(1)})">${title}` +
      '<rect x="-25" y="-8.5" width="50" height="17" rx="4"/><text y="4.6" text-anchor="middle">EMPTY</text></g>';
    return '';
  };
  const edgePoint = (c, r, toward) => {
    const dx = toward[0] - c[0], dy = toward[1] - c[1];
    if (!dx && !dy) return c.slice();
    const t = r / Math.hypot(dx, dy);
    return [c[0] + dx * t, c[1] + dy * t];
  };

  function drawGraph() {
    const rows = things().map((r) => ({ ...r }));
    const people = rows.map((r) => r.id);
    const said = new Set(people);
    const edges = F.facts.filter((f) => said.has(f.s) && said.has(f.o) && f.s !== f.o);
    // Beside a stop, what somebody is (stated, or concluded by Domain and range or Subclass) is drawn as on her
    // page: the class is a node of its own and "is a" a line to it, dashed while a rule concludes it.
    const classLabel = new Map();
    if (GRAPH) for (const row of rows.slice()) for (const k of classesOf(row.id)) {
      if (k.state !== 'stated' && k.state !== 'concluded') continue;
      const cid = `class:${k.c.ObjectClass}`;
      if (!classLabel.has(cid)) { classLabel.set(cid, k.c.Label); rows.push({ id: cid, label: k.c.Label, image: V.classes.find((x) => x.id === k.c.ObjectClass).image, isClass: true }); }
      edges.push({ id: `${row.id}|${k.c.Property}|${k.c.ObjectClass}`, s: row.id, o: cid, p: k.c, state: k.state, rules: k.rules, bad: false });
    }
    const ids = rows.map((r) => r.id);
    const here = new Set(ids);
    if (selected && !here.has(selected)) selected = null;
    // Beside a stop, the picture holds whoever a link names; the others wait in a row under it, to be dragged in.
    const linked = new Set(edges.flatMap((e) => [e.s, e.o]));
    const waiting = GRAPH ? ids.filter((id) => !linked.has(id)) : [];
    const inPicture = GRAPH ? ids.filter((id) => linked.has(id)) : ids;
    const laid = inPicture.length ? layout(inPicture, edges, isWide()) : { pos: {}, W: isWide() ? 600 : 360, H: 60 };
    const pos = laid.pos, W = laid.W;
    let H = laid.H;
    const radius = Object.fromEntries(rows.map((r) => [r.id, waiting.includes(r.id) ? 20 : r.image ? 31 : 25]));
    const benchTop = H;
    // The hint over the unlinked is laid in as many lines as the picture's width needs (one line ran off the right edge of a picture 560 px wide: "...to so"),
    // and the unlinked stand under its last line.
    const benchLines = [];
    if (waiting.length) {
      const fits = Math.max(12, Math.floor((W - 32) / 6.2));            // (letters of the hint's 11 px type to a line)
      for (const word of T('bench-title').split(/\s+/)) { const last = benchLines[benchLines.length - 1]; if (last !== undefined && `${last} ${word}`.length <= fits) benchLines[benchLines.length - 1] = `${last} ${word}`; else benchLines.push(word); }
      const per = Math.max(1, Math.floor((W - 40) / 84)), more = (benchLines.length - 1) * 14;
      waiting.forEach((id, i) => { pos[id] = [42 + (i % per) * 84 + (W - 40 - Math.min(per, waiting.length) * 84) / 2, benchTop + 52 + more + Math.floor(i / per) * 84]; });
      H = benchTop + 30 + more + Math.ceil(waiting.length / per) * 84;
    }
    // The picture grows downward to hold whoever is dragged below it (and shrinks back when they are brought up again).
    for (const id of ids) if (moved[id]) H = Math.max(H, Math.min(2400, moved[id][1] + radius[id] + 36));
    for (const id of ids) {
      if (!moved[id]) continue;
      const r = radius[id];
      pos[id] = [Math.max(r + 4, Math.min(W - r - 4, moved[id][0])), Math.max(r + 4, Math.min(H - r - 36, moved[id][1]))];
    }
    G = { pos, radius, W, H, classes: new Set(classLabel.keys()) };
    const before = new Set(drawn);                 // what the last drawing showed: anything else fades in
    const woreBefore = wore; wore = new Set();     // the badges of the last drawing: one put on since pops in, every time
    drawn.clear();

    const near = new Set(selected ? [selected] : []);
    if (selected) for (const e of edges) { if (e.s === selected) near.add(e.o); if (e.o === selected) near.add(e.s); }
    const inClash = new Set(F.clashes.flatMap((c) => [c.s, c.o]));

    const marker = (id, size, colour) => `<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="${size}" markerHeight="${size}" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${colour}"/></marker>`;
    const bench = waiting.length ? `<g class="bench"><line x1="16" y1="${benchTop + 4}" x2="${W - 16}" y2="${benchTop + 4}"/><text x="16" y="${benchTop + 22}">${benchLines.map((l, i) => `<tspan x="16" dy="${i ? 14 : 0}">${esc(l)}${i < benchLines.length - 1 ? ' ' : ''}</tspan>`).join('')}</text></g>` : '';
    let out = `<defs>${marker('arrow-stated', 7, 'var(--ink)')}${marker('arrow-concluded', 6, 'var(--fx)')}${marker('arrow-bad', 5, 'var(--alarm)')}${marker('arrow-rubber', 6, 'var(--fx)')}` +
      ids.map((id, i) => `<clipPath id="face-${i}" clipPathUnits="userSpaceOnUse"><circle cx="${pos[id][0]}" cy="${pos[id][1]}" r="${radius[id] - 1}"/></clipPath>`).join('') + '</defs>';

    // A line's label looks for a place along its line that is clear of the people, their names and the labels before it.
    const taken = rows.flatMap((row) => {
      const id = row.id, [x, y] = pos[id], r = radius[id], w = Math.min(row.label.length, 14) * 7 + 10;
      return [[x - r - 4, y - r - 4, x + r + 4, y + r + 4], [x - w / 2, y + r + 3, x + w / 2, y + r + 32]];
    });
    // How far the lines and their words reach: a line between two of the top row bows above it, and the picture is made to hold it.
    const reach = taken.map((b) => b.slice());
    const overlap = (b) => taken.reduce((n, o) => n + Math.max(0, Math.min(b[2], o[2]) - Math.max(b[0], o[0])) * Math.max(0, Math.min(b[3], o[3]) - Math.max(b[1], o[1])), 0);
    // The lines. Two people can be joined by several: they fan out, and a line that would run
    // through somebody standing between its ends bends round them.
    // Each is two groups that say the same data-edge: the line (its path and its wide hit path), and after every line its words (and their pencil), so
    // no other line's hit path lies over them and the words are reached where they are seen (graph-words-above-lines.test.mjs).
    let lineWords = '';
    const pairs = new Map();
    for (const e of edges) { const k = e.s < e.o ? `${e.s}\n${e.o}` : `${e.o}\n${e.s}`; pairs.set(k, [...(pairs.get(k) || []), e]); }
    for (const [k, group] of pairs) {
      const [ka, kb] = k.split('\n'), A = pos[ka], B = pos[kb];
      const vx = B[0] - A[0], vy = B[1] - A[1], len = Math.hypot(vx, vy) || 1, px = -vy / len, py = vx / len;
      let bow = 0;
      for (const id of ids) {
        if (id === ka || id === kb) continue;
        const N = pos[id], along = ((N[0] - A[0]) * vx + (N[1] - A[1]) * vy) / (len * len);
        if (along < 0.08 || along > 0.92) continue;
        const side = (N[0] - A[0]) * px + (N[1] - A[1]) * py, room = radius[id] + 50 - Math.abs(side);
        if (room <= 0) continue;
        const away = side > 0.5 ? -1 : (side < -0.5 ? 1 : (py > 0 ? -1 : 1));    // somebody right on the line: go over them
        const need = away * room / (4 * along * (1 - along));
        if (Math.abs(need) > Math.abs(bow)) bow = need;
      }
      group.forEach((e, i) => {
        const fan = (i - (group.length - 1) / 2) * 32, off = bow + fan;
        const c = [(A[0] + B[0]) / 2 + px * off * 2, (A[1] + B[1]) / 2 + py * off * 2];
        const a = edgePoint(A, radius[ka], c), b = edgePoint(B, radius[kb], c);
        const [from, to] = e.s === ka ? [a, b] : [b, a];
        const at = group.length === 1 ? 0.5 : 0.5 + (i - (group.length - 1) / 2) * (0.36 / (group.length - 1));
        const lift = Math.sign(fan) * 7, half = e.p.Wording.length * 2.9 + 4, pen = e.p.Kind === 'link' ? 14 : 0;      // a label sits on the outer side of its own line (pen: the room of the pencil at its end)
        let best = null;
        for (const step of [0, -0.06, 0.06, -0.13, 0.13, -0.25, 0.25]) {
          const u = Math.max(0.16, Math.min(0.84, at + step));
          const x = (1 - u) ** 2 * a[0] + 2 * (1 - u) * u * c[0] + u ** 2 * b[0] + px * lift, y = (1 - u) ** 2 * a[1] + 2 * (1 - u) * u * c[1] + u ** 2 * b[1] + py * lift;
          const box = [x - half, y - 8, x + half + pen, y + 6], cost = overlap(box);
          if (!best || cost < best.cost) best = { x, y, box, cost };
          if (!cost) break;
        }
        taken.push(best.box);
        reach.push(best.box);
        for (const u of [0.25, 0.5, 0.75]) reach.push([(1 - u) ** 2 * a[0] + 2 * (1 - u) * u * c[0] + u ** 2 * b[0], (1 - u) ** 2 * a[1] + 2 * (1 - u) * u * c[1] + u ** 2 * b[1]]);
        const lx = best.x, ly = best.y;
        const target = classLabel.get(e.o) ?? nameOf(e.o), sentence = `${nameOf(e.s)} ${WorldTools.isWording(e.p.Wording, target)} ${target}`;
        const why = e.state === 'stated' ? T('stated-tag') : T('concluded-by', { rule: ruleNames(e.rules) });
        const key = `${e.state} ${e.id}`;
        const cls = ['edge', e.state === 'concluded' ? 'con' : '', e.bad ? 'bad' : '', selected && e.s !== selected && e.o !== selected ? 'dim' : '', selected && (e.s === selected || e.o === selected) ? 'incident' : '', before.has(key) ? '' : 'fresh'].filter(Boolean).join(' ');
        drawn.add(key);
        const d = `M${from[0].toFixed(1)} ${from[1].toFixed(1)}Q${c[0].toFixed(1)} ${c[1].toFixed(1)} ${to[0].toFixed(1)} ${to[1].toFixed(1)}`;
        const about = `data-edge="${esc(e.id)}" data-state="${e.state}" data-s="${esc(e.s)}" data-o="${esc(e.o)}" data-rules="${esc(ruleIds(e.rules))}"`, title = `<title>${esc(`${sentence} · ${why}`)}</title>`;
        out += `<g class="${cls}" ${about}>${title}<path d="${d}" marker-end="url(#arrow-${e.bad ? 'bad' : e.state})"/><path class="hit" d="${d}"/></g>`;
        lineWords += `<g class="${cls} line-words" ${about}${e.p.Kind === 'link' ? ` data-says="${esc(e.p.Property)}"` : ''}>${title}` +
          `<text x="${lx.toFixed(1)}" y="${(ly + 3.5).toFixed(1)}" text-anchor="middle">${esc(e.p.Wording)}</text></g>`;
      });
    }

    out += lineWords;

    // The people: the same portrait circles as her graph, with what each is known to be underneath.
    let valuesBox = '';
    rows.forEach((row, i) => {
      const id = row.id, [x, y] = pos[id], r = radius[id];
      const classes = row.isClass ? [] : classesOf(id).filter((c) => c.state !== 'off');
      // What is said of them that is a value, not a link to somebody.
      const values = row.isClass ? [] : valuesOf(id).filter((v) => !isBlank(v.value)).map((v) => [v.p.Wording, timeOfDay(v.p, v.value)]);
      const known = [...classes.map((c) => (c.state === 'defined' ? `${WorldTools.isWording(c.c.Wording, className(c.c))} ${className(c.c)}` : classText(c.c))), ...values.map((v) => v.join(' '))];
      // Beside a stop, whoever is picked shows their values beside them (her page draws each as a node of its own).
      if (GRAPH && selected === id && values.length) {
        const w = Math.max(...values.map(([p, v]) => `${p} ${v}`.length)) * 6.1 + 16, h = values.length * 15 + 8;
        const left = x + r + 12 + w > W ? x - r - 12 - w : x + r + 12, top = Math.max(4, Math.min(H - h - 4, y - h / 2));
        valuesBox = `<g class="node-values" data-values-of="${esc(id)}"><rect x="${left}" y="${top}" width="${w}" height="${h}" rx="7"/>` +
          values.map(([p, v], n) => `<text x="${left + 8}" y="${top + 16 + n * 15}">${esc(p)} <tspan>${esc(v)}</tspan></text>`).join('') + '</g>';
      }
      // Beside a stop: the ring round an individual, where a link to somebody is drawn from (the middle moves them),
      // and the mark that opens their card (their name, what they are, their facts) over the graph.
      const more = !GRAPH || row.isClass ? '' : `<circle class="ring" data-link-from="${esc(id)}" cx="${x}" cy="${y}" r="${r + 6}"><title>${esc(T('link-from', { name: row.label }))}</title></circle><g class="node-edit" data-edit-person="${esc(id)}" role="button" aria-label="${esc(T('node-edit', { name: row.label }))}"><title>${esc(T('node-edit', { name: row.label }))}</title>` +
        `<circle cx="${x + r * 0.74}" cy="${y - r * 0.74}" r="9"/><path d="M${x + r * 0.74 - 4} ${y - r * 0.74 + 4}l1-3.4 5.2-5.2 2.4 2.4-5.2 5.2z"/></g>`;
      const cls = ['node', row.isClass ? 'class-node' : '', waiting.includes(id) ? 'waiting' : '', row.image ? 'has-picture' : 'nopic', selected === id ? 'sel' : '', group.has(id) ? 'grouped' : '', selected && !near.has(id) ? 'dim' : '', selected && selected !== id && near.has(id) ? 'near' : '', inClash.has(id) ? 'bad' : '', classes.some((c) => c.state === 'defined' && !isBlank(c.c.row?.MinCountFrom)) ? 'defined' : '', before.has(`who ${id}`) ? '' : 'fresh'].filter(Boolean).join(' ');
      drawn.add(`who ${id}`);
      const letter = `<text class="initial"${row.image ? ' style="display:none"' : ''} x="${x}" y="${y + 7}" text-anchor="middle">${esc(initial(row))}</text>`;
      const face = !row.image ? '' : `<circle class="picture-backdrop" cx="${x}" cy="${y}" r="${r}"/><g class="node-picture" clip-path="url(#face-${i})" aria-hidden="true">` +
        `<image href="${esc(row.image)}" x="${x - r}" y="${y - r}" width="${r * 2}" height="${r * 2}" preserveAspectRatio="xMidYMin slice"/></g>`;
      const long = row.label.split(' ').length > 2;
      const nameY = y + r + 15;
      const under = GRAPH ? classes.filter((c) => c.state === 'defined') : classes;   // beside a stop the other classes are nodes
      const kinds = under.length ? `<text class="kind" x="${x}" y="${nameY + (long ? 27 : 13)}" text-anchor="middle">` +
        under.map((c, n) => `${n ? '<tspan> · </tspan>' : ''}<tspan class="${c.state}">${esc(c.state === 'defined' ? className(c.c) : c.c.Label)}</tspan>`).join('') + '</text>' : '';
      // Beside a stop each individual wears the street's markers while their class holds (FactPatterns Badge): a cap, a bus, a big
      // school's BIG sign, so every stop shows the same state as the street, and a change shows on it at once.
      const marks = !GRAPH || row.isClass ? '' : classes.filter((c) => !isBlank(c.c.Badge)).map((c) => {
        const b = c.c.Badge, key = `${id} ${b}`, fresh = woreBefore.has(key) ? '' : ' fresh';
        wore.add(key);
        return badgeSvg(b, x, y, r, `<title>${esc(`${row.label}: ${className(c.c)}`)}</title>`, fresh);
      }).join('');
      out += `<g class="${cls}" data-node="${esc(id)}" data-rules="${esc(ruleIds(classes.flatMap((c) => c.rules)))}" tabindex="0" role="button" aria-pressed="${selected === id}" aria-label="${esc(row.label)}">` +
        `<title>${esc([row.label, ...known].join(' · '))}</title>${face}<circle class="shape" cx="${x}" cy="${y}" r="${r}"/>${letter}` +
        `<text x="${x}" y="${nameY}" text-anchor="middle">${long ? twoLines(row.label, x) : esc(row.label)}</text>${kinds}${marks}${more}</g>`;
    });
    out += bench + valuesBox;
    // The picture holds everything drawn, with a margin: a line bowed over the top row and its words are never cut off (owner, 2026-12-19).
    const xs = reach.flatMap((b) => (b.length === 4 ? [b[0], b[2]] : [b[0]])), ys = reach.flatMap((b) => (b.length === 4 ? [b[1], b[3]] : [b[1]]));
    const x0 = Math.min(0, Math.min(...xs) - 12), y0 = Math.min(0, Math.min(...ys) - 16);
    const x1 = Math.max(W, Math.max(...xs) + 12), y1 = Math.max(H, Math.max(...ys) + 12);
    svg.setAttribute('viewBox', `${x0.toFixed(1)} ${y0.toFixed(1)} ${(x1 - x0).toFixed(1)} ${(y1 - y0).toFixed(1)}`);
    svg.setAttribute('preserveAspectRatio', 'xMidYMin meet');       // the picture is at the top of its room, never centred in it
    svg.setAttribute('aria-label', T('aria-graph', { summary: `${things().length} ${T('tab-people')}` }));
    svg.innerHTML = out;
    linePencils(); classPencils();
    applyLight();
  }

  // A line's pencil, at the end of its words: the one every picture draws (street/scene/pencil.js), opening the editor of the line's kind of fact (owner,
  // 2027-01-01: "clicking a penscil on a line should open up the predicate editor"). It is there while the line is pointed at, or picked in the lists.
  let pencil = null;
  import('/street/scene/pencil.js').then((m) => { pencil = m.pencil; if (G) { linePencils(); classPencils(); } }).catch((e) => { console.error(e); say(e.message, true); });
  function linePencils() {
    if (!pencil) return;
    for (const g of svg.querySelectorAll('.edge[data-says]')) {
      const b = g.querySelector('text').getBBox(), name = g.querySelector('text').textContent;
      pencil(g, { x: b.x + b.width + 10, y: b.y + b.height / 2, r: 8, label: name, title: T('kind-edit-pencil', { name }), open: () => editKind(g.dataset.says, [g.dataset.s, g.dataset.o], lineOf(g.dataset.edge)) });
    }
  }
  const lineOf = (fact) => svg.querySelector(`[data-edge="${CSS.escape(fact)}"]`);          // (the line itself: it is drawn before its words)
  // The line and its words answer the pointer as one: whichever of the two it is on, both are marked (framed.css underlines the words and shows their pencil).
  const pointAt = (fact) => { for (const g of svg.querySelectorAll('.edge')) g.classList.toggle('pointed', g.dataset.edge === fact); };
  svg.addEventListener('pointerover', (e) => pointAt(e.target.closest('[data-edge]')?.dataset.edge));
  svg.addEventListener('pointerleave', () => pointAt(null));
  // The editor of a kind of fact (kind-editor.js): of the one a line says, or empty, to make one (between two, when it was asked for from a drop).
  function editKind(property, between = null, anchor = null) {
    const menu = document.getElementById('link-menu'); if (menu) menu.hidden = true;
    return window.KindEditor.open({ view: V, words: T, edit: sendOps, property, between, anchor });
  }

  // A class's pencil, where an individual's is, opening the editor of the class (class-editor.js; owner, 2027-01-01: "There should be a pencil on the class in the
  // graph just like the other tripples"). A double-click on the circle opens it too: the two clicks picked the class and let it go, so it is picked again.
  function classPencils() {
    if (!pencil) return;
    for (const g of svg.querySelectorAll('.class-node[data-node]')) {
      const node = g.getAttribute('data-node'), [x, y] = G.pos[node], r = G.radius[node], id = node.slice('class:'.length), name = V.classes.find((c) => c.id === id).label;
      pencil(g, { x: x + r * 0.74, y: y - r * 0.74, r: 9, label: name, title: T('class-edit-pencil', { name }), open: () => editClass(id, g) });
    }
  }
  const editClass = (id, anchor = null) => window.ClassEditor.open({ view: V, words: T, edit: sendOps, library: askLibrary, class: id, anchor });
  svg.addEventListener('dblclick', (e) => {
    const node = document.elementFromPoint(e.clientX, e.clientY)?.closest('.class-node[data-node]')?.getAttribute('data-node');
    if (!node) return;
    if (selected !== node) select(node, 'graph');
    editClass(node.slice('class:'.length), svg.querySelector(`[data-node="${CSS.escape(node)}"]`));
  });

  // What the pointer is on lights its part of the graph: a rule's conclusions, one conclusion, one person.
  function applyLight() {
    const [what, ...rest] = lightKey.split(':'), value = rest.join(':');
    const lit = new Set();
    for (const g of svg.querySelectorAll('.edge, .node')) {
      const mine = what === 'rule' ? (g.getAttribute('data-rules') || '').split(' ').includes(value)
        : (what === 'fact' ? g.getAttribute('data-edge') === value : false);          // a stated fact lights its link as a concluded one does
      if (mine) lit.add(g);
    }
    const ends = new Set([...lit].flatMap((g) => [g.getAttribute('data-s'), g.getAttribute('data-o')]));
    if (what === 'fact') ends.add(value.split('|')[0]);
    if (lit.size || what === 'fact') for (const g of svg.querySelectorAll('.node')) if (ends.has(g.getAttribute('data-node'))) lit.add(g);
    svg.classList.toggle('lighting', lit.size > 0);
    for (const g of svg.querySelectorAll('.edge, .node')) {
      g.classList.toggle('lit', lit.has(g));
      g.classList.toggle('hot', what === 'who' && g.getAttribute('data-node') === value);
    }
    // A rule hovered lights what it concluded on the cards and in What follows, not only in the tree.
    const rule = what === 'rule' ? value : null;
    document.body.classList.toggle('rule-lighting', !!rule);
    for (const el of document.querySelectorAll('.chip[data-rules], #inferences li[data-rules]')) el.classList.toggle('rule-lit', !!rule && el.dataset.rules.split(' ').includes(rule));
    groupLit();
  }
  // Beside a stop the lines of What is stated, What follows and What is defined are lit two ways: by a rule pointed at
  // (rule-lit), and by what is picked there. A click on a name picks that individual, a click on the rest of a line (its
  // predicate) picks that one fact; a click on another picks that one instead, a Ctrl-click (or Command-click) adds it to what
  // is picked or takes it away, a click on the only one picked lets it go, and Escape lets everything go. What is picked stays
  // as though it were pointed at: its lines are lit here (an individual's: every line that names it, the ones that say what it is too) and the page on the other
  // side draws its links (tellBeside). Lit lines next to each other are one box: the first of a run has its top edge, the last
  // its bottom one (hl-first, hl-last; the box is framed.css), so a film can point at several facts at once.
  const picks = new Set();                             // 'who:<id>' and 'fact:<id>'
  // The individuals and the facts picked here, with the person picked on the graph (select), as two sets.
  function picked() {
    const who = new Set([...picks].filter((k) => k.startsWith('who:')).map((k) => k.slice('who:'.length)));
    if (selected && !(G && G.classes.has(selected))) who.add(selected);
    return { who, facts: new Set([...picks].filter((k) => k.startsWith('fact:')).map((k) => k.slice('fact:'.length))) };
  }
  function groupLit() {
    const { who, facts } = picked();
    // A line is lit when it is a fact picked, or names an individual picked: as the subject or the object of a fact (its id is subject|property|object,
    // so "Bremen Elementary is a School" names the school as well as "Donny attends Bremen Elementary" does), or a line the world defines
    // for it (who:<id>: "Bremen Elementary is a Big school").
    const isPicked = (li) => {
      const k = li.dataset.light || '';
      if (k.startsWith('who:')) return who.has(k.slice(4));
      if (!k.startsWith('fact:')) return false;
      const id = k.slice(5), [subject, , ...object] = id.split('|');
      return facts.has(id) || who.has(subject) || who.has(object.join('|'));
    };
    // The lists follow the one picked on the graph or on the street (owner, 2026-12-19: "The conclusions and stated facts are not following the currently
    // selected thing"): while an individual is picked there, each list shows only the lines that name it; let go, the whole world again. (A line or a
    // name clicked in the lists only lights, so a click never moves the line under the pointer.)
    const follow = selected && !(G && G.classes.has(selected)) ? selected : null;
    const names = (li, id) => {
      const k = li.dataset.light || '';
      if (k.startsWith('who:')) return k.slice(4) === id;
      const [subject, , ...object] = k.slice(5).split('|');
      return k.startsWith('fact:') && (subject === id || object.join('|') === id);
    };
    for (const name of document.querySelectorAll('.follows [data-who]')) name.classList.toggle('picked', who.has(name.dataset.who));
    for (const g of svg.querySelectorAll('.edge')) g.classList.toggle('picked', facts.has(g.getAttribute('data-edge')));       // (a line picked keeps its pencil)
    for (const ul of document.querySelectorAll('.follows ul.inferred')) {
      for (const li of ul.children) li.hidden = !!follow && !names(li, follow);
      const lines = [...ul.children].filter((li) => !li.hidden), mine = lines.map(isPicked), on = lines.map((li, i) => li.classList.contains('rule-lit') || mine[i]);
      for (const li of ul.children) if (li.hidden) li.classList.remove('marked', 'hl', 'hl-first', 'hl-last');
      lines.forEach((li, i) => {
        li.classList.toggle('marked', mine[i]);
        li.classList.toggle('hl', on[i]);
        li.classList.toggle('hl-first', on[i] && !on[i - 1]);
        li.classList.toggle('hl-last', on[i] && !on[i + 1]);
      });
    }
    tellBeside();
  }

  // Picking somebody: the graph marks them and who they are linked to, and their card comes into view.
  function select(id, from) {
    beforeHover = undefined;                     // a pick (here, on a card or in the picture) ends any hover shown
    selected = selected === id ? null : id;
    drawGraph();
    markSelected();
    // Beside a stop: the page on the other side finds whoever was picked (or lets go).
    if (GRAPH && from === 'graph') {
      const isClass = selected && G.classes.has(selected), name = isClass ? selected.slice('class:'.length) : selected;
      parent.postMessage({ type: 'erb-select', id: name, label: selected && !isClass ? nameOf(selected) : name }, location.origin);
    }
    if (!selected) return;
    const target = document.querySelector(`.person[data-id="${CSS.escape(selected)}"]`);
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    if (from === 'graph' && target) target.scrollIntoView({ behavior, block: 'nearest' });
    if (from === 'card' && $('stage').getBoundingClientRect().bottom < 80) $('stage').scrollIntoView({ behavior, block: 'start' });
  }
  function markSelected() {
    for (const el of document.querySelectorAll('.person')) {
      el.classList.toggle('sel', el.dataset.id === selected);
    }
  }

  // ---- the world in numbers, the rules, and what follows from them
  function renderWorld() {
    const switches = kind('switch');
    // The headline: the world's totals, as its tables count them.
    const TOTALS = [['CountOfStatedFacts', 'total-stated', 'Stated facts', ''], ['CountOfConclusions', 'total-concluded', 'Conclusions', 'concluded'], ['CountOfContradictions', 'total-contradiction', 'Contradictions', 'clash']];
    $('headline').innerHTML = TOTALS.map(([field, key, words, cls]) => {
      const n = V.totals[field] ?? 0;
      return `<div class="${cls === 'clash' ? `clash${n > 0 ? ' some' : ''}` : cls}"><dt>${esc(worded(key, words))}</dt><dd>${worldCount(field, esc(n))}</dd></div>`;
    }).join('');
    // Beside a stop the rule switches stay under the graph and what follows is a list beside it; the how-to is one
    // pop-up, opened from the question mark.
    if (GRAPH) { const bar = document.querySelector('.follows-bar'); if (bar) bar.title = T('follows-resize'); }
    if (BARRED && !document.getElementById('graph-bar')) {
      const bar = document.createElement('div');
      bar.id = 'graph-bar'; bar.className = 'graph-bar';
      // The graph's bar, in the top right corner: a plus that opens Add a thing (add-thing.js), the gear (the
      // relationships and rules that can be used, as a thumbnail) and the how-to. The gear is beside the plus, like every other control of the experience
      // (owner, 2026-12-15: "Move the settings button up to the top right corner next to the add people"); until then it was alone in the bottom right
      // corner of the frame and opened upward. Its pop-up opens under the bar, as the plus's does.
      bar.innerHTML = `<span class="join-wrap"><button type="button" id="join-open" class="pop-open quiet plus" aria-expanded="false" aria-haspopup="dialog" title="${esc(T('add-thing-title'))}" aria-label="${esc(T('add-thing-title'))}">+</button></span>` +
        (GRAPH ? `<button type="button" id="kind-new" class="pop-open quiet kind-new" aria-haspopup="dialog" title="${esc(T('kind-edit-new'))}">${esc(T('kind-edit-bar'))}</button>` : '') +
        `<span class="join-wrap"><button type="button" id="props-open" class="pop-open quiet gear" aria-expanded="false" aria-controls="props-pop">⚙</button><div id="props-pop" class="join-pop props-pop" hidden></div></span>` +
        `<button type="button" class="pop-open quiet" data-pop="help" aria-expanded="false" title="${esc(T('pop-help'))}" aria-label="${esc(T('pop-help'))}">?</button>`;
      if (BAR) document.body.prepend(bar); else $('headline').after(bar);
    }
    // A contradiction is an alarm.
    $('alarms').innerHTML = F.clashes.map((c) => `<div class="alarm">${esc(T('contradiction', { sentence: c.sentence }))}</div>`).join('');

    // Each rule is a checkbox, with the kinds of fact it concludes: the ones the world's tables say a fact of that kind can come from it
    // (lit while one does right now), and the checks it makes.
    const effectsOf = (p) => V.kinds.filter((k) => k.rules.includes(p.Property)).map((k) => {
      const some = k.kind === 'class' ? V.isA.some((m) => m.class === k.term && m.concluded) : V.links.some((l) => l.property === k.term && l.concluded);
      return `<span class="effect${some ? ' some' : ''}">${esc(k.kind === 'class' ? `${WorldTools.isWording(typeProperty().Label, k.words)} ${k.words}` : k.words)}</span>`;
    }).join('') + V.checkKinds.filter((k) => k.kind === p.Property).map((k) => `<span class="effect clash${F.clashes.length ? ' some' : ''}">${esc(String(k.terms).split(/,\s*/).map((t) => kind('link').find((l) => l.Property === t)?.Wording ?? t).join(' / '))}</span>`).join('');
    ruleEffectsOf = effectsOf;
    const ruleRow = (p) => {
      const effects = effectsOf(p);
      // Its hover: what the rule does, and (beside a stop) the relationships it touches.
      const touches = PANEL ? governedBy(p).map((d) => d.label) : [];
      const hover = `${p.description}${touches.length ? ` · ${T('world-reads', { what: touches.join(', ') })}` : ''}`;
      return `<li data-light="rule:${esc(p.Property)}"><label class="row" title="${esc(PANEL ? hover : p.description)}"><input type="checkbox" data-rule="${esc(p.Property)}" ${p.on ? 'checked' : ''}>` +
        `<span><span class="rule-name">${esc(p.Wording)}</span><span class="rule-desc">${esc(p.description)}</span>` +
        `<span class="effects" aria-label="${esc(T('rule-effects', { rule: p.Wording }))}">${effects}</span></span></label></li>`;
    };
    ruleChipOf = ruleRow;      // the pop-up draws each rule's chip inside its group
    if (BARRED) renderProps();
    if (WORLD) renderWorldPop();
    // Her five rules, then the ones this rebuild added (the rule's own row says which: IsAddition).
    const hers = switches.filter((p) => !p.IsAddition), added = switches.filter((p) => p.IsAddition);
    $('rules').innerHTML = hers.map(ruleRow).join('') +
      (added.length ? `<li class="rules-added"><span>${esc(T('rules-added-title'))}</span></li>` + added.map(ruleRow).join('') : '');

    // The lists are in alphabetical order, by the sentence each says, so a fact is where you look for it.
    const alpha = (a, b) => a.sort.localeCompare(b.sort, undefined, { sensitivity: 'base', numeric: true });
    const by = (rules) => (rules.length ? `<span class="by" title="${esc(T('concluded-by', { rule: ruleNames(rules) }))}">${esc(ruleNames(rules))}</span>` : '');
    // Why: the rules that concluded it, each as the rulebook describes it (hover, after a pause).
    const whyOf = (rules) => [rules.length ? T('concluded-by', { rule: ruleNames(rules) }) : '', ...rules.map((r) => r.description)].filter(Boolean).join(' ');
    const clashes = F.clashes.map((c) => `<li class="clash"><span>${dag(c.at, c.at.field, esc(T('contradiction', { sentence: c.sentence })))}</span>${whyIcon(c.at, c.at.field)}<span class="by">${esc(ruleNames(c.rules))}</span></li>`);
    const isA = typeProperty(), defined = new Set(V.definitions.map((d) => d.ClassDefinitionId)), classLabel = (id) => V.classes.find((c) => c.id === id)?.label ?? id;
    const concluded = [
      ...F.facts.filter((f) => f.state === 'concluded').map((f) => ({ sort: `${nameOf(f.s)} ${f.p.Wording} ${nameOf(f.o)}`,
        html: `<li data-light="fact:${esc(f.id)}"${ruleAttr(f.rules)} title="${esc(whyOf(f.rules))}">${dag(f.at, f.at.concluded, triple(nameOf(f.s), f.p.Wording, nameOf(f.o), f.s, f.o))}${whyIcon(f.at, f.at.concluded)}${by(f.rules)}</li>` })),
      ...V.isA.filter((m) => !m.stated && !defined.has(m.class)).map((m) => { const rules = ruled(m.rules), s = String(m.individual);
        return { sort: `${nameOf(s)} ${isA.Label} ${classLabel(m.class)}`, html: `<li data-light="fact:${esc(factId(s, isA.PropertyId, m.class))}"${ruleAttr(rules)} title="${esc(whyOf(rules))}">${dag(m.at, m.at.concluded, triple(nameOf(s), isA.Label, classLabel(m.class), s, null))}${whyIcon(m.at, m.at.concluded)}${by(rules)}</li>` }; }),
      // A value the world works out by its formula (a derived value) follows too, and is counted so (owner, 2026-12-20: the Fair's ride times belong
      // in the lists): its formula on hover, the explainer's mark on the value, a yes or no in words.
      ...V.values.filter((v) => isDefined(v.property) && v.derived).map((v) => {
        const s = String(v.individual), p = kind('value').find((x) => x.Property === v.property), shown = p?.boolean ? T(String(v.value) === 'true' ? 'derived-yes' : 'derived-no') : p ? timeOfDay(p, v.value) : String(v.value);
        // (a count of seconds from NOW() counts down here too, as a clock reads it: the same count as a card's, CD.countsDown)
        const count = p?.number && CD.countsDown(p.formula) && /^\d+$/.test(shown) ? counted(`${s}|${v.property}`, shown) : null;
        const said = count ? triple(nameOf(s), v.words, CD.clockText(count.n), s, null).replace(esc(CD.clockText(count.n)), `<span class="count-down" data-key="${esc(`${s}|${v.property}`)}" data-left="${count.from}" data-seconds="${count.n}">${CD.clockText(count.n)}</span>`) : triple(nameOf(s), v.words, shown, s, null);
        return { sort: `${nameOf(s)} ${v.words}`, html: `<li data-derived="${esc(v.property)}" data-light="who:${esc(s)}" title="${esc(T('derived-title', { formula: p?.formula ?? '' }))}">${dag(v.at, v.at?.field, said)}${whyIcon(v.at, v.at?.field)}<span class="by">${esc(T('derived-tag'))}</span></li>` };
      }),
    ].sort(alpha).map((x) => x.html);
    // The facts that are on, above what follows from them: every stated fact that holds, as a sentence (hover: it is stated): a link,
    // a class stated of somebody, a value of theirs.
    // Each with a small trash can that takes it back at once, as the street's list does (owner, 2026-12-20: "We need trash cans next to the stated facts here
    // too"); Undo brings it back.
    saidOps.clear();
    const said = (sid, wording, value, property, oid = null) => {
      const key = factId(sid, property, oid ?? value);
      saidOps.set(key, oid ? { op: 'unstate', subject: sid, property, object: oid } : { op: 'unstate', subject: sid, property, value });
      return { sort: `${nameOf(sid)} ${wording} ${oid ? nameOf(oid) : value}`,
        html: `<li data-light="fact:${esc(key)}" title="${esc(T('stated-tag'))}">${triple(nameOf(sid), wording, oid ? nameOf(oid) : valueSaid(property, value), sid, oid)}` +
          `<button type="button" class="trash" data-unstate-said="${esc(key)}" title="${esc(T('fact-trash'))}" aria-label="${esc(T('fact-trash'))}">${Tools.TRASH}</button></li>` };
    };
    const stated = [...F.facts.filter((f) => f.state === 'stated').map((f) => said(f.s, f.p.Wording, null, f.p.Property, f.o)),
      ...V.isA.filter((m) => m.stated).map((m) => said(String(m.individual), isA.Label, classLabel(m.class), isA.PropertyId)),
      ...V.values.filter((v) => isDefined(v.property) && !v.derived).map((v) => said(String(v.individual), v.words, v.value, v.property))].sort(alpha).map((x) => x.html);   // (a derived value is worked out, never stated)
    $('stated-title').hidden = $('stated').hidden = !stated.length;
    // (a + beside the heading states one more: the one popup, fact-pop.js, about whoever is picked)
    if (!$('stated-title').querySelector('[data-stated-plus]')) $('stated-title').insertAdjacentHTML('beforeend', ` <button type="button" class="fact-plus" data-stated-plus title="${esc(T('fact-pop-title'))}" aria-label="${esc(T('fact-pop-title'))}">+</button>`);
    $('stated').innerHTML = stated.join('');
    $('inferences').innerHTML = [...clashes, ...concluded].join('') || `<li class="none">${esc(T('none-concluded'))}</li>`;
    // What the world defines (a class its definition decides, never stated and never concluded by a rule): each individual that is one
    // now, as a sentence of its own, under What follows. Its hover is the definition, in the rulebook's own words.
    const definedNow = kind('defined').filter(classOn).flatMap((c) => V.isA.filter((m) => m.class === c.ObjectClass).map((m) => {
      const id = String(m.individual);
      return { sort: `${nameOf(id)} ${c.Wording} ${className(c)}`, html: `<li data-light="who:${esc(id)}" title="${esc(defineClass(c))}">${dag(m.at, m.at.holds, triple(nameOf(id), c.Wording, className(c), id))}${whyIcon(m.at, m.at.holds)}</li>` };
    })).sort(alpha).map((x) => x.html);
    $('defined-title').hidden = $('defined').hidden = !definedNow.length;
    $('defined').innerHTML = definedNow.join('');
    document.querySelector('.world-grid').classList.toggle('nothing-follows', !stated.length && !concluded.length && !clashes.length && !definedNow.length);

    const credited = new Map(things().filter((p) => p.portraitPage && /^https?:/.test(p.portraitPage)).map((p) => [p.portraitPage, p]));
    $('credits').innerHTML = [...credited.values()].map((p) => `<li><a href="${esc(p.portraitPage)}" target="_blank" rel="noopener noreferrer" data-kind="newtab">${esc(p.portraitName)}</a></li>`).join('');
  }

  // ---- the people: a card each
  // A card starts as small as a business card; its state-a-fact form and buttons are one fold, kept open across redraws.
  const openMore = new Set();
  const openChips = new Set();                  // a card's folds (its portrait picker, its new property), kept open across redraws: `<id>|portrait`
  // The portraits nobody wears yet, in their own order: people who have not joined the world. (A portrait is a row of the rulebook's
  // portraits: a drawing made from a world's description of a face, or the address of an image.)
  // (Who could join, what a pick needs, who holds it on and the change that switches picks are the shared reading of the world's answer,
  // world-tools.js, which the street uses too: never a second reading here.)
  const Tools = window.WorldTools;
  const Picks = window.PicksBox.make({ tools: Tools, words: (key, values) => T(key, values), wordsOr: (key, fallback) => (V?.texts?.[key] ?? fallback), redraw: () => renderProps() });
  const joinable = () => Tools.waiting(V);                       // { id, label, name, image }
  const portraitLabel = (row) => Tools.spaced(row.PortraitId);       // as the cast's own are (Martin, Bremen Elementary)
  // One of them joins: a new individual with that portrait, named as its id is.
  let joinFrom = null;                         // who an arrow was drawn from when the panel's list was opened by it (so the new person is linked from them)
  function join(portraitId, from = null, at = null) {
    const row = V.portraits.find((r) => String(r.PortraitId) === portraitId);
    if (!row) throw new Error(`There is no portrait ${portraitId}`);
    return joinAs(Tools.joinOp(portraitId), from, at);
  }
  function joinAs(op, from = null, at = null) {
    const label = op.label;
    if (!label) return Promise.resolve();
    if (things().some((r) => r.label === label)) { say(`${label} is in the world already`); return Promise.resolve(); }
    return edit([op]).then(() => {
      const id = things().find((r) => r.label === label)?.id;
      say(T('join-done', { name: label }));
      if (WORLD && from) parent.postMessage({ type: 'erb-person-added', id, from }, location.origin); else if (from && at && id) linkMenu(from, id, at);
    });
  }
  // ---- the one pop-up beside a stop: World v<n> (owner, 2026-12-13: "combine the whole 'the world' functionality along with the versioning ...
  // fewer buttons - and the whole process should be more coherent"). Everything that says what the world IS is in it, top to bottom: the
  // world's one big setting, the versions (switch to one, save the unsaved rows as the next, pull facts from one, start again from a
  // template), the avatars (click one to add that person) and the picks (the classes the world works out, the rules, the relationships and
  // values a fact can be stated with). Every pick is a row of the rulebook, read here, never a list in code; every chip's hover is its
  // definition, built from the rows that define it (the axioms of a relationship as the world's tables state them, a class's definition).
  let versionsView = null;
  // What a relationship or a value is in the ontology: the Schema row of its table in the world's tables (named for it, or naming it as its
  // inverse), or of its column. The axioms are that row's columns, in the platform's own words (InverseLabel, IsSymmetric, ChainOf...).
  const AXIOMS = ['IsSymmetric', 'IsTransitive', 'IsIrreflexive', 'IsAsymmetric', 'InverseLabel', 'SubPropertyOf', 'DisjointWith', 'ChainOf', 'DomainClass', 'RangeClass'];
  const axiomWords = (row) => AXIOMS.filter((a) => row && !isBlank(row[a]) && row[a] !== false).map((a) => T(`axiom-${a}`, { value: row[a] }));
  const axiomRowOf = (d) => V.schema.tables.find((r) => r.OntologyLabel === d.id) || V.schema.tables.find((r) => r.InverseLabel === d.id)
    || V.schema.fields.find((r) => r.OntologyRole === 'property' && r.OntologyLabel === d.id) || null;
  const axiomCols = (p) => String(p.AxiomColumn || '').split(/,\s*/).filter(Boolean);
  const setCell = (row, c) => row && !isBlank(row[c]) && row[c] !== false;
  // The rules that touch a relationship: the ones whose axiom is set on its row.
  const touchedBy = (row) => kind('switch').filter((s) => axiomCols(s).some((c) => setCell(row, c))).map((s) => s.Wording);
  function defineProperty(d) {
    const lines = [], row = axiomRowOf(d);
    if (d.kind === 'type') lines.push(`${T('world-relationships-title')}: ${V.classes.map((c) => c.label).join(', ')}`);
    else if (row && row.TableName) lines.push(T('pick-kind-relationship', { table: row.TableName, subject: row.SubjectField, object: row.ObjectField }));
    else if (d.kind === 'datatype') lines.push(worded('pick-kind-value', 'a value each individual says'));
    lines.push(...axiomWords(row));
    const by = touchedBy(row); if (by.length) lines.push(T('world-touched-by', { rules: by.join(', ') }));
    lines.push(T('world-off-means'));
    return `${d.label} — ${lines.join(' · ')}`;
  }
  // The equation of a class the world works out, from its row of the rulebook's definitions.
  function classFormula(p) {
    const d = p.row, parts = [];
    if (!isBlank(d.IntersectionOf)) parts.push(d.IntersectionOf);
    if (!isBlank(d.UnionOf)) parts.push(String(d.UnionOf).split(/,\s*/).join(' or '));
    if (!isBlank(d.OnProperty)) {
      const what = labelOfRel(d.OnProperty), n = isBlank(d.MinCountFrom) ? d.MinCount : world()[String(d.MinCountFrom).split('.').pop()];
      if (!isBlank(d.MinCountFrom) || !isBlank(d.MinCount)) parts.push(`≥ ${n ?? ''} ${d.OnClass || ''} that ${what} it`.replace(/\s+/g, ' '));
      else if (!isBlank(d.MaxCount)) parts.push(Number(d.MaxCount) === 0 ? `nobody that ${what} it` : `≤ ${d.MaxCount} that ${what} it`);
      else if (!isBlank(d.SomeValuesFrom)) parts.push(`${what} some ${d.SomeValuesFrom}`);
      else if (!isBlank(d.AllValuesFrom)) parts.push(`${what} only ${d.AllValuesFrom}`);
      else if (!isBlank(d.HasValue)) parts.push(`${what} ${d.HasValue}`);
      else if (isBlank(d.CompareOp)) parts.push(`${what} something`);
    }
    const formula = parts.join(' with ');
    // (NotIn: the classes a member is not of. With IsClosedWorld, not concluded to be of them over the facts in hand: on the ride is riding and none of the
    // red flags. Without, proven not to be of them: an open world's complement.)
    if (isBlank(d.NotIn)) return formula;
    return d.IsClosedWorld === true ? `${formula}, and none of ${String(d.NotIn).split(/,\s*/).join(', ')}` : `${formula}, and not ${String(d.NotIn).split(/,\s*/).join(', not ')}`;
  }
  function defineClass(p) {
    const d = p.row, lines = [];
    if (!isBlank(d.Meaning)) lines.push(d.Meaning);
    lines.push(`${className(p)} ≡ ${classFormula(p)}`);
    if (d.IsClosedWorld === true) lines.push(T('world-defined-world-only-hint'));
    if (!isBlank(p.SwitchField)) lines.push(T('pick-kind-defined', { field: d.ClassDefinitionId, switch: p.SwitchField }));
    return `${className(p)} — ${lines.join(' · ')}`;
  }
  // What a relationship needs, from rows: the rules whose axiom is set on the relationship's row and that are required (Inverse for a child
  // link, Symmetric for a friend link). A rule that only enriches is not needed.
  let ruleChipOf = null, ruleEffectsOf = null;
  // What a link needs, from rows (owner, 2026-12-13: "if we turn on parent of, that does not REQUIRE inverse - but child of does"): a required rule is needed by the link that
  // IS its other end (is child of is the inverse of is parent of: it cannot exist without the Inverse rule), and by a link whose axiom cell is simply true (a friend link,
  // Symmetric) or names a class (attends, Domain and range); the link a cell names as its OTHER end is not needed by it (is parent of works without Inverse).
  // (read by the shared world tools; on this page a link is the pick `rel:<id>`, there it is the bare id)
  const toTool = (pickId) => (pickId.startsWith('rel:') ? pickId.slice(4) : pickId);
  const fromTool = (id) => (/^(rule|class|type):/.test(id) ? id : `rel:${id}`);
  let picksOf = null, picksAre = null;
  const worldPicks = () => { if (picksOf !== V) { picksOf = V; picksAre = Tools.picks(V); } return picksAre; };
  const needsOf = (d) => { const needs = worldPicks().byId.get(d.id)?.needs ?? []; return kind('switch').filter((r) => needs.includes(r.FactPatternId)); };
  // ------------------------------------------------------------------------------------------------------------------------------------------
  // The picks are three kinds of thing that LOOK different and are CONNECTED (owner, 2026-12-13: "the RULES and properties and classes are all totally mixed together ...
  // Inverse is a parent of certain property. Symmetry of others. Transitive of others ... Big School and the subclass and its properties"): a LINK (a relationship: a round
  // pill), a RULE (a square tab with a glyph and one line naming the links it acts on) and a CLASS the world works out (a dashed equation). Every connection is read from rows,
  // never listed twice: a rule acts on the links whose axiom row has the rule's axiom set, and the other end of its line is the value in that cell; a class reads what its
  // definition names; what no column can say is a row of the rulebook's pick links.
  const relPick = (id) => `rel:${id}`;
  const patternOf = (pickId) => [...kind('switch'), ...kind('defined')].find((x) => x.FactPatternId === pickId) || null;
  const labelOfRel = (id) => definitions().find((d) => d.id === id)?.label ?? id;
  // A table that holds several links (is parent of, is child of) has ONE axiom row, named for its first link: that link is what a rule acts
  // on, and the others (the inverse, the broader property, the one it is disjoint with, the links a chain is made of) are the other ends of its line.
  const isPrimary = (d) => { const row = axiomRowOf(d); return !row || isBlank(row.OntologyLabel) || row.OntologyLabel === d.id; };
  const governedBy = (p) => definitions().filter((d) => isPrimary(d) && axiomCols(p).some((c) => setCell(axiomRowOf(d), c)));
  const otherEnds = (p, d) => { const row = axiomRowOf(d), out = []; for (const c of axiomCols(p)) if (setCell(row, c) && typeof row[c] === 'string') for (const id of row[c].split(/,\s*/)) if (definitions().some((x) => x.id === id)) out.push(id); return out; };
  const touchesOf = (p) => { const ids = new Set(); for (const d of governedBy(p)) { ids.add(d.id); for (const id of otherEnds(p, d)) ids.add(id); } return ids; };
  const governingOf = (d) => kind('switch').filter((p) => touchesOf(p).has(d.id));
  const pickLinkRows = () => V.picks.links.map((r) => ({ from: r.FromPick, to: r.ToPick, relation: r.Relation, required: r.IsRequired === true }));
  // A pick named in a pick link: a rule or a defined class (its own id), a relationship (the pick `rel:<id>`), a setting, or a class name (not a pick: null).
  const asPick = (x) => (patternOf(x) || String(x).startsWith('setting:') ? x : definitions().some((d) => d.id === x) ? relPick(x) : null);
  const isPickOn = (pickId) => { if (pickId.startsWith('type:')) return V.classes.find((c) => c.id === pickId.slice(5))?.in !== false; if (pickId.startsWith('rel:')) return !!definitions().find((d) => d.id === pickId.slice(4))?.on; const p = patternOf(pickId); return !!p && (p.Kind === 'switch' ? p.on : world()[p.SwitchField] === true); };
  const pickLabel = (pickId) => (pickId.startsWith('type:') ? (V.classes.find((c) => c.id === pickId.slice(5))?.label ?? pickId.slice(5)) : pickId.startsWith('rel:') ? labelOfRel(pickId.slice(4)) : patternOf(pickId) ? (patternOf(pickId).Kind === 'switch' ? patternOf(pickId).Wording : className(patternOf(pickId))) : pickId);
  // What a pick cannot work without (transitively): the required rule of a link, and the pick links that are required.
  const requiredOf = (pickId) => (worldPicks().byId.get(toTool(pickId))?.needs ?? []).map(fromTool);
  // Who holds a pick on: the ticked picks that need it. A pick that is held cannot be switched off (it is locked, and says by whom).
  const heldBy = (pickId) => { const id = toTool(pickId); return worldPicks().all.filter((x) => x.id !== id && x.on && x.needs.includes(id)).map((x) => fromTool(x.id)); };
  // What a pick is connected to, either way (the set that stays lit when it is pointed at).
  function relatedOf(pickId) {
    const out = new Set();
    const add = (x) => { if (x && x !== pickId) out.add(x); };
    if (pickId.startsWith('rel:')) {
      const d = definitions().find((x) => x.id === pickId.slice(4));
      for (const r of governingOf(d)) { add(r.FactPatternId); for (const id of touchesOf(r)) add(relPick(id)); }
    } else {
      const p = patternOf(pickId);
      if (p?.Kind === 'switch') for (const id of touchesOf(p)) add(relPick(id));
      if (p?.Kind === 'defined') {
        if (!isBlank(p.row.OnProperty) && definitions().some((x) => x.id === p.row.OnProperty)) add(relPick(p.row.OnProperty));
        if (!isBlank(p.row.SomeValuesFrom)) add(kind('defined').find((x) => x.ObjectClass === p.row.SomeValuesFrom)?.FactPatternId);
      }
    }
    for (const r of pickLinkRows()) { if (asPick(r.from) === pickId) add(asPick(r.to)); if (asPick(r.to) === pickId) add(asPick(r.from)); }
    return [...out];
  }
  // The line of a rule, built from the rows it acts on: "is parent of ⇄ is child of", "is friend of ↔", "is grandparent of = is parent of ∘ is parent of".
  function ruleSentence(p) {
    const glyph = p.RuleGlyph || '•', cols = axiomCols(p), links = governedBy(p);
    // A rule about classes (Subclass): each class that is a kind of another, as the rulebook's own classes say it.
    if (!links.length) return V.classes.filter((c) => !isBlank(c.subClassOf) && cols.includes('SubClassOf')).map((c) => `${c.label} ${glyph} ${V.classes.find((x) => x.id === c.subClassOf)?.label ?? c.subClassOf}`).join('; ');
    return links.map((d) => {
      const row = axiomRowOf(d), first = cols.find((c) => setCell(row, c)), v = row[first];
      if (first === 'ChainOf') return `${d.label} = ${String(v).split(/,\s*/).map(labelOfRel).join(' ∘ ')}`;
      if (first === 'DomainClass' || first === 'RangeClass') return `${d.label} ${glyph} ${[row.DomainClass, row.RangeClass].filter((x) => !isBlank(x)).join(' → ')}`;
      return typeof v === 'string' ? `${d.label} ${glyph} ${String(v).split(/,\s*/).map(labelOfRel).join(', ')}` : `${d.label} ${glyph}`;
    }).join(' · ');
  }
  const heldNote = (pickId) => { const by = heldBy(pickId); return by.length ? T('pick-locked', { links: by.map(pickLabel).join(', ') }) : ''; };
  const heldAttr = (pickId) => { const by = heldBy(pickId); return by.length ? ` data-held-by="${esc(by.join(' '))}"` : ''; };
  // A locked pick, clicked (owner, 2026-12-15: "why can't I uncheck the attends predicate?"; the lock stays, explained better): it says under itself which
  // ticked picks hold it, and those light up for a moment, so it is clear what to switch off first.
  document.addEventListener('click', (e) => {
    const li = e.target.closest('li.held[data-held-by]');
    if (!li) return;
    const by = li.dataset.heldBy.split(' ').filter(Boolean);
    for (const id of by) {
      const el = document.querySelector(`[data-pick="${CSS.escape(id)}"]`);
      if (!el) continue;
      el.classList.remove('holds-it'); void el.offsetWidth; el.classList.add('holds-it');
      setTimeout(() => el.classList.remove('holds-it'), 2600);
    }
    document.querySelector(`[data-pick="${CSS.escape(by[0])}"]`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    let note = li.querySelector('.held-note');
    if (!note) { note = document.createElement('span'); note.className = 'held-note'; note.setAttribute('role', 'status'); li.append(note); }
    note.textContent = heldNote(li.dataset.pick);
    clearTimeout(note.timer); note.timer = setTimeout(() => note.remove(), 4500);
  });
  function relationshipChip(d) {
    const pick = relPick(d.id), needed = needsOf(d), missing = d.on ? needed.filter((s) => !s.on) : [], rules = governingOf(d);
    const carriedTag = d.carried ? `<small class="carried" title="${esc(T('world-carried-title', { what: d.label }))}">${esc(T('world-carried-tag'))}</small>` : '';
    const tag = carriedTag + (missing.length ? `<small class="needs" title="${esc(T('world-needs-title', { rules: missing.map((s) => s.Wording).join(', '), what: d.label }))}">${esc(T('world-needs', { rules: missing.map((s) => s.Wording).join(', ') }))}</small>` : '');
    const badges = rules.map((r) => `<i class="rule-badge${r.on ? ' on' : ''}" data-badge="${esc(r.FactPatternId)}" title="${esc(r.Wording)}">${esc(r.RuleGlyph || '•')}</i>`).join('');
    const held = heldNote(pick);
    const hover = `${held ? `${held} · ` : ''}${defineProperty(d)}${needed.length ? ` · ${T('world-needs-hover', { rules: needed.map((s) => s.Wording).join(', ') })}` : ''}`;
    return `<li class="link-pill${held ? ' held' : ''}"${heldAttr(pick)} data-pick="${esc(pick)}" data-related="${esc(relatedOf(pick).join(' '))}" data-light="rel:${esc(d.id)}"><label class="row" title="${esc(hover)}"><input type="checkbox" data-define="${esc(d.id)}" ${d.on ? 'checked' : ''}${held ? ' disabled' : ''}><span><span class="rule-name">${esc(d.label)}</span>${badges ? `<span class="badges">${badges}</span>` : ''}${tag}</span></label></li>`;
  }
  // A rule's tab: its switch, its glyph, its name, and the line that names the links it acts on (the effects it has now beside it).
  function ruleTab(p, ghostOf = null) {
    const pick = p.FactPatternId, sentence = ruleSentence(p), held = heldNote(pick);
    if (ghostOf) return `<li class="rule-tab ghost" data-pick="${esc(pick)}" data-related="${esc(relatedOf(pick).join(' '))}" data-goto="${esc(pick)}" title="${esc(T('pick-ghost', { rule: p.Wording, links: ghostOf.join(', '), group: groupLabel(p.PickGroup) }))}"><span class="glyph">${esc(p.RuleGlyph || '•')}</span><b>${esc(p.Wording)}</b><span class="sentence">${esc(ghostOf.join(', '))}</span></li>`;
    const touches = governedBy(p).map((d) => d.label);
    const hover = `${held ? `${held} · ` : ''}${p.description}${touches.length ? ` · ${T('world-reads', { what: touches.join(', ') })}` : ''}`;
    return `<li class="rule-tab${held ? ' held' : ''}"${heldAttr(pick)} data-pick="${esc(pick)}" data-related="${esc(relatedOf(pick).join(' '))}" data-light="rule:${esc(p.Property)}" id="pick-${esc(pick.replace(/\W/g, '-'))}"><label class="row" title="${esc(hover)}"><input type="checkbox" data-rule="${esc(p.Property)}" ${p.on ? 'checked' : ''}${held ? ' disabled' : ''}>` +
      `<span class="glyph">${esc(p.RuleGlyph || '•')}</span><span class="rule-main"><b class="rule-name">${esc(p.Wording)}</b><span class="sentence">${esc(sentence)}</span></span><span class="effects">${ruleEffectsOf ? ruleEffectsOf(p) : ''}</span></label></li>`;
  }
  // A class the world works out: a dashed equation, with the number a class reads (the big-school minimum) kept where it is read.
  function definedChip(p, w) {
    const pick = p.FactPatternId, held = heldNote(pick), some = V.isA.some((m) => m.class === p.ObjectClass);
    return `<li class="class-eq${held ? ' held' : ''}"${heldAttr(pick)} data-pick="${esc(pick)}" data-related="${esc(relatedOf(pick).join(' '))}" data-light="class:${esc(p.ObjectClass)}" id="pick-${esc(pick.replace(/\W/g, '-'))}"><label class="row" title="${esc((held ? `${held} · ` : '') + defineClass(p))}"><input type="checkbox" data-world="${esc(p.SwitchField)}" ${w[p.SwitchField] ? 'checked' : ''}${held ? ' disabled' : ''}>` +
      `<span class="glyph">≡</span><span class="rule-main"><b class="rule-name">${esc(className(p))}</b><span class="sentence">${esc(classFormula(p))}</span></span>${p.row.IsClosedWorld === true ? `<small class="world-only" title="${esc(T('world-defined-world-only-hint'))}">${esc(T('world-defined-world-only'))}</small>` : ''}` +
      `<span class="effects"><span class="effect${some ? ' some' : ''}">${esc(className(p))}</span></span></label></li>`;
  }
  const groupsOf = () => V.picks.groups.map((r) => ({ id: String(r.PickGroupId), label: r.Label, about: r.Description, sort: Number(r.SortOrder) || 0 })).sort((a, b) => a.sort - b.sort);
  const groupLabel = (id) => groupsOf().find((x) => x.id === id)?.label ?? T('world-group-other');
  // Ticking or unticking a pick: ticking switches on everything it needs (a friend link brings Symmetric, Big school brings attends and Domain and range), in one change.
  // The changes that switch picks on or off (on: with everything they need), as one change; `also` names what came with them.
  function pickEdits(picks, on) {
    const { ops, also } = Tools.pickOps(V, picks.map(toTool), on);
    return { edits: ops, also };
  }
  function togglePick(pickId, on) {
    const { edits, also } = pickEdits([pickId], on);
    if (!edits.length) return null;
    return edit(edits).then(() => { if (also.length) say(T(on ? 'world-also-on' : 'world-also-off', { rules: also.join(', '), what: pickLabel(pickId) })); });
  }
  // (a version in a line: who is in it in its own type's words, and each setting a class it works out reads, under that class's name)
  const says = (v) => T('world-says', { people: v.data.people.length, in: H.T(`world-in-${v.data.type}`), facts: v.data.facts, rules: v.rules.on.length, ruleCount: v.rules.count, props: v.rules.properties.length, propCount: v.rules.propertyCount,
    settings: v.rules.settings.map((s) => ` · ${H.T('worlds-setting', s)}`).join('') });
  async function loadVersions() {
    try { versionsView = await api('GET', '/api/versions'); }
    catch (e) { console.error(e); say(e.message, true); return; }
    renderWorldPop();
  }
  // The panel under the header's version button shows ONE part at a time (owner, 2026-12-31: "These are either 3 separate buttons - or there is a button and the
  // dropdown picks one of these 3. They are very different things ... If we click versions it needs to go to the versions"): three tabs at its top, the versions
  // first, and the versions are what it opens on every time the button opens it. Until this date the three stood one under the other, the picks first.
  const WORLD_TABS = ['versions', 'rules', 'avatars'];
  let worldTab = 'versions';
  const worldTabsHtml = (titles) => `<div class="world-tabs" role="tablist">${WORLD_TABS.map((id) => `<button type="button" role="tab" data-sec-tab="${id}" aria-selected="${id === worldTab}"><b>${esc(titles[id].title)}</b> <span class="sum">${titles[id].summary}</span></button>`).join('')}</div>`;
  const worldSection = (id, body, extra = '') => `<section class="world-sec" data-sec="${id}" role="tabpanel"${id === worldTab ? '' : ' hidden'}>${extra}<div class="sec-body">${body}</div></section>`;
  // The world's one big setting as the numbers 1 to 5 (a value the rules read). Drawn in the World panel and in the graph's relationships pop-up: one markup.
  function settingsHtml() {
    const w = world();
    return kind('setting').map((p) => {
      // A setting is asked for only while something that reads it is on (the rulebook's pick links: Big school reads the size that makes a school big). Owner,
      // 2026-12-17: "the dialog box will get simpler until the big school specifically is enabled. That's the only time we need the setting".
      const readers = pickLinkRows().filter((r) => r.to === p.FactPatternId).map((r) => asPick(r.from)).filter(Boolean);
      if (readers.length && !readers.some(isPickOn)) return '';
      const value = Number(w[p.ObjectField] ?? 0);
      return `<div class="world-setting" data-pick="${esc(p.FactPatternId)}" title="${esc(T('world-setting-hint'))}"><span class="world-setting-label">${esc(T('world-setting-title', { count: value }))}</span>` +
        `<span class="world-setting-choices" role="radiogroup" aria-label="${esc(T('world-setting-title', { count: value }))}">${[1, 2, 3, 4, 5].map((n) => `<button type="button" role="radio" aria-checked="${n === value}" class="world-num${n === value ? ' on' : ''}" data-setting="${esc(p.ObjectField)}" data-value="${n}">${n}</button>`).join('')}</span></div>`;
    }).join('');
  }
  function renderWorldPop() {
    let pop = document.getElementById('world-pop');
    if (!pop && WORLD) { pop = document.createElement('div'); pop.id = 'world-pop'; pop.className = 'world-pop panel-page'; document.body.append(pop); }
    if (!pop) return;
    const w = world(), vv = versionsView;
    const number = vv ? vv.current : V.version ?? '';
    const total = vv ? vv.unsaved : 0;
    // The stop's page draws the World button; this frame tells it what to say (the version, and how many changes are unsaved).
    const label = JSON.stringify([number, total, vv?.name ?? '']);
    if (renderWorldPop.told !== label) { renderWorldPop.told = label; parent.postMessage({ type: 'erb-world-label', version: number, unsaved: total, name: vv?.name ?? '', text: T('world-button', { number }), title: T('world-open-title', { number, name: vv?.name ? ` · ${vv.name}` : '' }) }, location.origin); }
    // ① the one big setting (a value the rules read; the street's own input is the same cell)
    const settings = settingsHtml();
    // ② versions: the unsaved row, the saved versions (each the button), and the footer
    let versions = '';
    if (vv) {
      const p = vv.pending, locked = p ? ' aria-disabled="true"' : '';
      const pending = p ? `<div class="vrow pending"><span class="vname"><b>${esc(T('world-unsaved-row', { count: vv.shown, number: p.number }))}</b></span>` +
        `<span class="vsays">${esc(says(p))}</span><span class="vact">${p.twin ? `<span class="off">${esc(H.T('versions-twin-pending', { number: p.twin }))}</span>` : `<input type="text" id="world-save-name" autocomplete="off" placeholder="${esc(H.T('versions-name-placeholder'))}" aria-label="${esc(H.T('versions-col-name'))}" title="${esc(T('world-save-hint', { number: p.number }))}">`}` +
        `<button type="button" class="small primary" id="world-save"${p.twin ? '' : ' disabled'}>${esc(H.T('versions-save-new', { number: p.number }))}</button><button type="button" class="small danger" id="world-discard">${esc(H.T('admin-discard'))}</button></span></div>` : '';
      const rows = [...vv.versions].reverse().map((v) => {
        const here = v.number === vv.current, name = [v.number === 1 ? H.T('versions-original') : '', v.name || ''].filter(Boolean).join(' · ');
        return `<div class="vrow${here ? ' here' : ''}" data-version="${v.number}">` +
          `<button type="button" class="vname" data-switch="${v.number}" title="${esc(T('world-go-version', { number: v.number }))}"${here ? ' disabled' : locked}><b>v${v.number}</b> ${esc(name)}${here ? ` <span class="here-mark">${esc(T('world-current'))}</span>` : ''}</button>` +
          `<span class="vsays" title="${esc(says(v))}">${esc(says(v))}</span>` +
          `<span class="vact">${here ? '' : `<button type="button" class="small" data-pull="${v.number}" title="${esc(H.T('versions-pull-hint'))}"${locked}>${esc(T('world-pull'))}</button>`}</span><div class="pull-slot"></div></div>`;
      }).join('');
      // (no world to start again from under the versions: a world is started from a template at home, owner 2026-12-31)
      versions = pending + rows +
        `<div class="vfoot">${H.copy() ? '<span></span>' : `<a href="/worlds.html" target="_top" data-kind="page" id="world-through-time">${esc(H.T('worlds-link'))}</a>`}` +
        `<span><button type="button" class="small" id="world-undo" title="${esc(H.T('bar-undo'))}">↶</button><button type="button" class="small" id="world-redo" title="${esc(H.T('bar-redo'))}">↷</button></span></div>`;
    } else versions = `<span class="off">…</span>`;
    const vsum = vv ? (vv.pending ? `<span class="dirty">${esc(T('world-unsaved-row', { count: vv.shown, number: vv.pending.number }))}</span>` : esc(T('world-versions-summary', { number: vv.current, name: vv.name || '' }))) : '';
    // ③ avatars: every portrait; the ones worn are in the world (disabled, ticked); the rest add that person on a click
    const worn = new Map(things().filter((r) => !isBlank(r.portrait)).map((r) => [String(r.portrait), r]));
    const avatars = V.portraits.map((r) => {
      const id = String(r.PortraitId), who = worn.get(id), name = who ? who.label : portraitLabel(r);
      return `<button type="button" class="avatar-cell${who ? ' in' : ''}" data-join="${esc(id)}"${who ? ' disabled' : ''} title="${esc(who ? T('world-avatar-in', { name }) : T('world-avatar-add', { name: r.DisplayName || name }))}">` +
        `${r.Image ? `<img src="${esc(r.Image)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : '<span class="join-blank"></span>'}<span class="cap">${who ? '✓' : esc(T('world-avatar-add-cap'))}</span><span class="nm">${esc(name)}</span></button>`;
    }).join('');
    const asum = T('world-avatars-summary', { inWorld: worn.size, count: V.portraits.length });
    // ④ picks, GROUPED by story (the rulebook's pick groups): each group holds the relationships, the rules and the classes the world works out
    // that belong together (Family: parent, child, spouse, ancestor and what follows; Friends and siblings: friend, sibling and Symmetric; School...), with
    // what each needs (Inverse for a child link, Symmetric for a friend) read from rows.
    const definedPatterns = kind('defined').filter((p) => !isBlank(p.SwitchField)), switches = kind('switch');
    const defs = definitions();
    const groups = groupsOf();
    if (defs.some((d) => d.carried)) groups.push({ id: CARRIED, label: T('world-group-carried'), about: T('world-group-carried-about'), sort: 2e9 });
    const known = new Set(groups.map((g) => g.id));
    const inGroup = (g, id) => (g.id === '' ? isBlank(id) || !known.has(id) : id === g.id);
    const needOther = [...defs.map((d) => d.group), ...switches.map((p) => p.PickGroup), ...definedPatterns.map((p) => p.PickGroup)].some((x) => isBlank(x) || !known.has(x));
    if (needOther) groups.push({ id: '', label: T('world-group-other'), about: '', sort: 1e9 });
    // Every rule is ticked in ONE place (its own group); another group whose links it also acts on shows it as a ghost line that jumps to it.
    const picks = groups.map((g) => {
      const links = defs.filter((d) => inGroup(g, d.group)), rules = switches.filter((p) => inGroup(g, p.PickGroup)), classes = definedPatterns.filter((p) => inGroup(g, p.PickGroup));
      const ghosts = switches.filter((p) => !inGroup(g, p.PickGroup) && governedBy(p).some((d) => inGroup(g, d.group))).map((p) => ({ p, links: governedBy(p).filter((d) => inGroup(g, d.group)).map((d) => d.label) }));
      const count = links.length + rules.length + classes.length;
      if (!count) return '';
      const on = links.filter((d) => d.on).length + rules.filter((p) => p.on).length + classes.filter((p) => w[p.SwitchField]).length;
      const band = (name, body) => (body ? `<div class="pick-band"><span class="pick-band-name">${esc(T(name))}</span>${body}</div>` : '');
      return `<section class="pick-group" data-group="${esc(g.id)}"><div class="pick-head"><h4 title="${esc(g.about)}">${esc(g.label)} <span class="sum">${esc(T('world-group-count', { on, count }))}</span></h4>` +
        `<span class="pick-bulk"><button type="button" class="linkish" data-group-all="${esc(g.id)}" title="${esc(T('world-group-all-title', { group: g.label }))}">${esc(T('world-group-all'))}</button><button type="button" class="linkish" data-group-none="${esc(g.id)}" title="${esc(T('world-group-none-title', { group: g.label }))}">${esc(T('world-group-none'))}</button></span></div>` +
        band('pick-band-links', links.length ? `<ul class="rules rows definitions pick-list link-list">${links.map((d) => relationshipChip(d)).join('')}</ul>` : '') +
        band('pick-band-rules', rules.length || ghosts.length ? `<ul class="pick-list rule-list">${rules.map((p) => ruleTab(p)).join('')}${ghosts.map((x) => ruleTab(x.p, x.links)).join('')}</ul>` : '') +
        band('pick-band-classes', classes.length ? `<ul class="pick-list class-list">${classes.map((p) => definedChip(p, w)).join('')}</ul>` : '') +
        `</section>`;
    }).join('');
    const rsum = T('world-rules-summary', { rulesOn: switches.filter((p) => p.on).length, rules: switches.length, propsOn: defs.filter((d) => d.on).length, props: defs.length, definedOn: definedPatterns.filter((p) => w[p.SwitchField]).length, defined: definedPatterns.length });
    const typed = document.getElementById('world-save-name')?.value ?? '', openPull = pop.querySelector('.pull-slot:not(:empty)')?.closest('[data-version]')?.dataset.version;
    pop.innerHTML = `<div class="world-head"><b>${esc(T('world-open', { number }))}</b><button type="button" class="x" id="world-close" aria-label="${esc(T('close'))}">×</button></div>` +
      worldTabsHtml({ versions: { title: T('world-versions-title'), summary: vsum }, rules: { title: T('world-rules-title'), summary: esc(rsum) }, avatars: { title: T('world-avatars-title'), summary: esc(asum) } }) +
      worldSection('versions', versions) +
      worldSection('rules', picks + settings) +
      worldSection('avatars', `<div class="avatar-grid">${avatars}</div>`, `<a href="#" class="all-leave" id="leave-all" title="${esc(T('leave-all-title'))}">${esc(T('world-all-leave'))}</a>`);
    const name = document.getElementById('world-save-name');
    if (name) { name.value = typed; const ready = () => { document.getElementById('world-save').disabled = !name.value.trim(); }; ready(); name.addEventListener('input', ready); name.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !document.getElementById('world-save').disabled) document.getElementById('world-save').click(); }); }
    if (openPull) openPullChooser(Number(openPull));
  }
  function openPullChooser(n) {
    const row = document.querySelector(`#world-pop [data-version="${n}"]`), v = versionsView?.versions.find((x) => x.number === n);
    if (!row || !v) return;
    const slot = row.querySelector('.pull-slot');
    if (slot.childElementCount) { slot.innerHTML = ''; return; }
    window.RulebookAdmin.pullChooser({ mount: slot, version: v, T: H.T, api, onDone: async (r) => { slot.innerHTML = ''; await load(); await loadVersions(); await H.refresh(); say(r.message); } });
  }
  // The panel is the whole page of its frame: the stop's page shows and hides the frame, and tells it which section to scroll to (and who an arrow was drawn from).
  function showSection(section) {
    const pop = document.getElementById('world-pop');
    if (!pop) return;
    loadVersions();
    // (opened with no part named, by the version button: the versions; a part named is that part)
    worldTab = WORLD_TABS.includes(section) ? section : 'versions';
    renderWorldPop();
    pop.scrollTop = 0; window.scrollTo(0, 0);
  }
  const closePanel = () => { joinFrom = null; parent.postMessage({ type: 'erb-world-close' }, location.origin); };
  // Pointing at (or focusing) a pick keeps it and what it is connected to at full strength and puts the rest of the panel back.
  if (WORLD) {
    const lit = (el) => {
      const pop = document.getElementById('world-pop');
      if (!pop) return;
      const mine = el?.closest('[data-pick]');
      const set = mine ? new Set([mine.dataset.pick, ...(mine.dataset.related || '').split(' ').filter(Boolean)]) : null;
      pop.classList.toggle('lighting', !!set);
      for (const li of pop.querySelectorAll('[data-pick]')) li.classList.toggle('connected', !!set && set.has(li.dataset.pick));
    };
    document.addEventListener('pointerover', (e) => lit(e.target));
    document.addEventListener('pointerout', (e) => { if (!e.relatedTarget) lit(null); });
    document.addEventListener('focusin', (e) => lit(e.target));
    document.addEventListener('focusout', () => lit(null));
    document.addEventListener('click', (e) => {
      const go = e.target.closest?.('[data-goto]');
      if (!go) return;
      const target = document.getElementById(`pick-${go.dataset.goto.replace(/\W/g, '-')}`);
      if (target) { target.scrollIntoView({ block: 'center' }); target.classList.add('flash'); setTimeout(() => target.classList.remove('flash'), 900); }
    });
  }
  if (WORLD) window.addEventListener('message', (e) => {
    if (e.origin !== location.origin) return;
    if (e.data?.type === 'erb-world-open') { joinFrom = e.data.from ?? null; showSection(e.data.section ?? null); }
  });
  // All or None for a group: every relationship, rule and defined class of it, in one change (All also switches on what the relationships need).
  function switchGroup(id, on) {
    const known = new Set(groupsOf().map((g) => g.id));
    const here = (g) => (id === '' ? isBlank(g) || !known.has(g) : g === id);
    const picks = [...definitions().filter((x) => here(x.group)).map((d) => relPick(d.id)), ...kind('switch').filter((x) => here(x.PickGroup)).map((p) => p.FactPatternId),
      ...kind('defined').filter((x) => !isBlank(x.SwitchField) && here(x.PickGroup)).map((p) => p.FactPatternId)];
    const { edits } = pickEdits(picks, on);
    return edits.length ? edit(edits) : null;
  }
  async function worldAct(fn) {
    say('');
    try { const r = await fn(); await load(); await loadVersions(); await H.refresh(); if (r?.message) say(r.message); } catch (e) { console.error(e); say(e.message, true); await load(); await loadVersions(); }
  }
  // The gear on the graph's bar (and the world bar's, on every visualizer): the world's picks, the shared box (Picks), the setting a ticked pick reads,
  // and Everyone leaves the world.
  function renderProps() {
    const list = document.getElementById('props-pop'), open = document.getElementById('props-open');
    if (!list || !open) return;
    const all = definitions(), classes = kind('defined').filter((p) => !isBlank(p.SwitchField)), on = all.filter((d) => d.on).length + classes.filter((p) => world()[p.SwitchField]).length, total = all.length + classes.length;
    open.title = open.ariaLabel = `${T('world-relationships-title')} (${on} of ${total})`;
    // The picks are the shared box's (./picks-box.js), the same the street's gear draws: the kinds of thing the world includes, the kinds of fact
    // it keeps, and in Advanced its rules and the classes it works out (owner, 2026-12-21: "the advanced version of the settings page has both the
    // settings AND the rules ... just one nice blue button"). Under them the setting a ticked pick reads, and Everyone leaves the world.
    list.innerHTML = growHtml() + Picks.html(V) + settingsHtml();
    if (!list.hidden) askGrows();
    // Everyone leaves the world from here too (owner, 2026-12-18: "from the settings page as well as the add people pop up"): the same two-step ask as the plus's foot.
    const here = things().length;
    if (!here) gearLeaveArmed = false;
    if (here) list.insertAdjacentHTML('beforeend', gearLeaveArmed
      ? `<div class="join-foot armed"><span>${esc(T('leave-all-confirm', { count: here }))}</span><button type="button" class="small danger" id="props-leave-yes">${esc(T('leave-all-yes'))}</button><button type="button" class="small" id="props-leave-no">${esc(T('leave-all-cancel'))}</button></div>`
      : `<div class="join-foot"><a href="#" class="all-leave" id="props-leave-all" title="${esc(T('leave-all-title'))}">${esc(T('leave-all'))}</a></div>`);
  }
  // A world that can grow (owner, 2026-12-25: a small world grown into a bigger one of the same terms): the gear is the world's ontology, so the offer stands at
  // its foot. Which worlds it can grow into is the world's own say (`growsInto` of GET /api/world, the world file's); what each would bring, or why it cannot,
  // is the platform's answer (GET /api/world/grows), asked when the gear is open and the world has changed since. The gesture is one change,
  // { op: 'grow', into }: Undo takes it back and Save keeps it. Nothing here knows a type of world or a term.
  let GROWS = null, growsAt = null, growsAsked = false;
  async function askGrows() {
    if (!V.growsInto?.length || growsAsked || (GROWS && growsAt === `${V.boot}/${V.rowsAt}`)) return;
    growsAsked = true;
    const at = `${V.boot}/${V.rowsAt}`;
    try { GROWS = (await api('GET', '/api/world/grows')).worlds; growsAt = at; } catch (e) { console.error(e); GROWS = null; say(e.message, true); return; } finally { growsAsked = false; }
    renderProps();
  }
  function growHtml() {
    if (!V.growsInto?.length || !GROWS) return '';
    return GROWS.map((g) => `<div class="grow-box${g.refused ? ' refused' : ''}" data-grow-box="${esc(g.id)}"><b>${esc(T('grow-title'))}</b><p>${esc(T('grow-about', { world: g.label }))}</p>`
      + (g.refused ? `<p class="grow-why">${esc(g.missing ? g.refused : `${T('grow-refused', { world: g.label })} ${g.refused}`)}</p>`
        : g.nothing ? `<p class="grow-why">${esc(T('grow-nothing-left', { world: g.label }))}</p>`
          : `<p class="grow-brings">${esc(T('grow-brings', g.brings))}</p><button type="button" class="grow-go" data-grow="${esc(g.id)}" title="${esc(T('grow-into-title', { world: g.label }))}">${esc(T('grow-into', { world: g.label }))}</button>`) + '</div>').join('');
  }
  async function grow(into) {
    say('');
    try {
      const r = await api('POST', '/api/world/edit', { ops: [{ op: 'grow', into }] });
      GROWS = null;
      if (takes(r.view)) render();
      await H.refresh();
      if (WORLD) await loadVersions();
      say(T('grow-done', { world: r.grown.into.name, ...r.grown }));
    } catch (e) { console.error(e); say(e.message, true); await load(); }
  }
  let gearLeaveArmed = false;
  if (BARRED) {
    document.addEventListener('click', (e) => {
      const list = document.getElementById('props-pop'), open = document.getElementById('props-open');
      if (!list || !open) return;
      if (e.target.closest('#props-leave-all')) { e.preventDefault(); gearLeaveArmed = true; renderProps(); return; }
      if (e.target.closest('#props-leave-no')) { gearLeaveArmed = false; renderProps(); return; }
      if (e.target.closest('#props-leave-yes')) { gearLeaveArmed = false; renderProps(); everyoneLeaves(); return; }
      const growTo = e.target.closest('#props-pop [data-grow]');
      if (growTo) { growTo.disabled = true; grow(growTo.dataset.grow); return; }
      if (e.target.closest('#props-open')) {
        list.hidden = !list.hidden; open.setAttribute('aria-expanded', String(!list.hidden));
        if (!list.hidden) { placeGear(list, open); askGrows(); }
        return;
      }
      if (gearDragged) { gearDragged = false; return; }
      if (!list.hidden && !e.target.closest('#props-pop')) { list.hidden = true; open.setAttribute('aria-expanded', 'false'); }
    });
    document.addEventListener('keydown', (e) => { const list = document.getElementById('props-pop'); if (e.key === 'Escape' && list && !list.hidden) { list.hidden = true; document.getElementById('props-open')?.setAttribute('aria-expanded', 'false'); } });
  }
  // The gear's box is dragged by its title anywhere in the frame, and opens where it was left (owner, 2026-12-15: "remember it in local storage on that device",
  // "based on my screen size"). Where a box sits is the person's layout of the screen, never the world's: kept in this browser, one place per window size.
  const gearKey = () => `worlds.gear.${innerWidth}x${innerHeight}`;
  let gearDragged = false;
  function placeGear(list, open) {
    let at = null;
    try { at = JSON.parse(localStorage.getItem(gearKey()) || 'null'); } catch { at = null; }
    if (at && Number.isFinite(at.left) && Number.isFinite(at.top)) {
      list.style.right = 'auto';
      list.style.left = `${Math.max(0, Math.min(innerWidth - 60, at.left))}px`;
      list.style.top = `${Math.max(0, Math.min(innerHeight - 40, at.top))}px`;
    } else { list.style.left = ''; list.style.right = ''; list.style.top = `${Math.round(open.closest('.graph-bar').getBoundingClientRect().bottom + 6)}px`; }
  }
  if (BARRED) document.addEventListener('pointerdown', (e) => {
    const handle = e.target.closest?.('#props-pop h3, #props-pop .ss-head');
    if (!handle || e.target.closest('button, input, label') || e.button !== 0) return;
    const list = document.getElementById('props-pop'), r = list.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top;
    let moved = false;
    e.preventDefault();
    const move = (m) => {
      if (!moved && Math.hypot(m.clientX - e.clientX, m.clientY - e.clientY) < 3) return;
      moved = true;
      list.style.right = 'auto';
      list.style.left = `${Math.max(0, Math.min(innerWidth - 60, m.clientX - dx))}px`;
      list.style.top = `${Math.max(0, Math.min(innerHeight - 40, m.clientY - dy))}px`;
    };
    const up = () => {
      removeEventListener('pointermove', move); removeEventListener('pointerup', up);
      if (!moved) return;
      gearDragged = true; setTimeout(() => { gearDragged = false; }, 0);
      const b = list.getBoundingClientRect();
      localStorage.setItem(gearKey(), JSON.stringify({ left: Math.round(b.left), top: Math.round(b.top) }));
    };
    addEventListener('pointermove', move); addEventListener('pointerup', up);
  });
  // The plus on the graph's bar, and an arrow dropped on the empty canvas: Add a thing (add-thing.js; owner, 2027-01-01). A name is enough; a picture, what it is
  // and, from an arrow, the fact that joins it to where the arrow was drawn from are said in the same change. Everyone leaves the world is at its foot, asked
  // twice. Until this date both opened a grid of the portraits nobody wore. In a visualizer's corner (?frame=bar) it is a box under the bar, as the gear's is.
  function addThing(from = null) {
    const open = document.getElementById('join-open'), before = new Set(things().map((r) => r.id));
    window.AddThing.open({ view: V, words: T, edit: sendOps, library: askLibrary(), from, host: BAR ? open.parentElement : null, anchor: open,
      leave: before.size ? { count: before.size, run: everyoneLeaves } : null,
      closed: () => open.setAttribute('aria-expanded', 'false'),
      done: ({ label }) => {
        const id = (things().find((r) => r.label === label) ?? things().find((r) => !before.has(r.id)))?.id;
        say(T('join-done', { name: id ? nameOf(id) : label }));
        if (GRAPH && id && selected !== id) select(id, 'graph');
      } });
    open.setAttribute('aria-expanded', 'true');
  }
  if (BARRED) document.addEventListener('click', (e) => { if (e.target.closest('#join-open')) { if (window.AddThing.isOpen()) window.AddThing.close(); else addThing(); } });
  if (GRAPH) document.addEventListener('click', (e) => { if (e.target.closest('#kind-new')) editKind(null); });
  function everyoneLeaves() {
    if (!things().length) return null;
    return edit(Tools.leaveOps(V)).then(() => say(T('leave-all-done')));
  }
  document.addEventListener('click', (e) => {
    const t = e.target, pop = document.getElementById('world-pop');
    const bigNum = BARRED && t.closest('#props-pop .world-num');
    // All and None on the gear: everything it lists (All with what each needs), in one change.
    // A press in the gear's picks (a pick, All, None, Simple or Advanced): what the shared box asks for, sent as one change (with what each pick needs).
    const asked = BARRED && t.closest('#props-pop .ss-picks') ? Picks.click(V, t) : null;
    if (asked?.redraw) { renderProps(); return null; }
    if (asked?.terms) { pickTerms(); return null; }
    if (asked) return asked.ops.length ? edit(asked.ops).then(() => { if (asked.also?.length && asked.ids.length === 1) say(T(asked.on ? 'world-also-on' : 'world-also-off', { rules: asked.also.join(', '), what: pickLabel(fromTool(asked.ids[0])) })); }) : (renderProps(), null);
    if (bigNum) return edit([setWorld({ [bigNum.dataset.setting]: Number(bigNum.dataset.value) })]);
    if (!pop || !WORLD) return null;
    const tab = t.closest('#world-pop [data-sec-tab]'); if (tab) { worldTab = tab.dataset.secTab; renderWorldPop(); return null; }
    if (t.closest('#world-close')) { closePanel(); return null; }
    if (t.closest('#leave-all')) { e.preventDefault(); return everyoneLeaves(); }
    const sw = t.closest('[data-switch]'); if (sw && !sw.disabled) return worldAct(() => api('POST', `/api/versions/${sw.dataset.switch}/switch`));
    const pl = t.closest('[data-pull]'); if (pl) { openPullChooser(Number(pl.dataset.pull)); return null; }
    if (t.closest('#world-save')) { const name = document.getElementById('world-save-name'); return worldAct(() => api('POST', '/api/world-admin/save', { name: name ? name.value : '' })); }
    if (t.closest('#world-discard')) return worldAct(() => api('POST', '/api/world-admin/discard'));
    if (t.closest('#world-undo')) return worldAct(() => api('POST', '/api/edits/undo'));
    if (t.closest('#world-redo')) return worldAct(() => api('POST', '/api/edits/redo'));
    const num = t.closest('.world-num');
    if (num) return edit([setWorld({ [num.dataset.setting]: Number(num.dataset.value) })]);
    const bulk = t.closest('[data-group-all], [data-group-none]');
    if (bulk) { e.preventDefault(); return switchGroup(bulk.dataset.groupAll ?? bulk.dataset.groupNone, bulk.dataset.groupAll !== undefined); }
    const item = t.closest('[data-join]');
    if (item && !item.disabled) { const from = joinFrom; joinFrom = null; return join(item.getAttribute('data-join'), from, e); }
    return null;
  });
  document.addEventListener('keydown', (e) => { if (WORLD && e.key === 'Escape') closePanel(); });
  // The platform's pictures (GET /api/pictures), asked for once, when a chooser is first opened: null while they are on their way.
  // askLibrary is the asking itself, for the Add a thing dialog, which waits for it; wantLibrary is what there is now, for a card, drawn again when they come.
  let LIBRARY = null, libraryAsked = null, cardWaits = false;
  const askLibrary = () => (libraryAsked ??= api('GET', '/api/pictures').then((r) => (LIBRARY = r), (e) => { libraryAsked = null; throw e; }));
  function wantLibrary() {
    if (!LIBRARY && !cardWaits) {
      cardWaits = true;
      askLibrary().then(() => { cardWaits = false; fillPop(); }, (e) => { cardWaits = false; console.error(e); say(e.message, true); });
    }
    return LIBRARY;
  }
  // A picture by its address, for one individual: the portrait of their own.
  function changePortrait(form) {
    const url = form.querySelector('input[type="text"]').value.trim();
    if (!url) return null;
    if (!/^https?:\/\/\S+$/i.test(url)) throw new Error(T('portrait-bad-address'));
    return [{ op: 'picture', id: form.closest('.person').dataset.id, image: url }];
  }
  // A line of links on a card ends with a small + that states one more of them (owner, 2026-12-20: "I want to be able to add or remove facts. Maybe the
  // plus goes after the list of things and is just always there (but small - just a '+')"): the one popup that states a fact anywhere (fact-pop.js),
  // with who and what already said. The card stays open.
  function linkPlus(id, wording, pattern) {
    if (!pattern) return '';                                                  // (a line read from the other end, or of values: not here)
    return `<button type="button" class="fact-plus" data-link-plus="${esc(pattern)}" title="${esc(T('link-plus-title', { wording }))}" aria-label="${esc(T('link-plus-title', { wording }))}">+</button>`;
  }
  // What the view a card stands beside can draw (owner, 2026-12-31: "the UI (when adding or changing data on a card) needs to be able to click + and then see a
  // list of all of the different kinds of facts that specific visualizer can handle"): a + on the card's State a fact line opens the popup that picks among them
  // (terms-pick.js, the gear's too), asked with the address of the page the card is in, so the Street's card shows the Street's first. What is ticked there is
  // taken into the world as one change, and the card then has a line to state each. The + is there while a view of the world draws terms of its own.
  let VIEW_TERMS = null, viewTermsAt = null, viewTermsAsked = false;
  const pageAround = () => { try { return (window.parent !== window ? window.parent : window).location.pathname; } catch { return location.pathname; } };
  function wantViewTerms() {
    const at = `${V.boot}/${V.rowsAt}`;
    if (viewTermsAsked || viewTermsAt === at) return;
    viewTermsAsked = true;
    api('GET', `/api/world/terms?page=${encodeURIComponent(pageAround())}`).then((t) => { VIEW_TERMS = t; }, (e) => { console.error(e); VIEW_TERMS = null; })
      .finally(() => { viewTermsAt = at; viewTermsAsked = false; fillPop(); });
  }
  function viewTermsPlus() {
    wantViewTerms();
    const views = (VIEW_TERMS?.views ?? []).filter((v) => v.terms.length && (!VIEW_TERMS.here || v.id === VIEW_TERMS.here));
    if (!views.length) return '';
    const title = views.length === 1 ? T('terms-card-title', { view: views[0].label }) : T('terms-card-all');
    // (on the State a fact line, so a card is no taller for it, and never a button of the form, which states on entry)
    return `<button type="button" class="vt-open" data-view-terms title="${esc(title)}" aria-label="${esc(title)}">+</button>`;
  }
  // Terms picked in the popup, taken into the world as one change; what the world refuses is thrown, for the popup to say.
  const bringTerms = (ids) => sendOps([{ op: 'bring', terms: ids }]);
  // A change whose refusal is thrown, for what asked for it to say (`edit` says it in the header's tray).
  async function sendOps(ops) {
    const r = await api('POST', '/api/world/edit', { ops });
    if (takes(r.view)) render();
    await H.refresh();
    if (WORLD) await loadVersions();
  }
  const pickTerms = (done) => window.TermsPick.open({ words: T, page: pageAround(), bring: bringTerms, done }).catch((e) => { console.error(e); say(e.message, true); });
  // The Details of a card (owner, 2027-01-01: "We shoud be able to see both the traditional tripples, and the owl details"): what the world holds of this one, each as a subject, a predicate and
  // an object, the concluded ones marked; and under them what the OWL file says of it (GET /api/owl/ontology.ttl?of=), which is the platform's text, read here and changed in the OWL view.
  // A fold that is shut asks for nothing. The text is asked for once for each state of the world, and so is which view is the OWL's (none, in a world that does not show it).
  let TURTLE = null, turtleAsked = null;                      // { of, at, text } or { of, at, error }; what is on its way
  let OWL_VIEW = null, viewsAt = null;
  function wantTurtle(id) {
    const at = `${V.boot}/${V.rowsAt}/${H.engine()}`, key = `${id}|${at}`;
    if (turtleAsked !== key && !(TURTLE?.of === id && TURTLE.at === at)) {
      turtleAsked = key;
      const came = (said) => { if (turtleAsked !== key) return; turtleAsked = null; TURTLE = { of: id, at, ...said }; fillPop(); };
      fetch(`/api/owl/ontology.ttl?view=1&of=${encodeURIComponent(id)}`, { headers: { 'X-ERB-Backend': H.engine() } }).then(async (r) => { const text = await r.text(); if (!r.ok) throw new Error(JSON.parse(text).error); return text; })
        .then((text) => came({ text }), (e) => { console.error(e); came({ error: e.message }); });
    }
    return TURTLE?.of === id ? TURTLE : null;
  }
  function wantOwlView() {
    const at = `${V.boot}/${V.rowsAt}`;
    if (viewsAt !== at) {
      viewsAt = at;
      api('GET', '/api/views').then(({ views }) => { const v = views.find((x) => x.canShow && String(x.page).split('?')[0] === '/stop-owl.html')?.id ?? null; if (v !== OWL_VIEW) { OWL_VIEW = v; fillPop(); } }, (e) => { console.error(e); say(e.message, true); });
    }
    return OWL_VIEW;
  }
  function detailsHtml(row) {
    const id = row.id, isA = typeProperty(), lines = [];
    const line = (s, p, o, state, why, { kind = null, cls = null } = {}) => lines.push(`<tr class="${state}" title="${esc(why)}"><td>${s}</td><td>${cls ? `<button type="button" data-edit-class="${esc(cls)}">${esc(p)}</button>` : window.KindEditor ? `<button type="button" data-edit-kind="${esc(kind)}">${esc(p)}</button>` : esc(p)}</td><td>${o}${state === 'concluded' ? `<small>${esc(T('concluded-tag'))}</small>` : ''}</td></tr>`);
    const name = esc(row.label), byRules = (rules) => (rules.length ? T('concluded-by', { rule: ruleNames(rules) }) : T('concluded-tag'));
    for (const { c, state, rules } of classesOf(id)) {
      if (state === 'off') continue;
      const label = state === 'defined' ? className(c) : c.Label;
      line(name, WorldTools.isWording(isA.Label, label), `<button type="button" data-edit-class="${esc(c.ObjectClass)}">${esc(label)}</button>`, state === 'stated' ? 'stated' : 'concluded', state === 'stated' ? T('stated-tag') : state === 'defined' ? defineClass(c) : byRules(rules), { cls: c.ObjectClass });
    }
    const link = (f) => line(f.s === id ? name : toCard(f.s), f.p.Wording, f.o === id ? name : toCard(f.o), f.state, f.state === 'stated' ? T('stated-tag') : byRules(f.rules), { kind: f.p.Property });
    for (const f of F.facts) if (f.s === id) link(f);
    for (const { p, value } of valuesOf(id)) if (!isBlank(value)) line(name, p.Wording, esc(timeOfDay(p, value)), p.formula ? 'concluded' : 'stated', p.formula ? T('derived-title', { formula: p.formula }) : T('stated-tag'), { kind: p.Property });
    for (const f of F.facts) if (f.o === id && f.s !== id) link(f);
    const said = wantTurtle(id), view = wantOwlView();
    return `<div class="chip-panel"><table class="triples">${lines.join('')}</table>
      <div class="owl-head"><h5>${esc(T('card-details-turtle'))}</h5>${said?.text ? `<button type="button" data-copy-turtle title="${esc(T('card-details-copy-title'))}">${esc(T('card-details-copy'))}</button>` : ''}${view ? `<a href="/?stop=${encodeURIComponent(view)}&amp;thing=${encodeURIComponent(id)}" data-owl-view>${esc(T('card-details-edit-owl'))}</a>` : ''}</div>
      ${said?.error ? `<p class="alarm">${esc(said.error)}</p>` : `<pre class="turtle-of" tabindex="0">${said ? esc(said.text.slice(said.text.indexOf('\n\n') + 2).trimEnd()) : '…'}</pre>`}</div>`;
  }
  // The pencils of a card, and what is pressed in its Details. (A pencil on a chip is inside the chip's own button, which states or takes back: the press is the pencil's.)
  function cardPress(e) {
    const to = e.target.closest?.('#person-pop :is([data-edit-class], [data-edit-kind], [data-new-kind], [data-copy-turtle], [data-owl-view], [data-open-picture])');
    if (!to || e.target.closest('.why-icon')) return;
    e.preventDefault(); e.stopPropagation();
    const d = to.dataset, id = to.closest('.person').dataset.id;
    if (d.editClass) editClass(d.editClass, to);
    else if (d.editKind) editKind(d.editKind, null, to);
    else if (d.newKind !== undefined) editKind(null, null, to);
    else if (d.copyTurtle !== undefined) navigator.clipboard.writeText(TURTLE.text).then(() => { to.textContent = T('card-details-copied'); setTimeout(() => { to.textContent = T('card-details-copy'); }, 1500); }, (err) => { console.error(err); say(err.message, true); });
    else if (d.openPicture !== undefined) {
      const fold = `${id}|portrait`;
      if (openChips.has(fold)) openChips.delete(fold); else { openChips.add(fold); openMore.add(id); }
      fillPop();
      if (openChips.has(fold)) document.querySelector(`#person-pop [data-chip="${CSS.escape(fold)}"]`)?.scrollIntoView({ block: 'nearest' });
    } else {
      // (the page of a view this card is somewhere inside goes there, as its line of views would; a card with no such page around it goes itself)
      let w = window; while (w !== w.parent && !w.document.getElementById('stop-editor')) w = w.parent;
      (w.document.getElementById('stop-editor') ? w : window).location.assign(to.href);
    }
  }
  document.addEventListener('click', cardPress, true);
  document.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('#person-pop .chip .pen')) cardPress(e); }, true);
  // A press on the name on a card shows that one in the graph (until 2027-01-01 the picture did; the picture opens the pictures now).
  document.addEventListener('click', (e) => { const who = e.target.matches?.('.person input.name') ? e.target.closest('.person').dataset.id : null; if (who && selected !== who) select(who, 'card'); });
  // One individual's card: the name, what they are, each fact about them with its x, the values they say, and a form to state one more.
  function card(row) {
    const id = row.id, isA = typeProperty(), lineOf = new Map();                                          // (the kind of fact each line is of, by its words)
    const pen = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.2 12.8l.7-3 6.5-6.5 2.3 2.3-6.5 6.5z"/></svg>';
    // (the way from a chip or a line to the editor of its class or its kind of fact: it lies over the end of it, and takes no room)
    const classPen = (c, name) => `<span class="pen" role="button" tabindex="0" data-edit-class="${esc(c)}" title="${esc(T('class-edit-pencil', { name }))}" aria-label="${esc(T('class-edit-pencil', { name }))}">${pen}</span>`;
    const kindPen = (property, name) => (window.KindEditor && property ? `<button type="button" class="pen" data-edit-kind="${esc(property)}" title="${esc(T('kind-edit-pencil', { name }))}" aria-label="${esc(T('kind-edit-pencil', { name }))}">${pen}</button>` : '');
    const classChip = ({ c, state, at, rules }) => (state === 'defined'
      ? `<span class="chip defined" title="${esc(defineClass(c))}" data-defined="${esc(c.ObjectClass)}">${dag(at, at.holds, esc(className(c)))}<small>${esc(T('defined-tag'))}</small>${whyIcon(at, at.holds)}${classPen(c.ObjectClass, className(c))}</span>`
      : `<button type="button" class="chip ${state}" data-class="${esc(c.ObjectClass)}" data-on="${state === 'stated' ? '0' : '1'}" title="${esc(state === 'concluded' && rules.length ? T('concluded-by', { rule: ruleNames(rules) }) : T(`class-${state}`))}"${state === 'concluded' ? ruleAttr(rules) : ''}>${state === 'concluded' ? dag(at, at.concluded, esc(c.Label)) : esc(c.Label)}` +
      (state === 'off' ? '' : `<small>${esc(T(state === 'stated' ? 'stated-tag' : 'concluded-tag'))}</small>`) + (state === 'concluded' ? whyIcon(at, at.concluded) : state === 'stated' ? whyIcon(at, at.holds) : '') + (state === 'off' ? '' : classPen(c.ObjectClass, c.Label)) + '</button>');
    // (in a card beside a picture the classes it is not of are folded behind one small chip, the way to state one: owner, 2026-12-23, of a turn's card in the Max
    // film, "way too big": every class of the world was listed on every card)
    const all = classesOf(id), notOf = all.filter((x) => x.state === 'off'), moreKey = `${id}|classes`;
    const classes = CARD && notOf.length ? `${all.filter((x) => x.state !== 'off').map(classChip).join('')}<details class="classes-more" data-more="${esc(moreKey)}"${openMore.has(moreKey) ? ' open' : ''}><summary class="chip off">${esc(T('classes-more', { n: notOf.length }))}</summary>${notOf.map(classChip).join('')}</details>`
      : all.map(classChip).join('');

    // The facts about this individual, grouped by the story each kind of fact belongs to (the rulebook's pick groups: Family, Friends and
    // siblings, School...). Every card keeps the same order: the groups, and in each the kinds of fact, as the rulebook lists them.
    const groups = new Map();
    const lineIn = (property, wording) => {
      const g = groupLabel(V.properties.find((p) => p.PropertyId === property)?.PickGroup ?? null);
      lineOf.set(wording, property);
      if (!groups.has(g)) groups.set(g, new Map());
      if (!groups.get(g).has(wording)) groups.get(g).set(wording, []);
      return groups.get(g).get(wording);
    };
    for (const p of linkKinds()) lineIn(p.Property, p.Wording);
    const linkPattern = new Map(linkKinds().map((p) => [p.Wording, p.FactPatternId]));     // (a line of links says one more with its +)
    for (const f of F.facts) {
      if (f.s !== id) continue;
      const bad = f.bad ? ' bad' : '';
      lineIn(f.p.Property, f.p.Wording).push(f.state === 'stated'
        ? `<span class="chip stated${bad}" title="${esc(T('stated-tag'))}">${avatar(person(f.o), 'mini')}${toCard(f.o)}<button type="button" class="x" data-unstate="${esc(f.id)}" aria-label="${esc(T('remove'))}">×</button></span>`
        : `<span class="chip concluded${bad}" title="${esc(T('concluded-by', { rule: ruleNames(f.rules) }))}" data-light="fact:${esc(f.id)}"${ruleAttr(f.rules)}>${avatar(person(f.o), 'mini')}${dag(f.at, f.at.concluded, toCard(f.o))}<small>${esc(T('concluded-tag'))}</small>${whyIcon(f.at, f.at.concluded)}</span>`);
    }
    // A fact read from its object's side (the property's own wording for that): the school lists who attends it, a grandchild
    // its grandparents, so a card says everything that names it.
    for (const f of F.facts) {
      if (f.o !== id || isBlank(f.p.InverseWording)) continue;
      const bad = f.bad ? ' bad' : '';
      lineIn(f.p.Property, f.p.InverseWording).push(f.state === 'stated'
        ? `<span class="chip stated${bad}" title="${esc(T('stated-tag'))}">${avatar(person(f.s), 'mini')}${toCard(f.s)}</span>`
        : `<span class="chip concluded${bad}" title="${esc(T('concluded-by', { rule: ruleNames(f.rules) }))}" data-light="fact:${esc(f.id)}"${ruleAttr(f.rules)}>${avatar(person(f.s), 'mini')}${dag(f.at, f.at.concluded, toCard(f.s))}<small>${esc(T('concluded-tag'))}</small></span>`);
    }
    // What they say of themselves: a box for each kind of value the world has, holding the current one. Typed in, it is stated; emptied, taken back.
    const theirs = new Set(V.isA.filter((m) => String(m.individual) === id).map((m) => m.class));
    const fits = (property) => { const d = V.properties.find((x) => x.PropertyId === property)?.DomainClass; return !isBlank(d) && theirs.has(d); };
    // A kind of fact with no value here whose domain is none of their classes is not a line of its own: it waits behind ONE row (a card in a big world lists dozens of them).
    const far = new Map();
    const workings = new Set(kind('value').filter((p) => p.working).map((p) => p.Wording));   // (helper values the world's arithmetic reads: Properties.IsAWorking, folded behind the same row)
    // (a yes/no the world works out as no is folded there too: in an open world a fact is true or not known, and a card that listed every "no" was "way too big",
    // owner 2026-12-23 of a turn's card in the Max film; the yes ones stay)
    const noes = new Set();
    for (const { p, value, at } of valuesOf(id)) {
      const label = esc(`${row.label} ${p.Wording}`);
      // A value worked out by a formula is the world's to compute: shown as computed (its formula on hover, the explainer's mark), never a box to type in.
      if (p.formula) {
        if (p.boolean && String(value) === 'false') noes.add(p.Wording);
        if (!isBlank(value)) lineIn(p.Property, p.Wording).push(`<span class="chip concluded derived" data-derived="${esc(p.Property)}" title="${esc(T('derived-title', { formula: p.formula }))}">${dag(at, at?.field, p.number && CD.countsDown(p.formula) && /^\d+$/.test(String(value)) ? (() => { const { from, n } = counted(`${id}|${p.Property}`, value); return `<span class="count-down" data-key="${esc(`${id}|${p.Property}`)}" data-left="${from}" data-seconds="${n}">${CD.clockText(n)}</span>`; })() : esc(p.boolean ? T(String(value) === 'true' ? 'derived-yes' : 'derived-no') : timeOfDay(p, value)))}<small>${esc(T('derived-tag'))}</small>${whyIcon(at, at?.field)}</span>`);
        continue;
      }
      // A yes/no value is a tick box: ticked it is stated true, cleared it is taken back.
      if (isBlank(value) && !fits(p.Property)) far.set(p.Wording, (far.get(p.Wording) ?? 0) + 1);
      if (p.boolean) { const on = String(value) === 'true'; lineIn(p.Property, p.Wording).push(`<input type="checkbox" data-value="${esc(p.Property)}" data-was="${on ? 'true' : ''}"${on ? ' checked' : ''} aria-label="${label}">`); }
      else lineIn(p.Property, p.Wording).push(`<input type="${p.number ? 'number' : 'text'}" data-value="${esc(p.Property)}" data-was="${esc(value ?? '')}" value="${esc(value ?? '')}" aria-label="${label}">` +
        // (a stated moment is typed as the world reads it, and said under the box as a person reads it, a 12-hour time; before those words a calendar opens
        // the browser's date and time chooser, whose choice is written in the box and stated when it is left. Under the box, not beside it: the box keeps
        // the width a whole date and time needs, card-values-readable.test.mjs)
        (p.instant ? `<span class="moment-line"><span class="moment-pick-wrap"><button type="button" class="moment-pick" data-pick-for="${esc(p.Property)}" title="${esc(T('card-pick-moment'))}" aria-label="${esc(T('card-pick-moment'))}"><svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.2" y="3.2" width="11.6" height="10.6" rx="1.6"/><path d="M2.2 6.6h11.6M5.4 1.8v2.8M10.6 1.8v2.8"/></svg></button>` +
          `<input type="datetime-local" step="1" class="moment-picker" data-moment-for="${esc(p.Property)}" tabindex="-1" aria-hidden="true"></span>` +
          (Number.isFinite(TW.instantMs(value)) ? `<small class="as-time" data-as-time="${esc(p.Property)}">${esc(TW.clockTime(value, { seconds: false }))}<span class="in-minutes" data-at="${TW.instantMs(value)}">${inMinutes(TW.instantMs(value))}</span></small>` : '') + '</span>' : ''));
    }
    // A kind of link nobody has stated of them yet is a line too, with just its +, when a reader may state it and its domain fits what they are (no
    // domain, or one of their classes, stated or concluded): "is parked in" on a car that is parked nowhere (owner, 2026-12-20: "You can see that
    // linda's car is not parked anywhere. And yet..."). What fits is read from the world's own rows (Properties.DomainClass, its isA).
    const open = new Set(linkKinds().filter((k) => { const p = V.properties.find((x) => x.PropertyId === k.Property);
      return p?.IsUserAddable === true && (isBlank(p.DomainClass) || theirs.has(p.DomainClass)); }).map((k) => k.Wording));
    const addable = new Set(linkKinds().filter((k) => { const p = V.properties.find((x) => x.PropertyId === k.Property); return p?.IsUserAddable === true && !(!isBlank(p.DomainClass) && theirs.has(p.DomainClass)); }).map((k) => k.Wording));
    const isFar = (said, chips) => workings.has(said) || noes.has(said) || (chips.length === (far.get(said) ?? 0) && (chips.length > 0 || addable.has(said)));
    const lineHtml = ([said, chips]) => `<li><span class="wording">${esc(said)}</span>${chips.join('')}${linkPlus(id, said, linkPattern.get(said))}${kindPen(lineOf.get(said), said)}</li>`;
    const section = (name, lines) => `<section class="group"><h4>${esc(name)}</h4><ul class="facts">${lines.map(lineHtml).join('')}</ul></section>`;
    const listed = [...groups].map(([name, lines]) => [name, [...lines].filter(([said, chips]) => chips.length || open.has(said) || addable.has(said))]).filter(([, lines]) => lines.length);
    const facts = listed.map(([name, lines]) => [name, lines.filter(([said, chips]) => !isFar(said, chips))]).filter(([, lines]) => lines.length).map(([name, lines]) => section(name, lines)).join('');
    const farGroups = listed.map(([name, lines]) => [name, lines.filter(([said, chips]) => isFar(said, chips))]).filter(([, lines]) => lines.length);
    const farKey = `${id}|kinds`;
    const farFacts = farGroups.length ? `<details class="kinds-more" data-more="${esc(farKey)}"${openMore.has(farKey) ? ' open' : ''}><summary>${esc(T('another-kind-of-fact'))}</summary>${farGroups.map(([name, lines]) => section(name, lines)).join('')}</details>` : '';

    const clashes = clashesOf(id).map((c) => `<p class="alarm">${esc(T('contradiction', { sentence: c.sentence }))}</p>`).join('');
    // ("is a" stands first; the one picked to begin with is the first other kind of fact, when the world has one)
    const others = [...linkKinds(), ...kind('value').filter((p) => isDefined(p.Property) && !p.formula)];
    const choices = [isKind(), ...others].map((p) => `<option value="${esc(p.FactPatternId)}"${p === others[0] ? ' selected' : ''}>${esc(p.Wording)}</option>`).join('');
    const firstIs = !others.length, whom = esc(T('add-fact-placeholder'));
    return `<article class="person card${id === selected ? ' sel' : ''}${clashes ? ' clash' : ''}" data-id="${esc(id)}" data-light="who:${esc(id)}">
      <div class="person-top">
        <button type="button" class="face" data-open-picture aria-expanded="${openChips.has(`${id}|portrait`)}" title="${esc(T('portrait-title'))}" aria-label="${esc(T('portrait-title'))}">${avatar(row)}</button>
        <div class="who">
          <input type="text" class="name" data-name value="${esc(row.label)}" title="${esc(T('show-in-graph', { name: row.label }))}" aria-label="${esc(T('name-label'))}">
          ${isDefined(isA.PropertyId) ? `<div class="classes"><span class="wording">${esc(isA.Label)}</span>${classes || `<button type="button" class="chip off" data-say-is title="${esc(T('add-fact-class'))}" aria-label="${esc(T('add-fact-class'))}">+</button>`}</div>` : ''}
        </div>
      </div>
      ${clashes}
      ${facts}${farFacts}
      <details class="person-more" data-more="${esc(id)}"${openMore.has(id) ? ' open' : ''}>
        <summary>${esc(T('add-fact-title'))}${viewTermsPlus()}</summary>
        <form class="composer" data-add>
          <select aria-label="${esc(T('add-fact-what'))}">${choices}</select>
          <input type="text" list="${firstIs ? 'class-names' : 'names'}" enterkeyhint="done" placeholder="${firstIs ? esc(T('add-fact-class')) : whom}" aria-label="${whom}" title="${esc(T('add-fact-button'))}">
        </form>
        <datalist id="names">${nameOptions([id])}</datalist>
        <datalist id="class-names">${kind('class').map((c) => `<option value="${esc(c.Label)}">`).join('')}</datalist>
        <div class="chips">
          <details class="chip-pop" data-chip="${esc(id)}|portrait"${openChips.has(`${id}|portrait`) ? ' open' : ''}>
            <summary title="${esc(T('portrait-title'))}">${row.image ? `<img src="${esc(row.image)}" alt="">` : '<span class="chip-blank"></span>'}<span>${esc(T('portrait-title'))}</span></summary>
            <div class="chip-panel">
              ${window.PicturePick.html({ key: id, words: T, library: openChips.has(`${id}|portrait`) ? wantLibrary() : undefined, view: V, worn: row.portrait })}
              <form class="composer" data-portrait>
                <input type="text" placeholder="${esc(T('portrait-address'))}" aria-label="${esc(T('portrait-address'))}">
                <button type="submit" class="go" title="${esc(T('portrait-button'))}" aria-label="${esc(T('portrait-button'))}"><svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M3 8.5l3.2 3.2L13 4.8"/></svg></button>
              </form>
            </div>
          </details>
          <details class="chip-pop" data-chip="${esc(id)}|property"${openChips.has(`${id}|property`) ? ' open' : ''}>
            <summary title="${esc(T('add-property-title'))}"><span class="plus">+</span><span>${esc(T('add-property-title'))}</span></summary>
            <form class="chip-panel composer" data-add-property>
              <input type="text" placeholder="${esc(T('add-property-name'))}" aria-label="${esc(T('add-property-title'))}">
              <span class="seg" role="radiogroup" aria-label="${esc(T('add-property-title'))}">
                ${[['string', 'add-property-text'], ['integer', 'add-property-number'], ['boolean', 'add-property-yesno'], ['link', 'add-property-person'], ['formula', 'add-property-formula']].map(([v, k], i) => `<label><input type="radio" name="ptype-${esc(id)}" value="${v}"${i ? '' : ' checked'}><span>${esc(T(k))}</span></label>`).join('')}
              </span>
              <span class="formula-row">
                <input type="text" data-formula placeholder="${esc(T('add-property-formula-box'))}" aria-label="${esc(T('add-property-formula'))}" spellcheck="false">
                <label>${esc(T('add-property-gives'))} <select data-gives aria-label="${esc(T('add-property-gives'))}">${[['number', 'add-property-number'], ['boolean', 'add-property-yesno'], ['text', 'add-property-text'], ['datetime', 'add-property-when']].map(([v, k]) => `<option value="${v}">${esc(T(k))}</option>`).join('')}</select></label>
              </span>
              <button type="submit" class="go" title="${esc(T('add-property-button'))}" aria-label="${esc(T('add-property-button'))}"><svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M3 8.5l3.2 3.2L13 4.8"/></svg></button>
            </form>
          </details>
          ${window.KindEditor ? `<button type="button" class="kind-new" data-new-kind title="${esc(T('kind-edit-new'))}">${esc(T('kind-edit-bar'))}</button>` : ''}
          <details class="chip-pop card-details" data-chip="${esc(id)}|details"${openChips.has(`${id}|details`) ? ' open' : ''}>
            <summary><span class="plus">≡</span><span>${esc(T('card-details'))}</span></summary>
            ${openChips.has(`${id}|details`) ? detailsHtml(row) : ''}
          </details>
          <button type="button" class="small danger leave" data-remove-person>${esc(T('remove-person'))}</button>
        </div>
      </details>
    </article>`;
  }

  // The names a field that takes an individual offers: everybody in the world, and the portraits nobody wears yet (a name that is one of
  // theirs is that individual, wearing the portrait: the stored rulebook's own rule for a name somebody types).
  const nameOptions = (skip = []) => [...things().filter((r) => !skip.includes(r.id)).map((r) => r.label), ...joinable().map((w) => w.label)].map((n) => `<option value="${esc(n)}">`).join('');
  // The change that states one link of a kind between two individuals.
  function stateLink(pattern, subject, object, ops) {
    if (object === subject) throw new Error(T('same-person'));
    ops.push(stateOp(subject, pattern.Property, object));
  }
  // The change that states one fact of a kind about a subject, from what a reader typed: a value, or a name (somebody in the world, or
  // a newcomer the stored rulebook makes for the name).
  function stating(pattern, subject, text, ops) {
    if (pattern.Kind === 'value') ops.push({ op: 'state', subject, property: pattern.Property, value: text });
    else if (pattern.Kind === 'is') ops.push(isOp(subject, text));
    else ops.push({ op: 'state', subject, property: pattern.Property, objectNamed: text });
  }

  function render() {
    F = readFacts();
    for (const el of document.querySelectorAll('[data-text]')) el.textContent = T(el.dataset.text);
    for (const el of document.querySelectorAll('[data-label]')) el.setAttribute('aria-label', T(el.dataset.label));
    H.title(T('title'));
    H.timing(V.ms);
    renderWorld();
    drawGraph();
    fillPop();
    explain().catch((e) => { console.error(e); say(e.message, true); });
  }

  // The explainer opens every value marked data-er-dag: the rule behind it and the values it came from, computed from the rows of the
  // world's tables as they are now (GET /api/tables/rows) with the tables' own generated TypeScript.
  let explainerReady = false;
  let handed = null;                  // the rows (and their instant) last handed to the explainer, as text; null when this explainer has none
  // The highest window of this site above this page (a window of another site above it cannot be read: that is where this site's page ends).
  const pageWindow = () => { let w = window; for (;;) { let up = null; try { up = w.parent !== w && w.parent.document ? w.parent : null; } catch { up = null; } if (!up) return w; w = up; } };
  async function explain() {
    const X = window.EffortlessExplainer;
    if (!X) return;                                 // the page was opened without the explainer's script: the marks stay, unopened
    // (a table link in the explainer's card opens its window: its own routing, left alone, leaves THIS page, and the profile with it)
    // The explainer is the one of the world as it is: a kind of fact added since the page loaded (or since the build) has other tables, and
    // the server then serves another explainer, named by its stamp. It is taken in place before a mark opens and before it is handed the
    // world's rows, so what a card says was computed by this world's own rules (owner, 2026-12-19: a card said every value behind "Person,
    // concluded" was blank). A making that failed is said.
    const served = (await api('GET', '/world-tables/explainer/rulebook-explainer-dag/stamp.json')).stamp;
    if (served !== window.__EFFORTLESS_EXPLAINER__?.stamp) { handed = null; await X.refresh(); }
    if (served !== window.__EFFORTLESS_EXPLAINER__?.stamp) return;        // (not this world's yet: asked again at the next look)
    // (its cards are drawn over the whole page this one is shown in: a profile is a frame inside a visualizer, itself a frame of the stop's page,
    // and drawn inside the profile a card was 360 wide, its rule and its witnessed values never on screen together; owner, 2026-12-23: "the popup
    // for the explainer needs to be a floating window that can be moved and resized")
    if (!explainerReady) { window.RulebookAdmin.wireMarks(document, () => X.init({ mode: 'modal', corner: 'bottom-right', cardWindow: pageWindow, routing: { navigateTable: (table) => X.openModal(table || null) } })); explainerReady = true; }
    else window.RulebookAdmin.wireMarks(document, () => X.enhanceCells(document));
    // (with the instant the engine computed them at: the witness's NOW() is the world's look, never this browser's clock)
    // Handed only when they are not the rows handed last: setRows throws away what the witness worked out and draws an open card again with its
    // opened lines shut, and a line opened after that showed nothing under it (2026-12-24: "is voted for by as subject count" on June's card,
    // empty where it lists the ballot; this page looks every few seconds with nothing changed). testing/app/witness-survives-a-look.test.mjs
    const { rows, at } = await api('GET', '/api/tables/rows');
    const these = JSON.stringify([rows, at]);
    if (these === handed) return;
    handed = these;
    X.setRows(rows, { now: at });
  }

  // ---- what a reader does
  document.addEventListener('change', (e) => {
    const el = e.target;
    // Ticking a pick of the World panel (a link, a rule or a class) switches on what it needs, in the same change.
    if (WORLD && (el.dataset.define || el.dataset.rule || el.dataset.world) && el.closest('[data-pick]')) return togglePick(el.closest('[data-pick]').dataset.pick, el.checked);
    if (el.dataset.rule) return edit([{ op: 'rule', rule: el.dataset.rule, on: el.checked }]);
    if (el.dataset.world) return edit([setWorld({ [el.dataset.world]: el.checked })]);
    if (el.dataset.setting) return edit([setWorld({ [el.dataset.setting]: Number(el.value) })]);
    const personCard = el.closest('.person');
    if (personCard && el.dataset.name !== undefined) return el.value.trim() ? edit([{ op: 'rename', id: personCard.dataset.id, label: el.value.trim() }]) : load();
    if (personCard && el.dataset.value) return stateValue(el);
    return null;
  });
  // A value typed on a card is stated when the reader says so: Enter, or leaving the field. It is NOT stated because the card drew itself again under them.
  // In a world whose clock runs an open card is drawn again at every look, the field being typed in is taken out of the page as that happens, and the browser
  // sends that field's change as it goes: half a time ("17:4:00") was stated and refused, and the whole of it stated the moment its last key was typed, with no
  // Enter (2026-12-26). While the card is drawn again (drawingPop, fillPop) nothing is stated; what was typed is put back in the new field with its caret. The
  // browser does not count that new field as changed, so Enter and leaving the field are heard here too. card-field-is-stated-on-enter.test.mjs
  let drawingPop = false;
  function stateValue(el) {
    const personCard = el.closest('.person');
    if (drawingPop || !personCard || !el.dataset.value) return null;
    const text = el.type === 'checkbox' ? (el.checked ? 'true' : '') : el.value.trim(), was = el.dataset.was;
    if (text === was) return null;
    el.dataset.was = text;      // (stated once: the browser's own change may follow the key or the leaving that stated it)
    return edit(text === '' ? [{ op: 'unstate', subject: personCard.dataset.id, property: el.dataset.value, value: was }] : [{ op: 'state', subject: personCard.dataset.id, property: el.dataset.value, value: text }]);
  }
  const typedValue = (el) => (el.matches?.('.person input[data-value]:not([type="checkbox"])') ? el : null);
  document.addEventListener('keydown', (e) => { const el = e.key === 'Enter' && !e.isComposing ? typedValue(e.target) : null; if (el) { e.preventDefault(); stateValue(el); } });
  document.addEventListener('focusout', (e) => { const el = typedValue(e.target); if (el) stateValue(el); });
  // A moment's calendar (owner, 2026-12-27: "That date time entry clearly knows it's a date - but has no date helper capabilities"): it opens the browser's
  // date and time chooser at the box's time (the world's, UTC); what is chosen is written in the box at once, in the shape the box held (time-words.js
  // fromPicker), and stated as the box's value is, once, when the chooser is left or Enter is pressed in it. While it is open the card is not drawn again
  // (fillPop waits, as for a list), so the chooser stays open while the world's clock runs. card-moment-picker.test.mjs
  const momentBox = (picker) => picker.closest('.moment-line')?.previousElementSibling;
  // A pointer's press lands on the chooser itself, lying over the button (sdlaf.css), and the browser opens it: here it is only put at the box's time. The
  // button is what the keyboard reaches, and asks for the chooser. card-moment-picker.test.mjs
  const atBoxTime = (picker) => { const box = momentBox(picker); picker.value = TW.pickerValue(Number.isFinite(TW.instantMs(box?.value)) ? box.value : V.clock?.now); };
  document.addEventListener('pointerdown', (e) => { if (e.target.matches?.('input[data-moment-for]')) atBoxTime(e.target); }, true);
  document.addEventListener('click', (e) => {
    const b = e.target.closest?.('button.moment-pick');
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    const picker = b.parentElement.querySelector('input[data-moment-for]');
    atBoxTime(picker);
    picker.focus();
    try { picker.showPicker(); } catch { /* a browser that will not open it from here: the chooser has the caret, and its keys choose */ }
  }, true);
  const choseMoment = (picker) => { const box = momentBox(picker), v = box && TW.fromPicker(picker.value, box.value || box.dataset.was); if (v) box.value = v; };
  for (const type of ['input', 'change']) document.addEventListener(type, (e) => { if (e.target.matches?.('input[data-moment-for]')) choseMoment(e.target); });
  // (heard as the chooser's blur begins, before the card that waited for it is drawn again and takes the chooser out of the page)
  document.addEventListener('blur', (e) => { if (e.target.matches?.('input[data-moment-for]')) { const box = momentBox(e.target); if (box) stateValue(box); } }, true);
  document.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.matches?.('input[data-moment-for]')) { e.preventDefault(); const box = momentBox(e.target); if (box) stateValue(box); } });
  document.addEventListener('submit', (e) => {
    if (e.target.method === 'dialog') return;
    e.preventDefault();
    try {
      const ops = [];
      if (e.target.dataset.add !== undefined) return stateFromCard(e.target);
      else if (e.target.dataset.addProperty !== undefined) {
        addProperty(e.target);
        return;
      } else if (e.target.dataset.portrait !== undefined) {
        ops.push(...(changePortrait(e.target) ?? []));
      }
      // What was typed has been said: the field is empty again (the card keeps what is typed in it while the world is looked at again).
      if (ops.length) for (const el of e.target.querySelectorAll('input[type="text"]')) el.value = '';
      if (ops.length) edit(ops);
    } catch (err) { say(err.message, true); }
  });
  // A card's State a fact has no button (owner, 2026-12-20: "Remove the checkmark when adding a fact. As soon as they have entered the object or value, it
  // should add that fact and close that window"): a name picked from the list, Enter, or leaving the box with something typed in it states the fact, and
  // once it is stated the card closes (a card drawn in a list, not in its own window, folds its form instead).
  async function stateFromCard(form) {
    const select = form.querySelector('select'), input = form.querySelector('input[type="text"]');
    const text = input.value.trim();
    if (!text || form.dataset.stating) return;
    const ops = [], person = form.closest('.person');
    try { stating(patternById(select.value), person.dataset.id, text, ops); } catch (err) { say(err.message, true); return; }
    if (!ops.length) return;
    form.dataset.stating = '1';
    input.value = '';
    const pop = document.getElementById('person-pop'), inPop = !!pop?.open && pop.contains(person), id = person.dataset.id;     // (the card is drawn again by the edit)
    const done = await edit(ops);
    delete form.dataset.stating;
    if (!done) return;
    if (inPop) { if (pop.open) pop.close(); return; }
    openMore.delete(id);
    const more = document.querySelector(`.person[data-id="${CSS.escape(id)}"] details.person-more`);
    if (more) more.open = false;
  }
  document.addEventListener('change', (e) => { if (e.target.matches?.('form[data-add] select')) offerFor(e.target.form); });
  document.addEventListener('change', (e) => { const form = e.target.closest?.('form[data-add]'); if (form && !drawingPop && e.target.matches('input[type="text"]')) stateFromCard(form); });
  // (a name picked from the list of names is entered at once: the browser says so as an input that replaces the text)
  document.addEventListener('input', (e) => {
    const form = e.target.closest?.('form[data-add]');
    if (form && e.target.matches('input[type="text"]') && (e.inputType === 'insertReplacementText' || e.inputType === undefined)) stateFromCard(form);
  });
  // A name on a card (a link's other end) opens that one's card in the card's place, as a click on a person's does.
  document.addEventListener('click', (e) => {
    const to = e.target.closest?.('[data-to-card]');
    if (!to || !document.getElementById('person-pop')?.contains(to)) return;
    e.preventDefault(); e.stopPropagation();
    if (!person(to.dataset.toCard)) return;
    popped = to.dataset.toCard; openMore.add(popped); fillPop();
  }, true);
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('button');
    if (!b || b.closest('#app-header')) return;   // the header's own controls are the header's
    if (e.target.closest('.why-icon')) return;    // the explainer's icon on a chip is the explainer's: it never states or takes back the chip
    const d = b.dataset, personCard = b.closest('.person');
    // What somebody is: stated with a click on the class, taken back with a click on it stated.
    if (personCard && d.class && d.on !== undefined) return edit([{ op: d.on === '1' ? 'state' : 'unstate', subject: personCard.dataset.id, property: typeProperty().PropertyId, object: d.class }]);
    if (d.unstate) { const f = F.facts.find((x) => x.id === d.unstate && x.state === 'stated'); return f ? edit([unstateOp(f.s, f.p.Property, f.o)]) : null; }
    if (d.unstateSaid) { const op = saidOps.get(d.unstateSaid); return op ? edit([op]) : null; }
    // (the + on the State a fact line: the popup of what the card's view can draw; the line itself is not folded by the press. What is taken in opens the card's
    // fold of other kinds of fact, where its line to state stands)
    if (personCard && d.viewTerms !== undefined) { e.preventDefault(); const who = personCard.dataset.id; pickTerms(() => { openMore.add(`${who}|kinds`); fillPop(); }); return null; }
    if (personCard && d.sayIs !== undefined) return sayFact(personCard.dataset.id, typeProperty().PropertyId);
    if (personCard && d.linkPlus) { window.FactPop.open({ anchor: b, view: V, words: T, edit, subject: personCard.dataset.id, property: patternById(d.linkPlus).Property }); return null; }
    if (d.statedPlus !== undefined) { window.FactPop.open({ anchor: b, view: V, words: T, edit, subject: selected && person(selected) ? selected : null }); return null; }
    if (personCard && d.portraitPick !== undefined) return edit([{ op: 'portrait', id: personCard.dataset.id, portrait: d.portraitPick || null }]);
    if (personCard && d.picturePick) return edit([{ op: 'portrait', id: personCard.dataset.id, picture: d.picturePick }]);      // (one of the library: picture-pick.js)
    if (d.removePerson !== undefined) return edit([{ op: 'leave', id: personCard.dataset.id }]);
    return null;
  });

  // ---- the graph under the pointer: tap somebody to pick them, drag to move them (as on her page)
  function svgPoint(e) {
    const m = svg.getScreenCTM();
    return m ? [(e.clientX - m.e) / m.a, (e.clientY - m.f) / m.d] : [0, 0];
  }
  // Beside a stop: the link about to be stated, an arrow from the edge of the one it starts at to the pointer; at
  // the edge of somebody else it ends on their edge, and they are the one it would name.
  // (a ring drawn onto a class says they are one: the class a circle of the graph is, when somebody can be stated to be one; one the world works out is not)
  const statedClass = (node) => { const id = node.slice('class:'.length); return G.classes.has(node) && kind('class').some((c) => c.ObjectClass === id) ? id : null; };
  function rubber(to) {
    let line = svg.querySelector('#rubber');
    for (const g of svg.querySelectorAll('.node.target')) g.classList.remove('target');
    if (!to) { if (line) line.remove(); return null; }
    if (!line) { line = document.createElementNS('http://www.w3.org/2000/svg', 'line'); line.id = 'rubber'; line.setAttribute('marker-end', 'url(#arrow-rubber)'); svg.appendChild(line); }
    const onto = Object.keys(G.pos).find((other) => other !== drag.id && (!G.classes.has(other) || statedClass(other)) && Math.hypot(G.pos[other][0] - to[0], G.pos[other][1] - to[1]) <= G.radius[other] + 10);
    const end = onto ? edgePoint(G.pos[onto], G.radius[onto] + 3, G.pos[drag.id]) : to;
    const start = edgePoint(G.pos[drag.id], G.radius[drag.id], end);
    for (const [k, v] of Object.entries({ x1: start[0], y1: start[1], x2: end[0], y2: end[1] })) line.setAttribute(k, v);
    if (onto) svg.querySelector(`[data-node="${CSS.escape(onto)}"]`)?.classList.add('target');
    return onto;
  }
  // The pencil pointed at: after a moment, that individual's card opens beside them.
  let hover = null;
  svg.addEventListener('pointerover', (e) => {
    const pencil = e.target.closest('[data-edit-person]');
    if (!pencil || drag) return;
    const id = pencil.getAttribute('data-edit-person'), at = pencil.getBoundingClientRect();
    clearTimeout(hover);
    hover = setTimeout(() => popPerson(id, at), 220);
  });
  svg.addEventListener('pointerout', (e) => { if (e.target.closest('[data-edit-person]')) clearTimeout(hover); });
  svg.addEventListener('pointerdown', (e) => {
    const pencil = e.target.closest('[data-edit-person]');
    if (pencil) { e.preventDefault(); clearTimeout(hover); return popPerson(pencil.getAttribute('data-edit-person'), pencil.getBoundingClientRect()); }
    const g = e.target.closest('[data-node]');
    if (!g) {
      // Beside a stop, a box drawn on the canvas gathers whoever it holds; a click on it lets go.
      if (GRAPH && e.pointerType !== 'touch' && !e.target.closest('[data-edge]')) {
        const at = svgPoint(e);
        box = { x0: at[0], y0: at[1], sx: e.clientX, sy: e.clientY, el: null };
        try { svg.setPointerCapture(e.pointerId); } catch (err) { /* capture is optional */ }
        e.preventDefault();
      } else if (selected) select(null, 'graph');
      return;
    }
    const id = g.getAttribute('data-node'), pt = svgPoint(e);
    const ring = !!e.target.closest('[data-link-from]');
    // Shift, Ctrl or Command with a click on somebody adds them to the group, or lets them go.
    if (GRAPH && !ring && (e.shiftKey || e.ctrlKey || e.metaKey) && !G.classes.has(id)) {
      group.has(id) ? group.delete(id) : group.add(id);
      e.preventDefault();
      return drawGraph();
    }
    // From the ring a link is drawn; from the middle the person is moved (or, with no drag, picked); somebody in the group takes the group with them.
    const mates = GRAPH && !ring && group.has(id) ? [...group].filter((m) => m !== id && G.pos[m]).map((m) => [m, G.pos[m][0], G.pos[m][1]]) : [];
    drag = { id, link: ring, dx: G.pos[id][0] - pt[0], dy: G.pos[id][1] - pt[1], ox: G.pos[id][0], oy: G.pos[id][1], mates, sx: e.clientX, sy: e.clientY, moved: false };
    try { svg.setPointerCapture(e.pointerId); } catch (err) { /* capture is optional */ }
    e.preventDefault();
  });
  let box = null;                                   // the box being drawn on the canvas: where it began, and its outline
  svg.addEventListener('pointermove', (e) => {
    if (box) {
      if (!box.el && Math.abs(e.clientX - box.sx) + Math.abs(e.clientY - box.sy) < 5) return;
      const at = svgPoint(e);
      if (!box.el) { box.el = document.createElementNS('http://www.w3.org/2000/svg', 'rect'); box.el.setAttribute('class', 'marquee'); svg.appendChild(box.el); }
      for (const [k, v] of Object.entries({ x: Math.min(box.x0, at[0]), y: Math.min(box.y0, at[1]), width: Math.abs(at[0] - box.x0), height: Math.abs(at[1] - box.y0) })) box.el.setAttribute(k, v);
      return;
    }
    if (!drag) return;
    if (!drag.moved && Math.abs(e.clientX - drag.sx) + Math.abs(e.clientY - drag.sy) < 5) return;
    drag.moved = true;
    const pt = svgPoint(e);
    if (drag.link) { rubber(pt); return; }
    moved[drag.id] = [Math.round(pt[0] + drag.dx), Math.round(pt[1] + drag.dy)];
    for (const [m, x, y] of drag.mates) moved[m] = [Math.round(x + moved[drag.id][0] - drag.ox), Math.round(y + moved[drag.id][1] - drag.oy)];
    drawGraph();
  });
  svg.addEventListener('pointerup', (e) => {
    if (box) {
      const done = box; box = null;
      done.el?.remove();
      if (!done.el) { group.clear(); if (selected) select(null, 'graph'); else drawGraph(); return; }       // no box was drawn: a click on the canvas lets go
      const at = svgPoint(e), x0 = Math.min(done.x0, at[0]), x1 = Math.max(done.x0, at[0]), y0 = Math.min(done.y0, at[1]), y1 = Math.max(done.y0, at[1]);
      if (!(e.shiftKey || e.ctrlKey || e.metaKey)) group.clear();
      for (const [id, [x, y]] of Object.entries(G.pos)) if (!G.classes.has(id) && x >= x0 && x <= x1 && y >= y0 && y <= y1) group.add(id);
      return drawGraph();
    }
    if (!drag) return;
    const { id, moved: wasMoved, link } = drag;
    if (link && wasMoved) {
      const onto = rubber(svgPoint(e));
      rubber(null);
      drag = null;
      const cls = onto && statedClass(onto);
      if (cls) return V.isA.some((m) => m.stated && String(m.individual) === id && m.class === cls) ? null : edit([stateOp(id, typeProperty().PropertyId, cls)]);
      return onto ? linkMenu(id, onto, e) : (GRAPH ? addThing(id) : null);
    }
    drag = null;
    if (!wasMoved) return select(id, 'graph');
    if (GRAPH) return null;                        // beside a stop a person moved stays where they were put: links are drawn from the ring
    // Dropped onto somebody else: link the two (the person goes back to where they stood).
    const [px, py] = svgPoint(e);
    const onto = Object.keys(G.pos).find((other) => other !== id && Math.hypot(G.pos[other][0] - px, G.pos[other][1] - py) <= G.radius[other] + 6);
    if (!onto) return;
    delete moved[id];
    drawGraph();
    linkMenu(id, onto, e);
  });
  // Beside a stop an edge may be drawn with the right button: the browser asks for its own menu the moment that button goes down, and its menu
  // would take the mouse until it was dismissed (the menu of the link was not seen until the mouse moved). The graph's pointer is the page's.
  if (GRAPH) svg.addEventListener('contextmenu', (e) => e.preventDefault());
  // A link clicked: change what it is, or take it away.
  svg.addEventListener('click', (e) => {
    const g = e.target.closest('[data-edge]');
    // (its words: what the line says, for every line that says it)
    if (g?.dataset.says && e.target.closest('text')) { editKind(g.dataset.says, [g.dataset.s, g.dataset.o], lineOf(g.dataset.edge)); return; }
    if (!g || g.dataset.state !== 'stated') return;
    const fact = F.facts.find((f) => f.id === g.dataset.edge && f.state === 'stated');
    if (fact) linkMenu(fact.s, fact.o, e, fact);
  });

  // ---- the menu a drop or a click opens: every kind of link the world has that may be stated of the two (a property whose values are individuals, whose
  // domain and range fit what each of them is: WorldTools.statable and fitting, which the Board's and the Street's menus ask too), from
  // the first to the second; for a link already stated, the others it can become, and taking it away.
  function newLink(s, words, o) {
    const id = camel(words), there = V.properties.find((p) => p.PropertyId === id);
    if (!/^[a-z]/.test(id)) return say(T('add-property-name'), true);
    if (there && there.PropertyKind === 'type') return edit([isOp(s, nameOf(o))]);
    if (there) return say(T('add-property-there', { name: there.Label }), true);
    return edit([{ op: 'kind', label: words }, stateOp(s, words, o)]);
  }
  function linkMenu(s, o, e, fact = null) {
    let menu = document.getElementById('link-menu');
    if (!menu) {
      menu = document.createElement('div');
      menu.id = 'link-menu';
      menu.className = 'link-menu card';
      document.body.appendChild(menu);
    }
    // In the same order every time: by what each says (is ancestor of, is child of, is friend of, ...), whichever link opened the menu.
    const fits = WorldTools.fitting(V, s, o), may = new Set(WorldTools.statable(V).filter(fits).map((k) => k.id));
    const absent = absentKinds().filter((p) => { const row = V.properties.find((x) => x.PropertyId === p.Property); return fits({ domain: row.DomainClass, range: row.RangeClass }); });
    const options = linkKinds().filter((p) => may.has(p.Property) && (!fact || p.FactPatternId !== fact.p.FactPatternId)).sort((a, b) => a.Wording.localeCompare(b.Wording, undefined, { sensitivity: 'base' }));
    // Something nothing is said of may be what the first one is (an "accountant" put beside Jo): offered when it wears no picture, or when there is no link to
    // offer. And where the world has no kind of link yet, one in the reader's own words. Owner, 2027-01-01: the menu between Jo and accountant was empty.
    const bare = !fact && !V.links.some((l) => l.stated && (l.subject === o || l.object === o)) && !V.isA.some((m) => m.stated && String(m.individual) === o) && !V.values.some((v) => !v.derived && String(v.individual) === o);
    const isBtn = bare && (!person(o)?.portrait || !options.length) ? `<button type="button" data-link-is="1" title="${esc(T('link-is-title', { o: nameOf(o) }))}">${esc(`${nameOf(s)} ${WorldTools.isWording(typeProperty().Label, nameOf(o))} ${nameOf(o)}`)}</button>` : '';
    const ownWords = fact || options.length ? '' : `<label class="menu-retarget"><span>${esc(T('link-words', { s: nameOf(s), o: nameOf(o) }))}</span><input type="text" data-link-words autocomplete="off" enterkeyhint="done" placeholder="${esc(T('link-words-like'))}"></label>`;
    // The kind of fact itself: of a line, its editor; of a drop, a new kind made in the editor and stated of these two (kind-editor.js).
    const kindBtn = fact ? `<button type="button" class="menu-add" data-link-edit-kind="1">${esc(T('kind-edit-menu'))}</button>` : `<button type="button" class="menu-add" data-link-kind="1">${esc(T('kind-edit-menu-new'))}</button>`;
    // Beside a stop it is a small menu: an x to leave it, a bin to take the link away, and for a link already
    // there, the others it could point at.
    menu.classList.toggle('compact', GRAPH);
    const others = !GRAPH || !fact ? '' : `<label class="menu-retarget"><span>${esc(T('link-retarget', { start: `${nameOf(s)} ${fact.p.Wording}` }))}</span><input type="text" data-link-to list="link-names" autocomplete="off" placeholder="${esc(T('add-fact-placeholder'))}">` +
      `<datalist id="link-names">${nameOptions([s, o])}</datalist></label>`;
    const icon = (d) => `<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="${d}"/></svg>`;
    // Add property (owner, 2026-12-18): the links the world does not have yet, to choose one that is then switched on and used for this very link.
    const addBtn = fact || !absent.length ? '' : `<button type="button" class="menu-add" data-link-add="1">+ ${esc(worded('link-add-property', 'Add property'))}</button>`;
    if (GRAPH) menu.innerHTML = `<p class="menu-title"><span>${esc(fact ? `${nameOf(s)} ${fact.p.Wording} ${nameOf(o)}` : T('link-menu-title', { s: nameOf(s), o: nameOf(o) }))}</span>` +
      (fact ? `<button type="button" class="icon danger" data-link-remove="1" title="${esc(T('link-remove'))}" aria-label="${esc(T('link-remove'))}">${icon('M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.6 8.5h5.8l.6-8.5M6.8 7v4M9.2 7v4')}</button>` : '') +
      `<button type="button" class="icon" data-link-cancel="1" title="${esc(T('link-cancel'))}" aria-label="${esc(T('link-cancel'))}">${icon('M4 4l8 8M12 4l-8 8')}</button></p>` +
      options.map((p) => `<button type="button" data-link-as="${esc(p.FactPatternId)}">${esc(fact ? p.Wording : `${nameOf(s)} ${p.Wording} ${nameOf(o)}`)}</button>`).join('') + isBtn + addBtn +
      (fact ? '' : options.flatMap((p) => F.facts.filter((f) => f.state === 'stated' && f.p.Property === p.Property && f.s === s && f.o !== o).sort((x, y) => nameOf(x.o).localeCompare(nameOf(y.o))).map((f) =>
        `<button type="button" data-link-as="${esc(p.FactPatternId)}" data-link-instead="${esc(f.key)}">${esc(T('link-instead', { sentence: `${nameOf(s)} ${p.Wording} ${nameOf(o)}`, old: nameOf(f.o) }))}</button>`)).join('')) + others + ownWords + kindBtn;
    else menu.innerHTML = `<p class="menu-title">${esc(fact ? T('link-change-title', { sentence: `${nameOf(s)} ${fact.p.Wording} ${nameOf(o)}` }) : T('link-menu-title', { s: nameOf(s), o: nameOf(o) }))}</p>` +
      options.map((p) => `<button type="button" data-link-as="${esc(p.FactPatternId)}">${esc(`${nameOf(s)} ${p.Wording} ${nameOf(o)}`)}</button>`).join('') + isBtn + ownWords + addBtn + kindBtn +
      // Moving: the same kind of link, taken from where it points now (Milo attends Bremen High, instead of Bremen Elementary).
      (fact ? '' : options.flatMap((p) => F.facts.filter((f) => f.state === 'stated' && f.p.Property === p.Property && f.s === s && f.o !== o).sort((x, y) => nameOf(x.o).localeCompare(nameOf(y.o))).map((f) =>
        `<button type="button" data-link-as="${esc(p.FactPatternId)}" data-link-instead="${esc(f.key)}">${esc(T('link-instead', { sentence: `${nameOf(s)} ${p.Wording} ${nameOf(o)}`, old: nameOf(f.o) }))}</button>`)).join('')) +
      (fact ? `<button type="button" class="danger" data-link-remove="1">${esc(T('link-remove'))}</button>` : '') +
      `<button type="button" data-link-cancel="1">${esc(T('link-cancel'))}</button>`;
    menu.style.left = `${Math.max(4, Math.min(window.innerWidth - 280, e.clientX + 8)) + window.scrollX}px`;
    menu.style.top = `${e.clientY + 8 + window.scrollY}px`;
    menu.hidden = false;
    // It fades in: a menu that has just appeared in a frame inside a frame is painted at once (it was only seen after the pointer moved).
    menu.animate([{ opacity: 0, transform: 'translateY(-4px)' }, { opacity: 1, transform: 'none' }], { duration: 120, easing: 'ease-out' });
    // The same link pointed at somebody else: the one there is taken away and the new one stated, in one edit.
    menu.onchange = (ev) => {
      // (a link in the reader's own words: a new kind of fact of the world, and stated of these two, in one change)
      const words = ev.target.closest('[data-link-words]')?.value.trim();
      if (words) { menu.hidden = true; return newLink(s, words, o); }
      // Typed: a name that is somebody's is them; a name nobody has is a new thing, made here and then linked to, like any other.
      const typed = ev.target.closest('[data-link-to]')?.value.trim();
      if (!typed || !fact) return null;
      menu.hidden = true;
      return edit([unstateOp(fact.s, fact.p.Property, fact.o), { op: 'state', subject: s, property: fact.p.Property, objectNamed: typed }]);
    };
    menu.onclick = (ev) => {
      const b = ev.target.closest('button');
      if (!b) return;
      // Add property: the same menu, now listing what the world does not have yet; Back is the first list again.
      if (b.dataset.linkAdd) {
        menu.innerHTML = `<p class="menu-title"><span>${esc(worded('link-add-title', 'Add a property to the world, and use it for this link'))}</span></p>` +
          absent.sort((x, y) => x.Wording.localeCompare(y.Wording, undefined, { sensitivity: 'base' })).map((p) => `<button type="button" data-link-enable="${esc(p.FactPatternId)}">${esc(`${nameOf(s)} ${p.Wording} ${nameOf(o)}`)}</button>`).join('') +
          `<button type="button" data-link-back="1">${esc(worded('link-back', 'Back'))}</button>`;
        return null;
      }
      if (b.dataset.linkBack) return linkMenu(s, o, e, fact);
      menu.hidden = true;
      if (b.dataset.linkCancel) return null;
      if (b.dataset.linkIs) return edit([isOp(s, nameOf(o))]);
      if (b.dataset.linkEditKind) return editKind(fact.p.Property, [s, o], lineOf(fact.id));
      if (b.dataset.linkKind) return editKind(null, [s, o]);
      // A property chosen from the ones the world does not have: switched on (with the rules it needs), and used to complete the link, in one change.
      if (b.dataset.linkEnable) {
        const p = absentKinds().find((x) => x.FactPatternId === b.dataset.linkEnable);
        if (!p) return null;
        const edits = pickEdits([relPick(p.Property)], true).edits;
        try { stateLink(p, s, o, edits); } catch (err) { return say(err.message, true); }
        return edit(edits);
      }
      const edits = [];
      const unstate = (f) => edits.push(unstateOp(f.s, f.p.Property, f.o));
      if (fact) unstate(fact);
      if (b.dataset.linkInstead) unstate(F.facts.find((f) => f.state === 'stated' && String(f.key) === b.dataset.linkInstead));
      if (b.dataset.linkAs) {
        try { stateLink(linkKinds().find((p) => p.FactPatternId === b.dataset.linkAs), s, o, edits); } catch (err) { return say(err.message, true); }
      }
      return edits.length ? edit(edits) : null;
    };
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { const m = document.getElementById('link-menu'); if (m) m.hidden = true; if (group.size) { group.clear(); drawGraph(); } } });
  // Beside a stop the menu goes when a click lands anywhere else (the click that opens it is on the graph, and
  // comes before the menu is shown).
  // Beside a stop: one pop-up at a time (the rules, what follows, how to edit), opened from the bar over the graph;
  // a click outside it or Escape closes it. A rule ticked in it stays open, so several can be set.
  if (BARRED) {
    const pop = (name) => { document.body.dataset.popOpen = name; for (const b of document.querySelectorAll('button[data-pop]')) b.setAttribute('aria-expanded', String(b.dataset.pop === name)); };
    document.addEventListener('click', (e) => {
      const opener = e.target.closest('button[data-pop]');
      const open = document.body.dataset.popOpen || '';
      if (opener) return pop(open === opener.dataset.pop ? '' : opener.dataset.pop);
      if (open && !e.target.closest('.key')) pop('');
      return null;
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.dataset.popOpen) pop(''); });
    // ?frame=bar: the page around it (street/scene/worldbar.js) sizes the frame to what it shows (the bar, or the bar and the box it has open), closes what
    // it has open when a press lands anywhere else there, and shows its own words for the ? (a visualizer's words are its own, not the graph's how-to).
    if (BAR) {
      const OPEN_WIDTH = 420;                         // (a box opens at most this wide; the frame is that wide while one is open, and the page gives it that room: worldbar.js)
      const boxes = () => ['add-thing', 'props-pop'].map((id) => document.getElementById(id)).filter((el) => el && !el.hidden);
      let said = '';
      const tell = () => {
        const bar = document.getElementById('graph-bar');
        if (!bar) return;
        const open = boxes(), b = bar.getBoundingClientRect();
        const height = Math.ceil(Math.max(b.bottom, ...open.map((el) => el.getBoundingClientRect().top + el.scrollHeight)) + 6);
        const size = { type: 'erb-bar-size', open: open.length > 0, width: open.length ? OPEN_WIDTH : Math.ceil(b.width + 12), height };
        const key = JSON.stringify(size);
        if (key !== said) { said = key; parent.postMessage(size, location.origin); }
      };
      new MutationObserver(tell).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['hidden', 'style', 'data-pop-open'] });
      new ResizeObserver(tell).observe(document.body);
      window.addEventListener('message', (e) => {
        if (e.origin !== location.origin || e.source !== parent) return;
        if (e.data?.type === 'erb-bar-close') {
          window.AddThing.close();
          for (const el of boxes()) el.hidden = true;
          for (const b of document.querySelectorAll('#graph-bar [aria-expanded="true"]')) b.setAttribute('aria-expanded', 'false');
          if (document.body.dataset.popOpen) pop('');
        }
      });
      // (the ? is the page's: its open or shut is said to the page around it, which shows its own words)
      new MutationObserver(() => parent.postMessage({ type: 'erb-bar-help', open: document.body.dataset.popOpen === 'help' }, location.origin))
        .observe(document.body, { attributes: true, attributeFilter: ['data-pop-open'] });
      tell();
    }
  }
  // Beside a stop: the bar down the edge of What follows is dragged to give it more or less room; kept in this browser.
  if (GRAPH) {
    const KEPT = 'worlds.follows', grid = document.querySelector('.world-grid'), main = document.querySelector('.world-main');
    const put = (px) => { if (px) grid.style.setProperty('--follows', `${Math.round(Math.max(160, Math.min(grid.getBoundingClientRect().width - 260, px)))}px`); };
    try { put(Number(localStorage.getItem(KEPT)) || 0); } catch { /* a private window: not kept */ }
    const bar = document.createElement('div');
    bar.className = 'follows-bar';
    bar.setAttribute('role', 'separator');
    main.prepend(bar);
    const drag = (e) => put(grid.getBoundingClientRect().right - 10 - e.clientX);
    bar.addEventListener('pointerdown', (e) => { e.preventDefault(); try { bar.setPointerCapture(e.pointerId); } catch (err) { /* capture is optional */ } document.body.classList.add('resizing-follows'); bar.addEventListener('pointermove', drag); });
    bar.addEventListener('pointerup', () => {
      bar.removeEventListener('pointermove', drag);
      document.body.classList.remove('resizing-follows');
      try { localStorage.setItem(KEPT, String(parseInt(getComputedStyle(main).width, 10))); } catch { /* not kept */ }
    });
    bar.addEventListener('dblclick', () => { grid.style.removeProperty('--follows'); try { localStorage.removeItem(KEPT); } catch { /* not kept */ } });
  }
  if (GRAPH) document.addEventListener('pointerdown', (e) => {
    const m = document.getElementById('link-menu');
    if (m && !m.hidden && !m.contains(e.target)) m.hidden = true;
  }, true);

  // ---- beside a stop: one individual's card over the graph (the card of the People tab, with its own controls:
  // the name, what they are, each fact with its x, State a fact, everything known, remove). Escape or a click
  // outside closes it; every edit made in it redraws the graph under it and the card itself.
  function popPerson(id, at = null) {
    let pop = document.getElementById('person-pop');
    if (!pop) {
      pop = document.createElement('dialog');
      pop.id = 'person-pop';
      pop.className = 'person-pop';
      document.body.appendChild(pop);
      pop.addEventListener('close', () => { popped = null; if (CARD) parent.postMessage({ type: 'erb-card-close' }, location.origin); });
      if (!CARD) wholePop(pop);
    }
    if (!CARD) sizePop(pop);
    popped = id;
    openMore.add(id);                              // its State a fact form is open: that is what it was opened for
    fillPop();
    if (!pop.open) pop.show();
    // Beside what opened it, wherever there is room for it.
    const w = pop.offsetWidth, h = pop.offsetHeight, a = at || { left: innerWidth / 2, right: innerWidth / 2, top: 40 };
    pop.style.left = `${Math.max(8, a.right + 10 + w <= innerWidth ? a.right + 10 : Math.min(innerWidth - w - 8, a.left - 10 - w))}px`;
    pop.style.top = `${Math.max(8, Math.min(innerHeight - h - 8, a.top - 20))}px`;
  }
  // The card in the graph is whole in the window whatever happens to it (owner, 2027-01-01: "The Graph editor popup cards often scroll off the bottom of the
  // page. Let's make those movable and resizable. It should remember the size with a max width/height. Ultimately - it can never get clipped"). It was placed
  // once, when it opened, and a fold opened in it grew it past the window's foot. Now: whenever its size or the window's changes it is put back inside (and is
  // never taller or wider than the window has room for: framed.css, where it scrolls inside itself); its head moves it; its corner sizes it (the browser's own
  // resize grip), and the size it was given is kept in this browser for the next card. (In a frame of its own, ?frame=card, the page around it moves the frame.)
  const POP_SIZE = 'worlds.graph.card.size', EDGE = 8;
  const keepPop = (pop) => {
    if (!pop.open) return;
    const w = pop.offsetWidth, h = pop.offsetHeight, left = parseFloat(pop.style.left) || EDGE, top = parseFloat(pop.style.top) || EDGE;
    const x = Math.max(EDGE, Math.min(innerWidth - w - EDGE, left)), y = Math.max(EDGE, Math.min(innerHeight - h - EDGE, top));
    if (x !== left) pop.style.left = `${x}px`;
    if (y !== top) pop.style.top = `${y}px`;
  };
  function sizePop(pop) {
    let kept = null;
    try { kept = JSON.parse(localStorage.getItem(POP_SIZE) || 'null'); } catch { kept = null; }       // (a browser that keeps nothing: the card has its own size)
    if (!kept || !(kept.w > 0) || !(kept.h > 0)) return;
    pop.style.width = `${kept.w}px`; pop.style.height = `${kept.h}px`;
  }
  function wholePop(pop) {
    new ResizeObserver(() => keepPop(pop)).observe(pop);
    window.addEventListener('resize', () => keepPop(pop));
    // Sized by its corner: the browser writes the size on the card as it is dragged; when the pointer is let go that size is kept.
    let before = null;
    pop.addEventListener('pointerdown', () => { before = `${pop.style.width}|${pop.style.height}`; }, true);
    window.addEventListener('pointerup', () => {
      if (before === null || !pop.open) { before = null; return; }
      const now = `${pop.style.width}|${pop.style.height}`;
      if (now !== before && pop.style.width && pop.style.height) { try { localStorage.setItem(POP_SIZE, JSON.stringify({ w: pop.offsetWidth, h: pop.offsetHeight })); } catch { /* a browser that keeps nothing */ } }
      before = null;
    }, true);
    // Moved by its head: a press on the head that is on nothing of its own (a name's box, a chip, a button) carries the card with the pointer.
    let carry = null;
    pop.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || !e.target.closest('.pop-grip, .person-top') || e.target.closest('input, button, a, select, textarea, summary, .chip, [data-er-dag]')) return;
      carry = { x: e.clientX - pop.offsetLeft, y: e.clientY - pop.offsetTop, id: e.pointerId };
      pop.classList.add('carried');
      e.preventDefault();
    });
    window.addEventListener('pointermove', (e) => { if (!carry) return; pop.style.left = `${e.clientX - carry.x}px`; pop.style.top = `${e.clientY - carry.y}px`; keepPop(pop); });
    for (const type of ['pointerup', 'pointercancel']) window.addEventListener(type, () => { if (carry) { carry = null; pop.classList.remove('carried'); } });
  }
  // ?frame=card: this page is only one individual's card, in a frame the page that shows it (the street) puts beside the avatar. It is
  // asked which individual by a message, so the frame stays loaded and the next card is at once.
  window.addEventListener('message', (e) => {
    if (!CARD || e.origin !== location.origin || e.data?.type !== 'erb-card') return;
    if (V && person(e.data.id)) popPerson(e.data.id);
  });
  // It goes with its Close, with Escape, or with a click anywhere outside it.
  document.addEventListener('pointerdown', (e) => {
    const pop = document.getElementById('person-pop');
    if (pop && pop.open && !pop.contains(e.target) && !e.target.closest('[data-edit-person], #link-menu, #detail, #class-editor, #kind-editor, .dag-hovercard-shell, #effortless-explainer-modal')) pop.close();   // (the explainer's own card and window are drawn on the page, outside the profile: a press in them is theirs)
  }, true);
  document.addEventListener('keydown', (e) => { const pop = document.getElementById('person-pop'); if (e.key === 'Escape' && pop && pop.open) pop.close(); });
  // Every look at the world (every few seconds) asks for the card again. It is drawn again only when what it says changed, never while a list of
  // it is in use (drawing it again closed the list and put back the first kind of fact: owner, 2026-12-19, "as soon as we've picked a predicate,
  // the drop down goes away and it goes back to the default predicate"), and what the reader picked or typed in it stays as it was.
  let popDrawn = null, popWaiting = false;
  // A box that offers names (State a fact) is showing its list once the reader presses or types in it, and drawing the card again closes it: the card
  // waits then, as for a list. (A box the page only put the caret in offers nothing, and the card is drawn as ever.)
  for (const type of ['pointerdown', 'input']) document.addEventListener(type, (e) => { if (e.target.matches?.('input[list]')) e.target.dataset.offering = '1'; }, true);
  function fillPop() {
    const pop = document.getElementById('person-pop');
    if (!pop || popped === null) return;
    const row = person(popped);
    if (!row) { pop.close(); return; }
    const html = `${CARD ? '' : '<div class="pop-grip" aria-hidden="true"></div>'}<form method="dialog" class="pop-close"><button class="x" title="${esc(T('close'))}" aria-label="${esc(T('close'))}">×</button></form>${card(row)}<p class="card-said" role="status" hidden></p>`;
    if (html === popDrawn && pop.firstChild) return;
    // The popup a + opened is inside what is drawn again (owner, 2026-12-28: "it pops up my options, and then that window dissapears about 5s later"):
    // the card waits for it to be shut, and is drawn then. card-popup-stays.test.mjs
    if (pop.querySelector('.fact-pop')) { pop.addEventListener('fact-pop-closed', fillPop, { once: true }); return; }
    const using = pop.contains(document.activeElement) ? document.activeElement : null;
    if (using && using.matches('select, input[data-moment-for], input[list][data-offering]')) {      // (a list, or a moment's chooser, open: drawn again once it is left)
      if (!popWaiting) { popWaiting = true; using.addEventListener('blur', () => { popWaiting = false; setTimeout(fillPop, 0); }, { once: true }); }
      return;
    }
    // (a moment's chooser is not one of them: it is filled from its box each time it is opened)
    const controls = () => [...pop.querySelectorAll('select, input:not([type=checkbox]):not([type=hidden]):not([type=datetime-local]), textarea')];
    // Which field a control is, whatever comes and goes around it. A card drawn again may hold its fields in another order (a line with something now said
    // of it moves up), and until 2026-12-31 what was kept went back by place: a date set in one box appeared in others, the kind of fact picked landed in a
    // number's box, and leaving it stated that. card-redraw-keeps-fields.test.mjs
    const fieldOf = (el) => JSON.stringify([el.tagName, el.type, el.dataset.value, el.dataset.name, el.dataset.gives, el.dataset.formula, el.type === 'radio' ? el.value : null,
      el.closest('form') ? Object.keys(el.closest('form').dataset) : null, el.dataset.value === undefined ? el.getAttribute('aria-label') : null]);
    // (only what the reader changed or is in is put back: a box left as it was drawn takes the world's value of now, not the one it showed before)
    const kept = controls().map((el) => ({ field: fieldOf(el), was: el.dataset.was, value: el.value, checked: el.checked, focused: el === using, at: el === using && 'selectionStart' in el ? [el.selectionStart, el.selectionEnd] : null,
      // (a value's box is the reader's while it holds something not yet said; once said, it takes the world's spelling of it, or leaving it would say it again)
      theirs: el.type === 'radio' || el.matches('select') || (el.dataset.value !== undefined ? el.value.trim() !== el.dataset.was : el === using || el.value !== el.defaultValue) }));
    const sameCard = pop.querySelector(':scope > .person')?.dataset?.id === String(popped);
    drawingPop = true;      // (the field in use is taken out here, and the browser sends its change as it goes: nothing is stated by that, see stateValue)
    try { pop.innerHTML = html; } finally { drawingPop = false; }
    popDrawn = html;
    paintSaid(pop.querySelector('.card-said'));
    if (sameCard) controls().forEach((el) => {
      // (the same field; of several values of one kind of fact, the one whose stored value it was, or the only one there is)
      const same = kept.filter((x) => x.field === fieldOf(el));
      const k = same.find((x) => x.was === el.dataset.was) ?? (same.length === 1 && controls().filter((o) => fieldOf(o) === fieldOf(el)).length === 1 ? same[0] : undefined);
      if (!k) return;
      if (k.theirs) {
        if (el.type === 'radio') el.checked = k.checked;       // (which kind of property is being added: a formula's box shows while it is the choice)
        else if (el.matches('select') ? [...el.options].some((o) => o.value === k.value) : true) el.value = k.value;
      }
      if (el.matches('form[data-add] select')) offerFor(el.form);
      if (k.focused) { el.focus(); if (k.at) try { el.setSelectionRange(k.at[0], k.at[1]); } catch { /* a field with no caret */ } }
    });
    if (explainerReady) window.RulebookAdmin.wireMarks(pop, () => window.EffortlessExplainer.enhanceCells(pop));      // a card opened between two looks at the world has its marks at once
  }
  svg.addEventListener('pointercancel', () => { if (drag && drag.link) rubber(null); drag = null; });
  svg.addEventListener('keydown', (e) => {
    const g = e.target.closest('[data-node]');
    if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); select(g.getAttribute('data-node'), 'graph'); }
  });
  // A portrait that fails to load falls back to the name's first letter, in the graph and on a card.
  document.addEventListener('error', (e) => {
    const el = e.target;
    if (el.matches?.('#graph image')) {
      const node = el.closest('[data-node]');
      node.querySelector('.node-picture').style.display = 'none';
      node.querySelector('.initial').style.display = '';
    } else if (el.matches?.('.avatar img')) {
      const holder = el.parentElement;
      holder.classList.add('nopic');
      holder.textContent = holder.dataset.initial;
    }
  }, true);
  // A card's folds are kept open across redraws (toggle does not bubble: it is caught on the way down).
  document.addEventListener('toggle', (e) => {
    const more = e.target.dataset?.more;
    if (more !== undefined) { if (e.target.open) openMore.add(more); else openMore.delete(more); return; }
    const chip = e.target.dataset?.chip;
    // (a picture fold holds the library only while it is open, so it is drawn again when it opens)
    if (chip !== undefined) { if (e.target.open) openChips.add(chip); else openChips.delete(chip); if (/\|(portrait|details)$/.test(chip)) fillPop(); return; }
  }, true);
  document.addEventListener('pointerover', (e) => {
    if (GRAPH) { pointedAt = drag ? null : pointerTarget(e.target); tellBeside(); }
    const key = e.target.closest?.('[data-light]')?.dataset.light || '';
    if (key === lightKey) return;
    lightKey = key;
    // The World panel is over the street's side: what it points at (a rule) is lit on the graph and in its lists, in the graph's frame.
    if (WORLD) parent.postMessage({ type: 'erb-lit', key }, location.origin);
    applyLight();
  });
  // Whoever the street picked (a click on them there): picked here too, or let go, without telling the street again.
  if (GRAPH) window.addEventListener('message', (e) => {
    if (e.origin !== location.origin || e.source === window || e.data?.type !== 'erb-select') return;
    beforeHover = undefined;                           // a pick wins over a hover: letting the pointer go does not bring the old one back
    const want = e.data.id && person(e.data.id) ? String(e.data.id) : null;
    if ((selected || null) !== want) select(want ?? selected, 'street');
  });
  // Whoever the pointer is on in the picture beside (erb-hover, pick.js): shown here as though picked, for as long as the pointer stays on them, then
  // the one picked before comes back. Nothing is told back to the picture (it is not a pick there).
  if (GRAPH) window.addEventListener('message', (e) => {
    if (e.origin !== location.origin || e.source === window || e.data?.type !== 'erb-hover') return;
    const want = e.data.id && person(e.data.id) ? String(e.data.id) : null;
    if (want) {
      if (beforeHover === undefined) beforeHover = selected;
      if (selected !== want) { selected = want; drawGraph(); markSelected(); }
    } else if (beforeHover !== undefined) {
      const back = beforeHover && person(beforeHover) ? beforeHover : null;
      beforeHover = undefined;
      if (selected !== back) { selected = back; drawGraph(); markSelected(); }
    }
  });
  if (GRAPH) window.addEventListener('message', (e) => {
    if (e.origin !== location.origin || e.data?.type !== 'erb-lit') return;
    lightKey = String(e.data.key || '');
    applyLight();
  });
  // Beside a stop: the page on the other side may draw links between the individuals (the street does), and is told which
  // (erb-links; the stop's page passes it on): while a name is pointed at (in What is stated, What follows or What is defined, or a
  // person or place on the graph), every link of that individual; while the rest of a line (its predicate) or a link on the graph
  // is pointed at, that one link; and always the links of what is picked (picks, and the person picked on the graph), as though
  // it were pointed at. Each as the facts here say it: the page on the other side works none of them out, and draws nothing while
  // nothing is pointed at or picked.
  let pointedAt = null, toldBeside = '', toldTerm = '';               // { who }, { fact } or { class }
  // A text beside the graph that says the world (the OWL view) brings into view what is picked here or pointed at: somebody, a class, or, of a line, what it says: the class of an "is a", the
  // kind of fact of any other (owner, 2027-01-01: "If we click on an isA link - it should be able to highlight that class in the same way"). Somebody or a class picked in the graph is told
  // as it always was (erb-select); this says the line that was pressed, or the last one picked in the lists, and whatever the pointer is on (erb-term).
  let pickedLine = null;
  const termOf = (fact) => { const [, p, ...o] = fact.split('|'), c = p === typeProperty().PropertyId ? o.join('|') : null; return c ? { id: c, label: V.classes.find((x) => x.id === c)?.label ?? c } : { id: p, label: V.properties.find((x) => x.PropertyId === p)?.Label ?? p }; };
  function tellTerm() {
    const last = [...picks].pop(), line = pickedLine ?? (last?.startsWith('fact:') ? last.slice('fact:'.length) : null);
    const who = (id) => ({ id, label: nameOf(id) }), at = pointedAt;
    const said = { pick: line ? termOf(line) : last?.startsWith('who:') ? who(last.slice('who:'.length)) : null, point: !at ? null : at.fact ? termOf(at.fact) : at.class ? { id: at.class, label: V.classes.find((x) => x.id === at.class)?.label ?? at.class } : who(at.who) };
    if (JSON.stringify(said) === toldTerm) return;
    toldTerm = JSON.stringify(said);
    parent.postMessage({ type: 'erb-term', ...said }, location.origin);
  }
  if (GRAPH) svg.addEventListener('pointerdown', (e) => { pickedLine = e.target.closest('[data-edge]')?.getAttribute('data-edge') ?? null; tellBeside(); });
  function pointerTarget(el) {
    const name = el.closest?.('[data-who]');
    if (name) return { who: name.dataset.who };
    const line = el.closest?.('.follows li[data-light^="fact:"]');
    if (line) return { fact: line.dataset.light.slice('fact:'.length) };
    const edge = el.closest?.('#graph .edge[data-edge]');
    if (edge) return { fact: edge.getAttribute('data-edge') };
    const node = el.closest?.('#graph [data-node]');
    const at = node?.getAttribute('data-node');
    return !node || !G ? null : G.classes.has(at) ? { class: at.slice('class:'.length) } : { who: at };
  }
  function tellBeside() {
    if (!GRAPH || !F || parent === window) return;
    tellTerm();
    const { who, facts } = picked();
    if (pointedAt?.who) who.add(pointedAt.who);
    if (pointedAt?.fact) facts.add(pointedAt.fact);
    const links = F.facts.filter((f) => facts.has(f.id) || who.has(f.s) || who.has(f.o)).map((f) => ({ id: f.id, s: f.s, o: f.o, words: f.p.Wording, state: f.state, bad: !!f.bad }));
    // What the graph marks (the person picked and who they are linked to; the rest step back) is marked the same way on the other side.
    const focus = selected && !(G && G.classes.has(selected)) ? [...new Set([selected, ...F.facts.filter((f) => f.s === selected || f.o === selected).flatMap((f) => [f.s, f.o])])] : null;
    const said = JSON.stringify([links, focus]);
    if (said === toldBeside) return;
    toldBeside = said;
    parent.postMessage({ type: 'erb-links', links, focus }, location.origin);
  }
  if (GRAPH) document.addEventListener('pointerout', (e) => { if (!e.relatedTarget) { pointedAt = null; tellBeside(); } });       // the pointer left this side
  if (GRAPH) {
    // What a click in the lists picks: a name, or the fact of the line (a link in a line still opens where it goes).
    const pickOf = (e) => {
      if (e.target.closest?.('a')) return null;
      const name = e.target.closest?.('.follows [data-who]');
      if (name) return `who:${name.dataset.who}`;
      return e.target.closest?.('.follows li[data-light^="fact:"]')?.dataset.light ?? null;
    };
    const pick = (key, more) => {
      if (more) { if (picks.has(key)) picks.delete(key); else picks.add(key); }
      else if (picks.size === 1 && picks.has(key)) picks.clear();
      else { picks.clear(); picks.add(key); }
      groupLit();
    };
    // On a Mac, Ctrl-click is the context menu's click: it comes as contextmenu, and a click of the same press after it is not a second one.
    let byMenu = null;
    document.addEventListener('contextmenu', (e) => { const key = e.ctrlKey && pickOf(e); if (key) { e.preventDefault(); pick(key, true); byMenu = { key, at: e.timeStamp }; } });
    document.addEventListener('click', (e) => {
      const key = pickOf(e);
      if (!key) return;
      e.preventDefault();
      if (e.ctrlKey && byMenu && byMenu.key === key && e.timeStamp - byMenu.at < 500) { byMenu = null; return; }
      pick(key, e.ctrlKey || e.metaKey);
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && picks.size && !document.body.dataset.popOpen) { picks.clear(); groupLit(); } });
  }
  let wasWide = null;
  window.addEventListener('resize', () => { if (V && isWide() !== wasWide) { wasWide = isWide(); drawGraph(); } });

  (async () => {
    await H.ready;
    await countdownLoaded; await timeWordsLoaded;
    await load();
    wasWide = isWide();
    if (CARD) parent.postMessage({ type: 'erb-card-ready' }, location.origin);
  })().catch((e) => { console.error(e); document.getElementById('message').textContent = e.message; });
})();
