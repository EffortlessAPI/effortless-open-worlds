// The room a view's picture has, and the bar under it (owner, 2027-01-01, of the Fair drawn 565 px wide in a pane of 1,190: "the bar at the bottom of that visualizer
// (and all of them that have the docs like that underneath) need to be able to resize (and remember that size) so that it can fill the whole screen").
//
// What stands under a picture (what the world holds in words, widgets/notes.js; what the view can draw, view-terms.js; and whatever of the page says `data-under`)
// is a list docked at the foot of what can be seen of the page, with a bar on top of it. The bar is dragged up and down, and a press on it folds the list away to
// the bar alone and brings it back. The height is kept in this browser, one for every view. Until somebody has dragged it, the list has what the picture leaves.
//
// The picture (`main .scene > svg`) has the rest: as large as its shape allows between the page's head and the bar. It is sized here and nowhere else, from its
// viewBox, so a picture that is drawn to another shape is sized again. A page with no picture (the Manager's desk, the Pizzeria) scrolls behind the list as before.
//   fitRoom()              the picture sized now (a page that is about to read where its picture is)
//   shapeOfRoom(tallest)   for a picture that can take the shape of its room: { wide, tall } of it; `tallest` is the tallest shape it can take (height / width)
//   nameUnder({ title, about, fold, unfold })     the bar's words
//   window hears `erb-room` whenever the picture or its room changed size
import { visibleBox } from './card.js';

const KEEP = 'worlds.under', BAR = 22, LEAST_LIST = 48, LEAST_PICTURE = 160, STEP = 24;
const CSS = `main:has(> .scene) { display: flow-root; }
#under.follows { position: relative; }
#under[hidden] { display: none !important; }
#under { position: fixed; left: 0; right: 0; bottom: 0; z-index: 8; display: flex; flex-direction: column; overflow: hidden; background: #f4f6f9; color: #1c2a3a; }
#under-bar { flex: none; position: relative; display: flex; align-items: center; gap: 2px; height: ${BAR}px; padding: 0 12px 0 4px; box-sizing: border-box; border-top: 1px solid #c3cdd8; background: #e4e9f0; cursor: row-resize; touch-action: none; user-select: none; }
#under-bar:hover, #under-bar:focus-visible, #under.dragging #under-bar { background: #d3dae6; outline: none; }
#under-bar::after { content: ""; position: absolute; left: calc(50% - 18px); top: 8px; width: 36px; height: 4px; border-radius: 2px; background: #8a96a3; }
#under-title { flex: 1; min-width: 0; max-width: calc(50% - 40px); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font: 600 12px/20px Figtree, system-ui, sans-serif; letter-spacing: normal; color: inherit; }
/* (at the left: the explainer's own button stands over the page's bottom right corner) */
#under-fold { flex: none; display: grid; place-items: center; width: 30px; height: 20px; margin: 0; padding: 0; border: 0; border-radius: 6px; background: none; box-shadow: none; color: inherit; cursor: pointer; }
#under-fold svg { width: 12px; height: 8px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; } #under.folded #under-fold svg { transform: rotate(180deg); }
#under-list { flex: 1; min-height: 0; overflow: auto; overscroll-behavior: contain; }
html.in-frame body > header { padding-top: 0; padding-bottom: 0; }      /* (nothing in it in a stop's frame but what the page has to say: the picture starts at the top) */
html.in-frame body > header > #message:not(:empty) { padding: 4px 0; }
@media (prefers-color-scheme: dark) { #under { background: #0f1926; color: #e6edf5; } #under-bar { background: #22324a; border-color: #33465a; } #under-bar:hover, #under-bar:focus-visible, #under.dragging #under-bar { background: #2c405e; } }`;

const style = document.createElement('style');
style.textContent = CSS; document.head.append(style);
const under = document.createElement('div');
under.id = 'under';
under.innerHTML = `<div id="under-bar" role="separator" aria-orientation="horizontal" tabindex="0"><button type="button" id="under-fold" aria-controls="under-list"><svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5l5 5 5-5"/></svg></button><b id="under-title"></b></div><div id="under-list"></div>`;
document.body.append(under);
const bar = under.querySelector('#under-bar'), list = under.querySelector('#under-list'), foldButton = under.querySelector('#under-fold');
const main = document.querySelector('main'), svg = main.querySelector(':scope > .scene > svg'), scene = svg?.parentElement ?? null;
list.append(...main.querySelectorAll(':scope > [data-under], :scope > .world-notes'));

