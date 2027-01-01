// The picture chooser (owner, 2027-01-01: "We should be able to see and search the list of pictures ... it needs to be searchable, filterable"): the
// platform's library of pictures (GET /api/pictures: the rulebook's Pictures rows) with a search box over each picture's name and its other words, the
// groups as filters and every picture with its name under it; under them the pictures this world has already, and "none". One component wherever a picture
// is picked: a card's picture fold today, the Add a thing dialog next (notes/the-graph-as-a-world-builder.md).
//   PicturePick.html({ key, words, library, portraits, worn })    the chooser as text, for a page that draws itself as text
//     key: whose chooser it is (what was searched for and the group picked are kept by it, so a page drawn again shows the chooser as it was left)
//     library: the answer of GET /api/pictures, null while it is on its way, undefined to leave the library out (a fold that is shut)
//     portraits: the world's own (its Portraits rows); worn: the id of the one worn, or null
// It decides nothing and changes nothing: a picture is a button that says which it is (data-picture-pick: the library's; data-portrait-pick: the
// world's own, "" for none), and the page that drew it says the change. Searching and filtering only hide buttons.
(function (root) {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const left = new Map();                                       // key -> { q, kind }: how each chooser was left
  const stateOf = (key) => left.get(key) ?? { q: '', kind: '' };
  const wordsOf = (q) => String(q).toLowerCase().split(/\s+/).filter(Boolean);
  const fits = (hay, kind, s) => (!s.kind || kind === s.kind) && wordsOf(s.q).every((w) => hay.includes(w));

  function html({ key, words, library, portraits = [], worn = null }) {
    const s = stateOf(key), wornImage = portraits.find((p) => String(p.PortraitId) === String(worn))?.Image ?? null;
    let lib = '';
    if (library === null) lib = '<p class="pp-wait">…</p>';
    else if (library) {
      const item = (p) => { const hay = `${p.label} ${p.keywords.join(' ')}`.toLowerCase(), on = p.image === wornImage;
        return `<button type="button" class="pp-item${on ? ' on' : ''}" data-picture-pick="${esc(p.id)}" data-pp-of="${esc(p.kind)}" data-pp-hay="${esc(hay)}" title="${esc(words('picture-wear', { name: p.label }))}" aria-pressed="${on}"${fits(hay, p.kind, s) ? '' : ' hidden'}>` +
          `<img src="${esc(p.image)}" alt="" loading="lazy"><span>${esc(p.label)}</span></button>`; };
      const kind = (k, label) => `<button type="button" class="pp-kind${s.kind === k ? ' on' : ''}" data-pp-kind="${esc(k)}" aria-pressed="${s.kind === k}">${esc(label)}</button>`;
      const any = library.pictures.some((p) => fits(`${p.label} ${p.keywords.join(' ')}`.toLowerCase(), p.kind, s));
      lib = `<input type="search" data-pp-search autocomplete="off" spellcheck="false" placeholder="${esc(words('picture-search'))}" aria-label="${esc(words('picture-search'))}" value="${esc(s.q)}">` +
        `<div class="pp-kinds" role="group">${kind('', words('picture-all'))}${library.kinds.map((k) => kind(k, k)).join('')}</div>` +
        `<div class="pp-grid" role="group" aria-label="${esc(words('picture-library'))}">${library.pictures.map(item).join('')}</div>` +
        `<p class="pp-none"${any ? ' hidden' : ''}>${esc(words('picture-none-found'))}</p>`;
    }
    const own = `<div class="portrait-grid" role="group" aria-label="${esc(words('picture-here'))}">` +
      `<button type="button" class="pick none${worn ? '' : ' on'}" data-portrait-pick="" title="${esc(words('portrait-none'))}" aria-pressed="${!worn}">&#8709;</button>` +
      portraits.map((r) => { const id = String(r.PortraitId), on = id === String(worn);
        return `<button type="button" class="pick${on ? ' on' : ''}" data-portrait-pick="${esc(id)}" title="${esc(r.DisplayName)}" aria-pressed="${on}"><img src="${esc(r.Image)}" alt="${esc(r.DisplayName)}" loading="lazy"></button>`; }).join('') + '</div>';
    return `<div class="pp" data-pp="${esc(key)}">${lib}<h5 class="pp-head">${esc(words('picture-here'))}</h5>${own}</div>`;
  }

  // What a chooser shows for how it was left: the pictures that fit, the group that is picked, and the line that says nothing was found.
  function show(pp) {
    const s = stateOf(pp.dataset.pp);
    let any = false;
    for (const b of pp.querySelectorAll('.pp-grid [data-picture-pick]')) { const fit = fits(b.dataset.ppHay, b.dataset.ppOf, s); b.hidden = !fit; any = any || fit; }
    for (const b of pp.querySelectorAll('[data-pp-kind]')) { const on = b.dataset.ppKind === s.kind; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); }
    const none = pp.querySelector('.pp-none'); if (none) none.hidden = any;
  }
  document.addEventListener('input', (e) => {
    const pp = e.target.matches?.('[data-pp-search]') ? e.target.closest('[data-pp]') : null;
    if (!pp) return;
    left.set(pp.dataset.pp, { ...stateOf(pp.dataset.pp), q: e.target.value });
    show(pp);
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest?.('[data-pp-kind]'), pp = b?.closest('[data-pp]');
    if (!pp) return;
    left.set(pp.dataset.pp, { ...stateOf(pp.dataset.pp), kind: b.dataset.ppKind });
    show(pp);
  });
  // (Enter in the search box is not a form's to take: the chooser stands inside forms)
  document.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.matches?.('[data-pp-search]')) e.preventDefault(); });

  const css = document.createElement('style');
  css.textContent = `.pp { display: grid; gap: 6px; min-width: 0; }
.pp [data-pp-search] { width: 100%; box-sizing: border-box; padding: 5px 11px; border: 1px solid #b8c2cc; border-radius: 999px; font: inherit; background: #fff; }
.pp-kinds { display: flex; flex-wrap: wrap; gap: 4px; }
.pp-kind { padding: 2px 9px; border: 1px solid #cdd8e3; border-radius: 999px; background: #fff; color: #4b5866; font: inherit; font-size: 12px; cursor: pointer; }
.pp-kind:hover { border-color: #8895a2; }
.pp-kind.on { background: #1c2a3a; border-color: #1c2a3a; color: #fff; }
.pp-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(76px, 1fr)); gap: 4px; max-height: 218px; overflow: auto; padding: 2px; }
.pp-item { display: grid; justify-items: center; gap: 2px; padding: 4px 2px; border: 2px solid transparent; border-radius: 10px; background: none; font: inherit; color: inherit; cursor: pointer; min-width: 0; }
.pp-item[hidden] { display: none; }
.pp-item img { width: 40px; height: 40px; border-radius: 50%; display: block; }
.pp-item span { font-size: 11px; line-height: 1.15; text-align: center; color: #4b5866; }
.pp-item:hover, .pp-item:focus-visible { border-color: #8895a2; }
.pp-item.on { border-color: var(--fx, #17635a); }
.pp-none, .pp-wait { margin: 0; color: #6b7682; font-size: 12px; }
.pp-head { margin: 4px 0 0; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: .06em; color: #6b7682; }`;
  document.head.appendChild(css);

  root.PicturePick = { html, show };
})(window);
