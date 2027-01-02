// The picks of a world, as one box: the kinds of thing it includes, the kinds of fact it keeps, the rules that are on and the classes it works
// out, grouped as the world's rows group them (WorldTools.picks), with a Simple / Advanced switch (owner, 2026-12-18 of the street's gear; 2026-12-21:
// "the advanced version of the settings page has both the settings AND the rules ... just one nice blue button"). Simple shows the links and the
// kinds of thing; Advanced adds the rules (small light-blue pills) and the classes the world works out (dashed lavender ones). Which of the two a
// person looks at is theirs, kept in this browser (`worlds.street.picks`), never the world's.
//
// ONE box for every gear: the street's own (street/street.js, in its Ontology half) and the world bar's on every other visualizer and beside every
// view (graph.js, `?frame=bar` and `?frame=graph`). Nothing here sends anything: `click` answers what a press in the box asks for (the changes, as
// WorldTools.pickOps says them, or "draw me again"), and the page sends them its own way.
//   const box = PicksBox.make({ tools: WorldTools, words: (key, values) => '...', wordsOr: (key, fallback) => '...' });
//   el.innerHTML = box.html(view);                                    (the world's answer, GET /api/world)
//   const asked = box.click(view, event.target);                       null | { redraw: true } | { ops, also, ids, on } | { terms: true } (open the popup of terms, TermsPick)
// `redraw`: what the page does to draw the box again (the box asks for it when the list of what the views can draw has come).
// Its looks are picks-box.css beside this file (loaded by `make`).
(function (root, factory) { if (typeof module === 'object' && module.exports) module.exports = factory(); else root.PicksBox = factory(); })(this, function () {
  const MODE = 'worlds.street.picks';
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const mode = () => { try { return localStorage.getItem(MODE) === 'advanced' ? 'advanced' : 'simple'; } catch { return 'simple'; } };
  const setMode = (m) => { try { localStorage.setItem(MODE, m === 'advanced' ? 'advanced' : 'simple'); } catch { /* not kept */ } };
  // (the stylesheet beside this file, put in the page once, the first time a box is made)
  const HERE = typeof document !== 'undefined' ? document.currentScript?.src || null : null;
  function style() {
    if (typeof document === 'undefined' || document.getElementById('picks-box-style')) return;
    const link = document.createElement('link');
    link.id = 'picks-box-style'; link.rel = 'stylesheet'; link.href = HERE ? new URL('picks-box.css', HERE).href : '/picks-box.css';
    document.head.append(link);
  }

  // What the world's views can draw and the world does not have (owner, 2026-12-31: "an add more - and have it show those extra items to 'turn them on' and
  // basically define them in the ontology"): under the picks, one button with how many there are, which opens the popup that picks among them
  // (terms-pick.js; owner, 2027-01-01, of a pill for each, pressed one at a time: "pretty clumsy"). The box asks for the list itself (GET /api/world/terms),
  // once for each state of the world it is drawn for, and then asks the page to draw it again (`redraw`).
  const askTerms = () => fetch('/api/world/terms').then(async (r) => { const j = await r.json().catch(() => null); if (!r.ok) throw new Error(j?.error ?? `GET /api/world/terms: ${r.status}`); return j; });

  function make({ tools, words, wordsOr, redraw = () => {}, ask = askTerms }) {
    style();
    let last = null, terms = null, termsAt = null, asking = false;
    const stamp = (view) => `${view.boot}/${view.rowsAt}`;
    function wantTerms(view) {
      if (asking || termsAt === stamp(view)) return;
      asking = true;
      const at = stamp(view);
      ask().then((t) => { terms = t; }, (e) => { console.error(e); terms = null; }).finally(() => { termsAt = at; asking = false; redraw(); });
    }
    function moreHtml() {
      const offered = new Set((terms?.views ?? []).flatMap((v) => v.terms.filter((t) => t.state === 'absent' || t.state === 'off').map((t) => t.id)));
      if (!offered.size) return '';
      return `<div class="pk-group pk-more"><button type="button" class="pk-more-open" data-more-terms title="${esc(words('terms-more-about'))}"><i>+</i>${esc(words('terms-open', { count: offered.size }))}</button></div>`;
    }
    // What a pick's hover says: by what it is held, what it is, what it needs.
    const about = (p) => {
      if (p.heldBy.length && p.on) return words('pick-locked', { links: p.heldBy.join(', ') });
      const needs = p.needs.map((id) => last.byId.get(id)?.label).filter(Boolean);
      const what = p.kind === 'type' ? tools.articled(words(p.on ? 'class-in-title' : 'class-out-title', { name: p.label }), p.label) : p.about || (p.on ? '' : words('world-off-means'));
      return [what, needs.length && p.kind !== 'rule' ? words('world-needs-hover', { rules: needs.join(', ') }) : ''].filter(Boolean).join(' ') || p.label;
    };
    // (the count, All and None are the kinds of fact and the classes the world works out: a kind of thing the world includes is switched by its own tick)
    const kept = () => last.all.filter((p) => p.kind !== 'rule' && p.kind !== 'type');
    function html(view) {
      if (!view?.properties || !view.rules || !view.definitions) return '';
      const P = last = tools.picks(view), keep = kept();
      wantTerms(view);
      const chip = (p) => { const held = p.on && p.heldBy.length > 0; return `<label class="pk pk-${p.kind}${p.on ? ' on' : ''}${held ? ' held' : ''}" title="${esc(about(p))}"><input type="checkbox" data-pick="${esc(p.id)}" ${p.on ? 'checked' : ''} ${held ? 'disabled' : ''}>${p.kind === 'rule' ? `<i>${esc(p.glyph)}</i>` : p.kind === 'class' ? '<i>≡</i>' : ''}${esc(p.label)}</label>`; };
      // No labels: a link is a round teal pill, a rule a small light-blue one on a blue rail, a class the world works out a small dashed lavender one on a
      // violet rail. A person who only wants the basic settings sees the links alone (the rules still apply; they are just not listed).
      const advanced = mode() === 'advanced';
      const band = (kind, items) => (items.length ? `<div class="pk-row pk-row-${kind}">${items.map(chip).join('')}</div>` : '');
      return `<div class="ss-picks"><div class="ss-head"><b>${esc(words('world-relationships-title').replace(/\s*\(.*\)\s*$/, ''))} <span class="ss-count">${keep.filter((p) => p.on).length} of ${keep.length}</span></b><span class="ss-bulk"><button type="button" class="linkish" data-picks-all title="${esc(words('props-all-title'))}">${esc(words('world-group-all'))}</button><button type="button" class="linkish" data-picks-none title="${esc(words('props-none-title'))}">${esc(words('world-group-none'))}</button></span></div><span class="ss-mode" role="group" aria-label="${esc(wordsOr('street-picks-mode', 'How much to show'))}"><button type="button" data-picks-mode="simple" aria-pressed="${!advanced}">${esc(wordsOr('street-picks-simple', 'Simple'))}</button><button type="button" data-picks-mode="advanced" aria-pressed="${advanced}">${esc(wordsOr('street-picks-advanced', 'Advanced'))}</button></span>` +
        P.groups.map((g) => `<div class="pk-group" data-pick-group="${esc(g.id)}"><b class="pk-name" title="${esc(g.id === P.CARRIED ? words('world-group-carried-about') : g.id === P.KINDS ? words('props-kinds-title') : g.about)}">${esc(g.label ?? words(g.id === P.CARRIED ? 'world-group-carried' : g.id === P.KINDS ? 'props-kinds' : 'world-group-other'))}</b>${band('kinds', g.kinds)}${band('links', g.facts)}${advanced ? band('rules', g.rules) + band('classes', g.classes) : ''}</div>`).join('') + moreHtml() + '</div>';
    }
    // A press in the box: the mode (draw again), a pick (its changes, with what it needs), All or None (every kind of fact and class, in one change).
    function click(view, target) {
      if (target.closest?.('[data-more-terms]')) return { terms: true };
      const m = target.closest?.('[data-picks-mode]');
      if (m) { setMode(m.dataset.picksMode); return { redraw: true }; }
      const pk = target.closest?.('input[data-pick]');
      if (pk) { if (pk.disabled) return { redraw: true }; const ids = [pk.dataset.pick], on = pk.checked; return { ids, on, ...tools.pickOps(view, ids, on) }; }
      const bulk = target.closest?.('[data-picks-all], [data-picks-none]');
      if (bulk && last) { const ids = kept().map((p) => p.id), on = bulk.hasAttribute('data-picks-all'); return { ids, on, ...tools.pickOps(view, ids, on) }; }
      return null;
    }
    return { html, click, picks: () => last, mode };
  }
  return { make, mode, setMode };
});
