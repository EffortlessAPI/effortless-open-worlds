// The left side of the stop OWL and SHACL (stop-owl.html). The Turtle is the server's (GET /api/owl/ontology.ttl:
// the live rows through the platform's one writer); Apply the text hands it back the way an uploaded file is
// handed back (POST /api/owl/import: the platform's one reader), so nothing about OWL is decided here. The SHACL
// is what the platform writes from the world's tables as they are now (GET /api/tables/shapes.ttl) and is only read.
(function () {
  const $ = (id) => document.getElementById(id);
  let fromServer = '';                 // the Turtle as last read
  let tab = 'owl';
  const owl = window.CodeView.edit($('owl-text'), 'turtle'), shacl = window.CodeView.read($('shacl-text'), 'turtle');
  // What the world's graph has picked (somebody or a class: erb-select; the class or the kind of fact of a line: erb-term), and what the pointer is on there, for as long as it is: the
  // block of the text that is about it. While a text is typed and not applied, pointing moves nothing under the writer.
  let picked = null, line = null, point = null;
  const reveal = () => { const at = point ?? line ?? picked; (tab === 'owl' ? owl : shacl).reveal(at ? [at.id, at.label] : null); };
  window.erbReveal = ({ id, label }) => { picked = id ? { id, label } : null; line = null; reveal(); };
  window.addEventListener('message', (e) => {
    if (e.origin !== location.origin || e.data?.type !== 'erb-term') return;
    const was = JSON.stringify(line), is = JSON.stringify(e.data.pick);
    line = e.data.pick; point = edited() ? null : e.data.point;
    if (!edited() || (line && was !== is)) reveal();
  });
  const edited = () => $('owl-text').value !== fromServer;
  const H = window.RulebookAdmin.header({
    el: $('app-header'), step: 0, form: 'ontology',
    onEngine: () => load(), reload: () => load(),
    quiet: () => edited(),             // a text being edited is never replaced under the reader
  });
  async function read(url) {
    const res = await fetch(url, { headers: { 'X-ERB-Backend': H.engine() } });
    const text = await res.text();
    if (res.ok) return text;
    let said = text;
    try { said = JSON.parse(text).error || text; } catch { /* the server's own words, as text */ }
    throw new Error(said || `${url} answered ${res.status}`);
  }
  const lines = (text) => text.replace(/\n+$/, '').split('\n').length;
  function mark() {
    $('owl-text').classList.toggle('edited', edited());
    $('apply').disabled = $('undo').disabled = !edited();
    const shown = tab === 'owl' ? $('owl-text').value : shacl.text();
    $('lines').textContent = shown ? H.T('stop-owl-lines', { count: lines(shown) }) : '';
  }
  async function load() {
    // (asked again once the answer is here: what was typed while it was on its way stays, and the answer is dropped. Until 2026-12-25 the question was asked
    // only before the read, and a slow answer replaced the letters typed meanwhile and sent the caret to the end: stops-page.test.mjs on GitHub's runner)
    if (!edited()) { const text = await read('/api/owl/ontology.ttl?view=1'); if (!edited()) { fromServer = text; owl.set(fromServer); } }
    if (tab === 'shacl') shacl.set(await read('/api/tables/shapes.ttl'));
    mark();
  }
  const act = async (fn) => { try { await fn(); } catch (e) { console.error(e); H.say(e.message, true); } };
  $('tabs').addEventListener('click', (e) => act(async () => {
    const b = e.target.closest('[data-tab]');
    if (!b) return;
    tab = b.dataset.tab;
    for (const x of $('tabs').querySelectorAll('[data-tab]')) x.setAttribute('aria-pressed', String(x === b));
    $('tab-owl').hidden = tab !== 'owl';
    $('tab-shacl').hidden = tab !== 'shacl';
    await load();
  }));
  // Save (Ctrl or Command S, or the header's Save) takes in the text that is typed here and not applied yet; the next
  // Save goes on to the Versions page.
  window.erbSave = () => { if (!edited()) return false; $('apply').click(); return true; };
  $('owl-text').addEventListener('input', mark);
  $('undo').addEventListener('click', () => { owl.set(fromServer); mark(); });
  $('apply').addEventListener('click', () => act(async () => {
    const res = await fetch('/api/owl/import', { method: 'POST', headers: { 'content-type': 'text/turtle', 'X-ERB-Backend': H.engine() }, body: $('owl-text').value });
    const r = await res.json();
    if (!res.ok) throw new Error(r.error);
    fromServer = $('owl-text').value;  // taken: what the server now writes replaces it
    await load();
    await H.refresh();
    H.say(r.message);
  }));
  (async () => {
    await H.ready;
    for (const el of document.querySelectorAll('[data-text]')) el.textContent = H.T(el.dataset.text);
    await load();
    // (opened on a thing: the address of the view names it, as a tab followed with somebody picked does)
    const thing = new URLSearchParams(location.search).get('thing');
    if (thing && !picked) { picked = { id: thing, label: null }; reveal(); }
  })().catch((e) => { console.error(e); H.say(e.message, true); });
})();
