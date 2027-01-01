// The editor of a kind of fact (owner, 2027-01-01: "like we can edit subjects, and objects, we need to be able to edit that predicate", "Then we should be able to start
// building the subclass, inverse, symmetric, transitive, and other owl attributes of those predicates. Yeah - clicking a penscil on a line should open up the predicate
// editor", "We could even add a formula editor aggregations and calcualted fields"): one panel, the same wherever a kind of fact is met. A line of the graph opens it on
// its kind; the "+ kind of fact" of the graph's bar opens it empty (notes/the-graph-as-a-world-builder.md, pieces 4 and 6).
//   KindEditor.open({ view, words, edit, property?, make?, between?, anchor?, done?, closed? })
//     view: the answer of GET /api/world; words(key, values): its texts
//     edit(ops) -> Promise: it makes the change; what the world refuses is thrown, and is said here with everything typed kept
//     property: the kind of fact to change; without it a new one is made, and make says which form is shown first: 'link', 'value' or 'formula'
//     between: [subject, object], two individuals: the examples name them, and a new link is stated of them in the same Save
//     anchor: what it was opened from (an element): the panel stands on the other side when it would cover it
//     done({ label, property }): after a Save (property is null for a new one); closed(): whenever it goes
//   It answers false, and stays on what it has, when it is open with something typed and not saved.
// A Save is ONE list of changes, so one Undo takes it back. Nothing here says what would follow from a switch: each has one example of what it means, in this world's
// names, and the page that opened it shows the world's answer. It is drawn in the outermost page of this site (the graph beside a stop is a frame too small for it).
(function (root) {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const blank = (v) => v === null || v === undefined || String(v).trim() === '';
  const same = (a, b) => String(a ?? '').trim().toLowerCase() === String(b ?? '').trim().toLowerCase();
  const byLabel = (a, b) => a.label.localeCompare(b.label, undefined, { sensitivity: 'base' });
  const NEW = '+new';                            // (the entry of a list that opens its box: no id has a plus)
  const WIDTH = 380;
  // What a value holds, as the change says it, by what the rulebook keeps.
  const HOLDS = { 'xsd:string': 'text', 'xsd:decimal': 'number', 'xsd:integer': 'integer', 'xsd:boolean': 'yes/no', 'xsd:dateTime': 'moment' };
  const HELD = [['text', 'kind-edit-holds-text'], ['number', 'kind-edit-holds-number'], ['integer', 'kind-edit-holds-integer'], ['yes/no', 'kind-edit-holds-yesno'], ['moment', 'kind-edit-holds-moment']];
  // The switches of a link, with the word OWL has for each.
  const OWL = { symmetric: 'owl:SymmetricProperty', transitive: 'owl:TransitiveProperty', inverse: 'owl:inverseOf', subproperty: 'rdfs:subPropertyOf', disjoint: 'owl:propertyDisjointWith', chain: 'owl:propertyChainAxiom' };
  const AXIOMS = ['inverse', 'subproperty', 'disjoint', 'chain'];
  // The functions offered under the formula box: what each puts in it.
  const FUNCTIONS = [['sum', 'SUM({{'], ['count', 'COUNT({{'], ['min', 'MIN({{'], ['max', 'MAX({{'], ['if', 'IF('], ['round', 'ROUND('], ['concat', 'CONCAT('], ['now', 'NOW()'], ['dateadd', 'DATEADD('], ['datetime-diff', 'DATETIME_DIFF(']];
  let now = null, opened = 0;                    // the one that is open: { property, close, isDirty, say }

  function outermost() {
    let w = window;
    try { while (w.parent !== w && w.parent.document?.body) w = w.parent; } catch { /* a page of another site is around this one */ }
    return w;
  }
  // Where an element of this page is in the outermost one.
  function placeOf(el, win) {
    const r = el.getBoundingClientRect();
    let x = r.left, y = r.top;
    for (let w = el.ownerDocument.defaultView; w !== win; w = w.parent) { const f = w.frameElement.getBoundingClientRect(); x += f.left; y += f.top; }
    return { left: x, right: x + r.width, top: y, bottom: y + r.height };
  }

  const close = () => { if (now) now.close(); };

  function open({ view, words, edit, property = null, make = 'link', between = null, anchor = null, done = null, closed = null }) {
    if (now?.isDirty()) { now.say(words('kind-edit-unsaved')); return false; }
    close();
    const was = property == null ? null : view.properties.find((p) => p.PropertyId === property);
    if (property != null && !was) throw new Error(`${property} is no kind of fact of the world`);
    if (!Array.isArray(view.platformKinds)) throw new Error("The world's answer does not say which kinds of fact are the platform's (platformKinds)");
    const fixed = !!was && view.platformKinds.includes(was.PropertyId);
    let form = was ? (was.PropertyKind === 'object' ? 'link' : blank(was.ValueFormula) ? 'value' : 'formula') : make;
    if (!['link', 'value', 'formula'].includes(form)) throw new Error(`A kind of fact is a link, a value or a formula, not ${JSON.stringify(make)}`);

    const win = outermost(), doc = win.document, n = ++opened;
    const nameOf = (id) => view.individuals.find((i) => i.id === String(id))?.label ?? id;
    const labelOf = (id) => view.properties.find((p) => p.PropertyId === id)?.Label ?? id;
    const inWorld = (p) => p.IsOutOfOntology !== true;
    const links = view.properties.filter((p) => p.PropertyKind === 'object' && inWorld(p)).map((p) => ({ id: p.PropertyId, label: p.Label, row: p })).sort(byLabel);
    const values = view.properties.filter((p) => p.PropertyKind === 'datatype' && inWorld(p) && p.PropertyId !== property).map((p) => ({ id: p.PropertyId, label: p.Label, row: p })).sort(byLabel);
    const worksOut = new Set((view.definitions || []).map((d) => d.ClassDefinitionId));
    const classes = view.classes.filter((c) => !worksOut.has(c.id) && (c.in !== false || [was?.DomainClass, was?.RangeClass].includes(c.id))).map((c) => ({ id: c.id, label: c.label ?? c.id })).sort(byLabel);
    const stated = !was ? 0 : form === 'link' ? view.links.filter((l) => l.stated && l.property === property).length : view.values.filter((v) => !v.derived && v.property === property).length;
    // How it relates to other kinds: an inverse is read from either side (a world file may say it of one of the two), and two kinds never together are a pair.
    // (one of the platform's, or a chain that runs through a class, which a change cannot say, is shown and stays)
    const related = (kind) => (!was ? [] : view.axioms.filter((a) => a.kind === kind && (a.property === property || ((kind === 'inverse' || kind === 'disjoint') && a.first === property)))
      .map((a) => ({ id: a.property === property ? a.first : a.property, second: a.second ?? null, own: a.carried === true && !a.through && !a.from })).filter((a, i, all) => all.findIndex((b) => b.id === a.id && b.second === a.second) === i));
    const had = Object.fromEntries(AXIOMS.map((k) => [k, related(k)]));
    const kept = { subproperty: had.subproperty.map((a) => a.id), disjoint: had.disjoint.map((a) => a.id) };      // (these two may be said of several: each a chip with its x)

    const box = doc.createElement('aside');
    box.id = 'kind-editor';
    box.setAttribute('role', 'dialog');
    const el = (sel) => box.querySelector(sel), all = (sel) => [...box.querySelectorAll(sel)];

    // ---- a list with a box for a new one: the classes, or the kinds of link
    const picker = (name, label, rows, value, { none, fresh, like }) => `<span class="ke-pick" data-ke-pick="${name}"><select data-ke="${name}" aria-label="${esc(label)}"><option value="">${esc(none)}</option>` +
      `${rows.map((r) => `<option value="${esc(r.id)}"${r.id === value ? ' selected' : ''}>${esc(r.label)}</option>`).join('')}<option value="${NEW}">${esc(fresh)}</option></select>` +
      `<input type="text" data-ke="${name}-new" autocomplete="off" placeholder="${esc(like)}" aria-label="${esc(label)}" hidden></span>`;
    const classPicker = (name, label, value) => picker(name, label, classes, value, { none: words('kind-edit-anything'), fresh: words('kind-edit-class-new'), like: words('kind-edit-class-like') });
    const kindPicker = (name, label, value, without = []) => picker(name, label, links.filter((l) => l.id === value || (l.id !== property && !without.includes(l.id))), value, { none: words('kind-edit-pick'), fresh: words('add-thing-words'), like: words('add-thing-words-like') });
    // What one says: null (nothing), { id }, or { fresh } (new words; '' while the box is empty).
    const picked = (name) => { const s = el(`[data-ke="${name}"]`); return !s || s.value === '' ? null : s.value === NEW ? { fresh: el(`[data-ke="${name}-new"]`).value.trim() } : { id: s.value }; };
    const wordsPicked = (name) => { const p = picked(name); return !p ? '' : p.id ? labelOf(p.id) : p.fresh; };

    const row = (label, inner) => `<div class="ke-row"><span class="ke-label">${esc(label)}</span><div class="ke-in">${inner}</div></div>`;
    const text = (name, label, value, like) => `<label class="ke-row"><span class="ke-label">${esc(label)}</span><input type="text" data-ke="${name}" autocomplete="off" value="${esc(value ?? '')}" placeholder="${esc(like)}"></label>`;
    const heldSelect = (label, value) => `<select data-ke="holds" aria-label="${esc(label)}">${HELD.map(([v, key]) => `<option value="${esc(v)}"${v === value ? ' selected' : ''}>${esc(words(key))}</option>`).join('')}</select>`;
    const chips = (kind) => kept[kind].map((id) => `<span class="ke-chip" data-ke-has="${esc(id)}">${esc(labelOf(id))}${had[kind].some((a) => a.id === id && !a.own) ? '' : `<button type="button" data-ke-drop="${esc(kind)}" data-id="${esc(id)}" title="${esc(words('remove'))}" aria-label="${esc(words('remove'))}">×</button>`}</span>`).join('');
    const inside = {
      inverse: () => kindPicker('inverse', words('kind-edit-inverse'), had.inverse[0]?.id),
      subproperty: () => `<span class="ke-chips">${chips('subproperty')}</span>${kindPicker('subproperty', words('kind-edit-subproperty'), null, kept.subproperty)}`,
      disjoint: () => `<span class="ke-chips">${chips('disjoint')}</span>${kindPicker('disjoint', words('kind-edit-disjoint'), null, kept.disjoint)}`,
      chain: () => `${kindPicker('chain-first', words('kind-edit-chain'), had.chain[0]?.id)}<span class="ke-then">${esc(words('kind-edit-then'))}</span>${kindPicker('chain-second', words('kind-edit-then'), had.chain[0]?.second)}`,
    };
    const switchRow = (name, on) => `<div class="ke-switch" data-ke-switch="${name}"><label><input type="checkbox" data-ke="${name}-on"${on ? ' checked' : ''}><b>${esc(words(`kind-edit-${name}`))}</b><small>${OWL[name]}</small></label><p class="ke-like"></p>${inside[name] ? `<div class="ke-inside" hidden>${inside[name]()}</div>` : ''}</div>`;

    const bodies = {
      link: () => text('back', words('kind-edit-back'), was?.InverseWording, words('kind-edit-back-like')) +
        `<p class="ke-like ke-under" data-ke-back></p>` +
        row(words('kind-edit-from'), classPicker('from', words('kind-edit-from'), was?.DomainClass)) + row(words('kind-edit-to'), classPicker('to', words('kind-edit-to'), was?.RangeClass)) +
        row(words('kind-edit-each'), `<span class="ke-seg" role="radiogroup" aria-label="${esc(words('kind-edit-each'))}">${[['many', 'kind-edit-many', was?.HasOneCurrentValue !== true], ['one', 'kind-edit-one', was?.HasOneCurrentValue === true]].map(([v, key, on]) => `<label><input type="radio" name="ke-each-${n}" data-ke="each" value="${v}"${on ? ' checked' : ''}><span>${esc(words(key))}</span></label>`).join('')}</span>`) +
        `<div class="ke-switches">${switchRow('symmetric', was?.IsSymmetric === true)}${switchRow('transitive', was?.IsTransitive === true)}${AXIOMS.map((k) => switchRow(k, had[k].length > 0)).join('')}</div>`,
      value: () => row(words('kind-edit-holds'), heldSelect(words('kind-edit-holds'), was ? HOLDS[was.Datatype] : 'text')) + row(words('kind-edit-of'), classPicker('from', words('kind-edit-of'), was?.DomainClass)),
      formula: () => row(words('kind-edit-gives'), heldSelect(words('kind-edit-gives'), was ? HOLDS[was.Datatype] : 'number')) + row(words('kind-edit-of'), classPicker('from', words('kind-edit-of'), was?.DomainClass)) +
        `<label class="ke-formula"><span class="ke-label">${esc(words('kind-edit-formula'))}</span><textarea data-ke="formula" rows="4" spellcheck="false" autocapitalize="off" autocomplete="off" placeholder="${esc(words('kind-edit-formula-like', { open: '{{', close: '}}' }))}">${esc(was?.ValueFormula ?? '')}</textarea></label>` +
        `<p class="ke-said" role="alert" data-ke-said hidden></p><div class="ke-names" role="listbox" aria-label="${esc(words('kind-edit-names'))}" hidden></div>` +
        `<p class="ke-like ke-hint">${esc(words('kind-edit-formula-about', { open: '{{' }))}</p><div class="ke-functions">${FUNCTIONS.map(([id, put]) => `<button type="button" data-ke-put="${esc(put)}" title="${esc(words(`kind-edit-fn-${id}`))}">${esc(put.replace(/\(.*$/, ''))}</button>`).join('')}</div>`,
    };
    const LIKE = { link: 'add-thing-words-like', value: 'kind-edit-value-like', formula: 'kind-edit-worked-like' };

    const title = was ? was.Label : words('kind-edit-new');
    box.setAttribute('aria-label', title);
    box.innerHTML = `<form novalidate>
      <div class="ke-head"><h2>${esc(title)}</h2><button type="button" class="ke-x" data-ke-cancel title="${esc(words('close'))}" aria-label="${esc(words('close'))}">×</button></div>
      ${fixed ? `<p class="ke-fixed">${esc(words('kind-edit-platform', { name: was.Label }))}</p>` : ''}
      ${was ? '' : `<div class="ke-seg ke-make" role="radiogroup" aria-label="${esc(words('kind-edit-make'))}">${['link', 'value', 'formula'].map((m) => `<label><input type="radio" name="ke-make-${n}" data-ke-make value="${m}"${m === form ? ' checked' : ''}><span>${esc(words(`kind-edit-make-${m}`))}</span></label>`).join('')}</div>`}
      ${text('words', words('kind-edit-words'), was?.Label, words(LIKE[form]))}
      <p class="ke-like ke-under" data-ke-says hidden></p>
      <div class="ke-body"></div>
      <div class="ke-foot"><p class="ke-said" role="alert" data-ke-said hidden></p><div class="ke-about"></div>
        <span class="ke-buttons"><button type="button" data-ke-cancel>${esc(words(fixed ? 'close' : 'add-thing-cancel'))}</button>${fixed ? '' : `<button type="submit" class="ke-save" data-ke-save>${esc(words('kind-edit-save'))}</button>`}</span></div>
    </form>`;
    const label = el('[data-ke="words"]');
    const said = () => label.value.trim();

    // (what the world says of a formula is said under its box; the rest at the foot, over the buttons)
    function say(message) {
      for (const p of all('[data-ke-said]')) { p.hidden = true; p.textContent = ''; }
      const p = all('[data-ke-said]')[0];
      p.textContent = message; p.hidden = !message;
      if (message) p.scrollIntoView({ block: 'nearest' });
    }
    function about(armed = false) {
      el('.ke-about').innerHTML = !was ? '' : armed
        ? `<span>${esc(words('kind-edit-remove-sure', { name: was.Label, count: stated }))}</span> <button type="button" class="ke-danger" data-ke-remove-yes>${esc(words('kind-edit-remove-yes'))}</button> <button type="button" data-ke-remove-no>${esc(words('kind-edit-remove-no'))}</button>`
        : `${form === 'formula' ? '' : `<span>${esc(words('kind-edit-stated', { count: stated }))}</span>`}${fixed ? '' : `<button type="button" class="ke-link" data-ke-remove>${esc(words('kind-edit-remove'))}</button>`}`;
    }

    // ---- the examples: what each switch means, said of the first fact stated with this kind, or of the line it was opened from
    const first = was ? view.links.find((l) => l.stated && l.property === property) : null;
    const ends = between ?? (first ? [first.subject, first.object] : null);
    const A = ends ? nameOf(ends[0]) : words('kind-edit-a'), B = ends ? nameOf(ends[1]) : words('kind-edit-b');
    const further = was && ends ? view.links.find((l) => l.stated && l.property === property && l.subject === ends[1] && l.object !== ends[0]) : null;
    const C = further ? nameOf(further.object) : words('kind-edit-c');
    const fact = (a, w, b) => `${a} ${w || '…'} ${b}`;
    function examples() {
      const says = el('[data-ke-says]');
      says.hidden = !(form === 'link' && !was && between);
      if (!says.hidden) says.textContent = words('kind-edit-says', { sentence: fact(A, said(), B) });
      if (form !== 'link') return;
      const w = said(), back = el('[data-ke="back"]').value.trim(), like = (name, t) => { el(`[data-ke-switch="${name}"] .ke-like`).textContent = t; };
      const of = (kind) => wordsPicked(kind) || (kept[kind]?.length ? labelOf(kept[kind][0]) : '');
      el('[data-ke-back]').textContent = back ? fact(B, back, A) : words('kind-edit-back-about');
      like('symmetric', words('kind-edit-if', { one: fact(A, w, B), two: fact(B, w, A) }));
      like('transitive', words('kind-edit-if-and', { one: fact(A, w, B), two: fact(B, w, C), three: fact(A, w, C) }));
      like('inverse', words('kind-edit-if', { one: fact(A, w, B), two: fact(B, of('inverse'), A) }));
      like('subproperty', words('kind-edit-if', { one: fact(A, w, B), two: fact(A, of('subproperty'), B) }));
      like('disjoint', words('kind-edit-clash', { one: fact(A, w, B), two: fact(A, of('disjoint'), B) }));
      like('chain', words('kind-edit-if-and', { one: fact(A, wordsPicked('chain-first'), words('kind-edit-c')), two: fact(words('kind-edit-c'), wordsPicked('chain-second'), B), three: fact(A, w, B) }));
      for (const k of AXIOMS) el(`[data-ke-switch="${k}"] .ke-inside`).hidden = !el(`[data-ke="${k}-on"]`).checked;
    }
    const fresh = () => { for (const s of all('.ke-pick select')) { const i = s.nextElementSibling; i.hidden = s.value !== NEW; } };
    function body() {
      el('.ke-body').innerHTML = bodies[form]();
      label.placeholder = words(LIKE[form]);
      // (what is the platform's own is read, not changed; a relation the platform says is not taken back)
      if (fixed) for (const i of all('input, select, textarea, .ke-functions button, .ke-chip button')) i.disabled = true;
      for (const k of AXIOMS) if (form === 'link' && had[k].some((a) => !a.own)) for (const i of all(`[data-ke="${k}-on"]${k === 'inverse' || k === 'chain' ? `, [data-ke-switch="${k}"] .ke-inside select` : ''}`)) i.disabled = true;
      fresh(); examples(); about();
    }
    const snapshot = () => JSON.stringify([form, all('input, select, textarea').map((i) => (i.type === 'checkbox' || i.type === 'radio' ? i.checked : i.value)), kept]);

    // ---- a Save: what was changed, each said as what it is
    // What is missing is said here, with the caret put where it goes; what the world will not have is the world's to say.
    const missing = (message, name) => { say(message); el(`[data-ke="${name}"]`)?.focus(); return null; };
    function changes() {
      const words1 = said();
      if (!words1) return missing(words('kind-edit-no-words'), 'words');
      const me = was ? property : words1, ops = [], of = {};
      for (const name of form === 'link' ? ['from', 'to'] : ['from']) {
        const p = picked(name);
        if (p?.fresh === '') return missing(words('kind-edit-no-class'), `${name}-new`);
        const value = p ? p.id ?? p.fresh : null, before = (name === 'from' ? was?.DomainClass : was?.RangeClass) ?? null;
        if (was ? value !== before : value !== null) of[name] = value;
      }
      if (form === 'formula') {
        const formula = el('[data-ke="formula"]').value.trim(), bare = (f) => String(f ?? '').trim().replace(/^=\s*/, ''), gives = el('[data-ke="holds"]').value;
        if (!bare(formula)) return missing(words('kind-edit-no-formula'), 'formula');
        if (!was) {
          if (picked('from')?.fresh && !view.classes.some((c) => same(c.label, of.from) || same(c.id, of.from))) ops.push({ op: 'class', label: of.from });
          return [...ops, { op: 'derive', label: words1, formula, datatype: gives, ...(of.from ? { of: of.from } : {}) }];
        }
        const d = { ...(bare(formula) === bare(was.ValueFormula) ? {} : { formula }), ...(words1 === was.Label ? {} : { label: words1 }) };
        const k = { ...(gives === HOLDS[was.Datatype] ? {} : { datatype: gives }), ...of };
        if (Object.keys(d).length) ops.push({ op: 'derive', property, ...d });
        if (Object.keys(k).length) ops.push({ op: 'kind', property, ...k });
        return ops;
      }
      const says = { ...(was && words1 === was.Label ? {} : { label: words1 }), ...of };
      if (form === 'value') {
        const holds = el('[data-ke="holds"]').value;
        if (!was || holds !== HOLDS[was.Datatype]) says.datatype = holds;
        return Object.keys(says).length ? [{ op: 'kind', ...(was ? { property } : {}), ...says }] : [];
      }
      const back = el('[data-ke="back"]').value.trim(), single = el('[data-ke="each"][value="one"]').checked;
      if (back !== (was?.InverseWording ?? '')) says.inverseLabel = back || null;
      if (single !== (was?.HasOneCurrentValue === true)) says.single = single;
      for (const [k, field] of [['symmetric', 'IsSymmetric'], ['transitive', 'IsTransitive']]) { const on = el(`[data-ke="${k}-on"]`).checked; if (on !== (was?.[field] === true)) says[k] = on; }
      // The relations: the ones taken back, then the kinds made in new words, then the ones said.
      const gone = [], made = new Map(), new1 = [];
      const other = (name) => {
        const p = picked(name);
        if (p.id) return p.id;
        if (same(p.fresh, words1)) return me;
        const there = view.properties.find((x) => same(x.Label, p.fresh));
        if (there) return there.PropertyId;
        made.set(p.fresh.toLowerCase(), p.fresh);
        return p.fresh;
      };
      for (const kind of AXIOMS) {
        const on = el(`[data-ke="${kind}-on"]`).checked, name = words(`kind-edit-${kind}`), want = [];
        if (on) {
          const parts = kind === 'chain' ? ['chain-first', 'chain-second'] : [kind], several = !!kept[kind];
          if (several) want.push(...kept[kind].map((id) => ({ id, second: null })));
          for (const p of parts) { const v = picked(p); if (v?.fresh === '' || (!v && !(several && kept[kind].length))) return missing(words('kind-edit-no-pick', { what: name }), v ? `${p}-new` : p); }
          if (picked(parts[0])) want.push({ id: other(parts[0]), second: kind === 'chain' ? other(parts[1]) : null });
        }
        const op = (a, is) => ({ op: 'axiom', kind, property: me, first: a.id, ...(a.second ? { second: a.second } : {}), on: is });
        for (const a of had[kind]) if (a.own && !want.some((b) => b.id === a.id && b.second === a.second)) gone.push(op(a, false));
        for (const b of want) if (!had[kind].some((a) => a.id === b.id && a.second === b.second)) new1.push(op(b, true));
      }
      ops.push(...gone);
      if (!was || Object.keys(says).length) ops.push({ op: 'kind', ...(was ? { property } : {}), ...says });
      ops.push(...[...made.values()].map((l) => ({ op: 'kind', label: l })), ...new1);
      if (!was && between) ops.push({ op: 'state', subject: between[0], property: me, object: between[1] });
      return ops;
    }
    let busy = false;
    async function send(ops) {
      if (busy) return;
      busy = true; say('');
      const buttons = all('[data-ke-save], [data-ke-remove-yes]');
      for (const b of buttons) b.disabled = true;
      try { await edit(ops); } catch (e) { busy = false; if (box.isConnected) { for (const b of buttons) b.disabled = false; say(e.message); } return; }
      const label1 = said();
      if (box.isConnected) mine.close();
      done?.({ label: label1, property });
    }
    function save() {
      if (fixed || busy) return;
      const ops = changes();
      if (!ops) return;
      if (ops.length) send(ops); else mine.close();
    }

    // ---- the formula box: after {{ the names it can use, by their ids and their words; after a link and a dot, the values of what it leads to
    let at = 0;                                  // the one of the list the arrows are on
    const typing = () => { const f = el('[data-ke="formula"]'); return f && /\{\{(\w*)(?:(\.)(\w*))?$/.exec(f.value.slice(0, f.selectionStart)); };
    function names() {
      const list = el('.ke-names'), m = typing();
      if (!list) return;
      const typed = m ? (m[2] ? m[3] : m[1]).toLowerCase() : '', fits = (x) => x.id.toLowerCase().includes(typed) || x.label.toLowerCase().includes(typed);
      const link = m?.[2] ? links.find((l) => l.id === m[1]) : null, leads = (v) => (blank(v.row.DomainClass) ? 1 : v.row.DomainClass === link.row.RangeClass ? 0 : 2);
      const offered = !m ? [] : m[2] ? (link ? values.filter(fits).sort((a, b) => leads(a) - leads(b)) : []) : [...values, ...links].filter(fits);
      at = Math.max(0, Math.min(at, offered.length - 1));
      list.hidden = !offered.length;
      list.innerHTML = offered.map((x, i) => `<button type="button" role="option" tabindex="-1" aria-selected="${i === at}" data-ke-name="${esc(x.id)}"><code>${esc(x.id)}</code><span>${esc([x.label, [x.row.DomainClass, x.row.RangeClass].filter((c) => !blank(c)).map((c) => classes.find((k) => k.id === c)?.label ?? c).join(' → ')].filter(Boolean).join(' · '))}</span></button>`).join('');
      list.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
    }
    function put(text1, back = 0) {
      const f = el('[data-ke="formula"]'), to = f.selectionEnd;
      f.setRangeText(text1, f.selectionStart - back, to, 'end');
      f.focus(); at = 0; names();
    }
    // (a link is followed by a dot and a value of its other end, except in a COUNT, which counts the links)
    function take(id) {
      const f = el('[data-ke="formula"]'), m = typing();
      if (!m) return;
      const before = f.value.slice(0, f.selectionStart - m[0].length), after = f.value.slice(f.selectionEnd), goesOn = !m[2] && links.some((l) => l.id === id) && !/COUNT\(\s*$/i.test(before);
      put(goesOn ? `${id}.` : after.startsWith('}}') ? id : `${id}}}`, (m[2] ? m[3] : m[1]).length);
      if (!goesOn && after.startsWith('}}')) { f.selectionStart = f.selectionEnd += 2; names(); }
    }

    box.addEventListener('submit', (e) => { e.preventDefault(); save(); });
    box.addEventListener('input', (e) => { examples(); if (e.target.dataset.ke === 'formula') { at = 0; names(); } });
    box.addEventListener('change', (e) => {
      if (e.target.dataset.keMake !== undefined) { form = e.target.value; say(''); body(); label.focus(); return; }
      fresh(); examples();
      if (e.target.matches('.ke-pick select') && e.target.value === NEW) e.target.nextElementSibling.focus();
    });
    box.addEventListener('pointerdown', (e) => { if (e.target.closest('.ke-names, .ke-functions')) e.preventDefault(); });       // (the caret stays in the formula)
    box.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) { if (e.target.dataset.ke === 'formula') names(); return; }
      const d = b.dataset;
      if (d.keCancel !== undefined) mine.close();
      else if (d.keDrop) { kept[d.keDrop] = kept[d.keDrop].filter((id) => id !== d.id); b.closest('.ke-chip').remove(); examples(); }
      else if (d.keName) take(d.keName);
      else if (d.kePut) put(d.kePut);
      else if (d.keRemove !== undefined) about(true);
      else if (d.keRemoveNo !== undefined) about();
      else if (d.keRemoveYes !== undefined) send([{ op: 'remove', table: 'Properties', key: property }]);
    });
    box.addEventListener('keydown', (e) => {
      const list = el('.ke-names');
      if (e.target.dataset.ke !== 'formula' || !list || list.hidden) return;
      const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
      if (step) { e.preventDefault(); at = (at + step + list.children.length) % list.children.length; names(); }
      else if (e.key === 'Enter' || e.key === 'Tab') { e.preventDefault(); take(list.children[at].dataset.keName); }
    });
    // Escape puts the list of names away first, then the panel, wherever the caret is: in this page or in the one the panel is drawn in.
    const escape = (e) => {
      if (e.key !== 'Escape') return;
      e.preventDefault(); e.stopPropagation();
      const list = el('.ke-names');
      if (list && !list.hidden) list.hidden = true; else mine.close();
    };
    const docs = new Set([doc, document]);
    for (const d of docs) d.addEventListener('keydown', escape, true);
    const gone = () => mine.close();
    window.addEventListener('pagehide', gone);
    const mine = {
      property, say, isDirty: () => !fixed && snapshot() !== untouched,
      close: () => {
        now = null;
        for (const d of docs) d.removeEventListener('keydown', escape, true);
        window.removeEventListener('pagehide', gone);
        box.remove();
        closed?.();
      },
    };

    if (!doc.getElementById('kind-editor-style')) { const style = doc.createElement('style'); style.id = 'kind-editor-style'; style.textContent = CSS_TEXT; doc.head.append(style); }
    body();
    doc.body.append(box);
    if (anchor?.isConnected && win.innerWidth > 700) {
      const r = placeOf(anchor, win), under = (left) => Math.max(0, Math.min(r.right, left + WIDTH) - Math.max(r.left, left));
      if (under(8) < under(win.innerWidth - WIDTH - 8)) box.classList.add('at-left');
    }
    const untouched = snapshot();
    now = mine;
    if (!fixed) label.focus({ preventScroll: true });
    return box;
  }

  // Its looks, put once in the page it is drawn in.
  const CSS_TEXT = `#kind-editor { position: fixed; z-index: 300; top: 8px; right: 8px; box-sizing: border-box; width: ${WIDTH}px; max-height: calc(100vh - 16px); margin: 0; padding: 0; overflow: hidden auto; border: 1px solid #cdd8e3; border-radius: 14px;
  background: #fff; color: #1c2a3a; color-scheme: light; box-shadow: 0 18px 44px rgba(0,0,0,.28); font: 14px/1.35 Figtree, system-ui, sans-serif; text-align: left; }
#kind-editor.at-left { right: auto; left: 8px; }
@media (max-width: 700px) { #kind-editor, #kind-editor.at-left { top: auto; left: 0; right: 0; bottom: 0; width: 100%; max-height: calc(100vh - 28px); border-width: 1px 0 0; border-radius: 14px 14px 0 0; } }
#kind-editor form { display: block; margin: 0; padding: 0 16px; }
#kind-editor [hidden] { display: none !important; }
#kind-editor p { margin: 0; }
#kind-editor h2 { margin: 0; font-family: inherit; font-size: 17px; font-weight: 700; line-height: 1.2; text-transform: none; letter-spacing: normal; color: inherit; overflow-wrap: anywhere; }
#kind-editor button { width: auto; height: auto; padding: 5px 14px; border: 1px solid #b8c2cc; border-radius: 999px; background: #fff; color: inherit; font: inherit; line-height: inherit; cursor: pointer; }
#kind-editor button:hover { border-color: #17635a; }
#kind-editor :is(button, input, select, textarea):focus-visible { outline: 2px solid #17635a; outline-offset: 1px; }
#kind-editor button:disabled { opacity: .5; cursor: default; }
#kind-editor :is(select, textarea, input[type="text"]) { box-sizing: border-box; width: 100%; min-width: 0; margin: 0; padding: 5px 11px; border: 1px solid #b8c2cc; border-radius: 999px; background: #fff; color: inherit; font: inherit; }
#kind-editor :is(select, textarea, input[type="text"]):disabled { background: #f4f6f8; opacity: 1; }
#kind-editor input:is([type="checkbox"], [type="radio"]) { width: auto; margin: 0; accent-color: #17635a; }
#kind-editor .ke-head { position: sticky; top: 0; z-index: 1; display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 0 -16px; padding: 12px 16px 8px; background: #fff; }
#kind-editor button.ke-x { border: 0; padding: 0 6px; font-size: 20px; line-height: 1; color: #6b7682; }
#kind-editor .ke-fixed { margin: 0 0 10px; padding: 7px 11px; border-radius: 10px; background: #eef3f2; }
#kind-editor .ke-make { margin: 0 0 10px; }
#kind-editor .ke-row { display: grid; grid-template-columns: 76px minmax(0, 1fr); align-items: center; gap: 8px; margin: 0 0 8px; }
#kind-editor .ke-label { color: #5a6877; font-size: 13px; }
#kind-editor .ke-pick { display: grid; gap: 5px; min-width: 0; }
#kind-editor .ke-like { color: #5a6877; font-size: 12.5px; line-height: 1.3; overflow-wrap: anywhere; }
#kind-editor .ke-under { margin: -4px 0 8px 84px; } #kind-editor .ke-under:empty { display: none; }
#kind-editor .ke-seg { display: inline-flex; max-width: 100%; border: 1px solid #b8c2cc; border-radius: 999px; overflow: hidden; }
#kind-editor .ke-seg label { position: relative; display: block; margin: 0; cursor: pointer; } #kind-editor .ke-seg input { position: absolute; opacity: 0; }
#kind-editor .ke-seg span { display: block; padding: 4px 14px; } #kind-editor .ke-seg input:checked + span { background: #17635a; color: #fff; } #kind-editor .ke-seg input:focus-visible + span { outline: 2px solid #17635a; outline-offset: -4px; outline-color: #9fd3c7; }
#kind-editor .ke-switches { margin: 4px 0 0; border-top: 1px solid #e0e6ec; }
#kind-editor .ke-switch { padding: 7px 0; border-bottom: 1px solid #eef1f4; }
#kind-editor .ke-switch > label { display: flex; align-items: baseline; gap: 8px; margin: 0; cursor: pointer; } #kind-editor .ke-switch > label input { align-self: center; }
#kind-editor .ke-switch > label b { font-weight: 600; } #kind-editor .ke-switch > label small { margin-left: auto; color: #7a8794; font: 11px/1.3 ui-monospace, Menlo, monospace; }
#kind-editor .ke-switch > .ke-like { padding-left: 21px; }
#kind-editor .ke-inside { display: flex; flex-wrap: wrap; align-items: center; gap: 5px 7px; padding: 5px 0 1px 21px; } #kind-editor .ke-inside .ke-pick { flex: 1 1 110px; }
#kind-editor .ke-chips { display: flex; flex-wrap: wrap; gap: 5px; } #kind-editor .ke-chips:empty { display: none; }
#kind-editor .ke-chip { display: inline-flex; align-items: center; gap: 3px; padding: 2px 10px; border-radius: 999px; background: #e3efec; } #kind-editor .ke-chip button { padding: 0 2px; border: 0; background: none; line-height: 1; }
#kind-editor .ke-formula { display: grid; gap: 4px; margin: 0 0 6px; } #kind-editor .ke-formula textarea { padding: 8px 11px; border-radius: 10px; font: 13px/1.45 ui-monospace, Menlo, monospace; resize: vertical; }
#kind-editor .ke-names { max-height: 168px; overflow: auto; margin: 0 0 6px; border: 1px solid #cdd8e3; border-radius: 10px; }
#kind-editor .ke-names button { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 8px; width: 100%; padding: 4px 11px; border: 0; border-radius: 0; text-align: left; } #kind-editor .ke-names button[aria-selected="true"], #kind-editor .ke-names button:hover { background: #e3efec; }
#kind-editor .ke-names code { padding: 0; background: none; color: inherit; font: 12.5px/1.4 ui-monospace, Menlo, monospace; } #kind-editor .ke-names span { color: #5a6877; font-size: 12px; }
#kind-editor .ke-functions { display: flex; flex-wrap: wrap; gap: 4px; margin: 5px 0 0; } #kind-editor .ke-functions button { padding: 2px 8px; font: 11.5px/1.5 ui-monospace, Menlo, monospace; }
#kind-editor .ke-said { margin: 0 0 6px; color: #b3261e; overflow-wrap: anywhere; } #kind-editor .ke-foot .ke-said { flex: 1 0 100%; margin: 0; }
#kind-editor .ke-foot { position: sticky; bottom: 0; display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 10px -16px 0; padding: 10px 16px 12px; border-top: 1px solid #e0e6ec; background: #fff; }
#kind-editor .ke-about { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; flex: 1 1 130px; color: #5a6877; font-size: 13px; } #kind-editor .ke-about button { padding: 3px 11px; }
#kind-editor .ke-about button.ke-link { padding: 0; border: 0; border-radius: 0; background: none; text-decoration: underline; text-underline-offset: 3px; } #kind-editor button.ke-danger { border-color: #b3261e; color: #b3261e; }
#kind-editor .ke-buttons { display: inline-flex; gap: 8px; margin-left: auto; }
#kind-editor button.ke-save { border-color: #17635a; background: #17635a; color: #fff; font-weight: 600; }`;

  root.KindEditor = { open, close, isOpen: () => !!now };
})(window);
