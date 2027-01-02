// What the pages share (the ontology form in admin.js, the concept form in concepts.js, the world's
// pages, versions, a file, starting an editor): the one
// header every page wears, escaping, what each kind of control does, the list of unsaved changes,
// Compare the engines, and watching a server job.
window.RulebookAdmin = (function () {
  // The topmost window of THIS site. A copy of the site that runs one world is shown inside a page of another site (notes/service-plan.md): its pages must
  // never reach for window.top, which is that other site's page.
  const ROOT = (() => { let w = window; for (;;) { try { if (w.parent === w || w.parent.location.origin !== location.origin || w.parent.worldDoor) return w; } catch { return w; } w = w.parent; } })();
  // The page a world is shown in at its address (/worlds/<world>/v<n>/..., world.js) is around ROOT: in a copy (another site) or in the site itself. ROOT
  // tells it where it is each time a page of the world is loaded, so the address in the browser is the stop or page the person is on (F5 comes back to it).
  const DOOR = ROOT.parent !== ROOT;
  if (DOOR && window === ROOT) {
    const at = () => { try { const q = new URLSearchParams(location.search); q.delete('ticket'); ROOT.parent.postMessage({ type: 'world-at', path: location.pathname + (q.size ? `?${q}` : '') }, '*'); } catch (e) { console.error(e); } };
    at();
    addEventListener('popstate', at);
    for (const name of ['pushState', 'replaceState']) { const was = history[name].bind(history); history[name] = (...a) => { const r = was(...a); at(); return r; }; }
  }
  // A page shown inside a stop of the line (/ puts it in a frame and adds ?frame=editor, or ?frame=graph
  // for the world's graph alone): it is the same page with the same header at work (its words, its engine, its
  // look at how things stand), but the header's own rows are not drawn there, since the stop's page has them.
  // What changes for a framed page is in framed.css; a link in it opens in the whole window.
  const FRAME = new URLSearchParams(location.search).get('frame');
  if (FRAME) {
    document.documentElement.classList.add('framed', `framed-${FRAME}`);
    document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="/framed.css"><base target="_top">');
  }
  // A grid inside a stop: what is done to a row (take it away; Add, on the new line) is at the END of the row, and
  // taking away is a bin. Anywhere else it leads the row, in words. lead: the cell's html; cells: the row's others.
  const rowOf = (lead, cells) => (FRAME ? cells + lead : lead + cells);
  // The first data column of a grid stays in view when the grid is scrolled sideways: the cells of the key (or, where the key
  // column is not shown, of the next one) carry these classes (style.css, framed.css).
  const pin = (i) => (i === 0 ? ' pin' : i === 1 ? ' pin-next' : '');
  // Where each grid was scrolled, and which table was open, kept in this browser (F5, another stop and back). A scroller names
  // itself with data-scroll-key; restoreScroll() puts each one back where it was left, and a scroll saves its place.
  const MEMORY = 'worlds.grids';
  const memory = () => { try { return JSON.parse(localStorage.getItem(MEMORY) || '{}'); } catch { return {}; } };
  const remember = (key, value) => { const m = memory(); m[key] = value; try { localStorage.setItem(MEMORY, JSON.stringify(m)); } catch { /* a private window: not kept */ } };
  const recall = (key) => memory()[key];
  const saving = new Map();
  document.addEventListener('scroll', (e) => {
    const el = e.target, key = el.dataset?.scrollKey;
    if (!key) return;
    if (el._restored && el.scrollLeft === el._restored.x && el.scrollTop === el._restored.y) { el._restored = null; return; }   // the scroll that restoring made is not a reader's
    clearTimeout(saving.get(el));
    saving.set(el, setTimeout(() => remember(key, { x: Math.round(el.scrollLeft), y: Math.round(el.scrollTop) }), 120));
  }, true);
  function restoreScroll(root = document) {
    for (const el of root.querySelectorAll('[data-scroll-key]')) {
      const at = recall(el.dataset.scrollKey) || { x: 0, y: 0 };
      el.scrollLeft = at.x; el.scrollTop = at.y;
      el._restored = { x: el.scrollLeft, y: el.scrollTop };
    }
  }
  const binCell = (key, words) => (FRAME
    ? `<td class="row-end"><button type="button" class="x bin" data-delete="${esc(key)}" title="${esc(words)}" aria-label="${esc(words)}"><svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.6 8.5h5.8l.6-8.5M6.8 7v4M9.2 7v4"/></svg></button></td>`
    : `<td><button type="button" class="x" data-delete="${esc(key)}">${esc(words)}</button></td>`);
  // An editor of tables inside a stop (the ontology form, the concept form) keeps its room for the rows: three small
  // switches lead its toolbar, kept in this browser. The list of tables beside the grid can be put away; what the
  // table is (the concept form's card) opens when asked; the key column shows when asked (and while a row is added).
  // Each switch is named by what it switches: the list's own label, the card's, and the key field's name.
  function compactEditor() {
    const tools = document.querySelector('.table-tools'), list = document.getElementById('tables'), about = document.getElementById('about');
    if (FRAME !== 'editor' || !tools || !list) return;
    const KEPT = 'worlds.editor';
    let kept = {};
    try { kept = JSON.parse(localStorage.getItem(KEPT) || '{}'); } catch { /* a private window: not kept */ }
    const box = document.createElement('span'), shows = [];
    box.className = 'editor-switches';
    const add = (cls, glyph, name, on) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'small'; b.textContent = glyph; b.dataset.switch = cls;
      const show = () => { document.documentElement.classList.toggle(cls, !!kept[cls]); b.setAttribute('aria-pressed', String(on ? !kept[cls] : !!kept[cls])); b.title = name(); b.setAttribute('aria-label', b.title); };
      b.addEventListener('click', () => { kept[cls] = !kept[cls]; try { localStorage.setItem(KEPT, JSON.stringify(kept)); } catch { /* not kept */ } show(); });
      shows.push(show);
      show();
      box.append(b);
    };
    add('hide-nav', '\u2630', () => list.getAttribute('aria-label') || '', true);
    if (about) add('show-about', '\u24D8', () => about.getAttribute('aria-label') || '');
    add('show-id', '#', () => document.querySelector('#grid thead th:not(.row-end)')?.firstChild?.textContent || '');
    tools.prepend(box);
    // The key field's name comes with the grid: the switches are named again whenever it is drawn.
    const grid = document.getElementById('grid');
    if (grid) new MutationObserver(() => shows.forEach((show) => show())).observe(grid, { childList: true });
    // What the table is, in words: on its name's hover, not a paragraph over the grid.
    const name = document.getElementById('table-name'), said = document.getElementById('table-description');
    if (name && said) new MutationObserver(() => { name.title = said.textContent; }).observe(said, { childList: true, characterData: true, subtree: true });
  }
  compactEditor();
  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fillIn = (text, values) => (values ? text.replace(/\{(\w+)\}/g, (_, k) => values[k]) : text);
  // The ERB* tables and __meta__ are the rulebook's bookkeeping, not the world: every list of tables keeps them apart.
  const isMeta = (name) => name.startsWith('ERB') || name.startsWith('__');

  // The rulebook file's version. With unsaved changes the page is no longer that version, and the label says so.
  function showVersion(el, T, version, unsaved) {
    el.textContent = T(unsaved ? 'version-label-unsaved' : 'version-label', { number: version });
    el.title = T('version-hint', { number: version });
    el.classList.toggle('dirty', unsaved > 0);
  }

  // The row of tabs, wired once. It is scrolled as little as the tab shown needs to be clear of the + that stays at its end (not at all when the row fits),
  // worked out afresh each time, so a scroll made while the row was narrower, or before its looks were in, is not left behind. A reader takes it elsewhere
  // with a wheel (up and down too), a finger or a drag, and it stays there until the window changes size. While there is more to the left, that edge fades.
  function scrollingRow(list) {
    if (list.bring) return;
    const more = () => list.classList.toggle('more-left', list.scrollLeft > 1);
    list.bring = () => {
      const shown = list.querySelector('.step.here'), add = list.querySelector('.line-add');
      if (!list.held && shown && add) {
        const r = list.getBoundingClientRect(), t = shown.getBoundingClientRect(), at = t.left - r.left + list.scrollLeft;
        list.scrollLeft = Math.max(0, Math.min(at, at + t.width + add.offsetWidth + 16 - list.clientWidth));
      }
      more();
    };
    list.addEventListener('scroll', more, { passive: true });
    list.addEventListener('wheel', (e) => {
      if (list.scrollWidth <= list.clientWidth) return;
      list.held = true;
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;        // (sideways already: the browser's own scroll)
      e.preventDefault();
      list.scrollLeft += e.deltaY * (e.deltaMode === 1 ? 16 : 1);
    }, { passive: false });
    list.addEventListener('touchstart', () => { list.held = true; }, { passive: true });
    list.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0 || list.scrollWidth <= list.clientWidth) return;
      const x = e.clientX, from = list.scrollLeft;
      let dragged = false;
      const move = (m) => {
        if (!dragged && Math.abs(m.clientX - x) < 5) return;
        dragged = list.held = true;
        list.scrollLeft = from - (m.clientX - x);
      };
      const end = () => {
        removeEventListener('pointermove', move); removeEventListener('pointerup', end); removeEventListener('pointercancel', end);
        if (!dragged) return;
        // (the click that ends a drag opens nothing)
        const eat = (c) => { c.preventDefault(); c.stopPropagation(); };
        addEventListener('click', eat, { capture: true, once: true });
        setTimeout(() => removeEventListener('click', eat, { capture: true }), 0);
      };
      addEventListener('pointermove', move); addEventListener('pointerup', end); addEventListener('pointercancel', end);
    });
    new ResizeObserver(() => list.bring()).observe(list);
    addEventListener('resize', () => { list.held = false; list.bring(); });
  }

  // The line of views (owner, 2026-12-20: "let's change the interface to make that list of tabs extensible, and itself (potentially) part of the world"):
  // ONE row of tabs, the views this world is shown in, in its order (GET /api/views: the world's WorldViews rows, or the ones the catalog suggests for its
  // type), each at its address (/?stop=<view id>; in a world, /worlds/<world>/v<n>/<view id>). here: the view this page shows. After the last a + opens
  // the view picker (view-pick.js): every visualizer of the catalog, each with its picture; a press installs it ({ op: 'view', id, on: true } of
  // POST /api/world/edit: an unsaved change, saved with a version, undone by Undo) and goes to it. The tab shown has a small menu: move it left or right,
  // or take it away. Each tab's hover is its whole name and what it is; a row wider than its place scrolls sideways. The chat button ends the row.
  // A tab is data-view (the visualizer's id) and data-stop (the Stops row it wears, for the platform's own pages, else its id).
  function line(el, texts, views, here) {
    const S = (key) => { if (texts[key] == null) throw new Error(`The rulebook has no page text "${key}": the app was started before this page was made, so stop it and start it again (./start.sh)`); return texts[key]; };
    // The line's looks are /stops.css. The stop page links it; a page that is no stop (the versions, a file, starting an
    // editor) wears the line too and links only the shared sheet, so whoever draws the line brings its looks with it.
    if (!document.querySelector('link[href="/stops.css"]')) {
      const sheet = document.createElement('link'); sheet.rel = 'stylesheet'; sheet.href = '/stops.css'; document.head.appendChild(sheet);
    }
    el.classList.add('line');
    el.setAttribute('aria-label', S('line-views-label'));
    let list = el.querySelector('.line-stops');
    if (!list) { list = document.createElement('span'); list.className = 'line-stops'; el.prepend(list); }
    const hoverOf = (v) => (v.missing ? fillIn(S('view-missing'), { id: v.id }) : [v.label, v.description].filter(Boolean).join(': '));
    list.innerHTML = views.map((v, i) => {
      const words = `<b><span class="n">${i + 1}</span> <span class="long">${esc(v.stop?.ChipLabel ?? v.label)}</span></b>`;
      const marks = `data-view="${esc(v.id)}" data-stop="${esc(v.stop?.StopId ?? v.id)}" title="${esc(hoverOf(v))}"${v.missing ? ' data-missing=""' : ''}`;
      return v.id === here
        ? `<span class="step here" aria-current="page" ${marks}>${words}<button type="button" class="step-menu" aria-haspopup="menu" aria-label="${esc(S('line-view-menu'))}" title="${esc(S('line-view-menu'))}"><span aria-hidden="true">\u25be</span></button></span>`
        : `<a class="step" draggable="false" href="/?stop=${encodeURIComponent(v.id)}" ${marks} aria-label="${esc(v.label)}">${words}</a>`;
    }).join('');
    // (the + is the last of the row, drawn with it, so the line runs on to it)
    const add = document.createElement('button');
    add.type = 'button'; add.className = 'line-add'; add.setAttribute('aria-haspopup', 'dialog');
    add.innerHTML = '<span aria-hidden="true">+</span>';
    list.append(add);
    // (the row of tabs scrolls sideways when it is wider than its place: the tab shown is brought into sight. Another tab shown, or other tabs, and the row is
    // placed afresh, wherever a reader had taken it)
    scrollingRow(list);
    const key = JSON.stringify([here, views.map((v) => v.id)]);
    if (list.dataset.tabs !== key) { list.dataset.tabs = key; list.held = false; }
    // (now, and once the line's looks and its letters are in: until then the tabs are not yet as wide as they will be)
    list.bring(); requestAnimationFrame(list.bring); for (const ms of [150, 600]) setTimeout(list.bring, ms); document.fonts?.ready.then(list.bring);
    add.title = S('line-add-hint'); add.setAttribute('aria-label', S('line-add'));
    // What a click on the tab's menu does: a small box under it, closed by a click elsewhere or Escape.
    const pop = (anchor, html, wire) => {
      document.querySelector('.line-pop')?.remove();
      const box = document.createElement('div');
      box.className = 'line-pop'; box.setAttribute('role', 'dialog');
      box.innerHTML = html;
      document.body.append(box);
      const r = anchor.getBoundingClientRect();
      box.style.top = `${Math.round(r.bottom + 6)}px`;
      box.style.left = `${Math.round(Math.max(8, Math.min(r.left, innerWidth - box.offsetWidth - 8)))}px`;
      const close = (e) => { if (e.type === 'keydown' ? e.key === 'Escape' : !box.contains(e.target) && !anchor.contains(e.target)) { box.remove(); removeEventListener('pointerdown', close, true); removeEventListener('keydown', close, true); } };
      addEventListener('pointerdown', close, true); addEventListener('keydown', close, true);
      wire(box);
      return box;
    };
    const edit = async (ops) => {
      const res = await fetch('/api/world/edit', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ops }) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || `/api/world/edit answered ${res.status}`);
      if (FRAME) parent.postMessage({ type: 'erb-changed' }, location.origin);
    };
    const change = async (box, ops, then) => {
      for (const b of box.querySelectorAll('button')) b.disabled = true;
      try {
        await edit(ops);
        then();
      } catch (e) {
        console.error(e);
        for (const b of box.querySelectorAll('button')) b.disabled = false;
        let bad = box.querySelector('.line-pop-bad');
        if (!bad) { bad = document.createElement('p'); bad.className = 'line-pop-bad'; box.append(bad); }
        bad.textContent = e.message;
      }
    };
    const go = (id) => { const thing = new URLSearchParams(location.search).get('thing'); location.href = `/?stop=${encodeURIComponent(id)}${thing ? `&thing=${encodeURIComponent(thing)}` : ''}`; };
    // The + opens the view picker (view-pick.js, read when it is first asked for, with the picture chooser whose search and chips it has).
    const read = (src, there) => (there() ? Promise.resolve() : new Promise((done, failed) => { const s = document.createElement('script'); s.src = src; s.onload = done; s.onerror = () => failed(new Error(`${src} could not be read`)); document.head.append(s); }));
    add.onclick = async () => {
      try { await read('/picture-pick.js', () => window.PicturePick); await read('/view-pick.js', () => window.ViewPick); } catch (e) { console.error(e); return void pop(add, `<p class="line-pop-bad">${esc(e.message)}</p>`, () => {}); }
      const said = fetch('/api/views?pictures').then(async (res) => { const body = await res.json(); if (!res.ok) throw new Error(body.error || `/api/views answered ${res.status}`); return body; });
      window.ViewPick.open({ words: S, esc, here, said, edit, go });
    };
    const menu = list.querySelector('.step.here .step-menu');
    if (menu) menu.onclick = (e) => {
      e.preventDefault(); e.stopPropagation();
      const i = views.findIndex((v) => v.id === here);
      pop(menu, `<div class="line-view-menu" role="menu">` +
        `<button type="button" role="menuitem" data-move="-1"${i === 0 ? ' disabled' : ''}>${esc(S('line-view-left'))}</button>` +
        `<button type="button" role="menuitem" data-move="1"${i === views.length - 1 ? ' disabled' : ''}>${esc(S('line-view-right'))}</button>` +
        `<button type="button" role="menuitem" data-remove=""${views.length === 1 ? ` disabled title="${esc(S('line-view-last'))}"` : ''}>${esc(S('line-view-remove'))}</button></div>`, (box) => {
        for (const b of box.querySelectorAll('[data-move]')) b.addEventListener('click', () => change(box, [{ op: 'view', id: here, on: true, at: i + Number(b.dataset.move) }], () => location.reload()));
        box.querySelector('[data-remove]').addEventListener('click', () => change(box, [{ op: 'view', id: here, on: false }], () => go((views[i + 1] ?? views[i - 1]).id)));
      });
    };
    if (!FRAME && !el.querySelector('.chat-wrap')) chatButton(el, S);
    if (!FRAME && !el.querySelector('.world-clock')) worldClockOn(el, S);
  }

  // The world's own clock, before the chat button (world-clock.js, loaded once by whoever draws the line).
  function worldClockOn(el, S) {
    const attach = () => { if (!el.querySelector('.world-clock')) window.WorldClock.attach(el, S); };
    if (window.WorldClock) return attach();
    let script = document.querySelector('script[src="/world-clock.js"]');
    if (!script) { script = document.createElement('script'); script.src = '/world-clock.js'; document.head.appendChild(script); }
    script.addEventListener('load', attach, { once: true });
  }

  // The chat button at the end of the line of stops opens Discuss as a window of its own over the page (owner, 2026-12-19:
  // "The chat window should be floating, draggable, and closable ... I want to be able to position it out of the way as
  // I talk to it"): its title bar drags it, its corner sizes it, its x (or the button again) closes it, and nothing else
  // does, so the world can be clicked and edited while it is open. Where it stands and how big it is are the PERSON's
  // (the browser's `worlds.chat`), never the world's. Closed, the page stays loaded and keeps its conversation.
  function chatButton(el, S) {
    const wrap = document.createElement('span');
    wrap.className = 'chat-wrap';
    wrap.innerHTML = `<button type="button" class="chat-open" aria-haspopup="dialog" aria-expanded="false" title="${esc(S('chat-hint'))}" aria-label="${esc(S('chat-open'))}">` +
      '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3h12v8H7l-3 3v-3H2z"/></svg>' +
      `<span class="long">${esc(S('chat-open'))}</span></button>`;
    el.append(wrap);
    const pop = document.createElement('div');
    pop.className = 'chat-pop';
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', S('chat-open'));
    pop.hidden = true;
    pop.innerHTML = `<div class="chat-bar" title="${esc(S('chat-hint'))}"><span class="chat-title">${esc(S('chat-open'))}</span>` +
      `<button type="button" class="chat-x" aria-label="${esc(S('bar-close'))}" title="${esc(S('bar-close'))}">\u00d7</button></div><div class="chat-body"></div>`;
    document.body.append(pop);     // on the page itself: nothing of the header's (its overflow, its stacking) holds it
    const button = wrap.querySelector('button'), bar = pop.querySelector('.chat-bar'), body = pop.querySelector('.chat-body');
    const KEY = 'worlds.chat';
    let frame = null;
    const fit = () => {
      const r = pop.getBoundingClientRect(), W = innerWidth, H = innerHeight;
      const x = Math.min(Math.max(0, r.left), Math.max(0, W - 60)), y = Math.min(Math.max(0, r.top), Math.max(0, H - 40));
      pop.style.left = `${x}px`; pop.style.top = `${y}px`;
    };
    const keep = () => {
      const r = pop.getBoundingClientRect();
      try { localStorage.setItem(KEY, JSON.stringify({ x: r.left, y: r.top, w: r.width, h: r.height })); } catch { /* a browser that keeps nothing */ }
    };
    const place = () => {
      let at = null;
      try { at = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { at = null; }
      const w = Math.min(at?.w || 440, innerWidth - 16), h = Math.min(at?.h || 540, innerHeight - 16);
      pop.style.width = `${w}px`; pop.style.height = `${h}px`;
      const b = button.getBoundingClientRect();
      pop.style.left = `${at ? at.x : Math.max(8, b.right - w)}px`;
      pop.style.top = `${at ? at.y : b.bottom + 10}px`;
      fit();
    };
    const open = (on) => {
      if (on && !frame) {
        frame = document.createElement('iframe');
        frame.title = S('chat-open');
        frame.src = '/stop-discuss.html?frame=editor';
        body.append(frame);
      }
      const was = pop.hidden;
      pop.hidden = !on;
      if (on && was) place();     // shown first: a hidden window has no box to keep on the screen
      button.setAttribute('aria-expanded', String(on));
      wrap.classList.toggle('open', on);
      if (on) frame.contentWindow?.postMessage({ type: 'erb-focus' }, location.origin);
    };
    // A view asks for the conversation with words ready to send (the list under it: view-terms.js). They are put in its box for the person to read, change and
    // send; they wait for a conversation that is still loading (it says when it is there: erb-chat-busy).
    let draft = null;
    const hand = () => { if (draft !== null && frame?.contentWindow) { frame.contentWindow.postMessage({ type: 'erb-draft', text: draft }, location.origin); } };
    window.addEventListener('message', (e) => {
      if (e.origin !== location.origin) return;
      if (e.data?.type === 'erb-chat-open') { draft = String(e.data.draft ?? ''); open(true); hand(); }
      if (e.data?.type === 'erb-chat-drafted') draft = null;
      if (frame && e.source === frame.contentWindow && e.data?.type === 'erb-chat-busy') hand();
    });
    button.addEventListener('click', () => open(pop.hidden));
    pop.querySelector('.chat-x').addEventListener('click', () => { open(false); button.focus(); });
    // The title bar drags it. The conversation's frame would swallow the pointer while it passes over it, so the
    // window is marked as moving (the frame takes no pointer then) until the button is let go.
    bar.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || e.target.closest('.chat-x')) return;
      e.preventDefault();
      const r = pop.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top;
      pop.classList.add('moving');
      bar.setPointerCapture(e.pointerId);
      const move = (m) => { pop.style.left = `${m.clientX - dx}px`; pop.style.top = `${m.clientY - dy}px`; fit(); };
      const up = () => { pop.classList.remove('moving'); bar.removeEventListener('pointermove', move); keep(); };
      bar.addEventListener('pointermove', move);
      bar.addEventListener('pointerup', up, { once: true });
      bar.addEventListener('pointercancel', up, { once: true });
    });
    // Its corner sizes it (the stylesheet's resize): the size it is left at is kept.
    new ResizeObserver(() => { if (!pop.hidden) keep(); }).observe(pop);
    addEventListener('resize', () => { if (!pop.hidden) fit(); });
    window.addEventListener('message', (e) => {
      if (e.origin !== location.origin || !frame || e.source !== frame.contentWindow) return;
      if (e.data?.type === 'erb-chat-close') { open(false); button.focus(); }
      if (e.data?.type === 'erb-chat-busy') wrap.classList.toggle('working', !!e.data.busy);
    });
  }

  // Inside a stop: whoever the world's graph picked is found on this page, brought into view and marked ({ id, label };
  // no id: the mark goes). A page that shows text has its own way (window.erbReveal); any other page is searched for
  // the first thing that names them: a node of a graph, a card, a cell, a box holding that value.
  function reveal({ id, label }) {
    for (const el of document.querySelectorAll('.erb-found')) el.classList.remove('erb-found');
    if (!id) return null;
    const names = new Set([String(id), String(label ?? id)]);
    const seen = (el) => el.getClientRects().length > 0 && !el.closest('#app-header, [hidden]');
    const says = (el) => (el.matches('input, select, textarea') ? el.value : el.childElementCount ? null : el.textContent.trim());
    const all = [...document.querySelectorAll('body *:not(script):not(style):not(option)')].filter(seen);
    const found = all.find((el) => el.dataset && (el.dataset.node === String(id) || el.dataset.id === String(id)))
      || all.find((el) => names.has(says(el)))
      || all.find((el) => (says(el) || '').startsWith(`${id}|`));
    if (!found) return null;
    const whole = found.closest('g.node, tr, li, .person') || found;
    whole.classList.add('erb-found');
    whole.scrollIntoView({ block: 'center', inline: 'nearest', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    return whole;
  }

  // Each control says what kind it is (data-kind: page, newtab, download, upload); the
  // stylesheet draws the kind's mark and this gives it the kind's words on hover.
  function nameKinds(T, texts, root = document) {
    for (const el of root.querySelectorAll('[data-kind]')) if (texts[`kind-${el.dataset.kind}`] != null) el.title = T(`kind-${el.dataset.kind}`);
  }

  // A form's rulebook editor (the generated editor, in a container of its own) is always a
  // link: straight to the editor when it is running, otherwise to the page of this app that
  // starts it and goes there when it answers.
  // A running editor is linked to directly, except one that follows the world: that is made level when it is opened, which its page does.
  const editorHref = (editor) => (editor.state === 'running' && !editor.follows ? editor.url : `/editor.html?form=${encodeURIComponent(editor.form)}`);
  const editorNote = (editor, T) => (editor.state === 'running' ? '' : T('editor-starts'));

  // A conflict: the rulebook file changed on disk and was not taken in by itself (the server's
  // conflict(), in every state a page loads). The reader chooses which version to keep, this app's
  // or the file's, and the server does it. The words are the server's, so every page says the same.
  //   box: the header's #conflict; conflict: the state's conflict (null: none); done(): load the page again.
  function showConflict(box, conflict, { api, done, say }) {
    box.hidden = !conflict;
    box.innerHTML = conflict ? `<p>${esc(conflict.message)}</p><div class="conflict-choices">` +
      `<button type="button" data-keep="mine">${esc(conflict.keepMine)}</button>` +
      `<button type="button" data-keep="file">${esc(conflict.keepFile)}</button></div>` : '';
    box.onclick = async (e) => {
      const b = e.target.closest('[data-keep]');
      if (!b) return;
      const buttons = [...box.querySelectorAll('button')];
      for (const x of buttons) x.disabled = true;
      try {
        const r = await api('POST', '/api/world-admin/conflict', { keep: b.dataset.keep });
        await done();
        say(r.message);
      } catch (err) {
        say(err.message, true);
        for (const x of buttons) x.disabled = false;
      }
    };
  }

  // A form's tools: what each tool adds, and its link. 'editor' is the form's rulebook
  // editor; a page of this app opens here, anything else (a generated page, a file) opens beside it.
  function toolList(tools, { T, editor }) {
    return tools.map((t) => {
      let link = '';
      if (t.href === 'editor') {
        link = `<a href="${esc(editorHref(editor))}" target="_blank" rel="noopener" data-kind="newtab">${esc(t.link_text)}</a><span class="off">${esc(editorNote(editor, T))}</span>`;
      } else if (t.href) {
        link = /^\/(admin|concepts|file)\.html/.test(t.href) ? `<a href="${esc(t.href)}" data-kind="page">${esc(t.link_text)}</a>`
                                                           : `<a href="${esc(t.href)}" target="_blank" rel="noopener" data-kind="newtab">${esc(t.link_text)}</a>`;
      }
      return `<li data-tool="${esc(t.rulebook_tool_id)}"><b>${esc(t.label)}</b><span>${esc(t.adds)}</span>${link}</li>`;
    }).join('');
  }

  // Ask HermiT: the HermiT validator (/validator/, notes/the-validator.md) as a window over this page, on whatever is picked here (a frame of the page
  // says erb-select when a thing is picked in it: the stop's picture, the world's graph beside it), or, with nothing picked, on the thing the server opens
  // it on. Until 2026-12-24 the button asked POST /api/owl/check and printed its one line of text in the tray (owner: "hermit is currently REALLY
  // underrepresented ... from any page we can click that - and it will validate the conformance details ... with hermit audit trail, and integrated
  // explainability down to ground truth"). The window is the visualizer's own page in a frame: what it changes it says to this page (erb-changed), which
  // looks again as for any frame; a thing picked behind it while it is open walks it there. Its head moves it; its cross, Escape or a press beside it shuts it.
  let pickedHere = null;
  window.addEventListener('message', (e) => {
    if (e.origin !== location.origin || e.data?.type !== 'erb-select') return;
    const frame = document.querySelector('#validator-window iframe');
    if (frame && e.source === frame.contentWindow) return;                       // (its own walk: the page behind hears of it, the window is not sent back there)
    pickedHere = e.data.id ? String(e.data.id) : null;
    if (frame && pickedHere && !document.getElementById('validator-window').hidden) frame.contentWindow?.postMessage({ type: 'erb-validator-thing', id: pickedHere }, location.origin);
  });
  function askReasoner({ T, engine = null }) {
    let win = document.getElementById('validator-window');
    if (!win) {
      if (!document.getElementById('validator-window-style')) {
        const css = document.createElement('style');
        css.id = 'validator-window-style';
        css.textContent = `#validator-window { position: fixed; inset: 0; z-index: 900; display: grid; place-items: center; background: rgba(18, 28, 40, .38); }
#validator-window[hidden] { display: none; }
#validator-window .vw { position: relative; display: flex; flex-direction: column; width: min(1560px, calc(100vw - 48px)); height: min(960px, calc(100vh - 48px)); border-radius: 16px; overflow: hidden; background: #eef2f6; box-shadow: 0 24px 80px rgba(0, 0, 0, .45); }
#validator-window .vw-head { display: flex; align-items: center; gap: 12px; flex: none; padding: 8px 10px 8px 16px; background: #1c2a3a; color: #fff; cursor: grab; user-select: none; touch-action: none; font: 600 15px/1.2 Figtree, system-ui, sans-serif; }
#validator-window .vw-head:active { cursor: grabbing; }
#validator-window .vw-head b { flex: 1 1 auto; font-family: 'Bricolage Grotesque', Figtree, system-ui, sans-serif; font-size: 17px; }
#validator-window .vw-head button { font: inherit; color: #fff; cursor: pointer; border: 1px solid rgba(255, 255, 255, .45); border-radius: 9px; background: none; padding: 4px 12px; }
#validator-window .vw-head button:hover { background: rgba(255, 255, 255, .16); }
#validator-window .vw-head .vw-close { width: 32px; height: 32px; padding: 0 0 2px; border-radius: 50%; font-size: 20px; line-height: 1; }
#validator-window iframe { flex: 1 1 auto; width: 100%; min-height: 0; border: 0; display: block; background: #eef2f6; }
@media (max-width: 700px) { #validator-window .vw { width: 100vw; height: 100vh; border-radius: 0; } }`;
        document.head.append(css);
      }
      win = document.createElement('div');
      win.id = 'validator-window'; win.hidden = true;
      win.innerHTML = `<div class="vw" role="dialog" aria-modal="true" aria-label="${esc(T('validator-window-title'))}"><div class="vw-head"><b>${esc(T('validator-window-title'))}</b>` +
        `<button type="button" class="vw-open">${esc(T('validator-window-open'))}</button><button type="button" class="vw-close" aria-label="${esc(T('validator-window-close'))}" title="${esc(T('validator-window-close'))}">×</button></div>` +
        `<iframe title="${esc(T('validator-window-title'))}"></iframe></div>`;
      document.body.append(win);
      const box = win.querySelector('.vw'), head = win.querySelector('.vw-head'), frame = win.querySelector('iframe');
      const shut = () => { win.hidden = true; frame.src = 'about:blank'; box.style.transform = ''; document.getElementById('ask-hermit')?.focus?.(); };
      win.querySelector('.vw-close').addEventListener('click', shut);
      win.addEventListener('pointerdown', (e) => { if (e.target === win) shut(); });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !win.hidden) shut(); });
      // Moved by its head, and kept where it is put until it is shut.
      let from = null, at = { x: 0, y: 0 };
      head.addEventListener('pointerdown', (e) => { if (e.button !== 0 || e.target.closest('button')) return; from = { x: e.clientX - at.x, y: e.clientY - at.y }; head.setPointerCapture(e.pointerId); frame.style.pointerEvents = 'none'; });
      head.addEventListener('pointermove', (e) => { if (!from) return; at = { x: e.clientX - from.x, y: e.clientY - from.y }; box.style.transform = `translate(${at.x}px, ${at.y}px)`; });
      for (const type of ['pointerup', 'pointercancel']) head.addEventListener(type, () => { from = null; frame.style.pointerEvents = ''; });
      win.addEventListener('close-window', () => { at = { x: 0, y: 0 }; });
      // As a view of this world: installed in its row of views when it is not there yet (the + of the row does the same), then gone to, on the thing in the window.
      win.querySelector('.vw-open').addEventListener('click', async () => {
        try {
          const thing = frame.contentWindow?.validator?.thing?.() ?? null;
          const views = await (await fetch('/api/views')).json();
          if (!views.views?.some((v) => v.id === 'Validator')) {
            const res = await fetch('/api/world/edit', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ops: [{ op: 'view', id: 'Validator', on: true }] }) });
            if (!res.ok) throw new Error((await res.json()).error || `/api/world/edit answered ${res.status}`);
          }
          location.href = `/?stop=Validator${thing ? `&thing=${encodeURIComponent(thing)}` : ''}`;
        } catch (e) { console.error(e); win.querySelector('.vw-head b').textContent = e.message; }
      });
    }
    const q = new URLSearchParams({ frame: 'window' });
    if (pickedHere) q.set('thing', pickedHere);
    if (engine) q.set('backend', engine);
    // (its head says HermiT is being asked until the page in it has the thing's point of view)
    const title = win.querySelector('.vw-head b'), frame = win.querySelector('iframe');
    title.textContent = T('owl-check-running');
    const ready = (e) => { if (e.origin === location.origin && e.source === frame.contentWindow && e.data?.type === 'erb-validator-ready') { title.textContent = T('validator-window-title'); window.removeEventListener('message', ready); } };
    window.addEventListener('message', ready);
    frame.src = `/validator/?${q}`;
    win.querySelector('.vw').style.transform = ''; win.dispatchEvent(new Event('close-window'));
    win.hidden = false;
    win.querySelector('.vw-close').focus();
  }

  // Compare the engines on the current facts, and say in the conformance box how they agree.
  // url: the form's own comparison (the model compares its own engines).
  async function compareEngines({ api, T, box, show = 12, url = '/api/conformance' }) {
    box.className = 'conformance';
    box.textContent = T('conformance-running');
    try {
      const r = await api('POST', url);
      const agree = r.differingCount === 0 && r.missingRowCount === 0;
      box.className = 'conformance' + (agree ? '' : ' differ');
      box.innerHTML = `<button type="button" class="x close" data-close-conformance aria-label="${esc(T('bar-close'))}">×</button>` +
        esc(agree ? T('conformance-agree', { engines: r.engines.length, cells: r.cells })
                  : T('conformance-differ', { count: r.differingCount + r.missingRowCount, cells: r.cells })) +
        `<div class="muted">${esc(r.engines.map((e) => `${e.label} ${e.ms} ms`).join(' · '))}</div>` +
        (r.skipped.length ? `<div class="muted">${r.skipped.map((s) => esc(T('engine-unavailable', { engine: s.label, reason: s.reason }))).join('<br>')}</div>` : '') +
        (agree ? '' : '<ul>' + r.differing.slice(0, show).map((d) =>
          `<li>${esc(d.table)}.${esc(d.field)} of ${esc(d.key)}: ${Object.entries(d.values).map(([k, v]) => `${esc(k)} = ${esc(JSON.stringify(v))}`).join(', ')}</li>`).join('') + '</ul>');
    } catch (e) {
      box.className = 'conformance differ';
      box.textContent = e.message;
    }
  }

  // The unsaved changes as list items: what differs from the rulebook file, a few per table. The rows the reader changed
  // are listed; the candidates the rules read, which the app added or took away to match (a table's derived keys), are one
  // line at the end: listed, a sibling property read "Statements + Otto|isSiblingOf|BremenElementary" (2026-12-11).
  function changeLines(changes, T) {
    const lines = [];
    let derived = 0;
    for (const [name, c] of Object.entries(changes.tables)) {
      const skip = new Set(c.derived ?? []);
      derived += skip.size;
      const added = c.added.filter((k) => !skip.has(k)), removed = c.removed.filter((k) => !skip.has(k)), changed = c.changed.filter((ch) => !skip.has(ch.key));
      for (const k of added.slice(0, 15)) lines.push(`<li><b>${esc(name)}</b> + ${esc(k)}</li>`);
      if (added.length > 15) lines.push(`<li><b>${esc(name)}</b> + ${added.length - 15} more rows</li>`);
      for (const k of removed.slice(0, 15)) lines.push(`<li><b>${esc(name)}</b> − ${esc(k)}</li>`);
      if (removed.length > 15) lines.push(`<li><b>${esc(name)}</b> − ${removed.length - 15} more rows</li>`);
      for (const ch of changed.slice(0, 30)) {
        lines.push(`<li><b>${esc(name)}</b> ${esc(ch.key)}: ${Object.entries(ch.fields).map(([f, [a, b]]) => `${esc(f)} ${esc(JSON.stringify(a))} → ${esc(JSON.stringify(b))}`).join(', ')}</li>`);
      }
      if (changed.length > 30) lines.push(`<li><b>${esc(name)}</b> ${changed.length - 30} more changed rows</li>`);
    }
    if (derived && T) lines.push(`<li class="derived">${esc(T('bar-save-list-derived', { count: derived }))}</li>`);
    return lines;
  }

  // The long actions run on the server as jobs: the page starts one, then polls it, so it
  // stays usable meanwhile. The job's button shows how long it has been running.
  // kinds: { <kind>: { control, text, label, running, render?(job), started?(), done(job), failed(job) } }
  // A finished export is fetched, then saved through a link with a name (as the OWL download is), never by sending the page to the file's address: that
  // navigation is made after a wait with no click behind it, and Chrome cancels it (2026-12-17, owner: "it says it is downloading ... and never asks").
  async function saveDownload(url, fallbackName) {
    const res = await fetch(url);
    if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || `The download failed (${res.status})`);
    const name = /filename="?([^";]+)"?/.exec(res.headers.get('content-disposition') || '')?.[1] || fallbackName;
    const href = URL.createObjectURL(await res.blob());
    const a = document.createElement('a');
    a.href = href; a.download = name;
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(href), 10000);
  }
  // The finished file, as a link anybody can click (owner, 2026-12-17: "SO THAT I CAN CLICK A LINK AND GET THE FILE"). The page also saves it by itself
  // (saveDownload), but a browser may refuse that (Chrome asked to "ask where to save each file" holds a download without a click behind it), so the
  // file's name is left in the message as a plain link, which a click of the person's own saves through the browser's usual way. It stays until the next message.
  function offerFile(message, url, name) {
    const a = document.createElement('a');
    a.href = url; a.download = name; a.textContent = name; a.className = 'save-link'; a.dataset.kind = 'download';
    message.append(' ', a);
  }
  function jobs({ api, say, T, $, kinds }) {
    function render(kind, job) {
      const j = kinds[kind];
      $(j.control).disabled = job.running;
      $(j.text).closest('.buttonish')?.classList.toggle('off', job.running);
      $(j.text).textContent = job.running ? T(j.running, { seconds: job.seconds }) : T(j.label);
      if (j.render) j.render(job);
    }
    // announce: this page started (or saw running) the job, so it reports how it ended.
    async function watch(kind, announce) {
      const job = await api('GET', `/api/world-admin/jobs/${kind}`);
      render(kind, job);
      if (job.running) { setTimeout(() => watch(kind, true).catch((e) => say(e.message, true)), 1000); return; }
      if (announce && job.finishedAt) job.ok ? await kinds[kind].done(job) : say(kinds[kind].failed(job), true);
    }
    // asked: the job's kind, with anything the request adds after it (?name=data.json says what an upload is).
    async function start(asked, body) {
      const kind = asked.split('?')[0];
      say('');
      try {
        await api('POST', `/api/world-admin/jobs/${asked}`, null, body);
        if (kinds[kind].started) kinds[kind].started();
        await watch(kind, true);
      } catch (e) { console.error(e); say(e.message, true); }
    }
    return { watch, start };
  }

  // ---------------------------------------------------------------- the header every page wears
  // One header on every page. Row 1: the four tabs, then the picture of her page (beside tabs 2-4),
  // the version, Save with what is unsaved, and More (the form's Excel, its rulebook editor, its
  // documentation, explainer and file, the versions). Row 2: which engine computes, and Compare.
  // Under them, one tray for what there is to say. Save keeps every form's rows at once, as the next
  // version in the app's database (no file is written), so one Save serves every tab; More is each form's own.
  //
  // The header asks the server how things stand every few seconds (a rulebook editor's Save,
  // another tab's edit) and has the page load what it shows again when that changed.
  //   el: the page's #app-header.
  //   form: 'ontology' | 'concept' | 'tables': whose engines, Excel, editor and tools.
  //   engine: an engine named for this visit. onEngine(id): the page computes on it; if it throws,
  //   the header goes back to the engine before. reload(): the page loads what it shows again.
  //   quiet(): true while the page must not be reloaded under the reader (a drag, an open dialog).
  //   drawn(): the revision of the rows the page has drawn (a view's rowsAt), for a page that draws the answer of its own change (refresh, below).
  // Returns { ready, engine(), defaultId(), T, say, refresh(), timing(ms) }; ready resolves once
  // the words, the engines and the state have come.
  // Each form's jobs: Excel out and in, LinkML out and in.
  const FORM_JOBS = Object.fromEntries(Object.entries({ ontology: '', concept: 'concept-', tables: 'tables-' })
    .map(([form, jobs]) => [form, ['export', 'import', 'linkml-export', 'linkml-import'].map((job) => jobs + job)]));
  const FORM_NAME = { ontology: 'form-switch-ontology', concept: 'form-switch-concepts', tables: 'form-switch-tables' };
  const AT = 'worlds.at';
  // The header is one Effortless band on every page: the mark and the app's name, the engine, the version with Save, and More; under
  // them the row of views. stops: the page is a view: `stop` is the one shown. A page that is no view (the versions, a file,
  // starting an editor, an editor opened on its own) wears the same band and row, with a way back to the view it was opened from.
  const MARK = '<svg class="brand-mark" viewBox="0 0 28 28" aria-hidden="true"><rect x="1" y="1" width="26" height="26" rx="7" fill="currentColor"/><path d="M9 8h11M9 14h8M9 20h11" stroke="var(--band)" stroke-width="3" stroke-linecap="round"/></svg>';
  function header({ el, form = 'ontology', engine: asked = null, onEngine = async () => {}, reload = async () => {}, quiet = () => false, drawn = null, stops = null, stop = null }) {
    const $ = (id) => document.getElementById(id);
    let texts = {}, engines = [], defaultId = null, engineId = asked, copy = null, savedVersion = null, world = null, state = null, shown = '', told = 0, saving = false;
    const T = (key, values) => {
      if (texts[key] == null) throw new Error(`The rulebook has no page text "${key}": the app was started before this page was made, so stop it and start it again (./start.sh)`);
      return fillIn(texts[key], values);
    };
    async function api(method, url, body, raw) {
      const headers = raw ? {} : { 'content-type': 'application/json' };
      if (engineId) headers['X-ERB-Backend'] = engineId;
      const res = await fetch(url, { method, headers, body: raw || (body ? JSON.stringify(body) : undefined) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || `${method} ${url} answered ${res.status}`);
      return json;
    }

    // The frame, at once, so the page's own script finds every id; the words follow with the state.
    el.className = 'app-header';
    el.dataset.form = form;
    // A page that is no view remembers, for this browser tab, the view it was opened from: its Back goes there.
    const lone = !stops;
    let at = null;
    try { at = JSON.parse(sessionStorage.getItem(AT) || 'null'); } catch { /* a private window: nothing remembered */ }
    if (!lone && !FRAME) { try { sessionStorage.setItem(AT, JSON.stringify({ stop })); } catch { /* not kept */ } }
    el.setAttribute('role', 'banner');
    el.innerHTML = `<div class="band"><div class="hdr-in">
        <a class="brand" id="brand" href="/worlds.html">${MARK}<span class="brand-name" data-h="brand"></span><span class="brand-app" id="brand-app"></span></a>
        <span class="world-here" id="world-here" hidden><img id="world-picture" alt="" draggable="false">
          <button type="button" id="world-rename"><span id="world-label"></span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13l.7-3L10.5 3.2a1.4 1.4 0 0 1 2 0l.3.3a1.4 1.4 0 0 1 0 2L6 12.3zM9.3 4.4l2.3 2.3"/></svg></button>
          <input type="text" id="world-label-edit" autocomplete="off" spellcheck="false" hidden></span>
        <div class="hdr-actions">
          <button type="button" id="ask-hermit" class="small hermit" data-h="bar-reasoner"></button>
          <span class="undoredo" id="undoredo">
            <button type="button" id="undo" class="small icon" disabled><svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M6 3L2.5 6.5 6 10M3 6.5h6.5a3.5 3.5 0 0 1 0 7H7"/></svg></button>
            <button type="button" id="redo" class="small icon" disabled><svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M10 3l3.5 3.5L10 10M13 6.5H6.5a3.5 3.5 0 0 0 0 7H9"/></svg></button>
          </span>
          <span id="unsaved" class="savegroup">
            <a class="version" id="version" href="/worlds.html" data-kind="page"></a>
            <span class="save-wrap">
              <button type="button" class="primary" id="save"><span id="save-label"></span></button>
              <button type="button" class="primary caret" id="save-caret" aria-expanded="false" aria-controls="save-pop"><span class="caret-mark" aria-hidden="true"></span><span id="save-badge" class="badge" hidden></span></button>
              <div class="pop-body save-pop" id="save-pop" hidden>
                <h3 data-h="admin-changes-heading"></h3>
                <p id="nothing-unsaved" class="hint" data-h="bar-nothing-unsaved"></p>
                <ul id="change-list"></ul>
                <label class="pop-field" id="save-name-field"><span data-h="versions-col-name"></span>
                  <input type="text" id="save-name" required autocomplete="off"></label>
                <p id="save-twin" class="hint" hidden></p>
                <div class="pop-actions"><button type="button" class="primary" id="save-now" disabled></button>
                  <button type="button" class="danger" id="discard" data-h="admin-discard"></button>
                  <a href="/versions.html" data-kind="page" data-h="bar-versions-link"></a></div>
              </div>
            </span>
          </span>
          <details class="pop" id="more-menu"><summary data-h="bar-more"></summary>
            <div class="pop-body wide">
              <section class="more-engine" id="more-engine">
                <h3 data-h="worlds-engine-now"></h3>
                <div class="bar-settings" id="bar">
                  <span id="engines" class="engine-choices switch"></span>
                  <button type="button" id="compare" class="small" data-h="bar-compare"></button>
                  <button type="button" id="ask-reasoner" class="small" data-h="bar-reasoner"></button>
                </div>
                <p class="hint" data-h="settings-engine-hint"></p>
              </section>
              <p class="more-blank" id="more-administration" hidden><a class="admin-entry" id="administration" href="/worlds" data-kind="page" data-h="bar-administration" hidden></a><span data-h="bar-administration-hint"></span></p>
              <p class="more-blank"><button type="button" id="blank" data-h="bar-blank"></button><span data-h="bar-blank-hint"></span></p>
              <h3 id="more-heading"></h3>
              <section class="more-quick" id="excel-menu">
                <div class="pop-actions">
                  <button type="button" id="export" data-kind="download"></button>
                  <label class="buttonish" id="import-label" data-kind="upload"><span id="import-text"></span><input type="file" id="import" accept=".xlsx" hidden></label>
                  <a class="link" id="editor" target="_blank" rel="noopener" data-kind="newtab" data-h="bar-editor"></a>
                </div>
                <div class="pop-actions" id="owl-menu">
                  <button type="button" id="owl-download" data-kind="download" data-h="owl-download"></button>
                  <label class="buttonish" id="owl-import-label" data-kind="upload"><span data-h="owl-import"></span><input type="file" id="owl-import" accept=".ttl,.owl,.n3,text/turtle" hidden></label>
                </div>
                <div class="pop-actions" id="linkml-menu">
                  <button type="button" id="linkml-schema" data-kind="download"></button>
                  <button type="button" id="linkml-data" data-kind="download"></button>
                  <label class="buttonish" id="linkml-import-label" data-kind="upload"><span id="linkml-import-text"></span><input type="file" id="linkml-import" accept=".json,.yaml,.yml" hidden></label>
                </div>
              </section>
              <ul class="tool-list" id="tools"></ul>
              <div class="pop-actions" id="form-actions">${
                form === 'ontology' ? '<button type="button" id="rebuild" data-h="admin-rebuild"></button>'
                : form === 'concept' ? '<button type="button" id="load-file" data-h="concepts-load-file"></button>' : ''}
                <a href="/worlds.html" id="to-worlds" data-kind="page" data-h="worlds-link"></a>
                <a href="/versions.html" data-kind="page" data-h="bar-versions-link"></a></div>
              <p class="kinds-key" aria-hidden="true"><span data-kind-key="page" data-h="kind-page"></span><span data-kind-key="newtab" data-h="kind-newtab"></span><span data-kind-key="download" data-h="kind-download"></span><span data-kind-key="upload" data-h="kind-upload"></span></p>
            </div>
          </details>
        </div>
        <nav class="steps" id="steps"></nav>
      </div></div>
      <div class="tray" id="tray">
        <div id="message" class="form-message" role="status" aria-live="polite"></div>
        <div id="conflict" class="conflict effortless-note" role="alert" hidden></div>
        <div id="conformance" role="status" aria-live="polite"></div>
        <p id="file-note" class="file-note" hidden><span id="file-note-text"></span> <button type="button" id="note-load-file" data-h="concepts-load-file"></button> <button type="button" id="write-file" data-h="concepts-write-file"></button></p>
        <pre id="buildlog" hidden></pre>
      </div>`;
    // The page's own content starts below the header while it stays in view.
    new ResizeObserver(() => document.documentElement.style.setProperty('--header-h', `${el.offsetHeight}px`)).observe(el);

    // What there is to say: an error stays until the next action; anything else goes after a while.
    let fade = null;
    function say(message, bad) {
      const m = $('message');
      m.textContent = message || '';
      m.classList.toggle('bad', !!bad);
      clearTimeout(fade);
      if (message && !bad) fade = setTimeout(() => { if (m.textContent === message) m.textContent = ''; }, 12000);
    }

    // The switch names each engine in a word or two (PageTexts engine-short-<id>; its whole name and what it is are
    // its hover), and the engine that computed the page wears how long it took.
    let took = null;
    function renderEngines() {
      $('engines').innerHTML = engines.map((e) =>
        `<button type="button" data-engine="${esc(e.id)}" aria-pressed="${e.id === engineId}"${e.ok ? '' : ' disabled'} title="${esc(e.ok ? `${e.label}: ${e.description}` : T('engine-unavailable', { engine: e.label, reason: e.reason }))}">` +
        `${esc(texts[`engine-short-${e.id}`] ?? e.label)}${e.id === engineId && took != null ? ` <small class="ms">${esc(T('engine-timing', { ms: took }))}</small>` : ''}</button>`).join('');
    }

    // How things stand: the count to save, the version, a conflict, the concept file.
    const mark = (s) => [s.news?.id ?? 0, s.revision, s.version, s.hubChangedOnDisk, s.file.changedOnDisk, s.file.why].join('|');
    const rowsMark = (s) => `${s.revision}|${s.version}`;
    function show(s) {
      const before = state && rowsMark(state);
      state = s;
      shown = mark(s);
      const total = s.unsavedTotal;
      const save = $('save'), next = s.pending?.number ?? s.version + 1, twin = s.pending?.twin;
      // The pill says which version Save makes and carries the count as a badge (10+ past ten).
      $('save-label').textContent = saving ? T('bar-saving') : s.conflict ? T('bar-conflict') : total ? T('versions-save-new', { number: next }) : T('bar-saved');
      $('save-badge').hidden = !total || saving || !!s.conflict;
      $('save-badge').textContent = total > 10 ? T('bar-badge-more') : String(total);
      $('save-caret').setAttribute('aria-label', total ? (total === 1 ? T('bar-save-one') : T('bar-save-count', { count: total })) : $('save-label').textContent);
      save.disabled = $('save-caret').disabled = saving || !total || !!s.conflict;
      if (save.disabled) saveOpen(false);
      $('unsaved').classList.toggle('dirty', total > 0);
      $('unsaved').classList.toggle('conflicted', !!s.conflict);
      $('discard').disabled = saving || (!total && !s.hubChangedOnDisk);
      $('nothing-unsaved').hidden = total > 0;
      $('change-list').innerHTML = changeLines(s.changes, T).join('');
      // Naming the version: a version that says what an earlier one says needs no name (the same rule as the versions page).
      $('save-name-field').hidden = !!twin;
      $('save-twin').hidden = !twin;
      $('save-twin').textContent = twin ? T('versions-twin-pending', { number: twin }) : '';
      $('save-now').textContent = T('versions-save-new', { number: next });
      $('save-now').disabled = saving || !total || !!s.conflict || (!twin && !$('save-name').value.trim());
      // The version, short (the dashed edge says it has unsaved changes; hovering says so in words).
      $('version').innerHTML = `<span class="long">${esc(T('version-label', { number: s.version }))}</span><span class="short">${esc(T('version-label-short', { number: s.version }))}</span>`;
      $('version').title = T(total ? 'version-label-unsaved' : 'version-hint', { number: s.version });
      $('version').classList.toggle('dirty', total > 0);
      // A page inside a stop leaves the conflict and the file's note to the stop's page, whose header has the same form: they were said twice (owner, 2026-12-19).
      showConflict($('conflict'), FRAME ? null : s.conflict, { api, say, done: again });
      if (form === 'concept') {
        $('load-file').disabled = !s.file.exists;
        $('load-file').classList.toggle('primary', s.file.changedOnDisk);
        $('more-menu').classList.toggle('news', s.file.changedOnDisk);
        $('file-note').hidden = !s.file.changedOnDisk || !!FRAME;
        $('file-note-text').textContent = s.file.changedOnDisk ? [T('concepts-file-changed', { file: s.file.file }), s.file.why].filter(Boolean).join(' ') : '';
      }
      // (rows that moved on may be another list of views: an Undo of an installed one, a version switched to)
      const now = rowsMark(s);
      line($('steps'), texts, stops, stop);
      if (before && before !== now) api('GET', '/api/views').then((v) => { stops = v.views; line($('steps'), texts, stops, stop); showWorld(v.world); }).catch((e) => console.error(e));
      if (!before || before !== now) loadEdits();
      // Inside a stop, the stop's page hears that the rows moved on, and has the pages beside this one look at once.
      if (before && before !== now && FRAME) parent.postMessage({ type: 'erb-changed' }, location.origin);
    }
    // Asked by a page after a change of its own. Somebody else's change can come between that change's answer, which the page has drawn, and this one, which
    // counts both: taken for drawn, it was on the page only after the next change (the nightly of 484447c: "Donny attends the school" was never shown). A page
    // that says what it has drawn looks again then, at once, or as soon as it may be drawn again (quiet).
    async function refresh() {
      const s = await api('GET', '/api/world-admin/changes');
      show(s);
      if (drawn && drawn() < s.revision) { shown = ''; look(); }
    }
    // The open world: its picture and its name (owner, 2027-01-01: "You can't tell me which world we are editing here, can you? The editable name of the world
    // needs to be visible from that header - prominantly - with the logo of the world in fact"), as GET /api/frame says them and GET /api/views again whenever
    // the rows have moved on (an Undo, a switch of version, a rename made elsewhere). The page around a world, and the front's list of worlds, hear of another name.
    let page = '';
    function showTitle() {
      if (!page || !world) return;
      document.title = T('bar-page-title', { world: world.label, page });
      if (DOOR && window === ROOT && copy) ROOT.parent.postMessage({ type: 'world-title', title: document.title }, copy.front);
    }
    function showWorld(now) {
      const was = world?.label;
      world = now;
      $('world-here').hidden = false;
      $('world-label').textContent = world.label;
      if ($('world-picture').getAttribute('src') !== world.picture) $('world-picture').src = world.picture;
      showTitle();
      if (was === undefined || was === world.label || !copy || window !== ROOT) return;
      if (DOOR) ROOT.parent.postMessage({ type: 'world-renamed' }, copy.front);
      else if (copy.site) fetch('/api/copies/site/pull', { method: 'POST' }).catch((e) => console.error(e));
    }
    // The conversation about a world is kept in this browser by the world's name in the address (stop-discuss.js): it goes with the world to its new one.
    if (DOOR && window === ROOT) window.addEventListener('message', (e) => {
      if (e.source !== ROOT.parent || e.data?.type !== 'world-which' || !e.data.was) return;
      try {
        for (const end of ['', '.asking']) {
          const kept = localStorage.getItem(`worlds.discuss.${e.data.was}${end}`);
          if (kept !== null) { localStorage.setItem(`worlds.discuss.${e.data.world}${end}`, kept); localStorage.removeItem(`worlds.discuss.${e.data.was}${end}`); }
        }
      } catch { /* a private window: nothing kept */ }
      document.querySelector('.chat-pop iframe')?.contentWindow.postMessage(e.data, location.origin);
    });
    // The name is changed in place: a press on it gives a box, Enter or leaving the box renames the world (an edit of the world, undone and saved like any
    // other), Escape leaves it as it was. A name the server refuses (a blank one) is said in the tray, and the box stays for another.
    const nameBox = $('world-label-edit');
    const nameOpen = (open) => { nameBox.hidden = !open; $('world-rename').hidden = open; };
    let renaming = false;
    $('world-rename').addEventListener('click', () => { nameBox.value = world.label; nameOpen(true); nameBox.focus(); nameBox.select(); });
    async function rename() {
      if (nameBox.hidden || renaming) return;
      const label = nameBox.value.trim();
      if (label === world.label) return nameOpen(false);
      renaming = true;
      try {
        await api('POST', '/api/world/edit', { ops: [{ op: 'rename', world: true, label }] });
        say('');
        $('world-label').textContent = label;
        nameOpen(false);
        await again();
      } catch (e) { say(e.message, true); if (document.activeElement !== nameBox) nameOpen(false); } finally { renaming = false; }
    }
    nameBox.addEventListener('blur', rename);
    nameBox.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== 'Escape') return;
      e.preventDefault(); e.stopPropagation();
      if (e.key === 'Enter') return rename();
      say('');
      nameBox.value = world.label;          // (hiding the box takes the focus from it, which is leaving it: with the name it had, that changes nothing)
      nameOpen(false);
      $('world-rename').focus();
    });
    // The page and the bar, loaded again.
    async function again() { await reload(); await refresh(); }
    const act = async (fn) => {
      try { await fn(); } catch (e) { console.error(e); say(e.message, true); }
    };

    // ---- the controls
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-engine]');
      if (b && b.dataset.engine !== engineId) choose(b.dataset.engine);
      if (e.target.closest('[data-close-conformance]')) { $('conformance').className = ''; $('conformance').textContent = ''; }
    });
    // told: the app already runs on it (another page chose it); otherwise the app is told, so every page and the next visit follow.
    async function choose(id, { told = false } = {}) {
      const was = engineId;
      engineId = id;
      took = null;
      renderEngines();
      $('conformance').className = ''; $('conformance').textContent = '';
      say('');
      try { if (!told && !asked) await api('POST', '/api/engine', { id }); await onEngine(id); }
      catch (e) { console.error(e); engineId = was; renderEngines(); say(e.message, true); }
    }
    $('compare').addEventListener('click', () => compareEngines({ api, T, box: $('conformance'), show: 25, url: '/api/conformance' }));
    // The ontology as OWL: a reasoner's reading of it beside this page's, the file itself, and a file taken in.
    if ($('ask-reasoner')) {
      $('ask-reasoner').addEventListener('click', () => { $('more-menu').open = false; askReasoner({ T, engine: engineId }); });
      // HermiT can be asked at any point, on every stop, not only from More or on the OWL stop (owner, 2026-12-19: "Hermit should be included at ANY point
      // (not just the owl page)"): the same button on the band. It opens the validator over the page (askReasoner).
      $('ask-hermit')?.addEventListener('click', () => askReasoner({ T, engine: engineId }));
      // Fetched, then saved: a link the browser follows saves a refusal (JSON) as a file of its own, "ontology.json".
      $('owl-download').addEventListener('click', () => act(async () => {
        $('more-menu').open = false;
        const res = await fetch(`/api/owl/ontology.ttl?backend=${encodeURIComponent(engineId)}`);
        if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || `The download failed (${res.status})`);
        const name = /filename="([^"]+)"/.exec(res.headers.get('content-disposition') || '')?.[1] || 'ontology.ttl';
        const url = URL.createObjectURL(await res.blob());
        const a = document.createElement('a');
        a.href = url; a.download = name;
        document.body.append(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 10000);
      }));
      $('owl-import').addEventListener('change', (e) => act(async () => {
        const file = e.target.files[0];
        if (!file) return;
        const body = await file.text();
        e.target.value = '';
        $('more-menu').open = false;
        const res = await fetch('/api/owl/import', { method: 'POST', headers: { 'content-type': 'text/turtle', 'X-ERB-Backend': engineId }, body });
        const r = await res.json();
        if (!res.ok) throw new Error(r.error);
        await again();
        say(r.message);
      }));
    }
    // Save: what is typed into a text of this page that is not taken in yet is taken in first (the stop's Apply, which
    // is what Save means for a text); then the main part of the button goes to the Versions page, where the next version
    // is a row of its own to name (the page you were on is where you come back to). The little arrow on its right opens
    // the list of what is unsaved under the pill, with the name, Save, Discard and the link to the versions, and the
    // version is named and kept right there. Ctrl or Command S is the main part.
    const pages = () => [window, ...[...document.querySelectorAll('iframe')].map((f) => { try { return f.contentWindow; } catch { return null; } })].filter(Boolean);
    const saveText = () => pages().some((w) => { try { return typeof w.erbSave === 'function' && w.erbSave() === true; } catch { return false; } });
    function saveOpen(open) {
      const pop = $('save-pop');
      if (pop.hidden === !open) return;
      pop.hidden = !open;
      $('save-caret').setAttribute('aria-expanded', String(open));
      if (!open) return;
      pop.classList.toggle('from-left', $('save').getBoundingClientRect().left + $('save').offsetWidth / 2 < window.innerWidth / 2);
      for (const o of el.querySelectorAll('details.pop[open]')) o.open = false;
      const name = $('save-name');
      (name.closest('[hidden]') ? $('save-now') : name).focus();
    }
    function goSave() {
      if (saveText()) return;
      if (!state?.unsavedTotal) return say(T('admin-nothing-to-save'));
      if (copy) return saveOpen(true);            // a copy has no page of versions: the version is named right here
      const here = ROOT.location;
      if (here.pathname === '/versions.html') { ROOT.document.getElementById('version-name')?.focus(); return; }
      ROOT.location.href = `/versions.html?save=1&return=${encodeURIComponent(here.pathname + here.search)}`;
    }
    $('save').addEventListener('click', goSave);
    $('save-caret').addEventListener('click', () => { if (!state?.unsavedTotal) return say(T('admin-nothing-to-save')); saveOpen($('save-pop').hidden); });
    $('save-name').addEventListener('input', () => { $('save-now').disabled = saving || !state?.unsavedTotal || !!state?.conflict || (!state?.pending?.twin && !$('save-name').value.trim()); });
    $('save-name').addEventListener('keydown', (e) => { if (e.key === 'Enter' && !$('save-now').disabled) $('save-now').click(); });
    $('save-now').addEventListener('click', () => act(async () => {
      const twin = state?.pending?.twin, name = $('save-name');
      if (!twin && !name.value.trim()) { say(T('versions-name-required'), true); name.focus(); return; }
      saving = true; show(state);
      try {
        const r = await api('POST', '/api/world-admin/save', { name: twin ? '' : name.value });
        name.value = '';
        saving = false;
        saveOpen(false);
        await again();
        say(r.message);
      } finally { if (saving) { saving = false; show(state); } }
    }));
    // Undo and Redo: the change last made is taken back, or done again, as one (the server's RulebookEdits record).
    let edits = { undo: null, redo: null };
    const editWords = (d) => {
      if (!d) return '';
      const what = d.shown.map((e) => T(`edit-${e.op}`, { key: e.key, table: e.table, fields: e.fields.join(', ') })).join('; ');
      return !what ? T('edit-derived', { count: d.total }) : d.more ? T('edit-more', { what, count: d.more }) : what;
    };
    async function loadEdits() {
      try { edits = await api('GET', '/api/edits'); } catch (e) { console.error(e); return; }
      for (const way of ['undo', 'redo']) {
        const b = $(way), d = edits[way];
        b.disabled = !d || saving;
        b.title = d ? T(`${way}-hint`, { what: editWords(d) }) : T(`${way}-none`);
        b.setAttribute('aria-label', b.title);
      }
    }
    const stepEdit = (way) => act(async () => {
      if (!edits[way]) return;
      const r = await api('POST', `/api/edits/${way}`);
      await again();
      say(T(`${way}-done`, { what: editWords(r.what) }));
    });
    $('undo').addEventListener('click', () => stepEdit('undo'));
    $('redo').addEventListener('click', () => stepEdit('redo'));
    document.addEventListener('keydown', (e) => {
      if (!(e.metaKey || e.ctrlKey) || e.altKey) return;
      const key = e.key.toLowerCase();
      if (key === 's') { e.preventDefault(); goSave(); return; }
      // A text being typed in keeps its own undo.
      const t = e.target, typed = t.isContentEditable || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || (t.tagName === 'INPUT' && !['checkbox', 'radio', 'button', 'submit'].includes(t.type));
      if ((key === 'z' || key === 'y') && !typed) { e.preventDefault(); stepEdit(key === 'y' || e.shiftKey ? 'redo' : 'undo'); }
    });
    // Start blank: the rulebook's own "blank" button (a Scenarios row: every fact off, every rule off). Nothing is
    // removed and nothing is saved, so version 1 is one Discard away.
    $('blank').addEventListener('click', () => act(async () => {
      $('more-menu').open = false;
      await api('POST', '/api/scenarios/blank/run');
      await again();
      say(T('bar-blank-done'));
    }));
    $('discard').addEventListener('click', () => act(async () => {
      const r = await api('POST', '/api/world-admin/discard');
      saveOpen(false);
      await again();
      say(r.message);
    }));
    // A click in a frame of the page (another document) closes the list of what is unsaved too.
    window.addEventListener('message', (e) => { if (e.origin === location.origin && e.data?.type === 'erb-pointer') saveOpen(false); });
    // One menu open at a time; a click outside or Escape closes it (and the picture).
    document.addEventListener('click', (e) => {
      for (const d of el.querySelectorAll('details.pop[open]')) if (!d.contains(e.target)) d.open = false;
      if (!$('save-pop').hidden && !e.target.closest('.save-wrap')) saveOpen(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      const open = el.querySelectorAll('details.pop[open]'), saveWasOpen = !$('save-pop').hidden;
      for (const d of open) d.open = false;
      saveOpen(false);
    });
    // A menu opens under its button, toward the middle of the page, so it never runs off the screen.
    for (const d of el.querySelectorAll('details.pop')) {
      d.addEventListener('toggle', () => {
        if (!d.open) return;
        for (const o of el.querySelectorAll('details.pop[open]')) if (o !== d) o.open = false;
        saveOpen(false);
        const body = d.querySelector('.pop-body');
        body.classList.toggle('from-left', d.getBoundingClientRect().left + d.offsetWidth / 2 < window.innerWidth / 2);
      });
    }

    // Excel and LinkML, both ways, for this form; and the form's own actions (rebuild, take the concept file in).
    const [exportKind, importKind, linkmlExportKind, linkmlImportKind] = FORM_JOBS[form];
    // LinkML out is one job with two files (the schema, the data): the button pressed is the one that shows the
    // job running and whose file is downloaded when it is done.
    let linkmlWanted = 'schema';
    const linkmlButton = (which) => ({ control: `linkml-${which}`, text: `linkml-${which}`, label: `linkml-${which}` });
    const JOBS = {
      [linkmlExportKind]: {
        ...linkmlButton('schema'), running: 'linkml-export-running',
        render(job) { for (const which of ['schema', 'data']) { $(`linkml-${which}`).disabled = job.running; if (which !== linkmlWanted || !job.running) $(`linkml-${which}`).textContent = T(`linkml-${which}`); } },
        async done(job) { const url = `/api/world-admin/jobs/${linkmlExportKind}/download?file=${linkmlWanted}`; say(T('linkml-exported', { file: job.result.files[linkmlWanted] })); offerFile($('message'), url, job.result.files[linkmlWanted]); await saveDownload(url, job.result.files[linkmlWanted]).catch(() => {}); },
        failed: (job) => job.error,
      },
      [linkmlImportKind]: {
        control: 'linkml-import', text: 'linkml-import-text', label: 'linkml-import', running: 'linkml-import-running',
        async done(job) { await again(); say(job.result.message); },
        failed: (job) => job.error,
      },
      [exportKind]: {
        control: 'export', text: 'export', label: 'admin-export', running: 'admin-export-running',
        async done(job) { const url = `/api/world-admin/jobs/${exportKind}/download`; say(T('admin-exported', { file: job.result.file })); offerFile($('message'), url, job.result.file); await saveDownload(url, job.result.file).catch(() => {}); },
        failed: (job) => job.error,
      },
      [importKind]: {
        control: 'import', text: 'import-text', label: 'admin-import', running: 'admin-import-running',
        async done(job) {
          const r = job.result;
          await again();
          say(r.message + (r.schemaDiffers?.length ? ' ' + T('admin-import-schema', { count: r.schemaDiffers.length, examples: r.schemaDiffers.slice(0, 3).join('; ') }) : ''));
        },
        failed: (job) => job.error,
      },
    };
    if (form === 'ontology') {
      JOBS.rebuild = {
        control: 'rebuild', text: 'rebuild', label: 'admin-rebuild', running: 'admin-rebuild-running',
        render(job) { $('buildlog').hidden = !job.running; $('buildlog').textContent = (job.tail || []).join('\n'); },
        started() { say(T('admin-build-running')); },
        async done() { await again(); say(T('admin-build-done')); },
        failed: () => T('admin-build-failed'),
      };
    }
    const jobsHere = jobs({ api, say, T, $, kinds: JOBS });
    $('export').addEventListener('click', () => { $('more-menu').open = false; jobsHere.start(exportKind); });
    $('import').addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const body = await file.arrayBuffer();
      e.target.value = '';
      $('more-menu').open = false;
      jobsHere.start(importKind, body);
    });
    for (const which of ['schema', 'data']) {
      $(`linkml-${which}`).addEventListener('click', () => {
        $('more-menu').open = false;
        linkmlWanted = which;
        Object.assign(JOBS[linkmlExportKind], linkmlButton(which));
        jobsHere.start(linkmlExportKind);
      });
    }
    $('linkml-import').addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const body = await file.arrayBuffer();
      e.target.value = '';
      $('more-menu').open = false;
      jobsHere.start(`${linkmlImportKind}?name=${encodeURIComponent(file.name)}`, body);
    });
    if (form === 'ontology') $('rebuild').addEventListener('click', () => { $('more-menu').open = false; jobsHere.start('rebuild'); });
    for (const [id, url] of [['load-file', '/api/concepts/load-file'], ['note-load-file', '/api/concepts/load-file'], ['write-file', '/api/concepts/write-file']]) {
      if ($(id)) $(id).addEventListener('click', () => act(async () => { $('more-menu').open = false; const r = await api('POST', url); await again(); say(r.message); }));
    }

    // ---- the words, the engines and how things stand
    const ready = (async () => {
      const f = await fetch(`/api/frame?form=${encodeURIComponent(form)}`).then(async (res) => {
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || `/api/frame answered ${res.status}`);
        return json;
      });
      if (!stops) stops = (await api('GET', '/api/views')).views;
      texts = f.texts;
      engines = f.engines;
      defaultId = f.defaultId;
      // A copy of the site that runs one world, inside a page of the site that started it: there are no versions to go to here (the houses are that
      // page's), the logo asks that page to show them, and that page is told when a version is saved (it then keeps it in the person's own list).
      copy = f.copy;
      if (copy) {
        for (const a of el.querySelectorAll('a[href*="versions.html"], a[href="/worlds.html"]:not(#brand)')) (a.id === 'version' ? a.removeAttribute('href') : a.remove());
        // (an admin's worlds run in the front itself, at the top of the browser: its logo keeps what was saved and goes home, here)
        $('brand').addEventListener('click', async (e) => {
          e.preventDefault();
          if (DOOR) return ROOT.parent.postMessage({ type: 'world-home' }, copy.front);
          try { await fetch('/api/copies/site/pull', { method: 'POST' }); } finally { ROOT.location.href = '/worlds'; }
        });
        savedVersion = f.version;
        // What its person does in the world (a click, a key, a scroll, in this page or any frame of this site inside it: the street, the graph, an
        // editor) is what holds the engine (owner, 2026-12-16): the page around it is told, at most every fifteen seconds, and tells the front.
        if (DOOR && window === ROOT) {
          let said = 0;
          const tell = () => { if (Date.now() - said < 15000) return; said = Date.now(); ROOT.parent.postMessage({ type: 'world-active' }, copy.front); };
          const watch = (w) => {
            let doc;
            try { doc = w.document; } catch { return; }          // a frame of another site (an editor on a port of its own): its clicks are its own
            if (!doc || w.erbActiveWatched) return;
            w.erbActiveWatched = true;
            for (const kind of ['pointerdown', 'keydown', 'wheel', 'touchstart']) doc.addEventListener(kind, tell, { capture: true, passive: true });
            const frames = () => { for (const fr of doc.querySelectorAll('iframe')) { if (!fr.erbActiveWatched) { fr.erbActiveWatched = true; fr.addEventListener('load', () => watch(fr.contentWindow)); } watch(fr.contentWindow); } };
            frames();
            new w.MutationObserver(frames).observe(doc, { childList: true, subtree: true });
          };
          watch(window);
        }
      }
      // Administration, for an admin (owner, 2026-12-20: "where is the admin functionality? I am logged in as an admin but I am not seeing ..."): The Platform,
      // the platform's own catalog as a world, opened as a house of its own at its own address (POST /api/administration says which; the first time it is begun
      // from the built-in world). The whole tab goes there: the page a world is shown in (world.js) is asked to, when this page is inside one.
      if (f.who?.admin) {
        const entry = $('administration');
        entry.hidden = $('more-administration').hidden = false;
        entry.addEventListener('click', (e) => act(async () => {
          e.preventDefault();
          $('more-menu').open = false;
          const { path } = await api('POST', '/api/administration');
          if (DOOR) ROOT.parent.postMessage({ type: 'world-go', path }, copy?.front ?? location.origin);
          else ROOT.location.href = path;
        }));
      }
      // The engine is the one the world runs on (the app's own; a version is opened on the one it was saved with), unless this visit names one.
      engineId ??= f.engine;
      const mine = engines.find((e) => e.id === engineId && e.ok) || engines.find((e) => e.id === defaultId && e.ok) || engines.find((e) => e.ok);
      if (!mine) throw new Error(engines.map((e) => `${e.label}: ${e.reason}`).join(' | '));
      engineId = mine.id;
      for (const x of el.querySelectorAll('[data-h]')) x.textContent = T(x.dataset.h);
      $('save').title = T('bar-save-hint');
      $('save-caret').title = T('bar-save-list-hint');
      $('undo').title = T('undo-none'); $('redo').title = T('redo-none');
      $('brand-app').textContent = T('brand-tagline');
      $('brand').title = T('brand-home-worlds');
      $('compare').title = T('conformance-button');
      if ($('ask-reasoner')) $('ask-reasoner').title = T('reasoner-button');
      if ($('ask-hermit')) $('ask-hermit').title = T('reasoner-button');
      $('more-heading').textContent = T('bar-more-heading', { form: T(FORM_NAME[form]) });
      $('excel-menu').title = T('bar-excel-heading', { form: T(FORM_NAME[form]) });
      // Every job's control says what it is as soon as the words are in. Its state (running, and for how long) follows from the server one job
      // after another (`watch` below), so a label drawn only then left the LinkML import's empty for a round trip after the schema's was there.
      for (const j of Object.values(JOBS)) $(j.text).textContent = T(j.label);
      $('linkml-data').textContent = T('linkml-data');
      // A form the platform writes on request (the world as tables) has no rulebook editor of its own: no link is drawn for one.
      $('editor').hidden = !f.editor;
      if (f.editor) {
        $('editor').href = editorHref(f.editor);
        $('editor').title = editorNote(f.editor, T);
      }
      // More: the form's tools that are not already in the header (its editor, Excel, the tabs).
      const more = f.tools.filter((t) => t.href && t.href !== 'editor' && !/^\/(admin|concepts)\.html/.test(t.href) && !t.href.startsWith('/?'));
      $('tools').innerHTML = toolList(more, { T, editor: f.editor });
      // A page that is no view goes back to the view it was opened from (the world's first view when none is remembered).
      if ($('back')) {
        const from = stops.find((x) => x.id === at?.stop) || stops[0];
        $('back').href = `/?stop=${encodeURIComponent(from.id)}`;
        $('back').textContent = T('back-to', { tab: from.label });
      }
      nameKinds(T, texts, el);
      $('world-rename').title = T('bar-world-rename');
      nameBox.setAttribute('aria-label', T('bar-world-name'));
      showWorld(f.world);
      if ($('back')) nameKinds(T, texts, $('back').parentElement);
      renderEngines();
      show(f);
      // News made while this page was loading (the load itself took a file in) is said now.
      told = f.news?.id ?? 0;
      if (f.news && f.news.at >= performance.timeOrigin && !FRAME) say(f.news.message, f.news.bad);
      $('linkml-menu').title = T('linkml-heading', { form: T(FORM_NAME[form]) });
      for (const kind of Object.keys(JOBS)) await jobsHere.watch(kind, false);
      return { texts, engine: engineId, defaultId };
    })();
    ready.catch((e) => { console.error(e); say(e.message, true); });

    // Another tab, a rulebook editor's Save or a job changed how things stand: the page loads what
    // it shows again. Never under the reader: not while they type, drag, or have a dialog open.
    const typing = () => {
      const a = document.activeElement;
      return !!a && !el.contains(a) && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && a.type !== 'checkbox';
    };
    async function look() {
      if (!state) return;
      try {
        const now = await api('GET', '/api/world-admin/changes');
        if (copy && window === ROOT && now.version !== savedVersion && !now.unsavedTotal) {
          savedVersion = now.version;
          if (DOOR) ROOT.parent.postMessage({ type: 'world-saved', version: now.version }, copy.front);
          else if (copy.site) fetch('/api/copies/site/pull', { method: 'POST' }).catch((e) => console.error(e));
        }
        if (!asked && now.engine && now.engine !== engineId && engines.some((e) => e.id === now.engine && e.ok)) await choose(now.engine, { told: true });   // chosen on another page
        if (mark(now) === shown) return;
        if (typing() || quiet()) return;
        await reload();
        show(now);
        if (now.news && now.news.id !== told && !FRAME) say(now.news.message, now.news.bad);   // a page inside a stop leaves it to the stop's page: it was said twice
        told = now.news?.id ?? 0;
      } catch (e) { console.error(e); }
    }
    setInterval(look, 3000);
    // A page inside a stop is told by the stop's page to look now (a page beside it changed the rows), and which
    // engine was picked in the header there.
    // And a press anywhere in it is told to the page around it: the chat panel there goes on a click in any other frame.
    if (FRAME) document.addEventListener('pointerdown', () => parent.postMessage({ type: 'erb-pointer' }, location.origin), true);
    if (FRAME) window.addEventListener('message', (e) => {
      if (e.origin !== location.origin) return;
      // A look asks whether the rows moved on; a forced one (the street changed a setting of the world, which the mark of the rows does not count) draws again.
      if (e.data?.type === 'erb-look') { if (e.data.force) ready.then(again); else look(); }
      if (e.data?.type === 'erb-select') (window.erbReveal || reveal)(e.data);
      if (e.data?.type === 'erb-engine' && e.data.engine !== engineId) ready.then(() => choose(e.data.engine, { told: true }));
    });

    return {
      ready,
      engine: () => engineId,
      defaultId: () => defaultId,
      T, say, refresh, look, copy: () => copy,
      title: (words) => { page = words; showTitle(); },          // (the page's own words for the browser's tab, after the world's name)
      timing: (ms) => {
        took = ms; renderEngines();
        const e = engines.find((x) => x.id === engineId);
        if (FRAME) parent.postMessage({ type: 'erb-timing', ms, engine: engineId, label: e ? (texts[`engine-short-${e.id}`] ?? e.label) : engineId }, location.origin);
      },
    };
  }

  // Pull facts from a version (owner, 2026-12-13): a small chooser of the kinds of facts the version has (a property each, with its count) and
  // whether its people join, drawn under a version's row on the versions page and in the world's pop-up alike; the ticks are remembered in this
  // browser (worlds.pull). Pull is POST /api/versions/<n>/pull, and the server lays those facts over today's rows as unsaved changes.
  const PULL_KEY = 'worlds.pull';
  function pullChooser({ mount, version, T, api, onDone }) {
    let kept = { people: false, kinds: null };
    try { kept = { ...kept, ...JSON.parse(localStorage.getItem(PULL_KEY) || '{}') }; } catch { /* nothing kept */ }
    const kinds = version.data?.kinds || [];
    const on = (id) => (kept.kinds ? kept.kinds.includes(id) : true);
    mount.innerHTML = `<form class="pull-chooser" title="${esc(T('versions-pull-kinds-hint', { number: version.number }))}"><b>${esc(T('versions-pull-title', { number: version.number }))}</b>` +
      `<label class="row"><input type="checkbox" name="people"${kept.people ? ' checked' : ''}><span>${esc(T('versions-pull-people', { number: version.number }))} (${(version.data?.people || []).length})</span></label>` +
      kinds.map((k) => `<label class="row"><input type="checkbox" name="kind" value="${esc(k.id)}"${on(k.id) ? ' checked' : ''}><span>${esc(k.label)} <small>(${k.count})</small></span></label>`).join('') +
      `<p><button type="submit" class="small primary">${esc(T('versions-pull-go'))}</button></p></form>`;
    const form = mount.querySelector('form');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const picked = [...form.querySelectorAll('input[name="kind"]:checked')].map((i) => i.value), people = form.querySelector('input[name="people"]').checked;
      // Remembered: what is ticked of the kinds offered (a kind not offered here keeps what it had), and the people.
      const seen = new Set(kinds.map((k) => k.id)), before = kept.kinds || kinds.map((k) => k.id);
      localStorage.setItem(PULL_KEY, JSON.stringify({ people, kinds: [...before.filter((id) => !seen.has(id)), ...picked] }));
      form.querySelector('button[type="submit"]').disabled = true;
      try { onDone(await api('POST', `/api/versions/${version.number}/pull`, { kinds: picked, people })); }
      catch (err) { form.querySelector('button[type="submit"]').disabled = false; throw err; }
    });
    return form;
  }

  // The explainer opens a mark's card when the pointer comes onto the badge it lays over the mark (enhanceCells). A mark the pointer came to rest on
  // before that badge was there (the page's explainer not wired yet, on its first look at the world, or a card drawn again under the pointer) heard
  // nothing, and a pointer that does not move tells it nothing more: its card never opened (the nightly of 9f65ad4, concluded-icons.test 3, where the
  // pointer rested on a card's icon for 20 s). wire() lays the badges (init or enhanceCells); a mark it wired that the pointer rests on opens its card.
  function wireMarks(root, wire) {
    const fresh = [...root.querySelectorAll('[data-er-dag]:not([data-er-enhanced])')];
    wire();
    const resting = fresh.findLast((el) => el.dataset.erEnhanced && el.matches(':hover'));
    if (!resting) return;
    const [table, field] = resting.dataset.erDag.split('.', 2);
    window.EffortlessExplainer.openHoverCard(table, field, resting.getBoundingClientRect(), resting.getAttribute('data-er-row'));
  }
  return { rowOf, binCell, pin, remember, recall, restoreScroll, reveal, esc, isMeta, line, header, formJobs: FORM_JOBS, showVersion, nameKinds, showConflict, toolList, compareEngines, changeLines, jobs, pullChooser, wireMarks };
})();
