// The picture chooser (owner, 2027-01-01: "We should be able to see and search the list of pictures ... it needs to be searchable, filterable"): the
// platform's pictures (GET /api/pictures: its library in groups, and a group for each of the other built-in worlds) with a search box over each picture's
// name and its other words, the groups as filters and every picture with its name under it; under them the pictures this world has already, and "none".
// One component wherever a picture is picked: a card's picture fold, and the Add a thing dialog (notes/the-graph-as-a-world-builder.md).
//   PicturePick.html({ key, words, library, view, worn })    the chooser as text, for a page that draws itself as text
//     key: whose chooser it is (what was searched for, the group picked and how far it was scrolled are kept by it, so a page drawn again shows the
//          chooser as it was left)
//     library: the answer of GET /api/pictures, null while it is on its way, undefined to leave the library out (a fold that is shut)
//     view: the world's answer (GET /api/world): the pictures worn in it are listed under the library; worn: the id of the one worn here, or null
// It decides nothing and changes nothing: a picture is a button that says which it is (data-picture-pick: the library's, another world's as
// <world>/<portrait>; data-portrait-pick: the world's own, "" for none), and the page that drew it says the change. Searching and filtering only hide buttons.
//
// There are more than a thousand pictures, of some kilobytes each. So every picture's button is in the page, and its image is put in when it comes into view
// (the element picture-grid below), or when it is pressed: a caller reads the image off the button.
// A search looks across every group: typing into an empty box lets go of the group that was picked, and a group pressed after that narrows what was found.
// A word is found where a name or another word BEGINS with it: "man" is no woman, and "bank" is a banker.
(function (root) {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const RECENT = '~recent', WORLDS = '~worlds';                 // the two groups that are not a kind of picture: the ones used last, and every other world
  const left = new Map();                                       // key -> { q, kind, top }: how each chooser was left
  const stateOf = (key) => left.get(key) ?? { q: '', kind: '', top: 0 };
  const images = new Map();                                     // a picture's id -> its image, for the buttons that have come into view
  let asked = null, pressed = null;                             // the library last drawn with the words it was drawn in; the picture last pressed
  const wordsOf = (q) => String(q).toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  // (one rule of searching, for every chooser: view-pick.js finds a view by it too)
  const textOf = (text) => ` ${wordsOf(text).join(' ')}`, finds = (text, q) => wordsOf(q).every((w) => text.includes(` ${w}`));
  const hayOf = (p) => textOf([p.label, ...p.keywords].join(' '));
  // Whether a button shows, for how the chooser was left. of: its group; twin: its image stands in an earlier group too (it is listed once among all of them).
  const fits = (hay, of, twin, world, s) => {
    const q = wordsOf(s.q);
    if (of === RECENT) return !q.length && (s.kind === '' || s.kind === RECENT);
    if (s.kind === RECENT) return false;
    if (s.kind === '' ? twin : s.kind === WORLDS ? !world : of !== s.kind) return false;
    return finds(hay, s.q);
  };
  const headShows = (of, s) => !wordsOf(s.q).length && (s.kind === '' || (s.kind === WORLDS && of.world));

  function item(p, { s, words, worn, of = p.kind, twin = false, world = false }) {
    const hay = hayOf(p), on = p.image === worn;
    return `<button type="button" class="pp-item${on ? ' on' : ''}" data-picture-pick="${esc(p.id)}" data-pp-of="${esc(of)}" data-pp-hay="${esc(hay)}"${twin ? ' data-pp-twin' : ''}${world ? ' data-pp-world' : ''} title="${esc(words('picture-wear', { name: p.label }))}" aria-pressed="${on}"${fits(hay, of, twin, world, s) ? '' : ' hidden'}>` +
      `<img alt=""><span>${esc(p.label)}</span></button>`;
  }
  // The ones used last, as the first group: nothing at all when there are none.
  function recentOf(library, how) {
    const by = new Map(library.pictures.map((p) => [p.id, p])), list = (library.recent ?? []).map((id) => by.get(id)).filter(Boolean);
    return list.length ? `<h6 data-pp-head="${RECENT}"${headShows({}, how.s) ? '' : ' hidden'}>${esc(how.words('picture-recent'))}</h6>${list.map((p) => item(p, { ...how, of: RECENT })).join('')}` : '';
  }
  function grid(library, how) {
    const worlds = new Set(library.worlds ?? []), seen = new Set();
    let out = '', kind = null;
    for (const p of library.pictures) {
      const world = worlds.has(p.kind);
      if (p.kind !== kind) { kind = p.kind; out += `<h6 data-pp-head="${esc(kind)}"${world ? ' data-pp-world' : ''}${headShows({ world }, how.s) ? '' : ' hidden'}>${esc(kind)}</h6>`; }
      out += item(p, { ...how, twin: seen.has(p.image), world });
      seen.add(p.image);
      images.set(p.id, p.image);
    }
    return out;
  }

  function html({ key, words, library, view, worn = null }) {
    // "In this world" is the pictures somebody or something in the world wears (owner, 2027-01-01: "it should only show the ACTUAL people in the world"),
    // never the spare portraits a world began with: those are pictures of the library's, under the world they came from.
    if (!Array.isArray(view?.portraits) || !Array.isArray(view?.individuals)) throw new Error('The picture chooser is handed the world\'s answer (view)');
    const inUse = new Set([...view.individuals, ...(view.classes ?? [])].map((t) => t.portrait).filter((p) => p !== null && p !== undefined && p !== '').map(String));
    const portraits = view.portraits.filter((p) => inUse.has(String(p.PortraitId)) || String(p.PortraitId) === String(worn));
    const s = stateOf(key), wornImage = portraits.find((p) => String(p.PortraitId) === String(worn))?.Image ?? null;
    let lib = '';
    if (library === null) lib = '<p class="pp-wait">…</p>';
    else if (library) {
      asked = { library, words };
      const worlds = library.worlds ?? [], inWorlds = s.kind === WORLDS || worlds.includes(s.kind);
      const chip = (k, label, on = s.kind === k) => `<button type="button" class="pp-kind${on ? ' on' : ''}" data-pp-kind="${esc(k)}" aria-pressed="${on}">${esc(label)}</button>`;
      const how = { s, words, worn: wornImage }, any = library.pictures.some((p) => fits(hayOf(p), p.kind, false, worlds.includes(p.kind), s)) || (s.kind === RECENT && library.recent?.length);
      lib = `<input type="search" data-pp-search autocomplete="off" spellcheck="false" placeholder="${esc(words('picture-search'))}" aria-label="${esc(words('picture-search'))}" value="${esc(s.q)}">` +
        `<div class="pp-kinds" role="group">${chip('', words('picture-all'))}${library.recent?.length ? chip(RECENT, words('picture-recent')) : ''}${library.kinds.filter((k) => !worlds.includes(k)).map((k) => chip(k, k)).join('')}${worlds.length ? chip(WORLDS, words('picture-worlds'), inWorlds) : ''}</div>` +
        (worlds.length ? `<div class="pp-worlds" role="group" aria-label="${esc(words('picture-worlds'))}"${inWorlds ? '' : ' hidden'}>${worlds.map((k) => chip(k, k)).join('')}</div>` : '') +
        `<picture-grid class="pp-grid" role="group" aria-label="${esc(words('picture-library'))}"><div class="pp-recent">${recentOf(library, how)}</div>${grid(library, how)}</picture-grid>` +
        `<p class="pp-none"${any ? ' hidden' : ''}>${esc(words('picture-none-found'))}</p>`;
    }
    const own = `<div class="portrait-grid" role="group" aria-label="${esc(words('picture-here'))}">` +
      `<button type="button" class="pick none${worn ? '' : ' on'}" data-portrait-pick="" title="${esc(words('portrait-none'))}" aria-pressed="${!worn}">&#8709;</button>` +
      portraits.map((r) => { const id = String(r.PortraitId), on = id === String(worn);
        return `<button type="button" class="pick${on ? ' on' : ''}" data-portrait-pick="${esc(id)}" title="${esc(r.DisplayName)}" aria-pressed="${on}"><img src="${esc(r.Image)}" alt="${esc(r.DisplayName)}" loading="lazy"></button>`; }).join('') + '</div>';
    // (with nothing worn in the world and nothing to take off, the list is not there)
    return `<div class="pp" data-pp="${esc(key)}">${lib}${portraits.length ? `<h5 class="pp-head">${esc(words('picture-here'))}</h5>${own}` : ''}</div>`;
  }

  // What a chooser shows for how it was left: the pictures that fit, the group that is picked, and the line that says nothing was found.
  function show(pp) {
    const s = stateOf(pp.dataset.pp);
    let any = false;
    for (const b of pp.querySelectorAll('.pp-grid [data-picture-pick]')) { const fit = fits(b.dataset.ppHay, b.dataset.ppOf, b.dataset.ppTwin !== undefined, b.dataset.ppWorld !== undefined, s); b.hidden = !fit; any = any || fit; }
    for (const h of pp.querySelectorAll('[data-pp-head]')) h.hidden = !headShows({ world: h.dataset.ppWorld !== undefined }, s);
    const worlds = pp.querySelector('.pp-worlds'), inWorlds = !!worlds && (s.kind === WORLDS || [...worlds.children].some((b) => b.dataset.ppKind === s.kind));
    if (worlds) worlds.hidden = !inWorlds;
    for (const b of pp.querySelectorAll('[data-pp-kind]')) { const on = b.dataset.ppKind === s.kind || (b.dataset.ppKind === WORLDS && inWorlds); b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); }
    const none = pp.querySelector('.pp-none'); if (none) none.hidden = any;
    const grid = pp.querySelector('.pp-grid'); if (grid) grid.scrollTop = 0;
  }
  const draw = (b) => { const img = b.querySelector('img'); if (img && !img.hasAttribute('src')) img.src = images.get(b.dataset.picturePick); };

  // The pictures of a chooser, from the moment it is in the page: each image as its button comes into view, and the list scrolled to where it was.
  if (!customElements.get('picture-grid')) customElements.define('picture-grid', class extends HTMLElement {
    connectedCallback() {
      this.eye = new IntersectionObserver((seen) => { for (const e of seen) if (e.isIntersecting) { draw(e.target); this.eye.unobserve(e.target); } }, { root: this, rootMargin: '160px' });
      for (const b of this.querySelectorAll('[data-picture-pick]')) this.eye.observe(b);
      const key = this.closest('[data-pp]')?.dataset.pp;
      this.scrollTop = stateOf(key).top ?? 0;
      this.addEventListener('scroll', () => { if (this.isConnected) left.set(key, { ...stateOf(key), top: this.scrollTop }); }, { passive: true });
      if (pressed !== null) askRecent(this);
    }
    disconnectedCallback() { this.eye.disconnect(); }
  });
  // A picture was pressed since the library was asked for: the ones used last are asked for again, until the one pressed is among them, and the group is drawn again.
  async function askRecent(el) {
    try {
      const r = await fetch('/api/pictures/recent'), said = await r.json();
      if (!r.ok) throw new Error(said.error);
      if (said.recent.includes(pressed)) pressed = null;
      const { library, words } = asked, before = (library.recent ?? []).join(' ');
      library.recent = said.recent;
      if (!el.isConnected || said.recent.join(' ') === before) return;
      const pp = el.closest('[data-pp]'), box = el.querySelector('.pp-recent'), s = stateOf(pp.dataset.pp), worn = el.querySelector('[data-picture-pick][aria-pressed="true"]');
      box.innerHTML = recentOf(library, { s, words, worn: worn ? images.get(worn.dataset.picturePick) : null });
      for (const b of box.querySelectorAll('[data-picture-pick]')) el.eye.observe(b);
      if (!pp.querySelector(`[data-pp-kind="${RECENT}"]`) && said.recent.length) pp.querySelector('[data-pp-kind=""]').insertAdjacentHTML('afterend', `<button type="button" class="pp-kind" data-pp-kind="${RECENT}" aria-pressed="false">${esc(words('picture-recent'))}</button>`);
    } catch (e) { console.error(`The pictures used last could not be asked for: ${e.message}`); }
  }

  document.addEventListener('input', (e) => {
    const pp = e.target.matches?.('[data-pp-search]') ? e.target.closest('[data-pp]') : null;
    if (!pp) return;
    const was = stateOf(pp.dataset.pp), begins = !wordsOf(was.q).length && wordsOf(e.target.value).length;
    left.set(pp.dataset.pp, { q: e.target.value, kind: begins ? '' : was.kind, top: 0 });
    show(pp);
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest?.('[data-pp-kind]'), pp = b?.closest('[data-pp]');
    if (!pp) return;
    left.set(pp.dataset.pp, { ...stateOf(pp.dataset.pp), kind: b.dataset.ppKind, top: 0 });
    show(pp);
  });
  // (before the page hears the press: the button has its image then, seen or not)
  document.addEventListener('click', (e) => { const b = e.target.closest?.('.pp-grid [data-picture-pick]'); if (b) { draw(b); pressed = b.dataset.picturePick; } }, true);
  // (Enter in the search box is not a form's to take: the chooser stands inside forms)
  document.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.matches?.('[data-pp-search]')) e.preventDefault(); });

  const css = document.createElement('style');
  css.textContent = `.pp { display: grid; gap: 6px; min-width: 0; }
.pp [data-pp-search] { width: 100%; box-sizing: border-box; padding: 5px 11px; border: 1px solid #b8c2cc; border-radius: 999px; font: inherit; background: #fff; }
.pp-kinds { display: flex; flex-wrap: wrap; gap: 3px; }
.pp-worlds { display: flex; gap: 3px; overflow-x: auto; padding-bottom: 3px; scrollbar-width: thin; }
.pp-worlds[hidden] { display: none; }
.pp-kind { flex: none; padding: 1px 7px; border: 1px solid #cdd8e3; border-radius: 999px; background: #fff; color: #4b5866; font: inherit; font-size: 11.5px; cursor: pointer; white-space: nowrap; }
.pp-kind:hover { border-color: #8895a2; }
.pp-kind.on { background: #1c2a3a; border-color: #1c2a3a; color: #fff; }
.pp-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(76px, 1fr)); gap: 4px; max-height: 238px; overflow: auto; padding: 2px; align-content: start; }
.pp-recent { display: contents; }
.pp-grid h6 { grid-column: 1 / -1; margin: 4px 2px 0; font-size: 11px; font-weight: 600; color: #6b7682; }
.pp-grid h6[hidden] { display: none; }
.pp-item { display: grid; justify-items: center; align-content: start; gap: 2px; padding: 4px 2px; border: 2px solid transparent; border-radius: 10px; background: none; font: inherit; color: inherit; cursor: pointer; min-width: 0; }
.pp-item[hidden] { display: none; }
.pp-item img { width: 40px; height: 40px; border-radius: 50%; display: block; background: #eef1f4; }
.pp-item span { font-size: 11px; line-height: 1.15; text-align: center; color: #4b5866; overflow-wrap: anywhere; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; overflow: hidden; }
.pp-item:hover, .pp-item:focus-visible { border-color: #8895a2; }
.pp-item.on { border-color: var(--fx, #17635a); }
.pp-none, .pp-wait { margin: 0; color: #6b7682; font-size: 12px; }
.pp-head { margin: 4px 0 0; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: .06em; color: #6b7682; }`;
  document.head.appendChild(css);

  root.PicturePick = { html, show, textOf, finds };
})(window);
