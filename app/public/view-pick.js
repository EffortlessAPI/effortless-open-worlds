// The view picker (owner, 2027-01-01: "the plus should bring up a much clearer new UI/UX that makes picking other visualizers really easy. each one should have
// a large picture ... they should be groupable, filtered, with a recently used section sorted by most recent use"). The + after the tabs opens it, on every
// page that wears the line of views (admin-shared.js, line, which loads this file).
//   ViewPick.open({ words, esc, here, said, edit, go })
//     words(key): the page's texts; here: the view this page shows, or nothing
//     said: the promise of GET /api/views?pictures: the world's views, the catalog's others (available), its groups, and the ids used last (recent)
//     edit(ops) -> Promise: makes the change; what the world refuses is thrown, and is said here. go(id): to that view
// A card is a view: its picture, its name, what it says of itself and the group it is filed under are the catalog's. A press on one the world does not show
// installs it and goes to it; on one it shows, goes to it. Either is a use of that view, across the whole app (POST /api/views/used). It decides nothing:
// a search and a group only hide cards. A search finds a word where it begins, as the picture chooser's does, and by the same function (picture-pick.js).
(function (root) {
  const RECENT = '~recent', HERE = '~here', OTHER = '~other';                 // the sections that are no group of the catalog's
  let shut = null;
  const close = () => { if (shut) shut(); };

  function open({ words, esc, here, said, edit, go }) {
    close();
    const { textOf, finds } = root.PicturePick, fill = (key, values) => words(key).replace(/\{(\w+)\}/g, (_, k) => values[k]);
    let q = '', group = '', busy = false;
    const dlg = document.createElement('dialog');
    dlg.id = 'view-pick';
    dlg.setAttribute('aria-label', words('line-add-title'));
    dlg.innerHTML = `<div class="vp-head"><h2>${esc(words('line-add-title'))}</h2><button type="button" class="vp-x" data-vp-cancel title="${esc(words('bar-close'))}" aria-label="${esc(words('bar-close'))}">\u00d7</button>
        <input type="search" autocomplete="off" spellcheck="false" placeholder="${esc(words('view-pick-search'))}" aria-label="${esc(words('view-pick-search'))}">
        <div class="vp-groups" role="group" aria-label="${esc(words('view-pick-groups'))}"></div></div>
      <div class="vp-views" tabindex="-1"><p class="vp-wait">\u2026</p></div>
      <div class="vp-foot"><p class="vp-said" role="alert" hidden></p><button type="button" data-vp-cancel>${esc(words('view-pick-cancel'))}</button></div>`;
    const el = (sel) => dlg.querySelector(sel), search = el('input[type="search"]');
    const say = (text) => { const p = el('.vp-said'); p.textContent = text; p.hidden = !text; };

    // What a view reads and writes is on its card when it is something else than the world's facts, which most of them read and write.
    const facts = (list) => list.length === 1 && list[0] === 'facts';
    const marks = (v) => (!v.reads.length && !v.writes.length ? words('line-add-unsaid') : facts(v.reads) && facts(v.writes) ? ''
      : fill('line-add-reads', { reads: v.reads.join(', ') || '-', writes: v.writes.join(', ') || '-' }));
    const card = (v, shown) => {
      const does = fill(shown ? 'view-pick-go' : 'view-pick-add', { view: v.label }), small = marks(v);
      return `<button type="button" class="vp-card" data-view-pick="${esc(v.id)}" data-vp-in="${esc(v.group ?? OTHER)}" data-vp-text="${esc(textOf(`${v.label} ${v.description ?? ''}`))}"${shown ? ' data-vp-here' : ''} title="${esc([does, v.description].filter(Boolean).join('. '))}">` +
        `<span class="vp-picture">${v.picture ? `<img src="${esc(v.picture)}" alt="" draggable="false">` : `<i>${esc(v.label.slice(0, 1))}</i>`}${shown ? `<em>${esc(words('view-pick-shown'))}</em>` : ''}</span>` +
        `<b>${esc(v.label)}</b>${v.description ? `<span class="vp-says">${esc(v.description)}</span>` : ''}${small ? `<small>${esc(small)}</small>` : ''}</button>`;
    };
    const section = (of, title, views, shown) => (views.length ? `<section data-vp-of="${esc(of)}"><h3>${esc(title)}</h3><div class="vp-cards">${views.map((v) => card(v, shown(v))).join('')}</div></section>` : '');
    const chip = (of, title) => `<button type="button" class="pp-kind" data-vp-group="${esc(of)}">${esc(title)}</button>`;

    function draw({ views, available, groups, recent }) {
      const installed = views.filter((v) => !v.missing), isShown = new Set(installed.map((v) => v.id)), shown = (v) => isShown.has(v.id);
      const by = new Map([...installed, ...available].map((v) => [v.id, v])), used = recent.map((id) => by.get(id));
      const loose = available.filter((v) => !v.group);
      el('.vp-groups').innerHTML = chip('', words('view-pick-all')) + (used.length ? chip(RECENT, words('view-pick-recent')) : '') + groups.map((g) => chip(g.id, g.label)).join('') + (loose.length ? chip(OTHER, words('view-pick-other')) : '');
      el('.vp-views').innerHTML = section(RECENT, words('view-pick-recent'), used, shown)
        + (available.length ? '' : `<p class="vp-wait">${esc(words('line-add-none'))}</p>`)
        + groups.map((g) => section(g.id, g.label, available.filter((v) => v.group === g.id), shown)).join('') + section(OTHER, words('view-pick-other'), loose, shown)
        + section(HERE, words('view-pick-here'), installed, shown) + `<p class="vp-none" hidden>${esc(words('view-pick-nothing'))}</p>`;
      show();
    }
    function show() {
      let any = false;
      for (const s of dlg.querySelectorAll('[data-vp-of]')) {
        const isRecent = s.dataset.vpOf === RECENT;
        let some = false;
        for (const b of s.querySelectorAll('[data-view-pick]')) {
          const fits = isRecent ? (group === '' || group === RECENT) && !q.trim() : (group === '' || b.dataset.vpIn === group) && finds(b.dataset.vpText, q);
          b.hidden = !fits; some = some || fits;
        }
        s.hidden = !some; any = any || some;
      }
      for (const b of dlg.querySelectorAll('[data-vp-group]')) { const on = b.dataset.vpGroup === group; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); }
      const none = el('.vp-none'); if (none) none.hidden = any;
      el('.vp-views').scrollTop = 0;
    }

    async function pick(b) {
      if (busy) return;
      const id = b.dataset.viewPick;
      busy = true; say(''); dlg.classList.add('busy');
      try { if (b.dataset.vpHere === undefined) await edit([{ op: 'view', id, on: true }]); } catch (e) { console.error(e); busy = false; dlg.classList.remove('busy'); return say(e.message); }
      // (the view is in the world by now: a use that could not be noted is written in the console, and the person goes where they asked to go)
      try {
        const r = await fetch('/api/views/used', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id }) });
        if (!r.ok) throw new Error((await r.json()).error);
      } catch (e) { console.error(`The use of the view ${id} was not noted: ${e.message}`); }
      if (id === here) close(); else go(id);
    }

    search.addEventListener('input', () => { if (!q.trim() && search.value.trim()) group = ''; q = search.value; show(); });
    dlg.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.vpCancel !== undefined) close();
      else if (b.dataset.vpGroup !== undefined) { if (b.dataset.vpGroup === RECENT) search.value = q = ''; group = b.dataset.vpGroup; show(); } else if (b.dataset.viewPick !== undefined) pick(b);
    });
    // It goes by Cancel, by Escape and by a press outside it (when the press ends, so that it is not also one on the page under it), and nothing is changed.
    const outside = (e) => { const r = dlg.getBoundingClientRect(); return e.target === dlg && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom); };
    let downOutside = false;
    dlg.addEventListener('pointerdown', (e) => { downOutside = outside(e); });
    dlg.addEventListener('click', (e) => { if (downOutside && outside(e)) close(); });
    dlg.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
    const escape = (e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); } };
    document.addEventListener('keydown', escape, true);
    shut = () => { shut = null; document.removeEventListener('keydown', escape, true); dlg.remove(); };

    document.body.append(dlg);
    dlg.showModal();
    // (on a touch screen the keyboard would cover the cards it is opened for)
    if (matchMedia('(pointer: coarse)').matches) el('.vp-views').focus({ preventScroll: true }); else search.focus({ preventScroll: true });
    said.then((body) => { if (dlg.isConnected) draw(body); }, (e) => { console.error(e); if (dlg.isConnected) { el('.vp-views').innerHTML = ''; say(e.message); } });
    return dlg;
  }

  const css = document.createElement('style');
  css.textContent = `#view-pick { box-sizing: border-box; display: flex; flex-direction: column; width: min(1090px, calc(100vw - 32px)); max-width: none; height: min(820px, calc(100vh - 32px)); max-height: none; margin: auto; padding: 0; overflow: hidden;
  border: 1px solid #cdd8e3; border-radius: 16px; background: #fff; color: #1c2a3a; color-scheme: light; box-shadow: 0 18px 44px rgba(0,0,0,.28); font: 14px/1.35 Figtree, system-ui, sans-serif; text-align: left; }
#view-pick::backdrop { background: rgba(15,24,35,.35); }
#view-pick [hidden] { display: none !important; }
#view-pick.busy { cursor: progress; } #view-pick.busy .vp-card { pointer-events: none; opacity: .55; }
#view-pick :is(button, input):focus-visible { outline: 2px solid #17635a; outline-offset: 1px; }
#view-pick .vp-head { flex: none; display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 10px 8px; align-items: center; padding: 14px 20px 12px; border-bottom: 1px solid #e0e6ec; }
#view-pick h2 { margin: 0; font-family: inherit; font-size: 19px; font-weight: 700; line-height: 1.2; color: inherit; }
#view-pick .vp-x { border: 0; padding: 0 6px; background: none; font: inherit; font-size: 22px; line-height: 1; color: #6b7682; cursor: pointer; }
#view-pick input { grid-column: 1 / -1; width: 100%; box-sizing: border-box; padding: 8px 15px; border: 1px solid #b8c2cc; border-radius: 999px; background: #fff; color: inherit; font: inherit; font-size: 15px; }
#view-pick .vp-groups { grid-column: 1 / -1; display: flex; flex-wrap: wrap; gap: 6px; } #view-pick .vp-groups:empty { display: none; }
#view-pick .pp-kind { padding: 4px 13px; font-size: 13px; }
#view-pick .vp-views { flex: 1; min-height: 0; overflow: hidden auto; padding: 4px 20px 20px; outline: none; }
#view-pick h3 { margin: 14px 0 8px; font-family: inherit; font-size: 13px; font-weight: 600; color: #5a6877; text-transform: none; letter-spacing: normal; }
#view-pick .vp-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 10px; }
#view-pick .vp-card { display: flex; flex-direction: column; align-items: center; gap: 4px; min-width: 0; padding: 12px 8px 10px; border: 1px solid #e0e6ec; border-radius: 14px; background: #fff; color: inherit; font: inherit; text-align: center; cursor: pointer; }
#view-pick .vp-card:hover, #view-pick .vp-card:focus-visible { border-color: #17635a; box-shadow: 0 4px 14px rgba(23,99,90,.16); }
#view-pick .vp-picture { position: relative; flex: none; display: grid; width: 120px; height: 120px; margin-bottom: 3px; border-radius: 20px; overflow: hidden; background: #e8eef5; }
#view-pick .vp-picture img { display: block; width: 120px; height: 120px; } #view-pick .vp-picture i { place-self: center; font-size: 48px; font-style: normal; font-weight: 700; color: #8fa0b3; }
#view-pick .vp-picture em { position: absolute; inset: auto 0 0; padding: 3px 0; background: rgba(23,99,90,.92); color: #fff; font-size: 11.5px; font-style: normal; font-weight: 600; }
#view-pick .vp-card b { max-width: 100%; font-size: 14.5px; line-height: 1.2; overflow-wrap: anywhere; }
#view-pick .vp-says { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; overflow: hidden; font-size: 12px; line-height: 1.3; color: #4b5866; }
#view-pick small { font-size: 11px; line-height: 1.25; color: #6b7682; }
#view-pick :is(.vp-wait, .vp-none) { margin: 22px 0; text-align: center; color: #5a6877; }
#view-pick .vp-foot { flex: none; display: flex; align-items: center; justify-content: flex-end; gap: 12px; padding: 10px 20px 12px; border-top: 1px solid #e0e6ec; }
#view-pick .vp-said { flex: 1; margin: 0; color: #b3261e; }
#view-pick .vp-foot button { padding: 5px 16px; border: 1px solid #b8c2cc; border-radius: 999px; background: #fff; color: inherit; font: inherit; cursor: pointer; } #view-pick .vp-foot button:hover { border-color: #17635a; }
@media (max-width: 699px) {
  #view-pick { width: 100vw; height: calc(100dvh - 24px); margin: auto 0 0; border-width: 1px 0 0; border-radius: 18px 18px 0 0; }
  #view-pick .vp-head { padding: 12px 14px 10px; } #view-pick .vp-views { padding: 2px 14px 16px; } #view-pick .vp-foot { padding: 8px 14px 10px; }
  #view-pick .vp-groups { flex-wrap: nowrap; overflow-x: auto; margin: 0 -14px; padding: 2px 14px; scrollbar-width: none; }
}`;
  document.head.appendChild(css);

  root.ViewPick = { open, close };
})(window);
