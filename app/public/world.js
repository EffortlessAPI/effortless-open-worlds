// A house that is open, at its own address: /worlds/<world>/v<number>/<stop or page> (owner, 2026-12-19: "the entire app needs to use /urls/like/this/
// {with_world_names}/and/other urls. F5 should always take us back to the same place we were (including the active tab)"). This page opens the house the
// address names (POST /api/houses/open {at}: as a click at home does; a house that is open there already stays as it is, unsaved changes and all), and
// shows the world in a frame: the person's world engine, a copy of the site that is theirs, or, for an admin, this site itself. The page in the frame says
// where it is (world-at); this page keeps its own address there, so a reload or a shared link comes back to the same stop.
// It is also told that a version was saved in the world, which it has the front keep as the next house (the address moves to its number), and that the
// world's logo was pressed, which is the way home. Going home leaves the engine running with the world in it (owner, 2026-12-15). What its person does in
// it is said to the front (touch); an engine nobody has done anything in for thirty minutes is switched off, and what was not saved in it goes with it.
window.worldDoor = true;        // the world's own pages stop here when they look for the top of their world (ROOT in admin-shared.js)
(async function () {
  const $ = (id) => document.getElementById(id);
  const post = async (url, body) => { const r = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body) }); const j = await r.json(); if (!r.ok) throw new Error(j.error || `${url} answered ${r.status}`); return j; };
  const texts = (await (await fetch('/api/frame?form=ontology')).json()).texts;
  const T = (key, values) => { if (texts[key] == null) throw new Error(`The rulebook has no page text "${key}"`); return values ? texts[key].replace(/\{(\w+)\}/g, (_, k) => values[k]) : texts[key]; };
  const asked = /^\/worlds\/([^/]+)\/v(\d+)(?:\/([^/]*))?\/?$/.exec(location.pathname);
  if (!asked) { location.replace('/worlds'); return; }
  let at = { world: decodeURIComponent(asked[1]), number: Number(asked[2]) };
  document.title = T('world-open-title');
  $('opening').textContent = T('world-open-opening');

  // The place in the world, both ways: /?stop=street is /street, /versions.html is /versions; anything else the world's pages are at keeps no address.
  const PAGES = ['versions', 'file', 'editor', 'compare'];
  const inner = (place, search) => {
    const q = new URLSearchParams(search);
    if (!place) return `/index.html${q.size ? `?${q}` : ''}`;       // (the page of views, by its name: the site's bare address is home)
    if (PAGES.includes(place)) return `/${place}.html${q.size ? `?${q}` : ''}`;
    const stop = new URLSearchParams([['stop', place], ...q]);
    return `/?${stop}`;
  };
  const outer = (pathname, search) => {
    const q = new URLSearchParams(search);
    q.delete('ticket');
    let place;
    if (pathname === '/' || pathname === '/index.html') { place = q.get('stop') ?? ''; q.delete('stop'); } else {
      place = /^\/([a-z]+)\.html$/.exec(pathname)?.[1];
      if (!PAGES.includes(place)) return null;
    }
    return `/worlds/${encodeURIComponent(at.world)}/v${at.number}${place ? `/${encodeURIComponent(place)}` : ''}${q.size ? `?${q}` : ''}`;
  };
  let here = inner(asked[3] ? decodeURIComponent(asked[3]) : '', location.search);
  const keepAddress = () => { const to = outer(new URL(here, location.origin).pathname, new URL(here, location.origin).search); if (to && to !== location.pathname + location.search) history.replaceState(null, '', to); };

  // Which view each world was last shown in (owner, 2026-12-19: "It also needs to remember which visualizer is active - per world"), kept in this
  // browser by the world's name in the address, like the rest of how the screen is laid out: the view's page says it in the address it is at (?stop=<view>).
  const VISUALIZER = () => `worlds.visualizer.${at.world}`;
  const remembered = () => { try { return localStorage.getItem(VISUALIZER()); } catch { return null; } };
  const keepVisualizer = () => { const u = new URL(here, location.origin), v = /^\/(index\.html)?$/.test(u.pathname) ? u.searchParams.get('stop') : null; if (v) try { localStorage.setItem(VISUALIZER(), v); } catch { /* a private window: not kept */ } };
  let open;
  try { open = await post('/api/houses/open', { at }); } catch (e) { $('opening').textContent = e.message; setTimeout(() => location.replace('/worlds'), 4000); return; }
  at = open.at;
  const start = new URL(open.url, location.href), origin = start.origin;
  const first = new URL(here, origin);
  if (start.searchParams.get('ticket')) first.searchParams.set('ticket', start.searchParams.get('ticket'));
  keepAddress();
  const frame = $('world');
  frame.addEventListener('load', () => { frame.hidden = false; $('opening').hidden = true; }, { once: true });
  frame.src = first.href;

  const say = (text) => { const el = $('kept'); el.textContent = text; el.hidden = !text; if (text) setTimeout(() => { if (el.textContent === text) el.hidden = true; }, 6000); };
  const home = async () => { try { await post(`/api/copies/${open.copy}/pull`); } finally { location.href = '/worlds'; } };
  window.addEventListener('message', async (e) => {
    if (e.origin !== origin || e.source !== frame.contentWindow) return;
    try {
      if (e.data?.type === 'world-at' && typeof e.data.path === 'string') { here = e.data.path; keepAddress(); keepVisualizer(); }
      // The stop that shows the world in a visualizer asks which one this world was last shown in, when its address names none.
      if (e.data?.type === 'world-visualizer?') e.source.postMessage({ type: 'world-visualizer', id: remembered() }, e.origin);
      if (e.data?.type === 'world-saved') {
        const pulled = await post(`/api/copies/${open.copy}/pull`);
        if (pulled.at?.number) { at = pulled.at; keepAddress(); }
        if (pulled.kept.length) say(T('world-open-kept', { number: pulled.kept[pulled.kept.length - 1] }));
      }
      // The world has another name (given in its header, or taken back by Undo): the front's list is brought level, and its address is the new name's.
      if (e.data?.type === 'world-renamed') {
        const was = at.world, pulled = await post(`/api/copies/${open.copy}/pull`);
        at = pulled.at; keepAddress(); keepVisualizer();
        if (at.world !== was) e.source.postMessage({ type: 'world-which', world: at.world, was }, e.origin);      // (the conversation is kept by the world's name)
      }
      if (e.data?.type === 'world-title' && typeof e.data.title === 'string') document.title = e.data.title;
      if (e.data?.type === 'world-home') await home();
      // Another house at its own address (the header's Administration): what was saved here is kept first, as on the way home.
      if (e.data?.type === 'world-go' && typeof e.data.path === 'string' && /^\/worlds\/[^/]+\/v\d+(\/|\?|$)/.test(e.data.path)) {
        try { await post(`/api/copies/${open.copy}/pull`); } finally { location.href = e.data.path; }
      }
    } catch (err) { console.error(err); say(err.message); }
  });
  // The engine is held by what its person does, never by the page being open (owner, 2026-12-16): the world tells this page when something was done in
  // it (world-active, from the world's own pages), and so does this page's own input; it is said to the front at most every fifteen seconds. Every minute
  // the page only asks whether the engine is still there, and goes home when it is not.
  let saidActive = 0;
  const touch = async (active) => {
    if (active) { if (Date.now() - saidActive < 15000) return; saidActive = Date.now(); } else if (document.hidden) return;
    try { const { open: still } = await post(`/api/copies/${open.copy}/touch`, { active }); if (!still) location.href = '/worlds'; } catch (err) { console.error(err); }
  };
  window.addEventListener('message', (e) => { if (e.origin === origin && e.data?.type === 'world-active') touch(true); });
  // A page of the world that keeps something of its own per world (the conversation, in a frame of a stop) asks which world this is: its name in the address.
  window.addEventListener('message', (e) => { if (e.origin === origin && e.data?.type === 'world-which?') e.source.postMessage({ type: 'world-which', world: at.world }, e.origin); });
  for (const kind of ['pointerdown', 'keydown', 'wheel', 'touchstart']) document.addEventListener(kind, () => touch(true), { capture: true, passive: true });
  await touch(true);
  setInterval(() => touch(false), 60000); // effortless: not-a-schedule (the open page asks whether its engine is still there)
})().catch((e) => { console.error(e); document.getElementById('opening').textContent = e.message; });
