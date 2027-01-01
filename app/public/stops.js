// One view of the world (/?stop=<view id>, index.html; owner, 2026-12-20: "can the OWL & SHACL, Postgres, etc all just be 'standard
// visualizers'?"). The views, their order, what each is and the page each shows on the left are the world's own list and the platform's catalog
// (GET /api/views: catalog.mjs viewsOf); a view that is one of the platform's own pages wears its Stops row (its form, its file buttons, which side opens
// alone, what can be added there). This page decides nothing about the world: it puts the view's page in the left frame and the world's graph in the
// right one, and passes on what either says. A page in a frame says when it changed the rows (admin-shared.js, FRAME); the page beside it is told to look
// at once, so a change on one side is on the other. An address of before (?stop=<a Stops row>, ?visualizer=<a visualizer>) is the view it named.
(async function () {
  const $ = (id) => document.getElementById(id);
  const { esc } = window.RulebookAdmin;
  const fail = (message) => { $('stop-name').textContent = message; throw new Error(message); };
  const res = await fetch('/api/views');
  const body = await res.json();
  if (!res.ok) fail(body.error || `/api/views answered ${res.status}`);
  const { views } = body;
  const q = new URLSearchParams(location.search);
  const asked = q.get('visualizer') ?? q.get('stop');
  const named = (id) => views.find((v) => v.id === id) ?? views.find((v) => v.stop?.StopId === id);
  // The address names no view: the one this world was last shown in (the page the world is shown in keeps it, world.js), or its first.
  const remembered = asked != null || window.parent === window ? null : await new Promise((resolve) => {
    const heard = (e) => { if (e.source === window.parent && e.data?.type === 'world-visualizer') { removeEventListener('message', heard); resolve(e.data.id ?? null); } };
    addEventListener('message', heard);
    window.parent.postMessage({ type: 'world-visualizer?' }, '*');
    setTimeout(() => { removeEventListener('message', heard); resolve(null); }, 600);
  });
  // (an address naming a view this world does not show is said so on the left, with the line to pick another; the address stays what it was)
  const view = asked != null ? named(asked) ?? null : (remembered && named(remembered)) || views[0];
  const stop = { StopId: view?.stop?.StopId ?? view?.id ?? asked, Form: view?.stop?.Form ?? 'tables', FileKind: view?.stop?.FileKind ?? null, OpensAlone: view?.stop?.OpensAlone ?? null, Adds: view?.stop?.Adds ?? null };
  if (view) {
    q.delete('visualizer'); q.set('stop', view.id);
    if (location.search !== `?${q}`) history.replaceState(null, '', `${location.pathname}?${q}`);
  }
  // The line returns to its first view after its last.
  const next = views[((view ? views.indexOf(view) : -1) + 1) % views.length];

  const frames = [$('stop-editor'), $('stop-world'), $('stop-panel')];
  const Pages = await import('/world-changes.js');
  let timed = false;                   // the left side has said how long its engine took
  // The thing picked is in the address (owner, 2026-12-28: "if we select something in the graph, and then switch to the HermiT viewer, that would be the default thing
  // we are looking at"): whoever picks says it (erb-select), this page keeps it as ?thing=<id> (the door page mirrors the address), and a tab or the next-view link
  // is followed with it, so the view that opens is on the same thing.
  let thing = q.get('thing');
  const keepThing = (id) => {
    thing = id ? String(id) : null;
    const u = new URL(location.href);
    if (thing) u.searchParams.set('thing', thing); else u.searchParams.delete('thing');
    if (u.search !== location.search) history.replaceState(null, '', u.pathname + u.search);
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a.step, #next');
    if (!a || !thing) return;
    const u = new URL(a.href, location.origin);
    u.searchParams.set('thing', thing);
    a.setAttribute('href', u.pathname + u.search);
  }, true);
  const tell = (message, except) => { for (const f of frames) if (f.contentWindow && f.contentWindow !== except) f.contentWindow.postMessage(message, location.origin); };
  const H = window.RulebookAdmin.header({
    el: $('app-header'), step: 0, form: stop.Form, stops: views, stop: view?.id ?? null,
    onEngine: async (engine) => tell({ type: 'erb-engine', engine }),
    reload: async () => { tell({ type: 'erb-look' }); bridge.push(); },
  });
  // The bridge to a visualizer hosted outside the platform (owner, 2026-12-19: "It is ESSENTIAL that the iframe ... NOT LOSE A SINGLE STATE CONNECTION WITH THE
  // REST OF THE PLATFORM"). This page is its only connection: the outside page never calls the API. It is handed the same answer as GET /api/world when it
  // says hello and after every change this page sees (a frame's erb-changed, the header's look finding the rows moved on: the feed the stop already has), and
  // its edits are the ops of POST /api/world/edit, which this page performs and confirms (or refuses, with the error). Only the origin the catalog names for the
  // page is answered, only from the frame it is in, and only that origin is written to. Its side is bridge.js.
  const bridge = (() => {
    let to = null;                                    // { origin } of the visualizer shown, while it is one hosted outside
    const win = () => $('stop-editor').contentWindow;
    const say = (message) => { if (to) win()?.postMessage(message, to.origin); };
    const headers = () => ({ 'content-type': 'application/json', ...(H.engine() ? { 'X-ERB-Backend': H.engine() } : {}) });
    async function ask(method, url, body) {
      const res = await fetch(url, { method, headers: headers(), body: body ? JSON.stringify(body) : undefined });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || `${method} ${url} answered ${res.status}`);
      return json;
    }
    async function push(world) {
      if (!to) return;
      try { say({ type: 'erb-bridge-world', world: world ?? await ask('GET', '/api/world') }); } catch (e) { console.error(e); say({ type: 'erb-bridge-error', error: e.message }); }
    }
    window.addEventListener('message', async (e) => {
      if (!to || e.origin !== to.origin || e.source !== win()) return;
      const d = e.data;
      if (d?.type === 'erb-bridge-hello') return push();
      if (d?.type !== 'erb-bridge-edit') return undefined;
      try {
        if (!Array.isArray(d.ops) || !d.ops.length) throw new Error('An edit is a list of ops, as POST /api/world/edit takes them: [{ op: "state", subject, property, object }]');
        const { view } = await ask('POST', '/api/world/edit', { ops: d.ops });
        say({ type: 'erb-bridge-done', id: d.id, ok: true });
        tell({ type: 'erb-look' }, win()); H.look();
        return push(view);
      } catch (err) { return say({ type: 'erb-bridge-done', id: d.id, ok: false, error: err.message }); }
    });
    return { to: (v) => { to = v ? { origin: v.origin } : null; }, push: (world) => push(world) };
  })();
  // The left side is the view's page. A visualizer hosted outside the platform (catalog: hosting external, hasPage a whole address of another site) is
  // framed here and is told this page's own address, from which it loads its side of the bridge (/bridge.js); it is kept from navigating this page
  // (sandbox without allow-top-navigation). One the catalog has no page for, or does not have at all, is said so in words.
  const external = $('visualizer-external');
  const backend = q.get('backend');
  const pageOf = (v) => {
    const u = new URL(v.page, location.origin);
    if (v.hosting === 'external') u.searchParams.set('platform', location.origin); else if (backend) u.searchParams.set('backend', backend);
    // (the thing a view is to open on, when the address names one: the validator's "Open it as a view" comes here from its window, on the thing it had in the middle)
    if (v.hosting !== 'external' && q.get('thing')) u.searchParams.set('thing', q.get('thing'));
    return v.hosting === 'external' ? u.href : u.pathname + u.search;
  };
  const shown = !!view?.canShow;
  external.hidden = shown; $('stop-editor').hidden = !shown;
  bridge.to(shown && view.hosting === 'external' ? view : null);
  if (view?.hosting === 'external') $('stop-editor').setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms allow-popups');
  if (shown) { $('stop-editor').title = view.label; $('stop-editor').src = pageOf(view); }
  if (view) { document.body.dataset.visualizer = view.id; document.body.dataset.view = view.id; }
  // While a frame computes the world it says so (computing.js): the stop says it over the graph, dims the engine's last time beside it, and tells
  // the other frames, so the graph is dimmed while the street's change is made and the street says it while the graph's is.
  window.WorldComputing({ pill: () => $('graph-computing'), marks: () => [$('graph-engine')] });
  window.addEventListener('message', (e) => {
    if (e.origin === location.origin && e.data?.type === 'erb-computing') return tell(e.data, e.source);
    // How long the engine took: the page on the left says (it is the stop's own form); the world's graph, when the
    // left side computes nothing itself (a text, a file).
    if (e.origin === location.origin && e.data?.type === 'erb-timing') {
      const left = e.source === $('stop-editor').contentWindow;
      if (left) timed = true;
      // the graph's own engine and its time, beside its title (owner, 2026-12-15: "show the engine and its compute time to the right of the title")
      if (e.source === $('stop-world').contentWindow && e.data.label) $('graph-engine').textContent = T('stop-graph-engine', { engine: e.data.label, ms: e.data.ms });
      if (left || !timed) H.timing(e.data.ms);
      return null;
    }
    // The world bar's box on the left has opened (or shut): the left side is widened over the graph's side by the room the box takes, so the picture keeps its width.
    if (e.origin === location.origin && e.data?.type === 'erb-bar-room' && e.source === $('stop-editor').contentWindow) {
      document.querySelector('.stop-page').style.setProperty('--bar-room', `${Math.max(0, Number(e.data.px) || 0)}px`);
      return null;
    }
    // Whoever the graph picked: the page on the other side finds them, and the address says who (?thing=), so another view opens on them (owner, 2026-12-28).
    if (e.origin === location.origin && e.data?.type === 'erb-select') { keepThing(e.data.id); return tell(e.data, e.source); }
    // A view that has come up asks which thing is picked (street/scene/pick.js, graph.js): the one the address names.
    if (e.origin === location.origin && e.data?.type === 'erb-select?') { if (thing) e.source.postMessage({ type: 'erb-select', id: thing, label: null }, location.origin); return null; }
    // Whoever the pointer is on in the picture: shown on the graph as though picked there, until the pointer leaves (pick.js).
    if (e.origin === location.origin && e.data?.type === 'erb-hover') return tell(e.data, e.source);
    // The links the world's graph asks the page beside it to draw (the street does): a name or a predicate pointed at, lines marked.
    if (e.origin === location.origin && e.data?.type === 'erb-links') return tell(e.data, e.source);
    // The class or the kind of fact of the line picked there, and whatever the pointer is on (the OWL view brings its block into view).
    if (e.origin === location.origin && e.data?.type === 'erb-term') return tell(e.data, e.source);
    // The World panel: its button says what the panel tells it (the version, and the unsaved count); it opens over this side and goes with its button, Escape, or a click on
    // anything else; an arrow the graph dropped on nothing opens it at the avatars, and the person who joins is told to the graph, which asks which link it is.
    if (e.origin === location.origin && e.data?.type === 'erb-lit') return tell(e.data, e.source);
    if (e.origin === location.origin && e.data?.type === 'erb-world-label') return worldLabel(e.data);
    if (e.origin === location.origin && e.data?.type === 'erb-world-open') return openPanel(e.data.section, e.data.from);
    if (e.origin === location.origin && e.data?.type === 'erb-world-close') return closePanel();
    if (e.origin === location.origin && e.data?.type === 'erb-person-added') { closePanel(); return $('stop-world').contentWindow?.postMessage(e.data, location.origin); }
    if (e.origin === location.origin && e.data?.type === 'erb-pointer' && e.source !== $('stop-panel').contentWindow) return closePanel();
    if (e.origin !== location.origin || e.data?.type !== 'erb-changed') return;
    tell({ type: 'erb-look', force: !!e.data.reload }, e.source);
    H.look();
    bridge.push();
    Pages.tellOtherPages();
  });
  // The browser's other pages of this world (another tab, a view opened on a page of its own): a change here is said to them, and a change there has this
  // page's frames look at once, as a change in one of its own frames does (world-changes.js).
  Pages.onOtherPages(() => { tell({ type: 'erb-look', force: true }); H.look(); bridge.push(); });

  // The panel drops from the header's version at the top right (owner, 2026-12-13: the World button and the versions page "do effectively the same thing ... combine them
  // and have the big list popup ... from the top right in the header"). The version control of the header opens it; the street has no button of its own.
  const panel = $('stop-panel');
  let panelOpen = false;
  const versionLink = () => document.getElementById('version');
  function worldLabel(d) { worldLabel.last = d; }
  function place() {
    const band = document.getElementById('app-header');
    const top = Math.max(0, Math.round((band ? band.getBoundingClientRect().bottom : 0)) + 4);
    panel.style.top = `${top}px`;
    panel.style.height = `${Math.max(240, window.innerHeight - top - 12)}px`;     // (a frame is not stretched by top and bottom)
  }
  function mark() {
    const v = versionLink();
    if (!v) return;
    v.dataset.popup = '';
    v.removeAttribute('data-kind');
    v.setAttribute('aria-haspopup', 'true'); v.setAttribute('aria-expanded', String(panelOpen));
    v.setAttribute('aria-controls', 'stop-panel');
    v.removeAttribute('href');
    v.setAttribute('role', 'button'); v.tabIndex = 0;
  }
  function openPanel(section = null, from = null) {
    place(); panelOpen = true; panel.classList.add('open'); panel.removeAttribute('aria-hidden'); mark();
    panel.contentWindow?.postMessage({ type: 'erb-world-open', section, from }, location.origin);
  }
  function closePanel() {
    if (!panelOpen) return;
    panelOpen = false; panel.classList.remove('open'); panel.setAttribute('aria-hidden', 'true'); mark();
    versionLink()?.focus?.();
  }
  const toggle = () => (panelOpen ? closePanel() : openPanel());
  document.addEventListener('click', (e) => {
    if (e.target.closest?.('#version')) { e.preventDefault(); toggle(); return; }
    if (panelOpen && !e.target.closest?.('#stop-panel, #save-pop, #save-caret')) closePanel();
  }, true);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closePanel();
    else if ((e.key === 'Enter' || e.key === ' ') && e.target.closest?.('#version')) { e.preventDefault(); toggle(); }
  });
  window.addEventListener('resize', () => { if (panelOpen) place(); });
  new MutationObserver(mark).observe(document.getElementById('app-header') || document.body, { childList: true, subtree: true });
  panel.src = '/graph.html?frame=world';

  const { texts } = await H.ready;
  const T = H.T;
  panel.title = T('stop-panel-label');
  for (const el of document.querySelectorAll('[data-text]')) el.textContent = T(el.dataset.text);
  document.title = T('stop-page-title', { stop: view?.label ?? asked });
  document.body.dataset.stop = stop.StopId;
  $('stop-name').textContent = view ? `${views.indexOf(view) + 1} ${view.label}` : asked;
  $('stop-shows').textContent = view?.description ?? '';
  $('stop-adds').textContent = stop.Adds ? T('stop-adds', { adds: stop.Adds }) : '';
  $('stop-world').title = T('stop-graph-label');
  if (!shown) external.textContent = !view ? T('view-not-shown', { id: asked }) : view.missing ? T('view-missing', { id: view.id }) : T('visualizer-external');
  // A view whose visualizer says the world's graph does not stand beside it (the catalog's showsGraphBeside false: the Graph view, which IS that graph;
  // owner, 2026-12-20: "Going to that tab should use the full screen version of exactly the same widget") has the whole width, no bar and no second graph.
  const alone = view?.graphBeside === false;
  if (alone) document.body.dataset.alone = ''; else $('stop-world').src = '/graph.html?frame=graph';
  $('next').href = `/?stop=${encodeURIComponent(next.id)}`;
  $('next').textContent = T(next === views[0] ? 'stop-next-first' : 'stop-next', { stop: next.label });

  // The two sides: how the page is shared between them, and whether one has all of it, kept in this browser for
  // each stop on its own (a stop that was never set opens as its row says: the Graph stop on its left side alone,
  // since the graph beside it would be a second picture of the same world). Drag the bar (or the arrow keys on it);
  // double-click puts it back.
  const SPLIT = `worlds.stops.split.${stop.StopId}`;
  let split = { left: null, max: stop.OpensAlone || '' };
  try { split = { ...split, ...JSON.parse(localStorage.getItem(SPLIT) || '{}') }; } catch { /* a private window: not kept */ }
  const page = document.querySelector('.stop-page'), bar = $('splitter');
  const share = (keep = true) => {
    if (split.left) page.style.setProperty('--left', `${split.left}%`); else page.style.removeProperty('--left');
    if (split.max && !alone) document.body.dataset.max = split.max; else delete document.body.dataset.max;
    for (const b of document.querySelectorAll('.max')) {
      const on = split.max === b.dataset.max;
      b.setAttribute('aria-pressed', String(on));
      b.title = T(on ? 'stop-restore' : 'stop-maximize');
      b.setAttribute('aria-label', b.title);
    }
    if (keep) try { localStorage.setItem(SPLIT, JSON.stringify(split)); } catch { /* not kept */ }
  };
  const put = (percent) => { split.left = Math.round(Math.max(20, Math.min(80, percent)) * 10) / 10; share(); };
  bar.title = T('stop-resize');
  bar.setAttribute('aria-label', bar.title);
  bar.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    try { bar.setPointerCapture(e.pointerId); } catch { /* capture is optional */ }
    document.body.classList.add('resizing');
  });
  bar.addEventListener('pointermove', (e) => {
    if (!document.body.classList.contains('resizing')) return;
    const box = page.getBoundingClientRect();
    put(((e.clientX - box.left) / box.width) * 100);
  });
  for (const type of ['pointerup', 'pointercancel']) bar.addEventListener(type, () => document.body.classList.remove('resizing'));
  bar.addEventListener('dblclick', () => { split.left = null; share(); });
  bar.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    const box = page.getBoundingClientRect();
    put(($('stop-left').getBoundingClientRect().width / box.width) * 100 + (e.key === 'ArrowLeft' ? -3 : 3));
  });
  for (const b of document.querySelectorAll('.max')) b.addEventListener('click', () => { split.max = split.max === b.dataset.max ? '' : b.dataset.max; share(); });
  share(false);

  // The stop's file goes out and comes back through the header's own controls for the stop's form (they are in
  // More): each button here presses one of them, and wears its words and its state (a job running).
  const FILES = { owl: ['owl-download', 'owl-import'], linkml: ['linkml-schema', 'linkml-data', 'linkml-import'], excel: ['export', 'import'] };
  if (stop.FileKind && !FILES[stop.FileKind]) fail(`The stop ${stop.StopId} names a kind of file this page does not know: ${stop.FileKind}`);
  for (const id of FILES[stop.FileKind] || []) {
    const control = $(id);
    if (!control) fail(`The header of the form ${stop.Form} has no control "${id}" for the stop ${stop.StopId}`);
    const worded = control.tagName === 'INPUT' ? control.closest('label') : control;
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.file = id;
    button.dataset.kind = control.tagName === 'INPUT' ? 'upload' : 'download';
    const wear = () => { button.textContent = worded.textContent.trim(); button.disabled = !!control.disabled; };
    wear();
    new MutationObserver(wear).observe(worded, { childList: true, characterData: true, subtree: true, attributes: true });
    button.addEventListener('click', () => control.click());
    $('stop-files').append(button);
  }
  window.RulebookAdmin.nameKinds(T, texts);
})().catch((e) => { console.error(e); });
