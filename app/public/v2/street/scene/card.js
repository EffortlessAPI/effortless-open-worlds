// One individual's card, beside the thing it is of: the town page in a frame (/v2/graph.html?frame=card), kept loaded and asked for the next by a message.
// It goes with its Close, Escape or a press anywhere else (but on `keepOpenOn`, what opens it), and a change made in it is the page's to look at (onChanged).
// Shared by every visualizer that opens a card (the Street, the Workflow): one card, never a copy of it.
//   const card = cardPopup({ engine: () => '<engine id or blank>', onChanged: () => {...}, keepOpenOn: '.pencil' });
//   card.show(id, element)   card.hide()   card.lookAgain()   (the card on show draws again from the town as it is now)
// Its looks are `#card-pop` (card.css beside this file).
// Where a card goes: the place that covers least of the scene (Small Worlds films, 2026-12-21: Rosa's card opened to her right and covered Bay 1 and Bay 2, the
// very things it says something about). The candidates are beside the thing it belongs to, and the window's margins; each is scored by the area of what it would
// cover: the scene's things (`[data-thing]`, `.person`, `.unknowns`, `.board` ...), the thing itself weighing most; a place near the thing breaks a tie.
// Exported for the test that holds it.
export function placeCard(el, w, h, { vw = innerWidth, vh = innerHeight } = {}) {
  const r = el.getBoundingClientRect(), m = 8, clampX = (x) => Math.max(m, Math.min(vw - w - m, x)), clampY = (y) => Math.max(m, Math.min(vh - h - m, y));
  const xs = [r.right + 10, r.left - 10 - w, m, vw - w - m, (vw - w) / 2].map(clampX);
  const ys = [r.top - 20, r.bottom - h + 20, m, vh - h - m, (vh - h) / 2].map(clampY);
  const obstacles = [...document.querySelectorAll('[data-thing], .person, .unknowns, [data-person], .board, .world-bar, #world-bar')]
    .filter((o) => o !== el && !o.contains(el) && !el.contains(o) && !o.closest('#card-pop'))
    .map((o) => o.getBoundingClientRect()).filter((b) => b.width > 0 && b.height > 0 && b.right > 0 && b.left < vw && b.bottom > 0 && b.top < vh);
  const overlap = (a, b) => Math.max(0, Math.min(a.r, b.right) - Math.max(a.x, b.left)) * Math.max(0, Math.min(a.b, b.bottom) - Math.max(a.y, b.top));
  let best = null;
  for (const x of xs) for (const y of ys) {
    const c = { x, y, r: x + w, b: y + h };
    // (an element that holds the others, a bay with its car in it, is counted once, as its own box: what is covered is the scene, whatever draws it)
    const cost = obstacles.reduce((sum, b) => sum + overlap(c, b), 0) + 8 * overlap(c, r) + 0.01 * Math.hypot(x - r.right, y - r.top);
    if (!best || cost < best.cost) best = { x, y, cost };
  }
  return best;
}
export function cardPopup({ engine, onChanged = () => {}, keepOpenOn = null }) {
  let frame = null, pop = null, ready = false, forId = null;
  function make() {
    pop = document.createElement('div');
    pop.id = 'card-pop';
    frame = document.createElement('iframe');
    frame.title = 'A card';
    frame.src = `/v2/graph.html?frame=card${engine() ? `&backend=${encodeURIComponent(engine())}` : ''}`;
    pop.append(frame);
    document.body.append(pop);
    window.addEventListener('message', (e) => {
      if (e.origin !== location.origin || e.source !== frame.contentWindow) return;
      if (e.data?.type === 'erb-card-ready') { ready = true; if (forId) frame.contentWindow.postMessage({ type: 'erb-card', id: forId }, location.origin); }
      if (e.data?.type === 'erb-card-close') hide();
      if (e.data?.type === 'erb-changed') onChanged();
    });
    document.addEventListener('pointerdown', (e) => { if (pop && !pop.hidden && !pop.contains(e.target) && !(keepOpenOn && e.target.closest?.(keepOpenOn))) hide(); }, true);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); });
  }
  function show(id, el) {
    if (!pop) make();
    forId = id;
    const w = Math.min(360, innerWidth - 16), h = Math.min(520, innerHeight - 16);
    pop.style.width = `${w}px`; pop.style.height = `${h}px`;
    const at = placeCard(el, w, h);
    pop.style.left = `${at.x}px`; pop.style.top = `${at.y}px`;
    pop.hidden = false;
    // Looking again first: a card that was last drawn a while ago is made from the town as it is now, not as it was.
    if (ready) { frame.contentWindow.postMessage({ type: 'erb-look', force: true }, location.origin); frame.contentWindow.postMessage({ type: 'erb-card', id }, location.origin); }
  }
  // The card on show looks again whenever anything of the town changed, so what it shows never lags what the rest of the page shows.
  const lookAgain = () => { if (frame && ready && pop && !pop.hidden) frame.contentWindow.postMessage({ type: 'erb-look', force: true }, location.origin); };
  function hide() { if (pop) pop.hidden = true; forId = null; }
  return { show, hide, lookAgain, isOpen: () => !!pop && !pop.hidden, shownFor: () => forId };
}
