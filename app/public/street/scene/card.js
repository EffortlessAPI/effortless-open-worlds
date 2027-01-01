// One individual's card, beside the thing it is of: the world page in a frame (/graph.html?frame=card), kept loaded and asked for the next by a message.
// It goes with its Close, Escape or a press anywhere else (but on `keepOpenOn`, what opens it), and a change made in it is the page's to look at (onChanged).
// Shared by every visualizer that opens a card (the Street, the Workflow): one card, never a copy of it.
//   const card = cardPopup({ engine: () => '<engine id or blank>', onChanged: () => {...}, keepOpenOn: '.pencil' });
//   card.show(id, element)   card.hide()   card.lookAgain()   (the card on show draws again from the world as it is now)
// Its looks are `#card-pop` (card.css beside this file).
// Where a card goes: the place that covers least of the scene (Small Worlds films, 2026-12-21: Rosa's card opened to her right and covered Bay 1 and Bay 2, the
// very things it says something about). The candidates are beside the thing it belongs to, and the window's margins; each is scored by the area of what it would
// cover: the scene's things (`[data-thing]`, `.person`, `.unknowns`, `.board` ...), the thing itself weighing most; a place near the thing breaks a tie.
// Exported for the test that holds it.
// A card is dragged by its grip (the bar over it) anywhere inside the visible frame and stays where it is put until it is closed (2026-12-22, Platform film: a card
// stood where a story did not want it): `card.moveTo(x, y)` (also `window.card.moveTo`) puts it there for a film, and `card.show(id, el, { at: 'left' | 'right' | { x, y } })`
// opens it at a side of the frame or at a point. A card is whole inside the frame after any of them. A new card opens at its auto place again.
// The part of this frame a person can see (2026-12-21, film 10's second cut: at the film's size the Garage's frame is 891 px tall and the stop page shows 845 of
// them, so a card placed inside the frame's own window ended 38 px below the page): the frame's window clipped by every window around it, in this frame's coordinates.
export function visibleBox(win = window) {
  let box = { x0: 0, y0: 0, x1: win.innerWidth, y1: win.innerHeight }, ox = 0, oy = 0, w = win;
  for (;;) {
    let fe = null, parent = null;
    try { fe = w.frameElement; parent = w.parent; } catch { break; }
    if (!fe || !parent || parent === w) break;
    const fr = fe.getBoundingClientRect();
    ox += fr.left; oy += fr.top;
    box = { x0: Math.max(box.x0, -ox), y0: Math.max(box.y0, -oy), x1: Math.min(box.x1, parent.innerWidth - ox), y1: Math.min(box.y1, parent.innerHeight - oy) };
    w = parent;
  }
  return box;
}
// A card is always whole inside that box: `h` is cut to fit (the card scrolls inside itself) and the answer says the height it was given.
export function placeCard(el, w, h, { vw = innerWidth, vh = innerHeight, box = { x0: 0, y0: 0, x1: vw, y1: vh } } = {}) {
  const r = el.getBoundingClientRect(), m = 8;
  w = Math.min(w, box.x1 - box.x0 - 2 * m); h = Math.min(h, box.y1 - box.y0 - 2 * m);
  const clampX = (x) => Math.max(box.x0 + m, Math.min(box.x1 - w - m, x)), clampY = (y) => Math.max(box.y0 + m, Math.min(box.y1 - h - m, y));
  const xs = [r.right + 10, r.left - 10 - w, box.x0 + m, box.x1 - w - m, (box.x0 + box.x1 - w) / 2].map(clampX);
  const ys = [r.top - 20, r.bottom - h + 20, box.y0 + m, box.y1 - h - m, (box.y0 + box.y1 - h) / 2].map(clampY);
  const obstacles = [...document.querySelectorAll('[data-thing], .person, .unknowns, [data-person], .board, .world-bar, #world-bar')]
    .filter((o) => o !== el && !o.contains(el) && !el.contains(o) && !o.closest('#card-pop'))
    .map((o) => o.getBoundingClientRect()).filter((b) => b.width > 0 && b.height > 0 && b.right > box.x0 && b.left < box.x1 && b.bottom > box.y0 && b.top < box.y1);
  const overlap = (a, b) => Math.max(0, Math.min(a.r, b.right) - Math.max(a.x, b.left)) * Math.max(0, Math.min(a.b, b.bottom) - Math.max(a.y, b.top));
  let best = null;
  for (const x of xs) for (const y of ys) {
    const c = { x, y, r: x + w, b: y + h };
    // (an element that holds the others, a bay with its car in it, is counted once, as its own box: what is covered is the scene, whatever draws it)
    const cost = obstacles.reduce((sum, b) => sum + overlap(c, b), 0) + 8 * overlap(c, r) + 0.01 * Math.hypot(x - r.right, y - r.top);
    if (!best || cost < best.cost) best = { x, y, cost, w, h };
  }
  return best;
}
// Where a card goes by a story's choice: a side of the visible frame, or a point; always whole inside it. (Exported for the test.)
export function keepInside(x, y, w, h, box, m = 8) {
  return { x: Math.max(box.x0 + m, Math.min(box.x1 - w - m, x)), y: Math.max(box.y0 + m, Math.min(box.y1 - h - m, y)) };
}
export const GRIP = 22;
export function cardPopup({ engine, onChanged = () => {}, keepOpenOn = null }) {
  let frame = null, pop = null, ready = false, forId = null, moved = false;
  function put(x, y) {
    const box = visibleBox(), w = pop.offsetWidth, h = pop.offsetHeight, at = keepInside(x, y, w, h, box);
    pop.style.left = `${at.x}px`; pop.style.top = `${at.y}px`;
  }
  // The card is whole (owner, 2026-12-22: "a card is always whole on screen"): it is as tall as what it shows (title to last row), up to the room the visible
  // frame has; where even that is not enough, its page is scaled down to the room, so the title and every row stay in view and nothing is scrolled out of sight.
  let fitting = null, seen = { whole: 0, tall: Infinity };      // (the scales this card was seen whole at and too tall at, while it is shown: fit)
  function fit() {
    if (!pop || pop.hidden || !frame) return;
    let d = null, dlg = null;
    try { d = frame.contentDocument; dlg = d?.getElementById('person-pop'); } catch { return; }
    if (!dlg || !dlg.open) return;
    const box = visibleBox(), room = box.y1 - box.y0 - 16;
    const scale = Number(frame.dataset.scale || 1);
    // (the card's own height, from its title to its last row: never the dialog's `scrollHeight`, which is at least the dialog's own height, and the dialog fills
    // the frame, which is 1/scale as tall once it is scaled: measured that way a card took itself a little smaller on every tick, down to half size, though it fitted)
    const top = dlg.getBoundingClientRect().top - dlg.scrollTop;
    const content = Math.ceil(Math.max(0, ...[...dlg.children].filter((e) => e.getBoundingClientRect().height > 0).map((e) => e.getBoundingClientRect().bottom - top)));
    const wantRaw = content + 2 + GRIP + 2;                          // (the card at full size: whole, from its title to its last row)
    let s2 = wantRaw > room ? Math.max(0.5, (room - GRIP - 2) / (content + 2)) : 1;
    // (a scaled card is laid out 1/scale as wide, so its rows wrap less than at full size: measured at one scale it asks for a bigger one, at which it wraps more
    // and asks for the smaller one again, every few ticks: the Max film at 3:00, a turn's card flipping between 0.79 and 0.86 with every row wrapping anew, owner
    // 2026-12-23: "glitching". So the card remembers, while it is shown, the largest scale it was seen whole at and the smallest it was seen too tall at, never
    // tries a scale it was too tall at, never settles under one it was whole at, and once the two are within a step it stays at the one it was whole at.)
    // (what it shows changed, a row more or fewer, when it is too tall at a scale it was whole at, or whole at one it was too tall at: it is measured afresh)
    const whole = content * scale + GRIP + 2 <= room;
    if (whole ? scale >= seen.tall : scale <= seen.whole) seen = { whole: 0, tall: Infinity };
    if (whole) seen.whole = Math.max(seen.whole, scale); else seen.tall = Math.min(seen.tall, scale);
    if (s2 >= seen.tall) s2 = seen.whole > 0 ? (seen.whole + seen.tall) / 2 : Math.max(0.5, seen.tall - 0.05);
    if (s2 < seen.whole) s2 = seen.whole;
    if (seen.tall - seen.whole < 0.015) s2 = seen.whole;
    if (Math.abs(s2 - scale) < 0.004) s2 = scale;
    const h = Math.min(room, s2 < 1 ? room : wantRaw);
    if (s2 !== scale) {
      frame.dataset.scale = String(s2);
      frame.style.cssText = s2 < 1 ? `width:${100 / s2}%;height:${100 / s2}%;flex:none;transform:scale(${s2});transform-origin:0 0;` : '';
    }
    // (it grows at once to show everything; it shrinks only when it is well too tall, so a card does not jitter under a pointer or a drag)
    if (h > pop.offsetHeight + 1 || pop.offsetHeight - h > 24) {
      pop.style.height = `${h}px`;
      const r = pop.getBoundingClientRect(), at = keepInside(r.left, r.top, r.width, h, box);
      pop.style.left = `${at.x}px`; pop.style.top = `${at.y}px`;
    }
  }
  function moveTo(x, y) { if (!pop || pop.hidden) return false; moved = true; put(x, y); return true; }
  function grip() {
    const g = document.createElement('div');
    g.className = 'card-grip'; g.title = 'Drag the card'; g.innerHTML = '<span></span>';
    let from = null;
    g.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      const r = pop.getBoundingClientRect(); from = { dx: e.clientX - r.left, dy: e.clientY - r.top };
      g.setPointerCapture(e.pointerId); e.preventDefault(); e.stopPropagation();
    });
    g.addEventListener('pointermove', (e) => { if (from) { moved = true; put(e.clientX - from.dx, e.clientY - from.dy); } });
    const end = () => { from = null; };
    g.addEventListener('pointerup', end); g.addEventListener('pointercancel', end);
    return g;
  }
  function make() {
    pop = document.createElement('div');
    pop.id = 'card-pop';
    pop.append(grip());
    frame = document.createElement('iframe');
    frame.title = 'A card';
    frame.src = `/graph.html?frame=card${engine() ? `&backend=${encodeURIComponent(engine())}` : ''}`;
    pop.append(frame);
    document.body.append(pop);
    window.addEventListener('message', (e) => {
      if (e.origin !== location.origin || e.source !== frame.contentWindow) return;
      if (e.data?.type === 'erb-card-ready') { ready = true; if (forId) frame.contentWindow.postMessage({ type: 'erb-card', id: forId }, location.origin); }
      if (e.data?.type === 'erb-card-close') hide();
      if (e.data?.type === 'erb-changed') onChanged();
    });
    document.addEventListener('pointerdown', (e) => { if (pop && !pop.hidden && !pop.contains(e.target) && !(keepOpenOn && e.target.closest?.(keepOpenOn)) && !e.target.closest?.('.dag-modal, .dag-hovercard-shell, #terms-pick')) hide(); }, true);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); });
  }
  function show(id, el, { at: where = null } = {}) {
    if (!pop) make();
    const stays = moved && !pop.hidden && forId === id && !where;      // (the same card asked for again while it stands where it was put)
    if (frame && forId !== id) { frame.dataset.scale = '1'; frame.style.cssText = ''; seen = { whole: 0, tall: Infinity }; }      // (another card is measured afresh: a scale is one card's)
    forId = id;
    const box = visibleBox();
    // (400 wide: a row of a card is one line where it can be, a kind of fact in one column and its values beside it, owner 2026-12-23: a turn's card was "way too big")
    const auto = placeCard(el, 400, 520 + GRIP, { box });
    pop.style.width = `${auto.w}px`; pop.style.height = `${auto.h}px`;
    if (!stays) {
      moved = !!where;
      let x = auto.x, y = auto.y;
      if (where === 'left') { x = box.x0; y = el.getBoundingClientRect().top - 20; }
      else if (where === 'right') { x = box.x1; y = el.getBoundingClientRect().top - 20; }
      else if (where && typeof where === 'object') { x = where.x; y = where.y; }
      const k = keepInside(x, y, auto.w, auto.h, box);
      pop.style.left = `${k.x}px`; pop.style.top = `${k.y}px`;
    }
    pop.hidden = false;
    if (!fitting) fitting = setInterval(fit, 120);
    // Looking again first: a card that was last drawn a while ago is made from the world as it is now, not as it was.
    if (ready) { frame.contentWindow.postMessage({ type: 'erb-look', force: true }, location.origin); frame.contentWindow.postMessage({ type: 'erb-card', id }, location.origin); }
  }
  // The card on show looks again whenever anything of the world changed, so what it shows never lags what the rest of the page shows.
  const lookAgain = () => { if (frame && ready && pop && !pop.hidden) frame.contentWindow.postMessage({ type: 'erb-look', force: true }, location.origin); };
  function hide() { if (pop) pop.hidden = true; forId = null; if (fitting) { clearInterval(fitting); fitting = null; } }
  const api = { show, hide, lookAgain, moveTo, isOpen: () => !!pop && !pop.hidden, shownFor: () => forId };
  window.card = api;
  return api;
}