// What this browser keeps: the height the list was given (the bar with it; none until it is dragged), and whether it is folded away.
let kept = { height: null, folded: false };
try { kept = { ...kept, ...JSON.parse(localStorage.getItem(KEEP) || '{}') }; } catch { /* a private window: not kept */ }
const keep = () => { try { localStorage.setItem(KEEP, JSON.stringify(kept)); } catch { /* not kept */ } };

// The foot of what a person sees of this page, in its own measures (a stop's frame runs past the window's foot until the stop is scrolled); a frame that is not
// on the screen at all is measured as though it were.
const foot = () => { const y = visibleBox().y1; return y > LEAST_PICTURE ? Math.min(innerHeight, y) : innerHeight; };
const drawing = () => !!scene && scene.getBoundingClientRect().width > 0;
const shapeDrawn = () => { const b = svg.getAttribute('viewBox')?.split(/[\s,]+/).map(Number); return b?.length === 4 && b[2] > 0 && b[3] > 0 ? b[3] / b[2] : null; };
// How tall the list is, its bar with it: folded, its bar; as tall as it was given; or what `content` leaves of the room. The page keeps some of the room, whatever was given.
const nothing = () => ![...list.children].some((c) => !c.hidden);      // (a view with no notes and no terms of its own, the Handbook: no list and no bar)
function tall(room, content) {
  if (nothing()) return 0;
  if (kept.folded) return BAR;
  const most = Math.max(BAR, room - LEAST_PICTURE), want = Math.floor(Math.min(most, kept.height ?? (content ? room - content : BAR)));
  return want < BAR + LEAST_LIST ? BAR : want;                 // (a list of a line or less is its bar)
}
// The room between the page's head and its foot, less what stands between the picture and the bar (the family tree's line on whoever is picked).
const headOf = (el) => el.getBoundingClientRect().top + scrollY;
// A page of its own has its heading and its words over the picture, and in a low window they would leave it next to nothing: there it has three quarters of the
// window at least, the list follows it instead of standing over its foot, and the page scrolls.
const framed = document.documentElement.classList.contains('in-frame');
const roomLeft = () => foot() - headOf(scene) - Math.max(0, main.getBoundingClientRect().bottom - scene.getBoundingClientRect().bottom);
const isLow = (room) => !framed && room < foot() * 0.75;

let said = '', height = BAR;
export function fitRoom() {
  const zoom = Number(getComputedStyle(document.body).zoom) || 1, end = foot();
  let at = '', low = false;
  if (drawing()) {
    const shape = shapeDrawn(), tallest = Number(svg.dataset.tallest) || shape, wide = scene.clientWidth, left = roomLeft();
    low = isLow(left);
    const room = low ? end * 0.75 : left;
    height = tall(room, shape ? wide * tallest : 0);
    if (shape) {
      // (said as the window's height less what is taken of it, so a window that changes its size has the picture at its new size at once)
      const taken = innerHeight - (room - height);
      svg.style.width = `min(100%, calc(max(${LEAST_PICTURE}px, 100vh - ${taken.toFixed(2)}px) * ${(1 / shape).toFixed(6)}))`;
      svg.style.height = 'auto'; svg.style.marginInline = 'auto';
      at = `${taken.toFixed(1)} ${shape} ${wide}`;
    }
  } else {
    const box = main.getBoundingClientRect();
    height = tall(end - headOf(main), box.height > 40 ? box.height + 12 : 0);
  }
  under.hidden = !height;
  under.style.zoom = String(1 / zoom);                         // (a page that is drawn larger, as the Manager's desk in a stop, has its list at the size of every other)
  const whole = low && !kept.folded && kept.height === null, folded = height <= BAR && !whole;      // (following the picture, nobody having sized it, the list is as long as it is)
  under.classList.toggle('follows', low);
  under.style.height = whole ? 'auto' : `${height}px`; under.style.bottom = low ? 'auto' : `${innerHeight - end}px`;
  document.body.style.paddingBottom = low ? '' : `${(height + innerHeight - end) / zoom}px`;
  under.classList.toggle('folded', folded); list.inert = folded;
  foldButton.setAttribute('aria-expanded', String(!folded));
  bar.setAttribute('aria-valuenow', String(height)); bar.setAttribute('aria-valuemin', String(BAR)); bar.setAttribute('aria-valuemax', String(Math.round(end)));
  label();
  at += ` ${height} ${end}`;
  if (at !== said) { said = at; window.dispatchEvent(new CustomEvent('erb-room')); }
}
// Measured from the frame and the bar, never from a line of words that stands over the picture for a while: what a page says never moves what it draws.
export function shapeOfRoom(tallest) {
  svg.dataset.tallest = String(tallest);
  const wide = scene.clientWidth, room = foot();
  return { wide, tall: room - tall(room, wide * tallest) };
}
let names = null;
function label() {
  if (!names) return;
  const word = under.classList.contains('folded') ? names.unfold : names.fold;
  under.querySelector('#under-title').textContent = names.title;
  bar.title = names.about; bar.setAttribute('aria-label', names.about);
  foldButton.title = word; foldButton.setAttribute('aria-label', word);
}
export function nameUnder(words) { names = words; fitRoom(); }

