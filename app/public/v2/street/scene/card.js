// One individual's card, beside the thing it is of: the town page in a frame (/v2/graph.html?frame=card), kept loaded and asked for the next by a message.
// It goes with its Close, Escape or a press anywhere else (but on `keepOpenOn`, what opens it), and a change made in it is the page's to look at (onChanged).
// Shared by every visualizer that opens a card (the Street, the Workflow): one card, never a copy of it.
//   const card = cardPopup({ engine: () => '<engine id or blank>', onChanged: () => {...}, keepOpenOn: '.pencil' });
//   card.show(id, element)   card.hide()   card.lookAgain()   (the card on show draws again from the town as it is now)
// Its looks are `#card-pop` (card.css beside this file).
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
    const r = el.getBoundingClientRect(), w = Math.min(360, innerWidth - 16), h = Math.min(520, innerHeight - 16);
    pop.style.width = `${w}px`; pop.style.height = `${h}px`;
    pop.style.left = `${Math.max(8, r.right + 10 + w <= innerWidth ? r.right + 10 : Math.min(innerWidth - w - 8, r.left - 10 - w))}px`;
    pop.style.top = `${Math.max(8, Math.min(innerHeight - h - 8, r.top - 20))}px`;
    pop.hidden = false;
    // Looking again first: a card that was last drawn a while ago is made from the town as it is now, not as it was.
    if (ready) { frame.contentWindow.postMessage({ type: 'erb-look', force: true }, location.origin); frame.contentWindow.postMessage({ type: 'erb-card', id }, location.origin); }
  }
  // The card on show looks again whenever anything of the town changed, so what it shows never lags what the rest of the page shows.
  const lookAgain = () => { if (frame && ready && pop && !pop.hidden) frame.contentWindow.postMessage({ type: 'erb-look', force: true }, location.origin); };
  function hide() { if (pop) pop.hidden = true; forId = null; }
  return { show, hide, lookAgain, isOpen: () => !!pop && !pop.hidden, shownFor: () => forId };
}
