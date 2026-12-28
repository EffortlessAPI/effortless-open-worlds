// Unknowns: whoever nothing is known about has no house: they wait in a list at the right side of the street and can be dragged onto a school or a house.
// Words kept here: plan.unknowns.
import { esc } from '../scene/svg.js';

let S;

// The list itself, a face and a name each under a heading, for any visualizer that lists what it does not draw (the Street's unknowns, what the
// Workflow carries): `items` are { id, label, image }; `onPress(button, event)` is what a press on one does. The words are the caller's (no heading: none drawn).
export function unknownsInto(box, items, { heading, headingTitle = '', itemTitle = () => '', onPress }) {
  box.hidden = !items.length;
  const face = (p, blank) => (p.image ? `<img src="${esc(p.image)}" alt="">` : `<span class="face">${blank}</span>`);
  box.innerHTML = (items.length ? (heading ? `<h3 title="${esc(headingTitle)}">${esc(heading)}</h3>` : '')
    + items.map((p) => `<button type="button" class="unknown" data-unknown="${esc(p.id)}" title="${esc(itemTitle(p))}">${face(p, '?')}<span>${esc(p.label)}</span></button>`).join('') : '');
  const aside = box.closest('.unknowns') ?? box;
  toolbarButton(aside);
  for (const b of box.querySelectorAll('[data-unknown]')) b.addEventListener('pointerdown', (e) => onPress(b, e));
}
// What a picture does not draw is a button at the picture's corner (owner, 2026-12-28: "The facts carried need to be in a toolbar button so that they
// never cover the story"): the list opens under it when asked, and stays open (somebody is dragged out of it, or onto another in it) until the button is pressed again or Escape. Said once
// here, for every visualizer that lists what it does not draw; the words are the list's own label.
function toolbarButton(aside) {
  let b = [...aside.children].find((c) => c.classList.contains('unknowns-toggle'));
  if (!b) {
    b = document.createElement('button');
    b.type = 'button'; b.className = 'unknowns-toggle';
    b.addEventListener('click', () => { aside.classList.toggle('open'); b.setAttribute('aria-expanded', String(aside.classList.contains('open'))); });
    aside.prepend(b);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && aside.classList.contains('open')) { aside.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); } });
  }
  b.textContent = `${aside.getAttribute('aria-label') ?? ''} ▾`;
  b.setAttribute('aria-expanded', String(aside.classList.contains('open')));
}
// Somebody in a list of what a picture does not draw, dragged out of it onto the picture (the Family Map's, the Family Tree's): a ghost of their face follows the
// pointer, `onto(event, id)` says what is under it (null for nothing), `show(target)` marks it as where they would land (null clears), `drop(id, target, event)` is
// what a drop on a target does (the picture's menu), `start()` runs when the drag begins, and a press that does not move is `press(id, button)` (their card).
export function dragOutOfList(b, e, { onto, show, drop, press, start = () => {} }) {
  if (e.button !== 0) return;
  e.preventDefault();
  const id = b.dataset.unknown, from = { x: e.clientX, y: e.clientY };
  const ghost = b.cloneNode(true); ghost.className = 'unknown ghost'; ghost.hidden = true; document.body.append(ghost);
  let moved = false;
  const lit = (ev) => { const target = onto(ev, id); show(target); return target; };
  const move = (ev) => {
    if (!moved && Math.hypot(ev.clientX - from.x, ev.clientY - from.y) > 5) { moved = true; ghost.hidden = false; start(); }
    if (moved) { ghost.style.left = `${ev.clientX - 16}px`; ghost.style.top = `${ev.clientY - 16}px`; lit(ev); }
  };
  const up = (ev) => {
    document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', up);
    ghost.remove();
    if (!moved || ev.type !== 'pointerup') { if (!moved) press(id, b); return; }
    const target = lit(ev);
    show(null);
    if (target) drop(id, target, ev);
  };
  document.addEventListener('pointermove', move); document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);
}
// Whoever nothing is known about has no house: they wait in a list at the right side of the street, a face and a name each, and a click opens
// their card to say something about them (then they move in).
function unknownsList() {
  unknownsInto(document.getElementById('unknowns'), S.plan.unknowns, {
    heading: S.words('street-unknowns-heading'), headingTitle: S.words('street-unknowns-title'),
    itemTitle: (p) => S.words('street-unknowns-item', { name: p.label }), onPress: fromList,
  });
}
// Somebody in the list is dragged out of it the way a person on the street is: onto a school or a building they attend it; onto a house they are asked what is
// true there (their home, a spouse who lives there); onto the empty lot they have a new home. Each is something known, so they move in. A press that does not
// move opens their card.
function fromList(b, e) {
  if (e.button !== 0) return;
  e.preventDefault();
  const id = b.dataset.unknown, start = { x: e.clientX, y: e.clientY };
  const ghost = b.cloneNode(true); ghost.className = 'unknown ghost'; ghost.hidden = true; document.body.append(ghost);
  let moved = false;
  const at = (ev) => { ghost.style.left = `${ev.clientX - 16}px`; ghost.style.top = `${ev.clientY - 16}px`; };
  const lit = (ev) => {
    const place = S.placeAt(ev), house = place ? null : S.houseAt(ev), lot = !place && S.lotAt(ev);
    for (const el of S.svg.querySelectorAll('.school, .building')) el.classList.toggle('drop', !!place && S.placeIdOf(el) === place);
    for (const el of S.svg.querySelectorAll('.house')) el.classList.toggle('drop', house !== null && Number(el.dataset.house) === house);
    for (const el of S.svg.querySelectorAll('.lot')) el.classList.toggle('drop', lot);
    return { place, house, lot };
  };
  const move = (ev) => { if (!moved && Math.hypot(ev.clientX - start.x, ev.clientY - start.y) > 5) { moved = true; ghost.hidden = false; } if (moved) { at(ev); lit(ev); } };
  const up = async (ev) => {
    document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', up);
    ghost.remove();
    if (!moved || ev.type !== 'pointerup') { if (!moved) S.showCard(id, b); return; }
    const onto = S.personAt(ev, id);
    if (onto) { for (const el of S.svg.querySelectorAll('.drop')) el.classList.remove('drop'); return S.linkMenu(id, onto, ev); }
    const { place, house, lot } = lit(ev);
    for (const el of S.svg.querySelectorAll('.drop')) el.classList.remove('drop');
    try { if (place) await S.moveStudent(id, null, place); else if (lot) await S.newHome(id); else if (house !== null) S.homeMenu(id, house, ev); } catch (err) { console.error(err); S.say(err.message); }
  };
  document.addEventListener('pointermove', move); document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);
}

export default {
  id: 'unknowns',
  roles: { requires: ['an individual with a face and nothing else (plan.unknowns)'], supports: ['dwelling', 'place'] },
  install(scene) { S = scene; },
  list: unknownsList,
};