// Folded away and brought back. A list that had no room of its own yet (the picture took all there was) is given a third of the page.
function fold() {
  if (!under.classList.contains('folded')) kept.folded = true;
  else {
    kept.folded = false; fitRoom();
    if (under.classList.contains('folded')) kept.height = Math.round(foot() / 3);
  }
  fitRoom(); keep();
}
function give(px) { kept.folded = px < BAR + LEAST_LIST; if (!kept.folded) kept.height = Math.round(px); fitRoom(); }
let held = null;
bar.addEventListener('pointerdown', (e) => {
  if (e.button !== 0 || e.target.closest('button')) return;
  e.preventDefault();
  try { bar.setPointerCapture(e.pointerId); } catch { /* capture is optional */ }
  held = { y: e.clientY, height: under.offsetHeight, moved: false };
});
bar.addEventListener('pointermove', (e) => {
  if (!held) return;
  if (!held.moved && Math.abs(e.clientY - held.y) < 4) return;
  held.moved = true; under.classList.add('dragging');
  give(held.height + held.y - e.clientY);
});
bar.addEventListener('pointerup', () => { if (!held) return; const { moved } = held; held = null; under.classList.remove('dragging'); if (moved) { kept.height = kept.folded ? kept.height : height; keep(); } else fold(); });
bar.addEventListener('pointercancel', () => { held = null; under.classList.remove('dragging'); keep(); });
bar.addEventListener('keydown', (e) => {
  if (e.target !== bar) return;
  if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); give(e.key === 'ArrowUp' ? Math.max(height, BAR + LEAST_LIST - STEP) + STEP : height - STEP); keep(); }
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fold(); }
});
foldButton.addEventListener('click', fold);

// Sized again whenever what it is measured from changes: this window and those it is framed in (a stop's page scrolls its header off), the page's head, its
// width, what it holds, and the shape the picture is drawn to.
let waiting = 0;
const soon = () => { waiting ||= setTimeout(() => { waiting = 0; fitRoom(); }, 0); };
const gone = new AbortController(), sizes = new ResizeObserver(soon);
for (const el of [document.documentElement, main, scene, ...document.querySelectorAll('body > header, body > p')]) if (el) sizes.observe(el);
new MutationObserver(soon).observe(list, { childList: true });
if (svg) new MutationObserver(() => fitRoom()).observe(svg, { attributes: true, attributeFilter: ['viewBox'] });
for (let w = window; ;) {
  let parent = null;
  try { parent = w.frameElement ? w.parent : null; } catch { break; }                 // (a page of another site around this one cannot be asked, as in visibleBox)
  w.addEventListener('resize', soon, { signal: gone.signal });
  if (!parent || parent === w) break;
  parent.addEventListener('scroll', soon, { passive: true, signal: gone.signal });
  const around = new parent.ResizeObserver(soon);
  around.observe(parent.document.body); gone.signal.addEventListener('abort', () => around.disconnect());
  w = parent;
}
addEventListener('pagehide', (e) => { if (!e.persisted) gone.abort(); });
fitRoom();
