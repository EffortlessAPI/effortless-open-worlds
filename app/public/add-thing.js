// Add a thing (owner, 2027-01-01: "we only need a name and (ooptionally) a picture", "We want to be able to a simple complete thing - but as a tripple right out
// of the gate if we want"): one dialog, the same wherever something new is put in the world. The + of the graph's bar opens it, a ring dropped on empty canvas
// opens it with the sentence the drag began, and the + of a thing under a view opens it with that kind picked (notes/the-graph-as-a-world-builder.md, piece 1).
// A name is a whole thing. A picture (picture-pick.js), what it is (the world's classes, or a new word) and, after a drag, the fact that joins it are said in the
// same Save, which is ONE list of changes, so one Undo takes it all back.
//   AddThing.open({ view, words, edit, library, is?, nameLike?, from?, host?, anchor?, leave?, done?, closed? })
//     view: the answer of GET /api/world; words(key, values): its texts; library: the answer of GET /api/pictures, or the promise of it
//     edit(ops) -> Promise: it makes the change; what the world refuses is thrown, and is said here with everything typed kept
//     is: classes picked already, [{ id, label }]; nameLike: what the empty name box says; from: the individual a ring was dragged out of
//     host: put in this element as a box under it (a frame that is only a bar), in place of the centred dialog; anchor: the button that opened it
//     leave: { count, run }: "Everyone leaves the world" at the foot, which asks first; done({ label }): after the Save; closed(): whenever it goes
// It decides nothing about facts: it says changes, and the page that opened it shows the world's answer.
(function (root) {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  let shut = null, opened = 0;
  let lastKind = null;                          // the kind of fact said last, in its words, offered first the next time
  const turned = new Map();                     // `<dragged from>|<the kind of fact's words>` -> which way round it was said last

  const close = () => { if (shut) shut(); };

  function open({ view, words, edit, library, is = [], nameLike = words('add-thing-name-like'), from = null, host = null, anchor = null, leave = null, done = null, closed = null }) {
    close();
    const key = `add-thing-${++opened}`;
    const dragged = from == null ? null : view.individuals.find((i) => i.id === from);
    if (from != null && !dragged) throw new Error(`There is nobody ${from} in the world to drag from`);
    const typeOf = view.properties.find((p) => p.PropertyKind === 'type');
    if (!typeOf) throw new Error('The world has no property that says what somebody is (PropertyKind type)');
    const worksOut = new Set((view.definitions || []).map((d) => d.ClassDefinitionId));
    const classes = view.classes.filter((c) => c.in !== false && !worksOut.has(c.id)).map((c) => ({ id: c.id, label: c.label ?? c.id }));
    for (const c of is) if (!classes.some((x) => x.id === c.id)) classes.unshift({ id: c.id, label: c.label });
    const links = root.WorldTools.linkable(view).sort((a, b) => a.label.localeCompare(b.label, undefined, { sensitivity: 'base' }));
    const picked = new Set(is.map((c) => c.id));
    let pic = null, busy = false, flipped = false;                      // pic: { picture } of the library, { portrait } of the world's own, or none

    const dlg = document.createElement('dialog');
    dlg.id = 'add-thing';
    dlg.className = host ? 'add-thing in-box' : 'add-thing';
    dlg.setAttribute('aria-label', words('add-thing-title'));
    dlg.innerHTML = `<form novalidate>
      <div class="at-head"><h2>${esc(words('add-thing-title'))}</h2><button type="button" class="at-x" data-at-cancel title="${esc(words('close'))}" aria-label="${esc(words('close'))}">×</button></div>
      ${dragged ? `<div class="at-sentence"><b class="at-end at-from">${esc(dragged.label)}</b><span class="at-kind"><select data-at="kind" aria-label="${esc(words('add-thing-kind'))}">${links.map((k) => `<option value="${esc(k.id)}">${esc(k.label)}</option>`).join('')}<option value="">${esc(words('add-thing-words'))}</option></select><input type="text" data-at="words" autocomplete="off" placeholder="${esc(words('add-thing-words-like'))}" aria-label="${esc(words('add-thing-kind'))}"></span><b class="at-end at-new"></b><button type="button" class="at-flip" data-at-flip title="${esc(words('add-thing-flip-title'))}">⇄ ${esc(words('add-thing-flip'))}</button></div>` : ''}
      <div class="at-who"><span class="at-pic"></span><div class="at-says">
        <label class="at-row"><span>${esc(words('add-thing-name'))}</span><input type="text" data-at="name" autocomplete="off" enterkeyhint="done" placeholder="${esc(nameLike)}"></label>
        <div class="at-row" role="group" aria-label="${esc(typeOf.Label)}"><span>${esc(typeOf.Label)}</span><div class="at-is"><div class="at-classes">${classes.map((c) => `<button type="button" class="at-chip" data-at-class="${esc(c.id)}" aria-pressed="${picked.has(c.id)}">${esc(c.label)}</button>`).join('')}</div><input type="text" data-at="class" autocomplete="off" enterkeyhint="done" placeholder="${esc(words('add-thing-class-new'))}" aria-label="${esc(words('add-thing-class-new'))}"></div></div>
      </div></div>
      <div class="at-pictures" role="group" aria-label="${esc(words('add-thing-picture'))}"></div>
      <div class="at-foot"><p class="at-said" role="alert" hidden></p><div class="at-leave"></div><span class="at-buttons"><button type="button" data-at-cancel>${esc(words('add-thing-cancel'))}</button><button type="submit" class="at-save" data-at-save>${esc(words('add-thing-save'))}</button></span></div>
    </form>`;
    const el = (sel) => dlg.querySelector(sel);
    const name = el('[data-at="name"]'), kindOf = el('[data-at="kind"]'), own = el('[data-at="words"]');

    const say = (text) => { const p = el('.at-said'); p.textContent = text; p.hidden = !text; if (text) p.scrollIntoView({ block: 'nearest' }); };
    // The sentence reads as the fact will: the ends change places when it is flipped, and the new thing's name is there as it is typed.
    function sentence() {
      if (!dragged) return;
      const a = el('.at-from'), b = el('.at-new'), k = el('.at-kind');
      b.textContent = name.value.trim() || words('add-thing-new');
      if (flipped) { k.before(b); k.after(a); } else { k.before(a); k.after(b); }
      own.hidden = kindOf.value !== '';
    }
    const kindWords = () => (kindOf.value ? kindOf.selectedOptions[0].textContent : own.value.trim());
    const turnedAs = () => { const was = turned.get(`${from}|${kindWords()}`); if (was !== undefined) flipped = was; };
    // The chooser, drawn when the library has come; what is picked is marked here, for nobody wears it yet.
    const isPicked = (b) => (b.dataset.picturePick !== undefined ? pic?.picture === b.dataset.picturePick : (pic?.portrait ?? (pic ? null : '')) === b.dataset.portraitPick);
    function mark() {
      for (const b of dlg.querySelectorAll('[data-picture-pick], [data-portrait-pick]')) { const on = isPicked(b); b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); }
      el('.at-pic').innerHTML = pic ? `<img src="${esc(pic.image)}" alt="">` : '';
    }
    const pictures = (lib) => { el('.at-pictures').innerHTML = root.PicturePick.html({ key, words, library: lib, portraits: view.portraits, worn: null }); mark(); };
    function leaving(armed) {
      if (!leave) return;
      el('.at-leave').innerHTML = armed
        ? `<span>${esc(words('leave-all-confirm', { count: leave.count }))}</span> <button type="button" class="at-danger" id="join-leave-yes">${esc(words('leave-all-yes'))}</button> <button type="button" id="join-leave-no">${esc(words('leave-all-cancel'))}</button>`
        : `<button type="button" class="at-link" id="join-leave-all" title="${esc(words('leave-all-title'))}">${esc(words('leave-all'))}</button>`;
    }

    // The kind of fact the sentence says: one there is, or, in new words, one the world gets with this change (WorldTools.linkInWords).
    function kindSaid() {
      if (kindOf.value) return { property: kindOf.value, ops: [] };
      const said = root.WorldTools.linkInWords(view, own.value);
      if (!said) { say(words('add-thing-no-words')); own.focus(); return null; }
      if (said.taken) { say(words('add-thing-words-taken', { name: said.taken })); own.focus(); return null; }
      return said;
    }
    async function save() {
      if (busy) return;
      const label = name.value.trim();
      if (!label) { say(words('add-thing-no-name')); name.focus(); return; }
      if (view.individuals.some((i) => i.label === label)) { say(words('add-thing-here', { name: label })); name.focus(); return; }
      const kind = dragged ? kindSaid() : null;
      if (dragged && !kind) return;
      const ops = [{ op: 'join', label, ...(pic?.picture ? { picture: pic.picture } : pic?.portrait ? { portrait: pic.portrait } : {}) }];
      const word = el('[data-at="class"]').value.trim(), same = classes.find((c) => [c.label, c.id].some((x) => x.toLowerCase() === word.toLowerCase()));
      for (const object of new Set([...picked, ...(same ? [same.id] : [])])) ops.push({ op: 'state', subjectNamed: label, property: typeOf.PropertyId, object });
      if (word && !same) ops.push({ op: 'state', subjectNamed: label, property: typeOf.PropertyId, objectNamed: word });
      if (kind) ops.push(...kind.ops, flipped ? { op: 'state', subjectNamed: label, property: kind.property, object: from } : { op: 'state', subject: from, property: kind.property, objectNamed: label });
      busy = true; say(''); el('[data-at-save]').disabled = true;
      try { await edit(ops); } catch (e) { if (dlg.isConnected) { say(e.message); el('[data-at-save]').disabled = false; } busy = false; return; }
      if (kind) { lastKind = kindWords(); turned.set(`${from}|${lastKind}`, flipped); }
      if (dlg.isConnected) close();
      done?.({ label });
    }

    dlg.addEventListener('submit', (e) => { e.preventDefault(); save(); });
    dlg.addEventListener('input', (e) => { if (e.target === name) sentence(); });
    dlg.addEventListener('change', (e) => { if (e.target === kindOf) { turnedAs(); sentence(); if (!kindOf.value) own.focus(); } });
    dlg.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.atCancel !== undefined) close();
      else if (b.dataset.atFlip !== undefined) { flipped = !flipped; sentence(); }
      else if (b.dataset.atClass !== undefined) { const id = b.dataset.atClass; if (!picked.delete(id)) picked.add(id); b.setAttribute('aria-pressed', String(picked.has(id))); }
      else if (b.dataset.picturePick !== undefined || b.dataset.portraitPick !== undefined) {
        const image = b.querySelector('img')?.getAttribute('src');
        pic = b.dataset.picturePick ? { picture: b.dataset.picturePick, image } : b.dataset.portraitPick ? { portrait: b.dataset.portraitPick, image } : null;
        mark();
      } else if (b.id === 'join-leave-all') leaving(true);
      else if (b.id === 'join-leave-no') leaving(false);
      else if (b.id === 'join-leave-yes') { close(); leave.run(); }
    });

    // It goes by Cancel, by Escape and by a press outside it, and nothing is changed.
    const outside = (e) => { const r = dlg.getBoundingClientRect(); return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom; };
    let downOutside = false;
    const down = (e) => {
      if (!host) { downOutside = e.target === dlg && outside(e); return; }
      if (!dlg.contains(e.target) && !anchor?.contains(e.target)) close();
    };
    // (the centred one goes when the press ends, so that the press is not also one on the page under it)
    const up = (e) => { if (!host && downOutside && e.target === dlg && outside(e)) close(); };
    const escape = (e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); } };
    document.addEventListener('pointerdown', down, true);
    document.addEventListener('click', up, true);
    document.addEventListener('keydown', escape, true);
    dlg.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
    shut = () => {
      shut = null;
      document.removeEventListener('pointerdown', down, true);
      document.removeEventListener('click', up, true);
      document.removeEventListener('keydown', escape, true);
      dlg.remove();
      closed?.();
    };

    (host ?? document.body).append(dlg);
    if (host) { const top = Math.round(host.getBoundingClientRect().bottom + 6); dlg.style.top = `${top}px`; dlg.style.maxHeight = `calc(100vh - ${top + 3}px)`; dlg.show(); } else dlg.showModal();
    if (dragged) { kindOf.value = (links.find((k) => k.label.toLowerCase() === lastKind?.toLowerCase()) ?? links[0])?.id ?? ''; turnedAs(); sentence(); }
    leaving(false);
    pictures(null);
    Promise.resolve(library).then((lib) => { if (dlg.isConnected) pictures(lib); }, (e) => { console.error(e); if (dlg.isConnected) { pictures(undefined); say(e.message); } });
    name.focus({ preventScroll: true });
    return dlg;
  }

  // Its looks, once, for every page that opens it.
  const css = document.createElement('style');
  css.textContent = `.add-thing { box-sizing: border-box; width: min(600px, calc(100vw - 16px)); max-width: none; max-height: calc(100vh - 16px); margin: auto; padding: 0; overflow: hidden auto; border: 1px solid #cdd8e3; border-radius: 14px;
  background: #fff; color: #1c2a3a; color-scheme: light; box-shadow: 0 18px 44px rgba(0,0,0,.28); font: 14px/1.35 Figtree, system-ui, sans-serif; text-align: left; }
.add-thing::backdrop { background: rgba(15,24,35,.35); }
.add-thing.in-box { position: fixed; z-index: 60; inset: auto 6px auto auto; margin: 0; width: min(408px, calc(100vw - 12px)); }
.add-thing form { display: block; margin: 0; padding: 0 16px; }
.add-thing [hidden] { display: none !important; }
.add-thing h2 { margin: 0; font-family: inherit; font-size: 17px; font-weight: 700; line-height: 1.2; text-transform: none; letter-spacing: normal; color: inherit; }
.add-thing .at-head { position: sticky; top: 0; z-index: 1; display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 0 -16px; padding: 12px 16px 8px; background: #fff; }
.add-thing :is(.at-head, .at-sentence, .at-who, .at-foot) button { padding: 5px 14px; border: 1px solid #b8c2cc; border-radius: 999px; background: #fff; color: inherit; font: inherit; cursor: pointer; }
.add-thing :is(.at-head, .at-sentence, .at-who, .at-foot) button:hover { border-color: #17635a; }
.add-thing :is(button, input, select):focus-visible { outline: 2px solid #17635a; outline-offset: 1px; }
.add-thing form button.at-save:disabled { opacity: .5; cursor: default; }
.add-thing form button.at-x { border: 0; padding: 0 6px; font-size: 20px; line-height: 1; color: #6b7682; }
.add-thing select, .add-thing input[type="text"] { box-sizing: border-box; min-width: 0; padding: 5px 11px; border: 1px solid #b8c2cc; border-radius: 999px; background: #fff; color: inherit; font: inherit; }
.add-thing .at-sentence { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 8px; margin: 0 0 12px; padding: 8px 12px; border-radius: 10px; background: #eef3f2; }
.add-thing .at-end { overflow-wrap: anywhere; }
.add-thing .at-new { padding: 1px 10px; border: 1.5px dashed #17635a; border-radius: 999px; color: #17635a; }
.add-thing .at-kind { display: inline-flex; flex-wrap: wrap; gap: 6px; min-width: 0; } .add-thing .at-kind select { width: auto; max-width: 15em; } .add-thing .at-kind input { width: 9.5em; }
.add-thing form button.at-flip { margin-left: auto; padding: 3px 11px; font-size: 13px; }
.add-thing .at-who { display: flex; align-items: flex-start; gap: 12px; }
.add-thing .at-pic { flex: none; width: 60px; height: 60px; border: 1.5px dashed #b8c2cc; border-radius: 50%; overflow: hidden; } .add-thing .at-pic:has(img) { border-style: solid; } .add-thing .at-pic img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: top; }
.add-thing .at-says { flex: 1; min-width: 0; display: grid; gap: 8px; }
.add-thing .at-row { display: grid; grid-template-columns: 42px minmax(0, 1fr); align-items: baseline; gap: 8px; margin: 0; } .add-thing .at-row > span { color: #5a6877; font-size: 13px; }
.add-thing .at-is { display: grid; gap: 7px; min-width: 0; }
.add-thing .at-classes:empty { display: none; }
.add-thing .at-classes { display: flex; flex-wrap: wrap; gap: 5px; max-height: 84px; overflow: auto; margin: -4px; padding: 4px; }
.add-thing form button.at-chip { padding: 3px 11px; font-size: 13px; } .add-thing form button.at-chip[aria-pressed="true"] { border-color: #17635a; background: #17635a; color: #fff; }
.add-thing .at-pictures { margin: 12px 0 0; padding: 10px 0 0; border-top: 1px solid #e0e6ec; }
.add-thing .portrait-grid { display: flex; flex-wrap: wrap; gap: 5px; max-height: 92px; overflow: auto; padding: 2px; } .add-thing .portrait-grid .pick { width: 38px; height: 38px; padding: 0; border: 2px solid transparent; border-radius: 50%; overflow: hidden; color: #6b7682; }
.add-thing .portrait-grid .none { border: 2px dashed #b8c2cc; } .add-thing .portrait-grid img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: top; }
.add-thing [data-portrait-pick][aria-pressed="true"], .add-thing [data-picture-pick][aria-pressed="true"] { border: 2px solid #17635a; }
.add-thing .at-foot { position: sticky; bottom: 0; display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 8px -16px 0; padding: 10px 16px 12px; border-top: 1px solid #e0e6ec; background: #fff; }
.add-thing .at-said { flex: 1 0 100%; margin: 0; color: #b3261e; } .add-thing .at-leave { font-size: 13px; color: #5a6877; } .add-thing .at-buttons { display: inline-flex; gap: 8px; margin-left: auto; }
.add-thing form button.at-link { padding: 0; border: 0; border-radius: 0; background: none; color: #5a6877; text-decoration: underline; text-underline-offset: 3px; } .add-thing form button.at-danger { border-color: #b3261e; color: #b3261e; }
.add-thing form button.at-save { border-color: #17635a; background: #17635a; color: #fff; font-weight: 600; }`;
  document.head.appendChild(css);

  root.AddThing = { open, close, isOpen: () => !!shut };
})(window);
