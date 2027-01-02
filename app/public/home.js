// Home, on the front (notes/service-plan.md): the worlds of whoever is signed in. Each world is a street of houses, a house for every version saved in it,
// newest first; the last card starts a new world from a template. A house is opened in the person's world engine, a copy of the site that is theirs (the
// server starts it as soon as they are home, and world.html shows it), or it is dragged onto another house to bring its facts into that house's rules. Sign-in is the platform's sign-in seed's own gate (<ml-gate>): on this machine it
// is "pick who you are", on a published site an emailed code; somebody new types their email and is given a world.
//
// The page decides nothing about a world or about who may see it: GET /api/home is the signed-in person's worlds, houses and the templates, with
// what each house says; the houses are drawn by houses.js.
(async function () {
  const $ = (id) => document.getElementById(id);
  const { esc } = window.RulebookAdmin;
  let texts = {}, HOME = null, fresh = null, adding = false, dragged = null, drop = null;
  const picked = new Map();          // a house -> the engine picked on it for the next opening
  const T = (key, values) => { if (texts[key] == null) throw new Error(`The rulebook has no page text "${key}"`); return values ? texts[key].replace(/\{(\w+)\}/g, (_, k) => values[k]) : texts[key]; };
  const draw = window.Houses({ T, esc, texts: () => texts });
  async function api(method, url, body) {
    const res = await fetch(url, { method, headers: { 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
    const json = await res.json();
    if (res.status === 401) { location.reload(); throw new Error('Sign in first'); }
    if (!res.ok) throw new Error(json.message || json.error || `${method} ${url} answered ${res.status}`);
    return json;
  }
  const say = (text, bad) => { const el = $('locked'); el.hidden = !text; el.textContent = text || ''; el.classList.toggle('bad', !!bad); };

  // ------------------------------------------------------------------ the door
  const { door } = await (await fetch('/api/health')).json();
  texts = door.words;
  document.body.classList.add('front');
  $('app-header').hidden = true;
  $('front').hidden = false;
  $('front-name').textContent = T('brand');
  $('front-sub').textContent = T('brand-tagline');
  for (const id of ['title', 'count', 'to-world', 'rail', 'copies-hint']) $(id).hidden = true;
  // The landing page around the door (owner, 2026-12-15 and 2026-12-17: the designer's own landing page, then "a full how to on the world", for
  // ontology and knowledge-management people first and legible to anybody): what it is and the sign-in, beside the film; who it is for; the steps,
  // each in plain words and then in ontology terms; the ten forms (the Stops rows, with their pictures); where it stops; the films. Every word is a
  // PageTexts row landing-*, and every numbered list is as long as its rows: another step, limit or short is a row, never code. A film is a YouTube
  // address in a row, played from youtube-nocookie.com, its title a link to it on YouTube.
  document.title = T('brand');
  const each = (prefix, suffix) => { const out = []; for (let n = 1; texts[`${prefix}${n}${suffix}`] != null; n++) out.push(n); return out; };
  for (const id of ['landing-title', 'landing-lead', 'landing-sign-in', 'landing-how-title', 'landing-how-lead', 'landing-forms-title', 'landing-forms-lead',
    'landing-forms-expert', 'landing-limits-title', 'landing-limits-lead', 'landing-shorts-title', 'landing-films-lead', 'landing-credit']) $(id).textContent = T(id);
  $('landing-nav').innerHTML = [['landing-how', 'landing-nav-how'], ['landing-forms-wrap', 'landing-nav-forms'], ['landing-limits-wrap', 'landing-nav-limits'], ['landing-films', 'landing-nav-films']]
    .map(([to, key]) => `<a href="#${to}">${esc(T(key))}</a>`).join('');
  const credit = $('landing-credit-link');
  credit.href = T('landing-credit-url'); credit.textContent = T('landing-credit-link');
  $('landing-privacy-link').href = T('landing-privacy-url'); $('landing-privacy-link').textContent = T('landing-privacy-link');
  $('landing-terms-link').href = T('landing-terms-url'); $('landing-terms-link').textContent = T('landing-terms-link');
  $('landing-cta').textContent = T('landing-cta');
  $('landing-cta').addEventListener('click', () => { $('landing-sign-in').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  const expert = (text) => `<aside class="landing-expert"><b>${esc(T('landing-expert-label'))}</b><p>${esc(text)}</p></aside>`;
  $('landing-for').innerHTML = each('landing-for-', '-title').map((n) => `<article class="landing-for-card"><h2>${esc(T(`landing-for-${n}-title`))}</h2><p>${esc(T(`landing-for-${n}-body`))}</p></article>`).join('');
  $('landing-steps').innerHTML = each('landing-step-', '-title').map((n) => {
    const picture = texts[`landing-step-${n}-picture`];
    return `<li class="landing-step${picture ? ' has-picture' : ''}" id="landing-step-${n}"><div class="step-words"><h3><span class="step-number">${n}</span>${esc(T(`landing-step-${n}-title`))}</h3>
      <p>${esc(T(`landing-step-${n}-body`))}</p>${expert(T(`landing-step-${n}-expert`))}</div>
      ${picture ? `<img class="step-picture" src="${esc(picture)}" alt="${esc(T(`landing-step-${n}-title`))}" loading="lazy">` : ''}</li>`;
  }).join('');
  $('landing-forms').innerHTML = door.stops.map((s) => `<article class="landing-form"><img src="/landing/stop-${esc(s.id)}.jpg" alt="${esc(s.label)}" loading="lazy">
    <h3><span class="step-number">${s.number}</span>${esc(s.label)}</h3><p>${esc(s.shows)}</p></article>`).join('');
  $('landing-limits').innerHTML = each('landing-limit-', '').map((n) => `<li>${esc(T(`landing-limit-${n}`))}</li>`).join('');
  const film = (url, title, short) => {
    const id = new URL(url).pathname.split('/').filter(Boolean).pop();
    return `<div class="film-frame${short ? ' short' : ''}"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}" title="${esc(title)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>
      <figcaption><a href="${esc(url)}" target="_blank" rel="noopener" data-kind="newtab" title="${esc(T('landing-watch'))}">${esc(title)}</a></figcaption>`;
  };
  $('landing-film').innerHTML = film(T('landing-video-url'), T('landing-video-title'));
  $('landing-shorts').innerHTML = each('landing-short-', '-url').map((n) => `<figure class="landing-short">${film(T(`landing-short-${n}-url`), T(`landing-short-${n}-title`), true)}</figure>`).join('');
  document.querySelector('.worlds-intro').hidden = true;
  // Somebody new, on this machine: their email makes them a person, and the gate's list then has them. (On a published site the gate's own email
  // form does it: an address that asks for a code is made a person first.)
  $('join-title').textContent = T('home-join-title'); $('join-hint').textContent = T('home-join-hint'); $('join-go').textContent = T('home-join-go');
  $('join').addEventListener('submit', async (e) => {
    e.preventDefault();
    try { await api('POST', '/api/join', { email: $('join-email').value }); location.reload(); } catch (err) { $('join-said').textContent = err.message; }
  });
  // A new world somebody asked for by an address (/new-world/<id>?<what is said differently>): kept over the sign-in, because the button in the code email
  // comes back to home in another tab. It is what they asked for, not the world: taken once, and forgotten after an hour.
  const ASKED = 'asked-world', asking = location.pathname.match(/^\/new-world\/([a-z0-9-]+)\/?$/);
  if (asking) {
    const kept = new URLSearchParams(location.search);
    for (const k of ['ml', 'email']) kept.delete(k);
    localStorage.setItem(ASKED, JSON.stringify({ id: asking[1], asked: kept.toString(), at: Date.now() }));
  }
  const takeAsked = () => {
    const said = JSON.parse(localStorage.getItem(ASKED) ?? 'null');
    localStorage.removeItem(ASKED);
    return said && Date.now() - said.at < 60 * 60 * 1000 ? said : null;
  };
  const signedIn = new Promise((resolve) => {
    document.addEventListener('ml-session', (e) => { const s = e.detail; $('join').hidden = s.signedIn || s.mode !== 'dev'; if (s.signedIn) resolve(s); });
  });
  const ui = document.createElement('script');
  ui.type = 'module'; ui.src = '/api/magic-links/ui/magic-links-ui.js';
  document.head.append(ui);
  const session = await signedIn;
  document.body.classList.add('signed-in');
  $('landing').hidden = true;
  texts = (await api('GET', '/api/frame?form=ontology')).texts;
  document.title = T('home-your-worlds');
  $('title').hidden = false; $('title').textContent = T('home-your-worlds');
  const intro = document.querySelector('.worlds-intro'); intro.hidden = false; intro.textContent = T('home-intro');
  $('copies-hint').hidden = false; $('copies-hint').textContent = T('worlds-copies-hint');
  drawAccount(session);
  // Administration, for an admin (the header of a world has the same entry): The Platform, the platform's own catalog as a world, at its own address.
  if (session.admin) {
    const entry = $('home-administration');
    entry.hidden = false; entry.textContent = T('bar-administration'); entry.title = T('bar-administration-hint');
    entry.addEventListener('click', async (e) => {
      e.preventDefault();
      try { location.href = (await api('POST', '/api/administration')).path; } catch (err) { console.error(err); say(err.message, true); }
    });
  }

  // ------------------------------------------------------------------ the person's world engine
  // One for each person (the server's lib/copies.mjs): it starts when they are home, from any browser, and every house they open is put in it. While it
  // starts, the bottom of the page lists what it is putting in place, as the engine itself reports each step; then one line. Asking how it is (GET
  // /api/copies/mine) does not hold it: something done on a page does (active, below); thirty minutes after the last, it is switched off.
  // In the band at the top right (owner, 2026-12-15: "This should move up into title bar next to an account/logout icon"): one line that says how the designer
  // is (the step it is on while it starts); a click on it shows every step, and Start, or Restart and Stop.
  let ENGINE = null, enginePop = false;
  const inEngine = (h) => ENGINE?.state === 'ready' && ENGINE.of && ENGINE.of.world === h.world && ENGINE.of.number === h.number;
  const parkedIn = (h) => !!ENGINE?.parked?.includes(`${h.world}#${h.number}`);
  const MARK = { waiting: '○', working: '◐', done: '✓', failed: '✗' };
  function drawEngine() {
    const el = $('engine-status');
    if (!HOME && !ENGINE) { el.hidden = true; return; }
    el.hidden = false;
    const state = !ENGINE ? 'off' : ENGINE.site ? 'site' : ENGINE.state;
    el.dataset.state = state;
    el.classList.toggle('failed', state === 'failed');
    const head = state === 'off' ? T('boot-off') : state === 'site' ? T('boot-site') : state === 'ready' ? T('boot-ready') : state === 'failed' ? T('boot-failed', { reason: ENGINE.error ?? '' }) : T('boot-title');
    // The steps, in the order the designer goes through them, each with what happens behind it as its hover (boot-hint-*) and how it went as its note.
    const line = (x) => `<li class="${x.state}" data-step="${esc(x.id)}" title="${esc(T(`boot-hint-${x.id}`))}"><span class="mark" aria-hidden="true">${MARK[x.state] ?? '○'}</span><span>${esc(T(`boot-step-${x.id}`))}${x.note ? `<span class="note">${esc(x.note)}</span>` : ''}</span></li>`;
    const steps = ENGINE?.steps?.length ? ENGINE.steps : [];
    const list = steps.length ? `<ul>${steps.map(line).join('')}</ul>` : '';
    const now = state === 'starting' ? steps.find((x) => x.state === 'working') : null;
    const pill = now ? `${T(`boot-step-${now.id}`)} · ${steps.indexOf(now) + 1}/${steps.length}` : head;
    const buttons = state === 'off' ? `<button type="button" class="small" data-engine="start">${esc(T('boot-start'))}</button>`
      : state === 'site' || state === 'starting' ? ''
      : `<button type="button" class="small" data-engine="restart" title="${esc(T('boot-restart-hint'))}">${esc(T('boot-restart'))}</button>${state === 'ready' ? `<button type="button" class="small" data-engine="stop" title="${esc(T('boot-stop-hint'))}">${esc(T('boot-stop'))}</button>` : ''}`;
    // How long it has left before it is switched off for being idle, beside Stop: counted from the last thing done on any page of the site (touch, below).
    offAt = state === 'ready' && ENGINE.offInMs != null ? Date.now() + ENGINE.offInMs : null;
    const countdown = offAt ? `<span class="es-countdown" id="engine-off-in" title="${esc(T('boot-off-in-hint'))}"></span>` : '';
    el.innerHTML = `<button type="button" id="engine-open" class="es-pill" aria-expanded="${enginePop}" aria-controls="engine-pop" title="${esc(state === 'site' ? T('boot-site-hint') : head)}"><span class="es-dot" aria-hidden="true"></span><span class="es-text">${esc(pill)}</span></button>
      <div id="engine-pop" class="front-pop engine-pop"${enginePop ? '' : ' hidden'}><div class="es-head"><span>${esc(head)}</span></div>${state === 'site' ? `<p class="es-hint">${esc(T('boot-site-hint'))}</p>` : list}${buttons ? `<div class="es-buttons">${countdown}${buttons}</div>` : ''}</div>`;
    tick();
    // a house waiting for the engine shows the same steps in its veil
    const veil = document.querySelector('.opening-veil .veil-steps');
    if (veil) veil.innerHTML = state === 'ready' ? '' : `<div class="es-head"><span>${esc(head)}</span></div>${list}`;
  }
  // Who is signed in, beside it: an icon, and under it their name and address and the way out (the sign-in seed's own POST /api/auth/logout). The seed's own
  // pill at the foot of the page is not shown on the front.
  function drawAccount(session) {
    const u = session.user, el = $('account');
    el.hidden = false;
    $('account-open').title = $('account-open').ariaLabel = T('account-title', { name: u.name || u.email });
    $('account-pop').innerHTML = `<div class="account-who"><b>${esc(u.name || u.email)}</b><span>${esc(u.email)}</span>${u.roles?.length ? `<span class="account-roles">${esc(u.roles.join(', '))}</span>` : ''}</div>
      ${session.admin && session.setup ? `<a href="${esc(session.setup)}" data-kind="page">${esc(T('account-setup'))}</a>` : ''}
      <button type="button" class="small" id="account-out">${esc(T(session.mode === 'dev' ? 'account-switch' : 'account-sign-out'))}</button>`;
  }
  // The countdown beside Stop, kept true every second between looks at the engine.
  let offAt = null;
  function tick() {
    const el = $('engine-off-in');
    if (!el || offAt == null) return;
    const s = Math.max(0, Math.round((offAt - Date.now()) / 1000));
    el.textContent = T('boot-off-in', { time: `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` });
  }
  setInterval(tick, 1000); // effortless: not-a-schedule (a clock on the page, drawn from the engine's own deadline)
  // Something done on this page (a click, a key, a scroll) holds the engine: it is said at most every fifteen seconds. Having the page open does not.
  let saidActive = 0;
  const active = async () => {
    if (!HOME || !ENGINE || ENGINE.site || Date.now() - saidActive < 15000) return;
    saidActive = Date.now();
    try { ENGINE = (await api('POST', '/api/copies/mine/touch')).engine; drawEngine(); } catch (e) { console.error(e); }
  };
  for (const kind of ['pointerdown', 'keydown', 'wheel', 'touchstart']) document.addEventListener(kind, active, { capture: true, passive: true });
  let engineTimer = null;
  async function lookAtEngine() {
    clearTimeout(engineTimer);
    if (!document.hidden) {
      const was = ENGINE?.state, wasAt = JSON.stringify(ENGINE?.of ?? null);
      try { ENGINE = (await api('GET', '/api/copies/mine')).engine; } catch (e) { console.error(e); }
      drawEngine();
      if (HOME && (ENGINE?.state !== was || JSON.stringify(ENGINE?.of ?? null) !== wasAt)) render();
    }
    engineTimer = setTimeout(lookAtEngine, ENGINE?.state === 'starting' ? 1500 : 60000);
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) lookAtEngine(); });

  // ------------------------------------------------------------------ the worlds
  const all = () => [...HOME.worlds.flatMap((t) => t.houses), ...HOME.templates];
  const find = (key) => all().find((h) => h.key === key);
  const mine = (key) => HOME.worlds.some((t) => t.houses.some((h) => h.key === key));
  // The address of the comparison of two houses of the person's own (compare.html): /compare/<world>/v<a>/<world>/v<b>.
  const placeOf = (key) => { const world = HOME.worlds.find((t) => t.houses.some((h) => h.key === key)); return `${encodeURIComponent(world.slug)}/v${world.houses.find((h) => h.key === key).number}`; };
  const compareAt = (a, b) => `/compare/${placeOf(a)}/${placeOf(b)}`;
  function houseCard(h) {
    // A house is opened by a click on it, and dragged onto another to bring its facts into that house's rules (owner, 2026-12-15).
    // The world's name leads the card, large (owner, 2026-12-20: "move the name up to the top of the card, and maybe make it POP just a little bit more"),
    // then its picture with who is in it, then when it was saved and what it says.
    return `<article class="house-card${h.key === fresh ? ' fresh' : ''}" draggable="true" data-house="${esc(h.key)}" data-version="${h.number}" title="${esc(T('home-drag-hint'))}">
      <h3 class="house-name">${esc(h.name || T('worlds-unnamed'))}<a class="house-file" href="/api/houses/${encodeURIComponent(h.key)}/world-file" download title="${esc(T('home-house-file'))}" aria-label="${esc(T('home-house-file'))}" draggable="false"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v8M5 7.5l3 3 3-3M3 13h10"/></svg></a><button type="button" class="house-delete" data-delete-house="${esc(h.key)}" title="${esc(T('home-house-delete'))}" aria-label="${esc(T('home-house-delete'))} v${h.number}"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 4h10M6 4V2.5h4V4M4.5 4l.7 9.5h5.6l.7-9.5M7 6.5v5M9 6.5v5"/></svg></button></h3>
      <button type="button" class="house-open" data-open="${esc(h.key)}" title="${esc(T('home-drag-hint'))}" aria-label="${esc(`${T('worlds-open')} v${h.number} ${draw.nameOf(h)}`)}">${draw.worldFace(h)}</button>
      <div class="house-body">
        <p class="when" title="${esc(h.savedAt ? draw.exactly(h.savedAt) : '')}">${esc(draw.savedLine(h))}</p>
        ${inEngine(h) ? `<p class="engine-mark">${esc(T('home-in-engine'))}</p>` : ''}${parkedIn(h) ? `<p class="engine-mark parked">${esc(T('home-in-engine-unsaved'))}</p>` : ''}
        ${draw.saysLines(h, { compare: h.since?.key ? compareAt(h.since.key, h.key) : null, follows: FOLLOWS.get(h.hash) ?? null })}
        ${draw.engineSwitch(HOME.engines, picked.get(h.key) ?? h.engine ?? HOME.defaultEngine, `data-of="${esc(h.key)}" data-run`)}
      </div>
    </article>`;
  }
  // A template: the world's own picture (owner, 2026-12-20: each card shows the WORLD's picture, not a house for all; the server says which: the one the
  // world states, else its type's), the name the new world will have and the button that makes it.
  function templateCard(t, i) {
    return `<article class="model-card template-card" data-house="${esc(t.key)}" data-start="${esc(t.key)}"><div class="house-open still world-picture"><img src="${esc(t.picture)}" alt="${esc(t.name || '')}" draggable="false"></div>
      <h3>${esc(t.name || T('worlds-unnamed'))}${t.isDefault ? `<span class="template-mark" title="${esc(T('home-template-default'))}">★</span>` : ''}${t.isRandom ? `<span class="template-mark" title="${esc(T('home-template-random'))}">⚄</span>` : ''}</h3>${t.by ? `<p class="says">${esc(T('home-template-by', { name: t.by }))}</p>` : ''}
      ${t.description ? `<p class="says template-about">${esc(t.description)}</p>` : ''}
      ${t.startedCount ? `<p class="says template-used" data-started="${t.startedCount}">${esc(t.startedCount === 1 ? T('home-template-started-once') : T('home-template-started', { count: t.startedCount }))}</p>` : ''}
      <div class="template-says">${t.data ? draw.saysLines(t) : `<p class="says">${esc(T('home-template-random'))}</p>`}</div>
      <input type="text" class="new-world-name" data-name-for="${esc(t.key)}" autocomplete="off" value="${esc(t.startsAs || t.name || T('home-world-new-name', { name: HOME.who.name, number: HOME.worlds.length + 1 }))}" aria-label="${esc(T('home-new-world'))}">
      <div class="house-actions"><button type="button" class="primary small">${esc(T('worlds-model-go'))}</button></div></article>`;
  }
  // A world somebody brought: a world file (.world.json) dropped anywhere on this page, or picked here, becomes a new world (POST /api/worlds/import). What
  // the file says that the platform does not model comes with it (owner, 2026-12-17: the worlds are files; the platform ships a few and reads any other).
  function fileCard() {
    return `<article class="model-card file-card" id="world-file-card"><div class="file-drop" aria-hidden="true"><span class="file-icon">{ }</span></div>
      <h3>${esc(T('home-drop-file'))}</h3>
      <p class="says template-about">${esc(T('home-drop-file-hint'))}</p>
      <div class="house-actions"><label class="primary small file-pick">${esc(T('home-file-pick'))}<input type="file" id="world-file" accept=".json,application/json" hidden></label></div></article>`;
  }
  async function importWorld(file) {
    try {
      const text = await file.text();
      const made = await api('POST', '/api/worlds/import', { file: text });
      adding = false;
      await load();
      fresh = HOME.worlds.find((x) => x.id === made.world)?.houses[0]?.key ?? null;
      render();
      document.querySelector(`.world[data-world="${CSS.escape(made.world)}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const brought = [...made.carried.classes, ...made.carried.kinds];
      say(T('home-world-from-file', { label: made.label }) + (brought.length ? ` ${T('home-world-carried', { count: brought.length, names: brought.join(', ') })}` : ''));
    } catch (err) { console.error(err); say(err.message, true); }
  }
  const draggingFile = (e) => [...(e.dataTransfer?.types || [])].includes('Files');
  document.addEventListener('dragover', (e) => { if (draggingFile(e)) { e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; document.body.classList.add('file-over'); } });
  document.addEventListener('dragleave', (e) => { if (!e.relatedTarget) document.body.classList.remove('file-over'); });
  document.addEventListener('drop', (e) => {
    if (!draggingFile(e)) return;
    e.preventDefault();
    document.body.classList.remove('file-over');
    const file = e.dataTransfer.files[0];
    if (file) importWorld(file);
  });
  document.addEventListener('change', (e) => { if (e.target.id === 'world-file' && e.target.files[0]) importWorld(e.target.files[0]); });
  // The world changed last is first, so the house top left is always the one saved most recently (owner, 2026-12-15).
  const lastSaved = (t) => Math.max(0, ...t.houses.map((h) => (h.savedAt ? Date.parse(h.savedAt) : 0)), t.createdAt ? Date.parse(t.createdAt) : 0);
  // A world's logo beside its name: the picture its newest house says (the world it was started from; owner, 2026-12-20: "We also need to use that world
  // logo in the world instance"). The server says which picture each house has (GET /api/home); none is said only of a world with no house.
  const worldLogo = (t) => { const h = [...t.houses].sort((a, b) => b.number - a.number)[0]; return h?.picture ? `<img class="world-logo" src="${esc(h.picture)}" alt="" draggable="false">` : ''; };
  function render() {
    $('street').className = 'worlds-of-person';
    // The + is above the worlds, where it is seen without scrolling, and under them too (owner, 2026-12-31: "definitely at the top").
    const plus = (id) => `<button type="button" class="add-world" id="${id}" aria-expanded="${adding}" aria-controls="models"><span class="plus" aria-hidden="true">+</span><span>${esc(T('home-new-world'))}</span></button>`;
    $('street').innerHTML = plus('add-world') + [...HOME.worlds].sort((a, b) => lastSaved(b) - lastSaved(a)).map((t) => `<section class="world" data-world="${esc(t.id)}">
        <h2 class="world-name">${esc(t.label)}${worldLogo(t)}<span class="worlds-count">${esc(t.houses.length === 1 ? T('worlds-count-one') : T('worlds-count', { count: t.houses.length }))}</span>
          <button type="button" class="world-delete" data-delete-world="${esc(t.id)}" title="${esc(T('home-world-delete'))}" aria-label="${esc(T('home-world-delete'))} ${esc(t.label)}"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 4h10M6 4V2.5h4V4M4.5 4l.7 9.5h5.6l.7-9.5M7 6.5v5M9 6.5v5"/></svg></button></h2>
        <div class="street-of-houses">${[...t.houses].sort((a, b) => b.number - a.number).map(houseCard).join('')}</div></section>`).join('') +
      (HOME.worlds.length ? plus('add-world-foot') : '');
    $('models').hidden = !adding;
    document.body.classList.toggle('picking-template', adding);
    $('models-close').setAttribute('aria-label', T('bar-close')); $('models-close').title = T('bar-close');
    $('models').querySelector('h2').textContent = T('home-templates-title');
    $('models').querySelector('.hint').hidden = true;
    $('model-list').innerHTML = HOME.templates.map(templateCard).join('') + fileCard();
    $('mix').hidden = true; $('mix').innerHTML = '';
    drawDrop();
  }
  // ------------------------------------------------------------------ a house dropped on another
  // What the dropped house brings, ticked by default (its people and places, each kind of its facts), and its settings, NOT ticked: the rules are the
  // house dropped on's unless asked. Every line is what GET /api/home says the two houses hold; the page works nothing out.
  function drawDrop() {
    let pop = $('drop-pop');
    if (!drop) { pop?.remove(); return; }
    if (!pop) { pop = document.createElement('div'); pop.id = 'drop-pop'; pop.className = 'drop-pop'; pop.setAttribute('role', 'dialog'); document.body.append(pop); }
    const from = find(drop.from), into = find(drop.into), v = { from: from.number, into: into.number };
    const box = (attrs, on, label, title = '') => `<label class="drop-item"${title ? ` title="${esc(title)}"` : ''}><input type="checkbox" ${attrs}${on ? ' checked' : ''}> ${label}</label>`;
    const bulk = (group) => `<span class="pick-bulk"><button type="button" class="linkish" data-drop-all="${group}">${esc(T('home-drop-all'))}</button><button type="button" class="linkish" data-drop-none="${group}">${esc(T('home-drop-none'))}</button></span>`;
    // (each setting a class the house works out reads, as its card says them: a world with none, a Process for one, says none)
    const setting = (h) => T('home-drop-settings-line', { number: h.number, rules: h.rules.all.filter((r) => r.on).map((r) => r.label).join(', ') || '–', properties: h.rules.properties.length })
      + (h.rules.settings.length ? T('home-drop-settings-big', { settings: draw.settingsOf(h).join(', ') }) : '');
    // which parts of the street differ between the two houses, as each says it (the rows' own words; nothing is worked out beyond comparing the two)
    const differ = () => {
      const a = into.view, b = from.view, out = [];
      if (!a || !b) return T('home-drop-view-same');
      for (const f of b.features) { const o = a.features.find((x) => x.id === f.id); if (!o || o.on !== f.on) out.push(T('home-drop-view-on', { label: f.label, number: from.number, state: f.on ? 'on' : 'off' })); }
      if (a.speed !== b.speed) out.push(`${T('home-drop-view-speed')} (v${from.number}: ${b.speed ?? '–'})`);
      if (a.noteClosed !== b.noteClosed) out.push(T('home-drop-view-note'));
      return out.length ? T('home-drop-view-differ', { features: out.join(', ') }) : T('home-drop-view-same');
    };
    pop.innerHTML = `<div class="drop-box"><h3>${esc(T('home-drop-title', v))}</h3>
      <p class="drop-intro">${esc(T('home-drop-intro', { from: `v${from.number} ${draw.nameOf(from)}`, into: `v${into.number} ${draw.nameOf(into)}` }))}</p>
      <section data-group="people"><h4>${esc(T('home-drop-people', { ...v, in: T(`world-in-${from.data.type}`) }))} ${bulk('people')}</h4><div class="drop-list">${from.data.people.map((p) => box(`data-person="${esc(p.id)}"`, drop.people.has(p.id), `${p.image ? `<img src="${esc(p.image)}" alt="" referrerpolicy="no-referrer">` : ''}${esc(p.label)}`)).join('')}</div></section>
      <section data-group="kinds"><h4>${esc(T('home-drop-kinds', v))} ${bulk('kinds')}</h4><div class="drop-list">${from.data.kinds.map((k) => box(`data-kind="${esc(k.id)}"`, drop.kinds.has(k.id), esc(T('home-drop-kind', { label: k.label, count: k.count })))).join('')}</div></section>
      <section data-group="settings" class="drop-settings"><h4>${esc(T('home-drop-settings'))}</h4>${box('data-settings', drop.settings, esc(T('home-drop-settings-take', v)), T('home-drop-settings-hint', v))}
        <p class="drop-line${drop.settings ? '' : ' chosen'}">${esc(setting(into))}</p><p class="drop-line${drop.settings ? ' chosen' : ''}">${esc(setting(from))}</p></section>
      <section data-group="view" class="drop-settings"><h4>${esc(T('home-drop-view'))}</h4>${box('data-view', drop.view, esc(T('home-drop-view-take', v)), T('home-drop-view-hint', v))}
        <p class="drop-line">${esc(differ())}</p></section>
      <div class="drop-actions"><button type="button" class="primary" id="drop-go">${esc(T('home-drop-go'))}</button>${mine(drop.from) && mine(drop.into) ? `<button type="button" id="drop-compare" title="${esc(T('home-drop-compare-hint'))}">${esc(T('home-drop-compare'))}</button>` : ''}<button type="button" id="drop-cancel">${esc(T('home-drop-cancel'))}</button></div></div>`;
  }
  function offerDrop(fromKey, intoKey) {
    if (fromKey === intoKey) return say(T('home-drop-self'));
    const from = find(fromKey);
    drop = { from: fromKey, into: intoKey, people: new Set(from.data.people.map((p) => p.id)), kinds: new Set(from.data.kinds.map((k) => k.id)), settings: false, view: false };
    return drawDrop();
  }
  document.addEventListener('dragstart', (e) => {
    const card = e.target.closest?.('.world .house-card');
    if (!card) return;
    dragged = card.dataset.house;
    e.dataTransfer?.setData('text/plain', dragged);
    if (e.dataTransfer) e.dataTransfer.effectAllowed = 'copy';
    card.classList.add('dragging');
  });
  document.addEventListener('dragend', () => { dragged = null; document.querySelectorAll('.house-card.dragging, .house-card.drop-here').forEach((c) => c.classList.remove('dragging', 'drop-here')); });
  document.addEventListener('dragover', (e) => {
    const card = e.target.closest?.('.world .house-card');
    document.querySelectorAll('.house-card.drop-here').forEach((c) => { if (c !== card) c.classList.remove('drop-here'); });
    if (!card || !dragged || card.dataset.house === dragged) return;
    e.preventDefault();
    if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
    if (!card.classList.contains('drop-here')) { card.classList.add('drop-here'); card.dataset.dropHint = T('home-drop-here', { from: find(dragged).number }); }
  });
  document.addEventListener('drop', (e) => {
    const card = e.target.closest?.('.world .house-card');
    if (!card || !dragged) return;
    e.preventDefault();
    const from = dragged;
    dragged = null;
    document.querySelectorAll('.house-card.dragging, .house-card.drop-here').forEach((c) => c.classList.remove('dragging', 'drop-here'));
    offerDrop(from, card.dataset.house);
  });
  document.addEventListener('change', (e) => {
    if (!drop || !e.target.closest('#drop-pop')) return;
    const el = e.target;
    if (el.dataset.person) el.checked ? drop.people.add(el.dataset.person) : drop.people.delete(el.dataset.person);
    else if (el.dataset.kind) el.checked ? drop.kinds.add(el.dataset.kind) : drop.kinds.delete(el.dataset.kind);
    else if (el.hasAttribute('data-settings')) drop.settings = el.checked;
    else if (el.hasAttribute('data-view')) drop.view = el.checked;
    drawDrop();
  });
  // What follows in each house: asked house by house once home is drawn (a world computed for each, so never part of home's own answer), and kept by the
  // hash of the version's rows, which names what it says: a house saved again under another hash is asked again, and nothing kept here can go stale.
  // The card of a house says nothing of what follows until its answer is there.
  const FOLLOWS = new Map();
  let askingFollows = false;
  async function askFollows() {
    if (askingFollows) return;
    askingFollows = true;
    try {
      for (;;) {
        const next = HOME.worlds.flatMap((t) => t.houses).find((h) => h.hash && !FOLLOWS.has(h.hash));
        if (!next) break;
        let said = null;
        try { said = (await api('GET', `/api/houses/follows?house=${encodeURIComponent(next.key)}`)).concluded; } catch (e) { console.error(e); }
        FOLLOWS.set(next.hash, said);          // (a house whose world could not be computed says nothing of what follows: it is not asked again until the page is)
        if (said != null && !document.querySelector('details.house-more[open]') && !document.activeElement?.matches('input') && !dragged) render();
      }
    } finally { askingFollows = false; }
  }
  async function load() {
    HOME = await api('GET', '/api/home');
    ENGINE = HOME.engine; drawEngine();
    if (drop && (!find(drop.from) || !find(drop.into))) drop = null;
    render();
    askFollows();
  }
  // A house opened: the copy is started and handed its world, then world.html shows it.
  async function open(what, words) {
    const veil = document.createElement('div');
    veil.className = 'opening-veil'; veil.setAttribute('role', 'status');
    veil.innerHTML = `<div class="veil-box"><b>${esc(words)}</b><div class="veil-steps"></div></div>`;
    document.body.append(veil);
    drawEngine();
    // (an admin's worlds run in this site itself: the world is this site's own pages, not a frame of another)
    try { const r = await api('POST', '/api/houses/open', what); location.href = `/worlds/${encodeURIComponent(r.at.world)}/v${r.at.number}`; } catch (e) { veil.remove(); throw e; }      // the house's own address (world.js shows it)
  }

  document.addEventListener('click', async (e) => {
    const t = e.target;
    try {          // (a promise is waited for HERE, never returned bare: a failure returned from inside a try is not caught by it, and the page said nothing)
      if (t.closest('#engine-open')) { enginePop = !enginePop; $('account-pop').hidden = true; return drawEngine(); }
      if (t.closest('#account-open')) { const pop = $('account-pop'); pop.hidden = !pop.hidden; $('account-open').setAttribute('aria-expanded', String(!pop.hidden)); enginePop = false; return drawEngine(); }
      if (t.closest('#account-out')) { await fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' }); location.reload(); return undefined; }
      if (enginePop && !t.closest('#engine-pop')) { enginePop = false; drawEngine(); }
      if (!$('account-pop').hidden && !t.closest('#account-pop')) { $('account-pop').hidden = true; $('account-open').setAttribute('aria-expanded', 'false'); }
      const by = t.closest('[data-engine]');
      if (by) { by.disabled = true; ENGINE = (await api('POST', `/api/copies/mine/${by.dataset.engine}`)).engine; drawEngine(); render(); return lookAtEngine(); }
      const gone = t.closest('[data-delete-world]');
      if (gone) {
        const world = HOME.worlds.find((x) => x.id === gone.dataset.deleteWorld);
        if (!window.confirm(T('home-world-delete-confirm', { label: world.label, count: world.houses.length }))) return undefined;
        await api('DELETE', `/api/worlds/${encodeURIComponent(world.id)}`);
        await load();
        return say(T('home-world-deleted', { label: world.label }));
      }
      const bin = t.closest('[data-delete-house]');
      if (bin) {
        const h = find(bin.dataset.deleteHouse), world = HOME.worlds.find((x) => x.id === h.world), last = world.houses.length === 1;
        if (!window.confirm(T(last ? 'home-house-delete-last-confirm' : 'home-house-delete-confirm', { number: h.number, label: world.label }))) return undefined;
        const r = await api('DELETE', `/api/houses/${encodeURIComponent(h.key)}`);
        await load();
        return say(T(r.worldDeleted ? 'home-world-deleted' : 'home-house-deleted', { number: h.number, label: world.label }));
      }
      const run = t.closest('[data-run]');
      if (run && !run.disabled) {
        const h = find(run.dataset.of);
        picked.set(h.key, run.dataset.run); render();
        await api('POST', `/api/houses/${encodeURIComponent(h.key)}/engine`, { engine: run.dataset.run });
        h.engine = run.dataset.run; picked.delete(h.key);
        return render();
      }
      const all = t.closest('[data-drop-all], [data-drop-none]');
      if (all && drop) {
        const group = all.dataset.dropAll ?? all.dataset.dropNone, on = all.hasAttribute('data-drop-all'), from = find(drop.from);
        drop[group] = new Set(on ? (group === 'people' ? from.data.people.map((p) => p.id) : from.data.kinds.map((k) => k.id)) : []);
        return drawDrop();
      }
      if (t.closest('#drop-cancel')) { drop = null; return drawDrop(); }
      // The other question the same gesture asks: not "open this house's facts under that one's rules" but "why do the two differ" (the dropped house first).
      if (t.closest('#drop-compare') && drop) { location.href = compareAt(drop.from, drop.into); return undefined; }
      if (t.closest('#drop-go') && drop) {
        const d = drop, into = find(d.into);
        drop = null; drawDrop();
        // (no person and no kind of fact ticked: none of its facts is taken, so its rules or how it is shown can be taken on their own)
        return await open({ into: d.into, from: d.from, take: { people: [...d.people], kinds: [...d.kinds], settings: d.settings, view: d.view, facts: d.people.size + d.kinds.size > 0 }, engine: picked.get(d.into) }, T('worlds-opening-mix', { number: into.number }));
      }
      const opened = t.closest('[data-open]');
      if (opened) { const h = find(opened.dataset.open); return await open({ facts: h.key, engine: picked.get(h.key) }, T('worlds-opening', { number: h.number })); }
      // The list of templates is a window over the page, from its top: the + opens it at its first card; its x, a click beside it or Escape closes it.
      if (t.closest('.add-world')) { adding = !adding; render(); if (adding) { $('models').scrollTop = 0; $('models-close').focus(); } return undefined; }
      if (t.closest('#models-close') || t.id === 'models') { adding = false; render(); return undefined; }
      // A click anywhere on a template's card starts the world (the name box is for typing in), and goes right into it, not to home (owner, 2026-12-19).
      const start = t.closest('[data-start]');
      if (start && !t.closest('input')) {
        const name = document.querySelector(`[data-name-for="${CSS.escape(start.dataset.start)}"]`).value.trim();
        if (start.dataset.starting) return undefined;
        start.dataset.starting = '1';
        start.classList.add('starting');
        const { world } = await api('POST', '/api/worlds', { from: start.dataset.start, label: name });
        adding = false;
        await load();
        const made = HOME.worlds.find((x) => x.id === world);
        const first = made.houses[0];
        if (!first) { render(); return say(T('home-world-made', { label: made.label })); }
        return await open({ facts: first.key, engine: picked.get(first.key) }, T('worlds-opening', { number: first.number }));
      }
    } catch (err) { console.error(err); say(err.message, true); await load().catch(() => {}); }
    return undefined;
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (adding) { adding = false; render(); }
    if (drop) { drop = null; drawDrop(); }
    if (enginePop) { enginePop = false; drawEngine(); }
    $('account-pop').hidden = true;
  });
  // A world an address asked for is made and opened before home is worked out: home says what every world on offer holds, which is slow the first time after a
  // start (67 seconds on the published site, 2026-12-26), and the person is on their way to one world.
  const asked = takeAsked();
  if (asked) {
    history.replaceState(null, '', '/worlds');       // (so a reload is home, and never a second world)
    try {
      const { at } = await api('POST', '/api/worlds/asked', { id: asked.id, asked: asked.asked });
      lookAtEngine();                                 // (its steps show in the veil while it starts)
      await open({ at }, T('worlds-opening', { number: at.number }));
    } catch (err) { console.error(err); say(err.message, true); await load(); lookAtEngine(); }
  } else { await load(); lookAtEngine(); }
  setInterval(() => { if (!document.hidden && !document.querySelector('details.house-more[open]') && !document.activeElement?.matches('input')) render(); }, 30000);      // "42m ago" stays true
})().catch((e) => { console.error(e); const el = document.getElementById('locked'); el.hidden = false; el.textContent = e.message; });
