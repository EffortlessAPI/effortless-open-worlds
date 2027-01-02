// What a page that shows the world offers to CHANGE it with, read from the world's own answer (GET /api/world) and said
// back as the changes they are (POST /api/world/edit): who could still join, what is stated, what follows and what is
// defined, and the picks (which kinds of fact the world keeps, which rules are on, which classes it works out) with what
// each one needs. The street is the first page on it (owner, 2026-12-18: "a settings and a plus button here where we
// can fully do everything we want to with the world right from here without leaving ... maybe three pop-ups: one for
// what is stated, one for what is inferred and one for what is defined"); the graph, the panel and the cards follow
// when they ask /api/world too (PLAN.md), and until then say the same things from the hand-written model
// (sdlaf.js: joinable, needsOf, requiredOf, pickEdits), which this file is the world's-answer form of.
//
// Nothing here draws, and nothing here decides a fact: which rule a kind of fact needs is read from the rows (a rule's
// AxiomColumn and IsRequired, the tables' Schema rows, the PickLinks rows), never listed in code. A pick is named as
// the PickLinks rows name it: a property's id, `rule:<RuleId>` or `class:<ClassDefinitionId>`; a class the world includes or leaves out is `type:<ThingId>`.
(function (root, factory) { if (typeof module === 'object' && module.exports) module.exports = factory(); else root.WorldTools = factory(); })(this, function () {
  const blank = (v) => v === null || v === undefined || v === '';
  const list = (v) => String(v ?? '').split(/,\s*/).filter(Boolean);
  const spaced = (id) => String(id).replace(/([a-z0-9])([A-Z])/g, '$1 $2');       // as the cast's own names are (Hash Elementary)
  // "a" or "an" before a name (a class's label as a sentence says it: "Valley Flyer is an Express", never "is a Express"; Small Worlds films, 2026-12-21):
  // an before a vowel sound. The words of a sentence are rows; the article is the one thing the sentence's grammar adds, here, once.
  const needsAn = (w) => /^(?:hour|honest|honou?r|heir)/i.test(String(w)) || (/^[aeiou]/i.test(String(w)) && !/^(?:uni|use|usu|uti|ubi|eu|one|once)/i.test(String(w)));
  const isWording = (words, objectLabel) => (/\ba$/.test(words) && needsAn(objectLabel) ? `${words}n` : words);        // 'is a' + Express -> 'is an'
  // A text row that says "a {name}", filled in: "a" turned to "an" where the name it is before takes one.
  const articled = (text, name) => (needsAn(name) ? String(text).split(`a ${name}`).join(`an ${name}`).split(`A ${name}`).join(`An ${name}`) : text);
  const need = (view, part) => { if (!Array.isArray(view?.[part])) throw new Error(`The world's answer has no ${part}`); return view[part]; };

  // ---- who could still join: the portraits nobody wears, in their own order
  function waiting(view) {
    const worn = new Set(need(view, 'individuals').map((i) => i.portrait).filter((p) => !blank(p)).map(String));
    return need(view, 'portraits').filter((p) => !worn.has(String(p.PortraitId))).map((p) => ({ id: String(p.PortraitId), label: spaced(p.PortraitId), name: p.DisplayName, image: p.Image || null }));
  }
  // One of them joins: somebody new, named as the portrait is, wearing it.
  const joinOp = (portraitId) => ({ op: 'join', label: spaced(portraitId), portrait: String(portraitId) });
  // Or somebody (something) new by a name typed after the portraits (the + at the end of the list; owner, 2026-12-20: "When adding a new 'thing' into an
  // ontology - there should be a + after the list of pre-defined profile pictures"): no portrait; with nothing said of it yet it waits among the unknowns.
  const newOp = (label) => ({ op: 'join', label: String(label ?? '').trim() });
  // Or wearing a portrait of another world (GET /api/portraits/other-worlds: each built-in world's people and spare portraits; owner, 2026-12-20: "mix and match").
  const fromOp = (key) => ({ op: 'join', portraitFrom: String(key) });
  // What the + after the portraits shows of the other worlds: a heading and a grid each (the same drawing on the graph and on the street).
  const otherWorldsHtml = (worlds, words, esc, attr) => (worlds.length ? worlds.map((w) => `<h4>${esc(w.label)}</h4><div class="join-grid">` + w.portraits.map((p) =>
    `<button type="button" class="join-item" ${attr}="${esc(p.key)}" title="${esc(words('join-elsewhere-add', { name: p.label, world: w.label }))}"><img src="${esc(p.image)}" alt=""><span>${esc(p.label)}</span></button>`).join('') + '</div>').join('')
    : `<p class="join-none">${esc(words('join-elsewhere-none'))}</p>`);
  // Everybody leaves: each one, in one change.
  const leaveOps = (view) => need(view, 'individuals').map((i) => ({ op: 'leave', id: i.id }));

  // ---- what is stated, what follows, what is defined
  // A fact is { key, kind: link | isA | value, subject, property, object | value, words, subjectLabel, objectLabel, rules }: `rules` are the rules that
  // are on and can conclude a fact of its kind (a fact that follows), or the class's own definition (a fact that is defined).
  function facts(view) {
    const world = view.world || {}, rules = new Map((view.rules || []).map((r) => [r.RuleId, r])), definitions = new Map((view.definitions || []).map((d) => [d.ClassDefinitionId, d]));
    const name = new Map([...need(view, 'individuals').map((i) => [i.id, i.label]), ...(view.classes || []).map((c) => [c.id, c.label])]);
    const label = (id) => name.get(id) ?? id;
    // A rule's one line is the example of the platform's first world (a parent of a parent is a grandparent), so for a fact it concluded the line says what THIS world's own
    // axiom does to the kind of fact (the garage's chain is owns, then is repaired by); a rule with no axiom to read keeps the rule's own line.
    const propLabel = (id) => (view.properties || []).find((p) => p.PropertyId === id)?.Label ?? id;
    const axioms = view.axioms || [];
    const explain = (r, property) => {
      const a = (kind, pred) => axioms.find((x) => x.kind === kind && pred(x));
      if (r.RuleId === 'chain') { const x = a('chain', (y) => y.property === property); if (x) return `${propLabel(x.first)}, then ${propLabel(x.second)}, gives ${propLabel(property)}.`; }
      if (r.RuleId === 'inverse') { const x = a('inverse', (y) => y.property === property); if (x) return `${propLabel(property)} is the inverse of ${propLabel(x.first)}.`; }
      if (r.RuleId === 'subproperty') { const x = a('subproperty', (y) => y.first === property); if (x) return `${propLabel(x.property)} is a kind of ${propLabel(property)}.`; }
      if (r.RuleId === 'transitive' && (view.properties || []).some((p) => p.PropertyId === property && p.IsTransitive === true)) return `${propLabel(property)} carries on: one step and then another is a step from the first to the last.`;
      return r.Explanation || '';
    };
    const by = (ids, property) => (ids || []).map((id) => rules.get(id)).filter((r) => r && r.IsEnabled === true).map((r) => ({ id: r.RuleId, label: r.Label, glyph: r.Glyph || '', explanation: explain(r, property) }));
    const link = (l) => ({ key: `${l.subject}|${l.property}|${l.object}`, kind: 'link', subject: l.subject, property: l.property, object: l.object, words: l.words, subjectLabel: label(l.subject), objectLabel: label(l.object), rules: by(l.rules, l.property) });
    const isA = (m) => ({ key: `${m.individual}|isA|${m.class}`, kind: 'isA', subject: m.individual, property: 'isA', object: m.class, words: isWording('is a', m.words || label(m.class)), subjectLabel: label(m.individual), objectLabel: m.words || label(m.class), rules: by(m.rules), definition: definitions.get(m.class) || null });
    const value = (v) => ({ key: `${v.individual}|${v.property}|${v.value}`, kind: 'value', subject: v.individual, property: v.property, value: v.value, words: v.words, subjectLabel: label(v.individual), objectLabel: String(v.value), rules: [] });
    const inOrder = (rows) => rows.sort((a, b) => a.subjectLabel.localeCompare(b.subjectLabel) || a.words.localeCompare(b.words) || a.objectLabel.localeCompare(b.objectLabel));
    const defined = (m) => (m.rules || []).includes('definition');
    // A class the world works out is shown only while its switch (a field of the world row, named by the class's own row) is on: the pages check what is on.
    const shown = (m) => { const d = definitions.get(m.class); return !d || !d.SwitchField || world[d.SwitchField] !== false; };
    return {
      stated: inOrder([...need(view, 'links').filter((l) => l.stated).map(link), ...need(view, 'isA').filter((m) => m.stated).map(isA), ...need(view, 'values').filter((v) => !v.derived).map(value)]),     // (a derived value is worked out, never stated)
      // (a value worked out by a formula, a derived value, is a conclusion too: the world counts it so, CountOfConclusions; owner, 2026-12-20)
      follows: inOrder([...view.links.filter((l) => !l.stated && l.concluded).map(link), ...view.isA.filter((m) => !m.stated && m.concluded && !defined(m)).map(isA),
        ...need(view, 'values').filter((v) => v.derived).map((v) => ({ ...value(v), derived: true, at: v.at ?? null }))]),
      defined: inOrder(view.isA.filter((m) => !m.stated && defined(m) && shown(m)).map(isA)),
    };
  }
  // A stated fact taken back, as the change it is.
  const unstateOp = (f) => (f.kind === 'value' ? { op: 'unstate', subject: f.subject, property: f.property, value: f.value } : { op: 'unstate', subject: f.subject, property: f.property, object: f.object });

  // ---- the picks: the kinds of fact the world keeps (links and values), its rules, and the classes it works out
  const CARRIED = '(carried)';
  // The kinds of thing the world includes (owner, 2026-12-20: a world that is no school has no School and no Student): one pick per class there
  // is, `type:<ThingId>` (the classes the world works out are their own picks, class:<ClassDefinitionId>). They lead, in a group of their own.
  const KINDS = '(kinds)';
  function picks(view) {
    const world = view.world || {}, tables = view.schema?.tables || [], fields = view.schema?.fields || [];
    const properties = need(view, 'properties'), rules = need(view, 'rules'), definitions = need(view, 'definitions');
    const propertyIds = new Set(properties.map((p) => p.PropertyId));
    const all = [
      ...properties.map((p) => ({ id: p.PropertyId, kind: p.PropertyKind === 'object' ? 'link' : 'value', label: p.Label, on: p.IsOutOfOntology !== true, group: p.IsCarried === true ? CARRIED : p.PickGroup ?? '', row: p })),
      ...rules.map((r) => ({ id: `rule:${r.RuleId}`, kind: 'rule', label: r.Label, on: r.IsEnabled === true, group: r.PickGroup ?? '', glyph: r.Glyph || '', about: r.Explanation || '', row: r })),
      ...definitions.filter((d) => !blank(d.SwitchField)).map((d) => ({ id: `class:${d.ClassDefinitionId}`, kind: 'class', label: d.Label, on: world[d.SwitchField] !== false, group: d.PickGroup ?? '', about: d.Meaning || '', row: d })),
      ...(view.classes || []).filter((c) => !definitions.some((d) => d.ClassDefinitionId === c.id)).map((c) => ({ id: `type:${c.id}`, kind: 'type', label: c.label, on: c.in !== false, group: KINDS, about: '', row: c })),
    ];
    const byId = new Map(all.map((p) => [p.id, p]));
    // What the tables say a property is in the ontology: its own Schema row (a table's, or a column's), or the row of the link it is the other end of.
    const axiomOf = (id) => {
      const own = tables.find((t) => t.OntologyLabel === id) || fields.find((f) => f.OntologyRole === 'property' && f.OntologyLabel === id);
      if (own) return { row: own, primary: true };
      const other = tables.find((t) => t.InverseLabel === id);
      return other ? { row: other, primary: false } : null;
    };
    const isSet = (row, c) => !!row && !blank(row[c]) && row[c] !== false;
    // The rules a kind of fact cannot do without (owner, 2026-12-13: "if we turn on parent of, that does not REQUIRE inverse - but child of does"): a
    // required rule is needed by the link that IS its other end (is child of is the inverse of is parent of), and by one whose axiom cell is simply true
    // (a friend link: Symmetric) or names a class (attends: Domain and range); the link a cell names as its other end is not needed by it.
    const ruleNeeds = (id) => {
      const at = axiomOf(id);
      if (!at) return [];
      return rules.filter((r) => r.IsRequired === true && list(r.AxiomColumn).some((c) => {
        if (!isSet(at.row, c)) return false;
        const v = at.row[c];
        if (!at.primary) return typeof v === 'string' && list(v).includes(id);
        return v === true || !list(v).some((x) => propertyIds.has(x));
      })).map((r) => `rule:${r.RuleId}`);
    };
    const linkNeeds = (id) => (view.picks?.links || []).filter((l) => l.FromPick === id && l.IsRequired === true && byId.has(l.ToPick)).map((l) => l.ToPick);
    const classNeeds = (id) => { const p = byId.get(id); return p && (p.kind === 'link' || p.kind === 'value') ? [p.row.DomainClass, p.row.RangeClass].filter((c) => !blank(c) && byId.has(`type:${c}`)).map((c) => `type:${c}`) : []; };
    const requiredOf = (id, seen = new Set()) => {
      if (seen.has(id)) return [];
      seen.add(id);
      const pick = byId.get(id), direct = [...(pick && pick.kind !== 'rule' && pick.kind !== 'class' && pick.kind !== 'type' ? ruleNeeds(id) : []), ...classNeeds(id), ...linkNeeds(id)], out = new Set();
      for (const t of direct) { out.add(t); for (const u of requiredOf(t, seen)) out.add(u); }
      return [...out];
    };
    // Who holds a pick on: the picks that are on and need it. A pick that is held cannot be switched off by itself: it says by whom.
    for (const p of all) p.needs = requiredOf(p.id);
    for (const p of all) p.heldBy = all.filter((x) => x.id !== p.id && x.on && x.needs.includes(p.id)).map((x) => x.label);
    // The groups are each world's own (owner, 2026-12-21, of video 08: The Platform's gear said Family and School over the catalog's rules). A group of the
    // platform's (a PickGroups row) is listed only while a kind of fact in it (other than "is a") is in the world; what else it holds (its rules, its classes, its kinds that are
    // out) goes under Other. A world names groups of its own in its file ("groups": worlds/README.md), laid as the PickGroup of its kinds of fact and rules:
    // a group the PickGroups rows do not have is the world's, named by itself, in the order its members come.
    const platformGroups = (view.picks?.groups || []).map((g) => ({ id: g.PickGroupId, label: g.Label, about: g.Description || '', sort: Number(g.SortOrder) || 0 })).sort((a, b) => a.sort - b.sort);
    const platformIds = new Set(platformGroups.map((g) => g.id));
    for (const p of all) if (p.kind !== 'type' && !blank(p.row?.PickGroup) && !platformIds.has(p.row.PickGroup)) p.group = p.row.PickGroup;
    const worldGroups = [...new Set(all.map((p) => p.group).filter((g) => g && g !== CARRIED && g !== KINDS && !platformIds.has(g)))].map((id) => ({ id, label: id, about: '' }));
    const live = new Set(platformGroups.filter((g) => all.some((p) => p.group === g.id && (p.kind === 'link' || p.kind === 'value') && p.row?.PropertyKind !== 'type' && p.on)).map((g) => g.id));
    for (const p of all) if (platformIds.has(p.group) && !live.has(p.group)) p.group = '';
    const named = [...worldGroups, ...platformGroups.filter((g) => live.has(g.id))];
    const known = new Set(named.map((g) => g.id));
    const groups = [...(all.some((p) => p.group === KINDS) ? [{ id: KINDS, label: null, about: '' }] : []), ...named, ...(all.some((p) => p.group === CARRIED) ? [{ id: CARRIED, label: null, about: '' }] : []), ...(all.some((p) => p.group !== CARRIED && !known.has(p.group)) ? [{ id: '', label: null, about: '' }] : [])]
      .map((g) => { const mine = all.filter((p) => (g.id === '' ? p.group !== CARRIED && p.group !== KINDS && !known.has(p.group) : p.group === g.id)); return { ...g, facts: mine.filter((p) => p.kind === 'link' || p.kind === 'value'), rules: mine.filter((p) => p.kind === 'rule'), classes: mine.filter((p) => p.kind === 'class'), kinds: mine.filter((p) => p.kind === 'type') }; })
      .filter((g) => g.facts.length + g.rules.length + g.classes.length + g.kinds.length);
    return { all, groups, byId, CARRIED, KINDS };
  }
  // Picks switched on or off, as one change. On: with everything they need (a friend link brings Symmetric; Big school brings attends and Domain and
  // range). Off: only what was unticked; every rule stays as it is (owner, 2026-12-19, reversing "the rules follow along from their properties" of
  // 2026-12-15 for the way off: "Turning off isAncestorOf turns of the subProperty - which breaks the empty flag. Can we have all of the types of rules
  // enabled by default?"). A rule is switched off by its own tick. `also` names what came with them.
  function pickOps(view, ids, on) {
    const { byId } = picks(view), ops = [], values = {}, also = [], done = new Set();
    const apply = (id, value, mainly) => {
      const p = byId.get(id);
      if (!p || done.has(id)) return;
      done.add(id);
      if (p.on === value) return;
      if (!mainly) also.push(p.label);
      if (p.kind === 'rule') ops.push({ op: 'rule', rule: p.row.RuleId, on: value });
      else if (p.kind === 'class') values[p.row.SwitchField] = value;
      else if (p.kind === 'type') ops.push({ op: 'uses', class: p.row.id, on: value });
      else ops.push({ op: 'property', property: p.id, on: value });
    };
    for (const id of ids) if (!byId.has(id)) throw new Error(`The world has no pick ${id}`);
    for (const id of ids) apply(id, on, true);
    if (on) for (const id of ids) for (const r of byId.get(id).needs) apply(r, true, false);
    if (Object.keys(values).length) ops.push({ op: 'set', values });
    return { ops, also };
  }
  // Which of some terms a view can draw (`terms`: that view's, from GET /api/world/terms) have to be taken into the world before a fact is said with them, as ids for
  // { op: 'bring' }: those this world does not have or keeps out, and those it has without something they need (a world that took in the height board before the limit
  // came with it). A term the view does not draw is not this list's to bring.
  const toBring = (terms, ids) => [...new Set(ids)].filter((id) => { const t = terms.find((x) => x.id === id); return !!t && (t.state !== 'in' || t.brings.length > 0); });
  // The links one individual can be stated to have to another: the kinds of link the world keeps that a reader may state.
  const linkable = (view) => need(view, 'properties').filter((p) => p.PropertyKind === 'object' && p.IsOutOfOntology !== true && p.IsUserAddable === true).map((p) => ({ id: p.PropertyId, label: p.Label }));
  // Which kind of link words mean: one the world has, whatever the case (switched on when the world keeps it out), or a new one, made by the same change.
  // { property, ops }, a kind being said by its words as well as by its id; { taken: label } when the words are another kind of fact's (a value's, is a's, one
  // nobody states); null for no words. What cannot be a name is the world's to refuse.
  function linkInWords(view, text) {
    const words = String(text ?? '').trim();
    if (!words) return null;
    const there = need(view, 'properties').find((p) => String(p.Label ?? '').trim().toLowerCase() === words.toLowerCase());
    if (!there) return { property: words, ops: [{ op: 'kind', label: words }] };
    if (there.PropertyKind !== 'object' || there.IsUserAddable !== true) return { taken: there.Label };
    return { property: there.PropertyId, ops: there.IsOutOfOntology === true ? [{ op: 'uses', property: there.PropertyId, on: true }] : [] };
  }
  // The kinds of fact a reader may state between two things, with the classes their domain and range name (null: said of anything), less the ones the
  // world works out from others (a chain's, or a broader kind's from a narrower one), the one place every drop menu reads them, the graph's and the Street's too.
  // (A transitive kind that nothing else feeds, somebody's own "is part of", has only the facts somebody states: it is one of them.)
  const statable = (view) => {
    const worked = new Set((view.kinds ?? []).filter((k) => k.kind === 'link' && k.rules.some((r) => ['chain', 'subproperty'].includes(r))).map((k) => k.term));
    const rows = new Map(need(view, 'properties').map((p) => [p.PropertyId, p]));
    return linkable(view).filter((k) => !worked.has(k.id)).map((k) => ({ ...k, domain: rows.get(k.id)?.DomainClass ?? null, range: rows.get(k.id)?.RangeClass ?? null }));
  };
  // The classes an individual is of, stated or concluded, with the classes those are kinds of.
  const broader = (view, cls) => { const out = []; for (let c = view.classes.find((x) => x.id === cls)?.subClassOf; c && !out.includes(c); c = view.classes.find((x) => x.id === c)?.subClassOf) out.push(c); return out; };
  function classesOf(view, id) {
    const out = new Set();
    for (const m of need(view, 'isA')) if (m.individual === id) for (const c of [m.class, ...broader(view, m.class)]) out.add(c);
    return out;
  }
  // Whether a kind of fact ({ domain, range }, as statable gives it) can be said of two individuals, by the classes each is stated or concluded to be: its domain
  // fits the first and its range the second. One of no class fits anything (stating the fact is how the world learns what it is), and a kind with no domain
  // or range is said of anything. A class fits whoever is of it, and whoever is known only as what it is a kind of (a Person may attend a school, and is then a
  // Student), never somebody of another kind of thing (a Person is no House).
  function fitting(view, subject, object) {
    const defined = new Set((view.definitions || []).map((d) => d.ClassDefinitionId));
    const end = (id) => {
      const of = classesOf(view, id), known = [...of].filter((c) => !defined.has(c));
      const narrowest = new Set(known.filter((c) => !known.some((x) => broader(view, x).includes(c))));
      return (cls) => blank(cls) || !of.size || of.has(cls) || broader(view, cls).some((c) => narrowest.has(c));
    };
    const first = end(subject), second = end(object);
    return (kind) => first(kind.domain) && second(kind.range);
  }

  // The small trash can beside a stated fact, on the street's lists and the graph's (its only drawing: one icon, so both draw the same one).
  const TRASH = '<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.6 8.2c0 .4.4.8.8.8h4.2c.4 0 .8-.4.8-.8l.6-8.2M7 7v4M9 7v4" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  return { isWording, articled, needsAn, waiting, joinOp, newOp, fromOp, otherWorldsHtml, leaveOps, facts, unstateOp, picks, pickOps, toBring, linkable, statable, classesOf, fitting, linkInWords, spaced, TRASH };
});
