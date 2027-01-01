// The left side of the Discuss stop (stop-discuss.html): a conversation with the model that changes the world. The words kept
// between messages are the world's, in this browser (localStorage, by the world's name), so another stop and back, or the world opened again, is the
// same conversation, and another world has its own. What the model
// did is the server's list of what it changed (GET /api/discuss/<id> says it, as it happens and at the end), shown under each reply; the world's graph beside this
// page shows the world itself, and is told to look when something changed.
(function () {
  const $ = (id) => document.getElementById(id);
  // Each world has a conversation of its own (owner, 2026-12-19: "The discussions are per world - not global"), kept in this browser by the world's name
  // in the address: the page the world is shown in (world.js) says which world it is. A world shown with no such page (a test, an engine on its own)
  // has the one conversation of this browser.
  let KEPT = 'worlds.discuss';
  let turns = [];             // { role: 'user' | 'assistant', content, actions? }
  const whichWorld = () => (window.top === window ? Promise.resolve(null) : new Promise((resolve) => {
    const heard = (e) => { if (e.source === window.top && e.data?.type === 'world-which') { removeEventListener('message', heard); resolve(e.data.world ?? null); } };
    addEventListener('message', heard);
    window.top.postMessage({ type: 'world-which?' }, '*');
    setTimeout(() => { removeEventListener('message', heard); resolve(null); }, 600);
  }));
  const H = window.RulebookAdmin.header({ el: $('app-header'), step: 0, form: 'ontology', onEngine: () => null, reload: () => null, quiet: () => true });
  const save = () => { try { localStorage.setItem(KEPT, JSON.stringify(turns)); } catch { /* not kept */ } };
  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let busy = false;
  // In the panel under the header's chat button (admin-shared.js): the button hears when a request is running, and Escape here closes
  // the panel (a key pressed in a frame never reaches the page around it).
  const tellPanel = (message) => { if (window.parent !== window) window.parent.postMessage(message, location.origin); };
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') tellPanel({ type: 'erb-chat-close' }); });
  window.addEventListener('message', (e) => {
    if (e.origin === location.origin && e.data?.type === 'erb-focus') { window.focus(); $('said').focus(); }
    // (the world was renamed: its conversation is kept by the new name from here on)
    if (e.origin === location.origin && e.data?.type === 'world-which' && e.data.was && KEPT === `worlds.discuss.${e.data.was}`) KEPT = `worlds.discuss.${e.data.world}`;
    // (words a view hands over, ready to send: put in the box when it is empty, never sent)
    if (e.origin === location.origin && e.data?.type === 'erb-draft') { if (!$('said').value.trim()) $('said').value = e.data.text; $('said').focus(); tellPanel({ type: 'erb-chat-drafted' }); }
  });

  function draw() {
    const T = H.T;
    $('log').innerHTML = [{ role: 'assistant', content: T('stop-discuss-hello'), hello: true }, ...turns].map((m) =>
      `<li class="turn ${m.role}"><b>${esc(T(m.role === 'user' ? 'stop-discuss-you' : 'stop-discuss-bot'))}</b><p>${esc(m.content).replace(/\n/g, '<br>')}</p>${(m.actions || []).length
        ? `<ul class="did"><li class="did-title">${esc(T('stop-discuss-changed'))}</li>${m.actions.map((a) => `<li class="${a.error ? 'bad' : ''}" data-tool="${esc(a.tool)}">${esc(a.result)}</li>`).join('')}</ul>` : ''}</li>`).join('')
      + (busy ? `<li class="turn assistant working"><b>${esc(T('stop-discuss-bot'))}</b><p>${esc(T(talk?.checking ? 'stop-discuss-checking' : 'stop-discuss-working'))}</p>${(talk?.steps || []).length
        ? `<ul class="did">${talk.steps.map((a) => `<li class="${a.error ? 'bad' : a.look ? 'look' : ''}" data-tool="${esc(a.tool)}">${esc(a.look ? T('stop-discuss-looking') : a.result)}</li>`).join('')}</ul>` : ''}</li>` : '');
    $('log').lastElementChild?.scrollIntoView({ block: 'end' });
    $('send').disabled = busy;
    tellPanel({ type: 'erb-chat-busy', busy });
  }
  // A message is a job on the server (POST /api/discuss answers its id at once): the page asks how it is going every second and shows each change as
  // it is made, so a long ask is seen working (owner, 2026-12-31: three dots for minutes). The id is kept with the conversation, so the page opened
  // again while it runs goes on watching it.
  // The view the reader is in front of, as the page's address says it (/worlds/<world>/v<n>/<view>): the conversation is told what that view can draw.
  const viewInFront = () => { try { return /^\/worlds\/[^/]+\/v\d+\/([A-Za-z0-9]+)/.exec(window.top.location.pathname)?.[1] ?? null; } catch { return null; } };
  let talk = null;            // how the message being answered is going: { running, checking, steps, reply, actions, error }
  const asking = () => `${KEPT}.asking`;
  const call = async (method, url, body) => {
    const engine = H.engine();
    const res = await fetch(url, { method, headers: { 'content-type': 'application/json', ...(engine ? { 'X-ERB-Backend': engine } : {}) }, ...(body ? { body: JSON.stringify(body) } : {}) });
    const said = await res.json().catch(() => ({}));
    if (!res.ok) throw Object.assign(new Error(said.error || `${url} answered ${res.status}`), { status: res.status });
    return said;
  };
  async function watch(id) {
    let shown = '';
    for (;;) {
      try { talk = await call('GET', `/api/discuss/${id}`); } catch (e) { if (e.status === 404) throw new Error(H.T('stop-discuss-lost')); throw e; }
      const now = JSON.stringify([talk.checking, talk.steps]);
      if (now !== shown) { shown = now; draw(); }
      if (!talk.running) return talk;
      await new Promise((r) => setTimeout(r, 1000));
    }
  }
  async function answer(id, text) {
    busy = true; draw(); H.say('');
    let changed = false;
    try {
      const body = await watch(id);
      changed = (body.actions || body.steps || []).some((a) => !a.error && !a.look);
      if (body.error) throw new Error(body.error);
      turns.push({ role: 'assistant', content: body.reply || '…', actions: body.actions });
    } catch (e) {
      console.error(e);
      // The words that got no answer are put back to be edited; what was changed before the error is kept, and said.
      if (turns.at(-1)?.role === 'user') { const last = turns.pop(); if ($('said').value === '') $('said').value = text ?? last.content; }
      H.say(e.message, true);
    } finally {
      try { localStorage.removeItem(asking()); } catch { /* not kept */ }
      busy = false; talk = null; save(); draw();
      if (changed) await H.refresh();       // the header counts what is unsaved; the world beside this is told to look
    }
  }
  async function send(text) {
    turns.push({ role: 'user', content: text });
    busy = true; save(); draw(); H.say('');
    let id;
    try {
      ({ id } = await call('POST', '/api/discuss', { view: viewInFront(), messages: turns.map(({ role, content }) => ({ role, content })) }));
      try { localStorage.setItem(asking(), id); } catch { /* not kept */ }
    } catch (e) {
      console.error(e);
      turns.pop(); $('said').value = text; busy = false; save(); draw(); H.say(e.message, true);
      return;
    }
    await answer(id, text);
  }
  $('ask').addEventListener('submit', (e) => {
    e.preventDefault();
    const text = $('said').value.trim();
    if (!text || busy) return;
    $('said').value = '';
    send(text);
  });
  $('said').addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('ask').requestSubmit(); } });
  $('clear').addEventListener('click', () => { turns = []; save(); draw(); });
  (async () => {
    const world = await whichWorld();
    if (world) KEPT = `worlds.discuss.${world}`;
    try { turns = JSON.parse(localStorage.getItem(KEPT) || '[]'); } catch { /* not kept */ }
    await H.ready;
    $('send').textContent = H.T('stop-discuss-send');
    $('clear').textContent = H.T('stop-discuss-clear');
    $('said').placeholder = H.T('stop-discuss-placeholder');
    draw();
    $('said').focus();
    // (a message still being answered when the page was last closed: go on watching it)
    let id = null;
    try { id = localStorage.getItem(asking()); } catch { /* not kept */ }
    if (id && turns.at(-1)?.role === 'user') await answer(id, null);
  })().catch((e) => { console.error(e); H.say(e.message, true); });
})();
