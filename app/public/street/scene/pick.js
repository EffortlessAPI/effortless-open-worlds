// Picking, the same in every visualizer and in the world's graph beside it (owner, 2026-12-20: "I clicked on sam, so it popped up his profile, but then
// as soon as I moved my mouse away he was no longer selected. By contrast, when I click on sam in the world graph - everything highlights sam, his
// relationships, and facts/conclusions/defined values as well. ... This should be true throughout all of the visualizers").
//
// A click picks a thing and it STAYS picked: it wears .picked, its links stay drawn (the visualizer's own `changed` draws what the pointer is on, else
// the one picked), and the graph beside the stop picks the same one (erb-select to the page around this one, which hands it on), so its facts, its
// conclusions and what it is defined as light up there. What the graph picks is picked here (erb-select from the page around, only from it: a card's
// own frame inside this page says erb-select too, of the one it shows, and is not heard). A click on it again, on nothing, or Escape lets it go. The
// card is opened by the thing's edit pencil (pencil.js), never by the click: `pencils` gives every thing that has none the one every visualizer draws.
import { pencil } from './pencil.js';

// The thing the pointer is on is shown on the graph beside the stop too, as though it were picked there, for as long as the pointer stays on it (owner,
// 2026-12-22: hovering a person "should also select them on the graph ... in every picture"): erb-hover to the page around this one, which hands it on;
// the pointer leaving says erb-hover with no id, and the graph goes back to the one picked. A hover picks nothing: only a click does.
// root: where the things are; selector and idOf: what a thing is and its id (default: [data-thing], its dataset.thing); label: a thing's name, said with
// the pick; changed(shown, picked): draw again (shown is what the pointer is on, else the one picked).
export function picking({ root = document, selector = '[data-thing]', idOf = (el) => el.dataset.thing, label = (id) => id, changed = () => {} } = {}) {
  let picked = null, hovered = null;
  // (whether the one picked was picked by the page around this one: the graph beside the stop, or the stop's address)
  let fromAround = false;
  const draw = () => changed(hovered ?? picked, picked);
  const mark = () => { for (const el of root.querySelectorAll(selector)) el.classList.toggle('picked', idOf(el) === picked); };
  const tell = () => { if (window.parent !== window) window.parent.postMessage({ type: 'erb-select', id: picked, label: picked ? label(picked) : null }, location.origin); };
  let toldHover = null;
  const tellHover = () => {
    if (window.parent === window || hovered === toldHover) return;
    toldHover = hovered;
    window.parent.postMessage({ type: 'erb-hover', id: hovered, label: hovered ? label(hovered) : null }, location.origin);
  };
  window.addEventListener('message', (e) => {
    if (e.origin !== location.origin || window.parent === window || e.source !== window.parent || e.data?.type !== 'erb-select') return;
    picked = e.data.id ? String(e.data.id) : null; fromAround = picked != null;
    mark(); draw();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && picked) { picked = null; mark(); draw(); tell(); } });
  // (the thing the stop's address names, ?thing=: a view that comes up asks, and the stop answers with erb-select, as when the graph picks it)
  if (window.parent !== window) window.parent.postMessage({ type: 'erb-select?' }, location.origin);
  // A thing drawn again under a still pointer is a new element, which never hears that the pointer leaves it (the old one is gone and the new one was
  // never entered): so after a drawing (sync) the thing pointed at stays pointed at only while the pointer is on it, and the first move off it lets it go.
  let redrawn = false;
  const under = (x, y) => { const el = document.elementFromPoint(x, y)?.closest?.(selector); return el && root.contains(el) ? idOf(el) : null; };
  document.addEventListener('pointermove', (e) => {
    if (!redrawn || hovered == null) return;
    if (under(e.clientX, e.clientY) !== hovered) { redrawn = false; hovered = null; draw(); tellHover(); }
  }, { capture: true, passive: true });
  return {
    // a click on a thing: picked, or let go when it was the one picked; pick(null) lets go
    pick(id) { picked = id != null && String(id) !== picked ? String(id) : null; fromAround = false; mark(); draw(); tell(); },
    // the pointer is on a thing (null: on none)
    point(id) { hovered = id ?? null; redrawn = false; draw(); tellHover(); },
    // after the things are drawn again: one picked HERE that is drawn no more is let go (has(id) says whether it is still drawn), the one pointed at until
    // the pointer moves off it; the rest wear .picked again. One the page around picked is kept whether or not this view draws it: the graph beside a
    // fair picks a height board, a turn, a class, none of which the fair draws, and until 2026-12-31 the fair's next drawing let it go and told the
    // graph, which let go too, a second or two after the click. The graph is the one that says when such a pick ends.
    sync(has = null) {
      if (picked && !fromAround && has && !has(picked)) { picked = null; tell(); }
      if (hovered && has && !has(hovered)) hovered = null;
      redrawn = hovered != null;
      mark(); draw(); tellHover();
    },
    picked: () => picked,
    hovered: () => hovered,
  };
}

// An edit pencil on every thing under root that has none (a thing drawn again gets it again): inside the thing, at the top right of what it draws, so it
// moves with it and shows while the thing is pointed at or picked (pencil.js). open(id, el) opens its card. A thing that is HTML gets the pencil in an
// svg of its own, on its top right corner. into(thing) names the part of a thing that moves as one (a train's engine: its cars move apart).
export function pencils(root, { selector = '[data-thing]', idOf = (el) => el.dataset.thing, label = (id) => id, open, into = (el) => el }) {
  for (const thing of root.querySelectorAll(selector)) {
    const el = into(thing) ?? thing, id = idOf(thing);
    if (thing.querySelector('.pencil, .pencil-host')) continue;
    if (el instanceof SVGGraphicsElement) {
      let box;
      try { box = el.getBBox(); } catch { continue; }          // (not drawn yet)
      if (!box.width && !box.height) continue;
      pencil(el, { x: box.x + box.width - 8, y: box.y + 8, label: label(id), open: (g) => open(id, g) });
    } else {
      const host = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      host.setAttribute('class', 'pencil-host'); host.setAttribute('width', '24'); host.setAttribute('height', '24'); host.setAttribute('viewBox', '-12 -12 24 24');
      el.appendChild(host);
      pencil(host, { x: 0, y: 0, label: label(id), open: () => open(id, thing) });
    }
  }
}

const css = document.createElement('style');
css.textContent = `:where(.picked) { filter: drop-shadow(0 0 3px rgba(37, 99, 235, .95)) drop-shadow(0 0 7px rgba(37, 99, 235, .6)); }
.pencil-host { position: absolute; right: -9px; top: -9px; overflow: visible; z-index: 2; }
:hover > .pencil-host .scene-pencil, .picked > .pencil-host .scene-pencil { opacity: 1; }`;
document.head.appendChild(css);
