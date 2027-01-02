// The editor of a class (owner, 2027-01-01: "There should be a pencil on the class in the graph just like the other tripples where we can edit/change it", "We sholud be able to explore ALL of
// the elements of the open world ... We need to be able to change it coherently"): one panel, the same wherever a class is met. A class's circle in the graph opens it, and the class on
// somebody's card (notes/the-graph-as-a-world-builder.md, piece 5). It stands where the editor of a kind of fact does (kind-editor.js), and looks like it.
//   ClassEditor.open({ view, words, edit, library, class, anchor?, done?, closed? })
//     view: the answer of GET /api/world; words(key, values): its texts
//     edit(ops) -> Promise: it makes the change; what the world refuses is thrown, and is said here with everything typed kept
//     library(): the promise of the answer of GET /api/pictures, asked when the pictures are opened
//     class: the id of a class, one somebody is stated to be or one the world works out (view.definitions)
//     anchor: what it was opened from (an element): the panel stands on the other side when it would cover it
//     done({ label }): after a Save; closed(): whenever it goes
//   It answers false, and stays on what it has, when it is open with something changed and not saved.
// A Save is ONE list of changes, so one Undo takes it back. It decides nothing about facts: who is concluded to be one, and why, is the world's answer. What the world works a class out from
// is a row of ClassDefinitions, as a world file says it (worlds/README.md, "Classes the world works out"): the shapes with one kind of fact are made and changed here, any other is read.
(function (root) {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const blank = (v) => v === null || v === undefined || String(v).trim() === '';
  const same = (a, b) => String(a ?? '').trim().toLowerCase() === String(b ?? '').trim().toLowerCase();
  const byLabel = (a, b) => a.label.localeCompare(b.label, undefined, { sensitivity: 'base' });
  const NEW = '+new';                            // (the entry of a list that opens its box: no id has a plus)
  const WIDTH = 380;
  let now = null;                                // the one that is open

  // It is drawn in the outermost page of this site: a card in a frame of its own is too small for it.
  function outermost() {
    let w = window;
    try { while (w.parent !== w && w.parent.document?.body) w = w.parent; } catch { /* a page of another site is around this one */ }
    return w;
  }
  function placeOf(el, win) {
    const r = el.getBoundingClientRect();
    let x = r.left;
    for (let w = el.ownerDocument.defaultView; w !== win; w = w.parent) x += w.frameElement.getBoundingClientRect().left;
    return { left: x, right: x + r.width };
  }
  // The picture chooser of that page (picture-pick.js listens in the page it is in).
  const chooserOf = (win) => (win.PicturePick ? Promise.resolve(win.PicturePick) : new Promise((done, failed) => {
    const s = win.document.createElement('script');
    s.src = new URL('/picture-pick.js', location.href).href;
    s.onload = () => done(win.PicturePick); s.onerror = () => failed(new Error(`${s.src} could not be read`));
    win.document.head.append(s);
  }));

  // What a class the world works out is, in words: the same equation the graph's hover says, with a least number read from the side it is counted on.
  function formulaOf(view, d) {
    const parts = [], kind = (id) => view.properties.find((p) => p.PropertyId === id)?.Label ?? id, list = (v) => String(v).split(/,\s*/);
    const named = (id) => view.classes.find((c) => c.id === id)?.label ?? view.definitions.find((x) => x.ClassDefinitionId === id)?.Label ?? id;
    if (!blank(d.IntersectionOf)) parts.push(list(d.IntersectionOf).map(named).join(', '));
    if (!blank(d.UnionOf)) parts.push(list(d.UnionOf).map(named).join(' or '));
    if (!blank(d.OnProperty)) {
      const what = kind(d.OnProperty), n = blank(d.MinCountFrom) ? d.MinCount : view.world[String(d.MinCountFrom).split('.').pop()], of = blank(d.OnClass) ? '' : ` ${named(d.OnClass)}`;
      if (!blank(d.MinCountFrom) || !blank(d.MinCount)) parts.push(d.OnInverse === true ? `≥ ${n}${of} that ${what} it` : Number(n) === 1 ? `${what} ${of.trim() || 'something'}` : `${what} ≥ ${n}${of}`);
      else if (!blank(d.MaxCount)) parts.push(d.OnInverse === true ? (Number(d.MaxCount) === 0 ? `nobody that ${what} it` : `≤ ${d.MaxCount}${of} that ${what} it`) : `${what} ≤ ${d.MaxCount}${of}`);
      else if (!blank(d.SomeValuesFrom)) parts.push(`${what} some ${named(d.SomeValuesFrom)}`);
      else if (!blank(d.AllValuesFrom)) parts.push(`${what} only ${named(d.AllValuesFrom)}`);
      else if (!blank(d.HasValue)) parts.push(`${what} ${view.individuals.find((i) => i.id === d.HasValue)?.label ?? d.HasValue}`);
      else if (!blank(d.CompareOp)) parts.push(`${kind(d.CompareValue)} ${d.CompareOp} ${kind(d.CompareToValue)} (${what})`);
      else parts.push(`${what} something`);
    }
    const out = blank(d.NotIn) ? '' : d.IsClosedWorld === true ? `, and none of ${list(d.NotIn).map(named).join(', ')}` : `, and not ${list(d.NotIn).map(named).join(', not ')}`;
    return parts.join(' with ') + out;
  }
  // The shapes this panel makes: it has a kind of link, to anything or to one of a class, once or at least so many times.
  const EMPTY = ['IntersectionOf', 'UnionOf', 'HasValue', 'MinCountFrom', 'MaxCount', 'CompareValue', 'CompareOp', 'CompareToValue', 'NotIn', 'AllValuesFrom'];
  const isShape = (d) => !blank(d.OnProperty) && d.OnInverse !== true && d.IsClosedWorld !== true && EMPTY.every((f) => blank(d[f])) && (blank(d.SomeValuesFrom) || blank(d.MinCount));
  const shapeOf = ({ kind, to, least }) => ({ OnProperty: kind, SomeValuesFrom: to && least === 1 ? to : null, MinCount: to && least === 1 ? null : least, OnClass: to && least > 1 ? to : null });

  const close = () => { if (now) now.close(); };

  function open({ view, words, edit, library, class: id, anchor = null, done = null, closed = null }) {
    if (now?.isDirty()) { now.say(words('kind-edit-unsaved')); return false; }
    close();
    const cls = view.classes.find((c) => c.id === id) ?? null, def = view.definitions.find((d) => d.ClassDefinitionId === id) ?? null;
    if (!cls && !def) throw new Error(`${id} is no class of the world`);
    const typeOf = view.properties.find((p) => p.PropertyKind === 'type');
    if (!typeOf) throw new Error('The world has no property that says what somebody is (PropertyKind type)');
    const title = def?.Label ?? cls.label, fixed = (cls && !cls.carried) || (def && def.IsCarried !== true);
    const worksOut = new Set(view.definitions.map((d) => d.ClassDefinitionId)), labelOf = (c) => view.classes.find((x) => x.id === c)?.label ?? c;
    const others = view.classes.filter((c) => c.id !== id && (c.in !== false || c.id === cls?.subClassOf)).map((c) => ({ id: c.id, label: c.label ?? c.id, row: c })).sort(byLabel);
    const links = view.properties.filter((p) => p.PropertyKind === 'object' && (p.IsOutOfOntology !== true || p.PropertyId === def?.OnProperty)).map((p) => ({ id: p.PropertyId, label: p.Label })).sort(byLabel);
    const members = view.isA.filter((m) => m.class === id).map((m) => ({ id: String(m.individual), label: view.individuals.find((i) => i.id === String(m.individual))?.label ?? m.individual, stated: m.stated === true, rules: m.rules ?? [] })).sort(byLabel);
    const stated = members.filter((m) => m.stated);
    // What is changed here and not saved yet: who comes in and who goes out, the classes it is never together with (the ones it lists and the ones that list it), and its picture.
    const gone = new Set(), come = [];
    const never = cls ? [...new Set([...cls.disjointWith, ...cls.disjointSaidBy])].map((c) => ({ id: c, label: labelOf(c), held: cls.disjointSaidBy.includes(c) && view.classes.find((x) => x.id === c)?.carried !== true })) : [];
    let pic;                                     // undefined: as it is; null: none; { picture } of the library or { portrait } of the world's own
    let worked = !!def;
    const readOnly = def && !isShape(def);

    const win = outermost(), doc = win.document, box = doc.createElement('aside');
    box.id = 'class-editor';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', title);
    const el = (sel) => box.querySelector(sel), all = (sel) => [...box.querySelectorAll(sel)];
    const row = (label, inner) => `<div class="ce-row"><span class="ce-label">${esc(label)}</span><div class="ce-in">${inner}</div></div>`;
    const select = (name, label, rows, value, none, fresh = true) => `<select data-ce="${name}" aria-label="${esc(label)}"><option value="">${esc(none)}</option>${rows.map((r) => `<option value="${esc(r.id)}"${r.id === value ? ' selected' : ''}>${esc(r.label)}</option>`).join('')}${fresh ? `<option value="${NEW}">${esc(words('kind-edit-class-new'))}</option>` : ''}</select>` +
      (fresh ? `<input type="text" data-ce="${name}-new" autocomplete="off" placeholder="${esc(words('kind-edit-class-like'))}" aria-label="${esc(label)}" hidden>` : '');
    const x = `<button type="button" title="${esc(words('remove'))}" aria-label="${esc(words('remove'))}">×</button>`;
    const shape = def && !readOnly ? { kind: def.OnProperty, to: def.SomeValuesFrom ?? def.OnClass ?? '', least: Number(def.MinCount ?? 1) } : { kind: '', to: '', least: 1 };
    const workedHtml = readOnly ? `<p class="ce-sentence">${esc(`${title} ≡ ${formulaOf(view, def)}`)}</p>${blank(def.Meaning) ? '' : `<p class="ce-like">${esc(def.Meaning)}</p>`}${def.IsClosedWorld === true ? `<p class="ce-like">${esc(words('world-defined-world-only-hint'))}</p>` : ''}${fixed ? '' : `<p class="ce-like">${esc(words('class-edit-worked-read'))}</p>`}`
      : `${def ? `<p class="ce-sentence">${esc(`${title} ≡ ${formulaOf(view, def)}`)}</p>` : ''}${cls ? `<label class="ce-tick"><input type="checkbox" data-ce="worked-on"${def ? ' checked' : ''}><span>${esc(words('class-edit-worked-on'))}</span></label>` : ''}
        <div class="ce-shape">${row(words('class-edit-has'), select('has', words('class-edit-has'), links, shape.kind, words('kind-edit-pick'), false))}${row(words('class-edit-to'), select('to', words('class-edit-to'), others.filter((c) => !worksOut.has(c.id)), shape.to, words('kind-edit-anything'), false))}${row(words('class-edit-least'), `<input type="number" min="1" step="1" data-ce="least" value="${shape.least}" aria-label="${esc(words('class-edit-least'))}">`)}
        ${stated.length ? `<p class="ce-like">${esc(words('class-edit-takes-back', { count: stated.length }))}</p>` : ''}</div>`;

    box.innerHTML = `<form novalidate>
      <div class="ce-head"><h2>${esc(title)}</h2><button type="button" class="ce-x" data-ce-cancel title="${esc(words('close'))}" aria-label="${esc(words('close'))}">×</button></div>
      ${fixed ? `<p class="ce-fixed">${esc(words('kind-edit-platform', { name: title }))}</p>` : ''}
      <div class="ce-who">${cls ? `<button type="button" class="ce-pic" data-ce-picture aria-expanded="false" title="${esc(words('class-edit-picture', { name: title }))}" aria-label="${esc(words('class-edit-picture', { name: title }))}"></button>` : ''}
        <input type="text" data-ce="name" autocomplete="off" value="${esc(title)}" aria-label="${esc(words('name-label'))}"></div>
      <div class="ce-pictures" hidden></div>
      ${cls ? row(words('class-edit-under'), select('under', words('class-edit-under'), others, cls.subClassOf, words('class-edit-nothing'))) + row(words('class-edit-never'), `<span class="ce-chips" data-ce-nevers></span>${!fixed ? select('never', words('class-edit-never'), others, '', words('class-edit-never-add')) : never.length ? '' : `<span class="ce-like">${esc(words('class-edit-nothing'))}</span>`}`) : ''}
      ${row(words('class-edit-members'), `<span class="ce-chips" data-ce-members></span>${def || fixed ? '' : `<input type="text" data-ce="member" list="ce-names" autocomplete="off" placeholder="${esc(words('class-edit-member-add'))}" aria-label="${esc(words('class-edit-member-add'))}"><datalist id="ce-names">${view.individuals.map((i) => `<option value="${esc(i.label)}">`).join('')}</datalist>`}`)}
      ${fixed && !def ? '' : `<details class="ce-worked"${def ? ' open' : ''}><summary>${esc(words('class-edit-worked'))}</summary>${workedHtml}</details>`}
      <div class="ce-foot"><p class="ce-said" role="alert" hidden></p><div class="ce-about"></div>
        <span class="ce-buttons"><button type="button" data-ce-cancel>${esc(words(fixed ? 'close' : 'add-thing-cancel'))}</button>${fixed ? '' : `<button type="submit" class="ce-save" data-ce-save>${esc(words('kind-edit-save'))}</button>`}</span></div>
    </form>`;
    const name = el('[data-ce="name"]');
    const say = (text) => { const p = el('.ce-said'); p.textContent = text; p.hidden = !text; if (text) p.scrollIntoView({ block: 'nearest' }); };
    const ruleNames = (rules) => rules.map((r) => view.rules.find((q) => q.RuleId === r)?.Label ?? r).join(', ');

    function draw() {
      if (cls) {
        el('[data-ce-nevers]').innerHTML = never.map((c) => `<span class="ce-chip" data-ce-never="${esc(c.id)}"${c.held ? ` title="${esc(words('class-edit-never-said', { name: c.label }))}"` : ''}>${esc(c.label)}${fixed || c.held ? '' : x}</span>`).join('');
        for (const o of el('[data-ce="never"]')?.options ?? []) o.hidden = never.some((c) => c.id === o.value);
        const image = pic === undefined ? cls.image : pic?.image ?? null;
        el('.ce-pic').innerHTML = image ? `<img src="${esc(image)}" alt="">` : `<span>${esc([...title][0].toUpperCase())}</span>`;
      }
      const isIn = members.filter((m) => !(m.stated && gone.has(m.id)) && !come.some((c) => c.id === m.id));
      el('[data-ce-members]').innerHTML = [...isIn.map((m) => `<span class="ce-chip${m.stated ? '' : ' concluded'}" data-ce-member="${esc(m.id)}" title="${esc(m.stated ? words('stated-tag') : def ? words('defined-tag') : words('concluded-by', { rule: ruleNames(m.rules) }))}">${esc(m.label)}${m.stated && !def && !fixed ? x : ''}</span>`),
        ...come.map((c) => `<span class="ce-chip fresh" data-ce-member="${esc(c.id ?? c.label)}">${esc(c.label)}${x}</span>`)].join('');
      const shapes = el('.ce-shape');
      if (shapes) shapes.hidden = !worked;
      const member = el('[data-ce="member"]');
      if (member) member.disabled = worked;
      if (fixed) for (const i of all('input, select, .ce-pic')) i.disabled = true;
    }
    function about(armed = false) {
      if (!fixed) el('.ce-about').innerHTML = armed
        ? `<span>${esc(words('class-edit-remove-sure', { name: title, count: members.length }))}</span> <button type="button" class="ce-danger" data-ce-remove-yes>${esc(words('kind-edit-remove-yes'))}</button> <button type="button" data-ce-remove-no>${esc(words('kind-edit-remove-no'))}</button>`
        : `<button type="button" class="ce-link" data-ce-remove>${esc(words('class-edit-remove'))}</button>`;
    }
    // The pictures, opened and shut by the picture itself: one picked is marked here, for the class wears it only once it is saved.
    const isPicked = (b) => (b.dataset.picturePick !== undefined ? (pic === undefined ? b.getAttribute('aria-pressed') === 'true' : pic?.picture === b.dataset.picturePick) : (pic === undefined ? cls.portrait ?? '' : pic === null ? '' : pic.portrait) === b.dataset.portraitPick);
    const mark = () => { for (const b of all('[data-picture-pick], [data-portrait-pick]')) { const on = isPicked(b); b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); } };
    async function pictures() {
      const at = el('.ce-pictures'), opens = at.hidden;
      at.hidden = !opens; el('.ce-pic').setAttribute('aria-expanded', String(opens));
      if (!opens || at.firstChild) return;
      const html = (lib) => { at.innerHTML = win.PicturePick.html({ key: `class-${id}`, words, library: lib, view, worn: cls.portrait }); mark(); };
      try { await chooserOf(win); html(null); const lib = await library(); if (box.isConnected) html(lib); } catch (e) { console.error(e); if (box.isConnected) { if (win.PicturePick) html(undefined); say(e.message); } }
    }

    // ---- what is typed in a box beside a list, or in the members' box: somebody or something there by that name (whatever the case), or a new one
    const classSaid = (text) => view.classes.find((c) => same(c.label, text) || same(c.id, text)) ?? null;
    function addNever(c) { if (c && !never.some((n) => same(n.label, c.label))) never.push(c); }
    function typedNever() {
      const i = el('[data-ce="never-new"]'), text = i?.value.trim();
      if (!text) return;
      const there = classSaid(text);
      addNever(there ? { id: there.id, label: there.label } : { id: text, label: text, fresh: true });
      i.value = ''; i.hidden = true; el('[data-ce="never"]').value = '';
    }
    function typedMember() {
      const i = el('[data-ce="member"]'), text = i?.value.trim();
      if (!text || worked) return;
      const there = view.individuals.find((p) => same(p.label, text) || same(p.id, text));
      if (there && stated.some((m) => m.id === there.id)) gone.delete(there.id);
      else if (!come.some((c) => same(c.label, there?.label ?? text))) come.push(there ? { id: there.id, label: there.label } : { label: text });
      i.value = '';
    }

    // ---- a Save: what was changed, each said as what it is
    const missing = (message, field) => { say(message); const i = el(`[data-ce="${field}"]`); i.closest('details')?.setAttribute('open', ''); i.focus(); return null; };
    function changes() {
      typedNever(); typedMember(); draw();
      const label = name.value.trim(), ops = [], made = new Map();
      if (!label) return missing(words('add-thing-no-name'), 'name');
      const fresh = (text) => { const there = classSaid(text); if (there) return there.id; if (!made.has(text.toLowerCase())) { made.set(text.toLowerCase(), text); ops.push({ op: 'class', label: text }); } return made.get(text.toLowerCase()); };
      if (cls) {
        const says = {}, under = el('[data-ce="under"]').value, typed = el('[data-ce="under-new"]').value.trim();
        if (label !== cls.label) says.newLabel = label;
        if (under === NEW && !typed) return missing(words('kind-edit-no-class'), 'under-new');
        const broader = under === NEW ? fresh(typed) : under || null;
        if (broader !== (cls.subClassOf ?? null)) says.subClassOf = broader;
        // (it is never together with a class either of the two says it of: a new one is said of this class, and one taken back is taken back where it is said)
        const wants = never.map((c) => (c.fresh ? fresh(c.label) : c.id)), lists = [...cls.disjointWith.filter((c) => wants.includes(c)), ...wants.filter((c) => !cls.disjointWith.includes(c) && !cls.disjointSaidBy.includes(c))];
        if (lists.join() !== cls.disjointWith.join()) says.disjointWith = lists;
        if (Object.keys(says).length) ops.push({ op: 'class', class: id, ...says });
        for (const c of cls.disjointSaidBy) if (!wants.includes(c)) ops.push({ op: 'class', class: c, disjointWith: view.classes.find((k) => k.id === c).disjointWith.filter((k) => k !== id) });
        if (pic !== undefined) ops.push({ op: 'portrait', id, ...(pic?.picture ? { picture: pic.picture } : { portrait: pic?.portrait ?? null }) });
      }
      const out = worked && !def ? stated.map((m) => m.id) : [...gone];
      for (const who of out) ops.push({ op: 'unstate', subject: who, property: typeOf.PropertyId, object: id });
      if (!worked) for (const c of come) ops.push(...(c.id ? [] : [{ op: 'join', label: c.label }]), { op: 'state', ...(c.id ? { subject: c.id } : { subjectNamed: c.label }), property: typeOf.PropertyId, object: id });
      // What works it out, as the row of ClassDefinitions a world file would say.
      if (!worked) { if (def) ops.push({ op: 'remove', table: 'ClassDefinitions', key: id }); return ops; }
      const values = def && label !== def.Label ? { Label: label } : {};
      if (!readOnly) {
        const kind = el('[data-ce="has"]').value, least = Number(el('[data-ce="least"]').value);
        if (!kind) return missing(words('kind-edit-pick'), 'has');
        if (!Number.isInteger(least) || least < 1) return missing(words('class-edit-least-bad'), 'least');
        const says = shapeOf({ kind, to: el('[data-ce="to"]').value || null, least });
        if (!def) { ops.push({ op: 'add', table: 'ClassDefinitions', values: { ClassDefinitionId: id, Label: label, ...Object.fromEntries(Object.entries(says).filter(([, v]) => v !== null)) } }); return ops; }
        const before = shapeOf({ kind: shape.kind, to: shape.to || null, least: shape.least });
        if (Object.keys(says).some((k) => says[k] !== before[k])) Object.assign(values, says);
      }
      if (Object.keys(values).length) ops.push({ op: 'change', table: 'ClassDefinitions', key: id, values });
      return ops;
    }
    let busy = false;
    async function send(ops) {
      if (busy) return;
      busy = true; say('');
      const buttons = all('[data-ce-save], [data-ce-remove-yes]');
      for (const b of buttons) b.disabled = true;
      try { await edit(ops); } catch (e) { busy = false; if (box.isConnected) { for (const b of buttons) b.disabled = false; say(e.message); } return; }
      const label = name.value.trim();
      if (box.isConnected) mine.close();
      done?.({ label });
    }
    const save = () => { if (fixed || busy) return; const ops = changes(); if (!ops) return; if (ops.length) send(ops); else mine.close(); };
    const snapshot = () => JSON.stringify([all('input[data-ce], select').map((i) => (i.type === 'checkbox' ? i.checked : i.value)), never.map((c) => c.label), [...gone], come, pic ?? String(pic)]);

    box.addEventListener('submit', (e) => { e.preventDefault(); save(); });
    box.addEventListener('input', () => say(''));
    box.addEventListener('change', (e) => {
      const field = e.target.dataset.ce;
      if (field === 'worked-on') { worked = e.target.checked; draw(); }
      if (field !== 'under' && field !== 'never') return;
      const i = el(`[data-ce="${field}-new"]`);
      i.hidden = e.target.value !== NEW;
      if (!i.hidden) i.focus();
      else if (field === 'never' && e.target.value) { addNever({ id: e.target.value, label: labelOf(e.target.value), held: never.find((c) => c.id === e.target.value)?.held }); e.target.value = ''; draw(); }
    });
    // (Enter in a box that adds to a list adds to it; in any other it saves)
    box.addEventListener('keydown', (e) => {
      const field = e.target.dataset?.ce;
      if (e.key !== 'Enter' || !e.target.value?.trim() || (field !== 'member' && field !== 'never-new')) return;
      e.preventDefault(); if (field === 'member') typedMember(); else typedNever(); draw();
    });
    box.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      const d = b.dataset, chip = b.closest('.ce-chip');
      if (d.ceCancel !== undefined) mine.close();
      else if (d.cePicture !== undefined) pictures();
      else if (d.picturePick !== undefined || d.portraitPick !== undefined) {
        const image = b.querySelector('img')?.getAttribute('src');
        pic = d.picturePick ? { picture: d.picturePick, image } : d.portraitPick ? { portrait: d.portraitPick, image } : null;
        mark(); draw();
      } else if (chip?.dataset.ceNever) { never.splice(never.findIndex((c) => c.id === chip.dataset.ceNever), 1); draw(); }
      else if (chip?.dataset.ceMember) { const who = chip.dataset.ceMember, at = come.findIndex((c) => (c.id ?? c.label) === who); if (at >= 0) come.splice(at, 1); else gone.add(who); draw(); }
      else if (d.ceRemove !== undefined) about(true);
      else if (d.ceRemoveNo !== undefined) { say(''); about(); }
      else if (d.ceRemoveYes !== undefined) send([cls ? { op: 'remove', table: 'Things', key: id } : { op: 'remove', table: 'ClassDefinitions', key: id }]);
    });
    // Escape takes it away wherever the caret is: in this page or in the one the panel is drawn in.
    const escape = (e) => { if (e.key !== 'Escape') return; e.preventDefault(); e.stopPropagation(); mine.close(); };
    const docs = new Set([doc, document]), left = () => mine.close();
    for (const d of docs) d.addEventListener('keydown', escape, true);
    window.addEventListener('pagehide', left);
    const mine = {
      say, isDirty: () => !fixed && snapshot() !== untouched,
      close: () => {
        now = null;
        for (const d of docs) d.removeEventListener('keydown', escape, true);
        window.removeEventListener('pagehide', left);
        watch.disconnect();
        box.remove();
        closed?.();
      },
    };

    if (!doc.getElementById('class-editor-style')) { const style = doc.createElement('style'); style.id = 'class-editor-style'; style.textContent = CSS_TEXT; doc.head.append(style); }
    draw(); about();
    doc.body.append(box);
    if (anchor?.isConnected && win.innerWidth > 700) {
      const r = placeOf(anchor, win), under = (at) => Math.max(0, Math.min(r.right, at + WIDTH) - Math.max(r.left, at));
      if (under(8) < under(win.innerWidth - WIDTH - 8)) box.classList.add('at-left');
    }
    // (the editor of a kind of fact may be open, or be opened, with something typed in it: this one stands on the other side of it, and where there is one side the later is on top)
    const beside = () => { const kind = doc.getElementById('kind-editor'); if (kind) box.classList.toggle('at-left', !kind.classList.contains('at-left')); return !!kind; };
    if (beside()) box.style.zIndex = 301;
    const watch = new win.MutationObserver(beside);
    watch.observe(doc.body, { childList: true });
    const untouched = snapshot();
    now = mine;
    if (!fixed) name.focus({ preventScroll: true });
    return box;
  }

  // Its looks, put once in the page it is drawn in (the same as the editor of a kind of fact's).
  const CSS_TEXT = `#class-editor { position: fixed; z-index: 299; top: 8px; right: 8px; box-sizing: border-box; width: ${WIDTH}px; max-height: calc(100vh - 16px); margin: 0; padding: 0; overflow: hidden auto; border: 1px solid #cdd8e3; border-radius: 14px;
  background: #fff; color: #1c2a3a; color-scheme: light; box-shadow: 0 18px 44px rgba(0,0,0,.28); font: 14px/1.35 Figtree, system-ui, sans-serif; text-align: left; }
#class-editor.at-left { right: auto; left: 8px; }
@media (max-width: 700px) { #class-editor, #class-editor.at-left { top: auto; left: 0; right: 0; bottom: 0; width: 100%; max-height: calc(100vh - 28px); border-width: 1px 0 0; border-radius: 14px 14px 0 0; } }
#class-editor form { display: block; margin: 0; padding: 0 16px; }
#class-editor [hidden] { display: none !important; }
#class-editor p { margin: 0; }
#class-editor h2 { margin: 0; font-family: inherit; font-size: 17px; font-weight: 700; line-height: 1.2; text-transform: none; letter-spacing: normal; color: inherit; overflow-wrap: anywhere; }
#class-editor :is(.ce-head, .ce-who, .ce-row, .ce-foot) button { width: auto; height: auto; padding: 5px 14px; border: 1px solid #b8c2cc; border-radius: 999px; background: #fff; color: inherit; font: inherit; line-height: inherit; cursor: pointer; }
#class-editor :is(.ce-head, .ce-who, .ce-foot) button:hover { border-color: #17635a; }
#class-editor :is(button, input, select, summary):focus-visible { outline: 2px solid #17635a; outline-offset: 1px; }
#class-editor button:disabled { opacity: .5; cursor: default; }
#class-editor :is(select, input:is([type="text"], [type="number"])) { box-sizing: border-box; width: 100%; min-width: 0; margin: 0; padding: 5px 11px; border: 1px solid #b8c2cc; border-radius: 999px; background: #fff; color: inherit; font: inherit; }
#class-editor :is(select, input):disabled { background: #f4f6f8; opacity: 1; }
#class-editor input[type="number"] { width: 84px; }
#class-editor input[type="checkbox"] { width: auto; margin: 0; accent-color: #17635a; }
#class-editor .ce-head { position: sticky; top: 0; z-index: 1; display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 0 -16px; padding: 12px 16px 8px; background: #fff; }
#class-editor .ce-head button.ce-x { border: 0; padding: 0 6px; font-size: 20px; line-height: 1; color: #6b7682; }
#class-editor .ce-fixed { margin: 0 0 10px; padding: 7px 11px; border-radius: 10px; background: #eef3f2; }
#class-editor .ce-who { display: flex; align-items: center; gap: 12px; margin: 0 0 10px; }
#class-editor .ce-who button.ce-pic { flex: none; display: grid; place-items: center; width: 52px; height: 52px; padding: 0; border: 1.5px dashed #8895a2; border-radius: 50%; overflow: hidden; color: #5a6877; font-size: 20px; font-weight: 700; } #class-editor .ce-who button.ce-pic:has(img) { border-style: solid; opacity: 1; }
#class-editor .ce-pic img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: top; }
#class-editor .ce-pictures { margin: 0 0 12px; padding: 0 0 10px; border-bottom: 1px solid #e0e6ec; }
#class-editor .portrait-grid { display: flex; flex-wrap: wrap; gap: 5px; max-height: 92px; overflow: auto; padding: 2px; } #class-editor .portrait-grid .pick { width: 38px; height: 38px; padding: 0; border: 2px solid transparent; border-radius: 50%; overflow: hidden; background: none; color: #6b7682; cursor: pointer; }
#class-editor .portrait-grid .none { border: 2px dashed #b8c2cc; } #class-editor .portrait-grid img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: top; }
#class-editor :is([data-portrait-pick], [data-picture-pick])[aria-pressed="true"] { border: 2px solid #17635a; }
#class-editor .ce-row { display: grid; grid-template-columns: 76px minmax(0, 1fr); align-items: baseline; gap: 8px; margin: 0 0 9px; }
#class-editor .ce-label { color: #5a6877; font-size: 13px; } #class-editor .ce-in { display: grid; gap: 6px; min-width: 0; }
#class-editor .ce-chips { display: flex; flex-wrap: wrap; gap: 5px; max-height: 132px; overflow: auto; } #class-editor .ce-chips:empty { display: none; }
#class-editor .ce-chip { display: inline-flex; align-items: center; gap: 3px; padding: 2px 10px; border: 1px solid transparent; border-radius: 999px; background: #e3efec; overflow-wrap: anywhere; } #class-editor .ce-row .ce-chip button { padding: 0 2px; border: 0; background: none; line-height: 1; }
#class-editor .ce-chip.concluded { border: 1px dashed #8b7fd0; background: #f3f1fc; color: #4a3fa0; } #class-editor .ce-chip.fresh { border: 1px dashed #17635a; }
#class-editor .ce-worked { margin: 2px 0 0; padding: 8px 0 2px; border-top: 1px solid #e0e6ec; } #class-editor .ce-worked > summary { margin: 0 0 7px; color: #5a6877; font-size: 13px; cursor: pointer; }
#class-editor .ce-sentence { margin: 0 0 7px; padding: 6px 10px; border-radius: 10px; background: #f3f1fc; color: #4a3fa0; overflow-wrap: anywhere; } #class-editor .ce-like { color: #5a6877; font-size: 12.5px; line-height: 1.3; }
#class-editor .ce-tick { display: flex; align-items: center; gap: 8px; margin: 0 0 8px; cursor: pointer; }
#class-editor .ce-foot { position: sticky; bottom: 0; display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 10px -16px 0; padding: 10px 16px 12px; border-top: 1px solid #e0e6ec; background: #fff; }
#class-editor .ce-said { flex: 1 0 100%; color: #b3261e; overflow-wrap: anywhere; }
#class-editor .ce-about { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; flex: 1 1 130px; color: #5a6877; font-size: 13px; } #class-editor .ce-foot .ce-about button { padding: 3px 11px; }
#class-editor .ce-foot .ce-about button.ce-link { padding: 0; border: 0; border-radius: 0; background: none; text-decoration: underline; text-underline-offset: 3px; } #class-editor .ce-foot button.ce-danger { border-color: #b3261e; color: #b3261e; }
#class-editor .ce-buttons { display: inline-flex; gap: 8px; margin-left: auto; }
#class-editor .ce-foot button.ce-save { border-color: #17635a; background: #17635a; color: #fff; font-weight: 600; }`;

  root.ClassEditor = { open, close, isOpen: () => !!now };
})(window);
