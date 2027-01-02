// The popup that picks which of the things a view can draw a world has (owner, 2027-01-01: "the UI is currently pretty clumsy for adding those predicates
// manually. We should be able to get a popup - and then tick off all/none/select ones etc - and then to click okay and just have it add them all, as a set").
//
// ONE popup for every place that offers them: the gear (the street's own and the world bar's, through picks-box.js) and the + of a card (graph.js). It lists,
// for each view of the world that draws terms of its own (the one in front first), every kind of thing and kind of fact the view knows, as tick boxes: one the
// world has is ticked and stays; the rest are ticked one by one, or with All and None, over as many views as wanted; a term another ticked one cannot do
// without comes ticked with it. OK hands every ticked id to `bring` in one call, which is one change of the world: one Undo takes all of it back.
//   TermsPick.open({ words: (key, values) => '...', page: '/garage/', bring: async (ids) => {...}, done: () => {...} })
// What is listed is the platform's answer (GET /api/world/terms), asked when the popup opens; `bring` throws what the world refused, and the popup says it and
// stays open with the ticks as they were. It is drawn in the outermost page of this site (a gear lives in a frame too small for it), in terms-pick.css.
(function (root) {
  const HERE = document.currentScript?.src ?? '/terms-pick.js';
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const KINDS = ['class', 'link', 'value', 'defined'];
  // The outermost page this frame may draw in: the pages of this site, one around the other.
  function outermost() {
    let w = window;
    try { while (w.parent !== w && w.parent.document?.body) w = w.parent; } catch { /* a page of another site is around this one */ }
    return w;
  }
  const viewOf = (w) => /^\/worlds\/[^/]+\/v\d+\/([A-Za-z0-9]+)/.exec(w.location.pathname)?.[1] ?? '';

  async function open({ words, page = location.pathname, bring, done = () => {} }) {
    const win = outermost(), doc = win.document;
    if (!doc.getElementById('terms-pick-style')) {
      const link = doc.createElement('link');
      link.id = 'terms-pick-style'; link.rel = 'stylesheet'; link.href = new URL('terms-pick.css', HERE).href;
      const ready = new Promise((resolve) => { link.onload = link.onerror = resolve; });
      doc.head.append(link); await ready;
    }
    doc.getElementById('terms-pick')?.remove();
    const res = await fetch(`/api/world/terms?page=${encodeURIComponent(page)}&view=${encodeURIComponent(viewOf(win))}`), said = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(said.error || `/api/world/terms answered ${res.status}`);
    const views = said.views.map((v) => ({ ...v, terms: v.terms.filter((t) => t.state !== 'undefined') })).filter((v) => v.terms.length).sort((a, b) => (b.id === said.here) - (a.id === said.here));
    if (!views.length) return null;
    const byId = new Map();
    for (const v of views) for (const t of v.terms) if (!byId.has(t.id)) byId.set(t.id, t);
    const offered = (t) => t.state === 'absent' || t.state === 'off';
    const ticked = new Set();
    let shown = views[0], find = '', busy = false, trouble = '';
    // What comes with the ticked ones: the terms of the list that one of them cannot do without, each with who brings it.
    const along = () => { const out = new Map(); for (const id of ticked) for (const b of byId.get(id).brings) if (byId.has(b.id) && !ticked.has(b.id) && !out.has(b.id)) out.set(b.id, byId.get(id).label); return out; };
    const matches = (t) => !find || `${t.label} ${t.of ?? ''} ${t.to ?? ''} ${t.about ?? ''}`.toLowerCase().includes(find.toLowerCase());

    const box = doc.createElement('dialog');
    box.id = 'terms-pick'; box.setAttribute('aria-label', words('terms-more-title'));
    box.innerHTML = `<header><h2>${esc(words('terms-more-title'))}</h2><p>${esc(words('terms-more-about'))}</p></header><div class="tp-views" role="tablist"></div>` +
      `<div class="tp-bar"><input type="search" class="tp-find" placeholder="${esc(words('terms-find'))}" aria-label="${esc(words('terms-find'))}"><span><button type="button" class="tp-all">${esc(words('world-group-all'))}</button><button type="button" class="tp-none">${esc(words('world-group-none'))}</button></span></div>` +
      `<div class="tp-list"></div><p class="tp-trouble" role="alert"></p><footer><button type="button" class="tp-cancel">${esc(words('link-cancel'))}</button><button type="button" class="tp-ok"></button></footer>`;
    const $ = (s) => box.querySelector(s);

    function row(t, comes) {
      const isIn = t.state === 'in', by = comes.get(t.id), on = isIn || ticked.has(t.id) || by !== undefined;
      const shape = [t.of, t.to].filter(Boolean).join(' → ');
      const note = isIn ? words('terms-in') : by !== undefined ? words('terms-comes-with', { label: by }) : '';
      const hover = [t.brings.length && !isIn ? words('terms-bring-with', { what: t.brings.map((b) => b.label).join(', ') }) : '', t.from && t.state === 'absent' ? words('terms-from', { from: t.from }) : ''].filter(Boolean).join(' ');
      return `<label class="tp-term${isIn ? ' in' : ''}${on ? ' on' : ''}" title="${esc(hover || t.label)}"><input type="checkbox" data-term="${esc(t.id)}"${on ? ' checked' : ''}${isIn || by !== undefined || busy ? ' disabled' : ''}><span><b>${esc(t.label)}</b>${shape ? `<small>${esc(shape)}</small>` : ''}${t.about ? `<em>${esc(t.about)}</em>` : ''}${note ? `<i>${esc(note)}</i>` : ''}</span></label>`;
    }
    // (what can still be added stands first, then what the world has)
    function draw() {
      const comes = along(), count = ticked.size + comes.size;
      $('.tp-views').innerHTML = views.length > 1 ? views.map((v) => `<button type="button" role="tab" data-view="${esc(v.id)}" aria-selected="${v === shown}">${esc(words('terms-more-view', { view: v.label, count: v.terms.filter(offered).length }))}</button>`).join('') : '';
      $('.tp-list').innerHTML = KINDS.map((k) => { const of = shown.terms.filter((t) => t.kind === k && matches(t)).sort((a, b) => offered(b) - offered(a)); return of.length ? `<section data-kind="${k}"><h3>${esc(words(`terms-kind-${k}`))}</h3><div>${of.map((t) => row(t, comes)).join('')}</div></section>` : ''; }).join('');
      $('.tp-ok').textContent = busy ? words('terms-adding') : words('terms-ok', { count });
      $('.tp-ok').disabled = busy || !count;
      for (const b of box.querySelectorAll('.tp-all, .tp-none, .tp-cancel')) b.disabled = busy;
      $('.tp-trouble').textContent = trouble;
    }
    return new Promise((resolve) => {
      let added = null;
      box.addEventListener('close', () => { box.remove(); resolve(added); if (added) done(added); });
      box.addEventListener('cancel', (e) => { if (busy) e.preventDefault(); });
      box.addEventListener('input', (e) => { if (e.target.matches('.tp-find')) { find = e.target.value.trim(); draw(); } });
      box.addEventListener('change', (e) => { const id = e.target.dataset?.term; if (!id) return; if (e.target.checked) ticked.add(id); else ticked.delete(id); trouble = ''; draw(); box.querySelector(`[data-term="${id}"]`)?.focus(); });
      box.addEventListener('click', async (e) => {
        if (busy) return;
        if (e.target === box || e.target.closest('.tp-cancel')) return box.close();                    // (a press beside the popup is Cancel)
        const tab = e.target.closest('.tp-views [data-view]');          // (a heading of this popup's own: the stop's page around it says its view on its body, as data-view too)
        if (tab) { shown = views.find((v) => v.id === tab.dataset.view); draw(); $('.tp-list').scrollTop = 0; return; }
        // (All and None are of the list on show: the view that is open, and what the words typed leave of it)
        if (e.target.closest('.tp-all')) { for (const t of shown.terms) if (offered(t) && matches(t)) ticked.add(t.id); trouble = ''; return draw(); }
        if (e.target.closest('.tp-none')) { for (const t of shown.terms) if (matches(t)) ticked.delete(t.id); trouble = ''; return draw(); }
        if (!e.target.closest('.tp-ok')) return;
        busy = true; trouble = ''; draw();
        try { const ids = [...ticked]; await bring(ids); added = ids; busy = false; box.close(); } catch (err) { console.error(err); busy = false; trouble = err.message; draw(); }
      });
      doc.body.append(box); draw(); box.showModal(); $('.tp-find').focus();
    });
  }
  root.TermsPick = { open, outermost };
})(window);
