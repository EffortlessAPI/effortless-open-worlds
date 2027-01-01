// State a fact: one small popup, the same wherever facts are looked at (owner, 2026-12-20: "click the plus - get a little popup with the state facts UI/UX -
// better than the current one. So + next to all of the different lists of facts, as well as in the top right corner of any visualizer, and next to the thing
// that is being added. Consistent user experience anywhere that we are looking at facts"). A + opens it beside itself: who (the one the + is beside, or a
// pick), what (the kind of fact the + is beside, or a pick of every kind the world states: its links and its values), and whom or what value. The fact is
// stated as soon as that is entered (a name picked from the list, Enter, or the box left with something in it) and the popup goes; Escape or a press
// anywhere else closes it. It reads the world's own answer (GET /api/world) and draws only itself; the page that opens it says the change (`edit`).
//   FactPop.open({ anchor, view, words, edit, subject?, property? })    edit(ops) -> Promise (true when the change was made)
(function (root) {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  let pop = null, closing = null;

  // The kinds of fact a reader may state: the links the world keeps (WorldTools.linkable) and its values, less those worked out by a formula.
  function kinds(view) {
    const links = root.WorldTools.linkable(view).map((k) => ({ ...k, link: true }));
    const values = (view.properties || []).filter((p) => p.PropertyKind === 'datatype' && p.IsOutOfOntology !== true && p.IsUserAddable === true && !p.ValueFormula)
      .map((p) => ({ id: p.PropertyId, label: p.Label, link: false, datatype: p.Datatype }));
    // (what somebody is, last: a class the world has, or a new one it gets; say-what-somebody-is.test.mjs)
    const is = (view.properties || []).filter((p) => p.PropertyKind === 'type').map((p) => ({ id: p.PropertyId, label: p.Label, link: false, is: true }));
    return [...links, ...values, ...is];
  }

  function close() { if (pop) { const host = pop.parentElement; pop.remove(); pop = null; host?.dispatchEvent(new CustomEvent('fact-pop-closed')); } if (closing) { document.removeEventListener('pointerdown', closing, true); closing = null; } }

  function open({ anchor, view, words, edit, subject = null, property = null }) {
    close();
    const all = kinds(view), people = view.individuals || [];
    const kind = property ? all.find((k) => k.id === property) : null;
    if (property && !kind) throw new Error(`${property} is no kind of fact the world lets a reader state`);
    const W = (key, fallback, vars) => { try { return words(key, vars); } catch { return fallback; } };
    const labelOf = (id) => people.find((i) => i.id === id)?.label ?? id;
    pop = document.createElement('form');
    pop.className = 'fact-pop';
    pop.setAttribute('role', 'dialog');
    pop.innerHTML = `<b class="fp-title">${esc(W('fact-pop-title', 'State a fact'))}</b>` +
      `<span class="fp-row">${subject ? `<b class="fp-who">${esc(labelOf(subject))}</b>`
        : `<select data-fp="who" aria-label="${esc(W('fact-add-who', 'Who'))}">${people.map((i) => `<option value="${esc(i.id)}">${esc(i.label)}</option>`).join('')}</select>`}` +
      `${kind ? `<span class="fp-what">${esc(kind.label)}</span>`
        : `<select data-fp="what" aria-label="${esc(W('fact-add-link', 'What'))}">${all.map((k) => `<option value="${esc(k.id)}">${esc(k.label)}</option>`).join('')}</select>`}` +
      `<input type="text" data-fp="whom" list="fact-pop-names" autocomplete="off" enterkeyhint="done" placeholder="${esc(W('add-fact-placeholder', 'who, or what value'))}" aria-label="${esc(W('fact-add-whom', 'Whom'))}"></span>` +
      `<datalist id="fact-pop-names">${people.map((i) => `<option value="${esc(i.label)}">`).join('')}</datalist>` +
      `<datalist id="fact-pop-classes">${(view.classes || []).filter((c) => c.in !== false && !(view.definitions || []).some((d) => d.ClassDefinitionId === c.id)).map((c) => `<option value="${esc(c.label ?? c.id)}">`).join('')}</datalist>` +
      `<p class="fp-said" role="status" hidden></p>`;
    // (inside a dialog the popup must be in it, or the dialog's page makes it unreachable)
    (anchor.closest('dialog') || document.body).append(pop);
    const r = anchor.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight;
    pop.style.left = `${Math.max(6, Math.min(innerWidth - w - 6, r.left))}px`;
    pop.style.top = `${r.bottom + 6 + h <= innerHeight ? r.bottom + 6 : Math.max(6, r.top - h - 6)}px`;
    const input = pop.querySelector('[data-fp="whom"]');
    // (the box offers what the kind of fact takes: the classes for what somebody is, the names for the rest)
    const chosen = () => kind ?? all.find((x) => x.id === pop.querySelector('[data-fp="what"]').value);
    const offer = () => { const is = !!chosen()?.is; input.setAttribute('list', is ? 'fact-pop-classes' : 'fact-pop-names'); input.placeholder = is ? W('add-fact-class', 'what they are, like accountant') : W('add-fact-placeholder', 'who, or what value'); };
    pop.querySelector('[data-fp="what"]')?.addEventListener('change', offer);
    offer();
    let busy = false;
    async function state() {
      const text = input.value.trim();
      if (!text || busy) return;
      const who = subject ?? pop.querySelector('[data-fp="who"]').value;
      const k = chosen();
      const op = k.is ? { op: 'state', subject: who, property: k.id, objectNamed: text, newClass: true } : k.link ? { op: 'state', subject: who, property: k.id, objectNamed: text } : { op: 'state', subject: who, property: k.id, value: text };
      busy = true;
      const done = await edit([op]).catch((e) => { const said = pop?.querySelector('.fp-said'); if (said) { said.hidden = false; said.textContent = e.message; } return false; });
      busy = false;
      if (done) close();
    }
    pop.addEventListener('submit', (e) => { e.preventDefault(); state(); });
    input.addEventListener('change', state);
    input.addEventListener('input', (e) => { if (e.inputType === 'insertReplacementText' || e.inputType === undefined) state(); });
    pop.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); close(); } });
    closing = (e) => { if (pop && !pop.contains(e.target) && e.target !== anchor && !anchor.contains(e.target)) close(); };
    setTimeout(() => document.addEventListener('pointerdown', closing, true), 0);
    input.focus();
    return pop;
  }

  // Its looks, once, for every page that opens it.
  const css = document.createElement('style');
  css.textContent = `.fact-pop { position: fixed; z-index: 200; display: flex; flex-direction: column; gap: 6px; max-width: min(460px, calc(100vw - 12px)); padding: 10px 12px;
  border: 1px solid #cdd8e3; border-radius: 12px; background: #fff; box-shadow: 0 10px 30px rgba(0,0,0,.22); font: 14px/1.3 Figtree, system-ui, sans-serif; color: #1c2a3a; margin: 0; }
.fact-pop .fp-title { font-size: 11px; text-transform: uppercase; letter-spacing: .06em; color: #6b7682; }
.fact-pop .fp-row { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
.fact-pop select, .fact-pop input { padding: 4px 9px; border: 1px solid #b8c2cc; border-radius: 999px; font: inherit; background: #fff; }
.fact-pop input { flex: 1 1 9em; min-width: 8em; }
.fact-pop .fp-what { color: #4b5866; }
.fact-pop .fp-said { margin: 0; color: #b3261e; font-size: 12px; }
.fact-plus { display: inline-grid; place-items: center; width: 22px; height: 22px; padding: 0; border: 1px dashed #8895a2; border-radius: 50%; background: none; color: #6b7682;
  font: 700 14px/1 system-ui, sans-serif; cursor: pointer; vertical-align: middle; }
.fact-plus:hover, .fact-plus:focus-visible { border-style: solid; border-color: #17635a; color: #17635a; }`;
  document.head.appendChild(css);

  root.FactPop = { open, close, kinds, isOpen: () => !!pop };
})(window);
