// The Pizzeria (see index.html): every pizza of a world seen from above, drawn from the world's own answer (GET /api/world). What it draws is plan.js's, from
// the terms the catalog binds to its widgets (GET /api/visualizers/Pizzeria); this file draws the plan and lets a person change the world on the picture.
// Nothing is stored here and nothing about the facts is decided here: a badge is on a pizza because the world says the pizza is of that class, a topping
// is in a tub because the world says it is of that class, a clash is red because the world found it. A change to the world (any page, the graph beside a
// stop) is picked up within a couple of seconds.
//
// What it writes, each through POST /api/world/edit, the pages' own way, one fact a gesture:
//   a topping dragged onto a pizza (or picked from its + list)      <pizza> has topping <topping>           (onto the ice cream: the same fact, and the world objects)
//   the cross on a stated topping                                    that fact taken back
//   a base, a country dragged onto a pizza (or picked)               <pizza> has base <base>, <pizza> comes from <country>
//   a spiciness level dragged onto a topping (or the other way)      <topping> has spiciness <level>
//   a topping dragged onto another tub                               <topping> is a <class>                  (two classes that share no member: the world objects)
//   the crust closed, or opened again                                the closure: these are all its toppings (the one fact the vegetarian class waits for)
//   a pizza put in the oven (dragged, or its button), or taken out   <pizza> went into the oven at <the world's now>
//   a new pizza, a new topping in a tub                              somebody new by that name, stated to be of that class
//
// Shared with the Street, never copied: the drawing helpers (../street/scene/svg.js), one individual's card (../street/scene/card.js), the world's bar and
// the three counts (worldbar.js, factsbar.js), picking and the edit pencils (pick.js), the links of what is picked (../street/widgets/links.js), the list
// of what is not drawn (../street/widgets/unknowns.js), the notes under the picture (notes.js), the world's clock and its counts (clock.js, countdown.js),
// the words of a time (/time-words.js) and the explainer every page of the world opens.
import { mk, esc } from '../street/scene/svg.js';
import { cardPopup } from '../street/scene/card.js';
import { worldBar } from '../street/scene/worldbar.js';
import { factsBar, lightFacts, loadTools } from '../street/scene/factsbar.js';
import { notesInto } from '../street/widgets/notes.js';
import Links from '../street/widgets/links.js';
import { picking, pencils } from '../street/scene/pick.js';
import { unknownsInto } from '../street/widgets/unknowns.js';
import { worldNowOf, steadyReadAt } from '../street/scene/clock.js';
import { passed, clockText, countAt } from '../street/scene/countdown.js';
import { clockTime } from '../time-words.js';
import { pizzeriaPlan, scatter, seedOf, seeded } from './plan.js';

const $ = (id) => document.getElementById(id);
const engine = () => new URLSearchParams(location.search).get('backend') || '';
const headers = () => (engine() ? { 'X-ERB-Backend': engine() } : {});
const say = (text) => { $('message').textContent = text || ''; };
const api = async (method, url, body) => {
  const res = await fetch(url, { method, headers: { 'content-type': 'application/json', ...headers() }, body: body ? JSON.stringify(body) : undefined });
  const answer = await res.json();
  if (!res.ok) throw new Error(answer.error || `${url} answered ${res.status}`);
  return answer;
};

// Which terms the Pizzeria draws are the catalog's: its widgets and the role each term plays in them, asked before anything is drawn. A catalog that does
// not answer is an error, never a pizzeria with words of its own.
const BINDINGS = (await api('GET', '/api/visualizers/Pizzeria')).widgets;
const Tools = await loadTools();

// ------------------------------------------------------------------------------------------------ what the world says, and the plan
let view = null, plan = null, seen = '', readAt = Date.now(), before = null;
const words = (key, values) => {
  const t = view?.texts?.[key];
  if (t == null) throw new Error(`The world has no page text ${key}`);
  return values ? t.replace(/\{(\w+)\}/g, (_, k) => values[k]) : t;
};
const labelOf = (id) => view.individuals.find((i) => i.id === id)?.label ?? view.classes?.find((c) => c.id === id)?.label ?? id;
const classLabel = (id) => view.classes?.find((c) => c.id === id)?.label ?? view.definitions?.find((d) => d.ClassDefinitionId === id)?.Label ?? id;
const propertyWords = (id) => view.properties?.find((p) => p.PropertyId === id)?.Label ?? id;
const typeProperty = () => view.properties.find((p) => p.PropertyKind === 'type').PropertyId;
const imageOf = (id) => view.individuals.find((i) => i.id === id)?.image ?? null;
const T = () => plan.terms;
// A fact in the world's own words, as a drop hint and a button's title say it before it is stated.
const factWords = (subject, property, object) => (property === typeProperty()
  ? `${labelOf(subject)} ${Tools.isWording(propertyWords(property), classLabel(object))} ${classLabel(object)}`
  : `${labelOf(subject)} ${propertyWords(property)} ${labelOf(object)}`);
const holdsStated = (subject, property, object) => (property === typeProperty()
  ? view.isA.some((m) => m.individual === subject && m.class === object && m.stated)
  : view.links.some((l) => l.subject === subject && l.property === property && l.object === object && l.stated));
// The explainer's mark on what the world worked out: the cell of the world's tables that says it (plan.js cellOf).
const why = (at) => (at ? ` data-er-dag="${esc(at.table)}.${esc(at.field)}" data-er-row="${esc(at.key)}"` : '');
const face = (image, label) => (image ? `<img src="${esc(image)}" alt="" draggable="false">` : `<span class="face">${esc(String(label).slice(0, 1))}</span>`);
const money = (n) => words('pizzeria-price', { price: Number(n).toFixed(2) });
const worldNow = () => worldNowOf(view?.clock, readAt);

// ------------------------------------------------------------------------------------------------ a pizza, from above
const MARKS = { cheesy: '🧀', meaty: '🍖', spicy: '🌶️', interesting: '✨', italian: '🇮🇹' };
// The crust is the closure: drawn whole when the world says these are all the pizza's toppings, in pieces with gaps when nobody has said so.
function pie(p) {
  const base = p.base, deep = base === 'deep', R = deep ? 100 : 97, crust = deep ? 19 : base === 'thin' ? 9 : 13, inner = R - crust;
  const rnd = seeded(seedOf(p.id));
  const on = p.toppings.map((t) => plan.toppings.find((x) => x.id === t.id)).filter(Boolean);
  const spreads = [...on.filter((t) => t.spread && t.sauce), ...on.filter((t) => t.spread && !t.sauce)], pieces = on.filter((t) => !t.spread);      // (a sauce lies under what melts on it)
  const fresh = (id) => (before && before.has(p.id) && !before.get(p.id).has(id) ? ' fresh' : '');
  let s = `<svg class="pie${p.closed ? ' closed' : ''}${base ? '' : ' baseless'}" viewBox="-120 -120 240 240" role="img" aria-label="${esc(p.label)}">`;
  s += '<circle class="board" r="116"/><circle class="board-ring" r="108"/>';
  if (deep) s += '<circle class="pan" r="108"/><circle class="pan-in" r="103"/>';
  if (base) {
    // (the crust: a ring in pieces. Closed, the pieces meet and it is whole; open, there are gaps the board shows through: a topping could still come in)
    const mid = R - crust / 2, circ = 2 * Math.PI * mid, n = 7, dash = circ / n, dashes = p.closed ? `${dash.toFixed(2)} 0` : `${(dash * 0.7).toFixed(2)} ${(dash * 0.3).toFixed(2)}`, turn = Math.round(rnd() * 40);
    s += `<circle class="dough" r="${p.closed ? R - 1 : inner + 1.5}"/>`;
    s += `<circle class="crust" r="${mid}" stroke-width="${crust}" stroke-dasharray="${dashes}" transform="rotate(${turn})"/>`;
    s += `<circle class="crust-shine" r="${(mid + crust * 0.16).toFixed(1)}" stroke-width="${Math.max(2, crust * 0.2).toFixed(1)}" stroke-dasharray="${dashes}" transform="rotate(${turn})"/>`;
    if (!p.closed && plan.terms.closure.closed) s += `<circle class="open-edge" r="${R + 2.5}"/>`;
    if (p.closed) for (let i = 0; i < 7; i++) { const a = rnd() * Math.PI * 2; s += `<ellipse class="char" cx="${(Math.cos(a) * mid).toFixed(1)}" cy="${(Math.sin(a) * mid).toFixed(1)}" rx="${(2 + rnd() * 3).toFixed(1)}" ry="${(1.2 + rnd() * 1.6).toFixed(1)}" transform="rotate(${Math.round((a * 180) / Math.PI + 90)} ${(Math.cos(a) * mid).toFixed(1)} ${(Math.sin(a) * mid).toFixed(1)})"/>`; }
  } else s += '<circle class="no-base" r="96"/>';
  // What spreads: a sauce covers the whole base, anything else that spreads lies on it in melted patches.
  for (const t of spreads) {
    const r0 = inner - 3, tr = seeded(seedOf(`${p.id}/${t.id}`));
    if (t.sauce) {
      const pts = Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2, r = r0 - tr() * 5; return [Math.cos(a) * r, Math.sin(a) * r]; });
      const d = pts.map(([x, y], i) => { const [nx, ny] = pts[(i + 1) % pts.length]; return `${i ? '' : `M${((x + pts.at(-1)[0]) / 2).toFixed(1)} ${((y + pts.at(-1)[1]) / 2).toFixed(1)}`}Q${x.toFixed(1)} ${y.toFixed(1)} ${((x + nx) / 2).toFixed(1)} ${((y + ny) / 2).toFixed(1)}`; }).join('') + 'Z';
      s += `<g class="spread sauce${fresh(t.id)}" data-piece="${esc(t.id)}"><path d="${d}" fill="${esc(t.spread)}"/><path d="${d}" class="gloss"/></g>`;
    } else {
      s += `<g class="spread melt${fresh(t.id)}" data-piece="${esc(t.id)}" fill="${esc(t.spread)}">`;
      for (let i = 0; i < 17; i++) { const a = tr() * Math.PI * 2, d = Math.sqrt(tr()) * (r0 - 14), r = 7 + tr() * 9; s += `<circle cx="${(Math.cos(a) * d).toFixed(1)}" cy="${(Math.sin(a) * d).toFixed(1)}" r="${r.toFixed(1)}"/>`; }
      s += '</g>';
    }
  }
  // (a pizza that the world also calls ice cream wears the ice cream's own picture: the world said both)
  if (p.alsoDessert && p.image) s += `<image class="guest" href="${esc(p.image)}" x="-34" y="-34" width="68" height="68"/>`;
  for (const piece of scatter(p.id, pieces.map((t) => t.id), { r: (base ? inner : 84) - 15 })) {
    s += `<g class="piece${fresh(piece.topping)}" data-piece="${esc(piece.topping)}" transform="translate(${piece.x} ${piece.y}) rotate(${piece.turn})"><image href="${esc(imageOf(piece.topping) ?? '')}" x="-13" y="-13" width="26" height="26"/></g>`;
  }
  if (p.oven?.baked) s += '<g class="steam"><path d="M-30 -20q-8 -12 0 -24t0 -24"/><path d="M0 -26q-8 -12 0 -24t0 -24"/><path d="M30 -20q-8 -12 0 -24t0 -24"/></g>';
  if (p.oven?.baking) s += `<g class="bake-ring" data-ring="${esc(p.id)}"><circle class="track" r="112"/><circle class="arc" r="112" transform="rotate(-90)"/></g>`;
  return `${s}</svg>`;
}

function badge(b, cls = '') {
  return `<span class="badge ${cls}${b.mark ? ` mark-${b.mark}` : ''}" title="${esc(b.meaning)}"${why(b.at)}>${b.mark ? `<i aria-hidden="true">${MARKS[b.mark]}</i>` : ''}${esc(b.label)}</span>`;
}
function pizzaCard(p) {
  const t = T(), clash = p.clashes.length ? ' clash' : '';
  const chips = p.toppings.map((x) => {
    const tp = plan.toppings.find((y) => y.id === x.id);
    return `<span class="chip on-pizza ${x.stated ? 'stated' : 'concluded'}${tp.spicy ? ' spicy' : ''}" data-chip="${esc(x.id)}" title="${esc(x.stated ? factWords(p.id, t.pie.topping, x.id) : words('pizzeria-concluded'))}">${face(tp.image, tp.label)}<b>${esc(tp.label)}</b>`
      + (x.stated ? `<button type="button" class="off" data-take-off="${esc(x.id)}" data-of="${esc(p.id)}" title="${esc(words('pizzeria-take-off', { topping: tp.label, pizza: p.label }))}" aria-label="${esc(words('pizzeria-take-off', { topping: tp.label, pizza: p.label }))}">×</button>` : '') + '</span>';
  }).join('');
  const baseChips = p.bases.map((b) => `<span class="chip base-chip ${b.stated ? 'stated' : 'concluded'}" title="${esc(factWords(p.id, t.crust.base, b.id))}">${face(imageOf(b.id), labelOf(b.id))}<b>${esc(labelOf(b.id))}</b></span>`).join('');
  const from = p.from.map((c) => `<span class="flag" title="${esc(factWords(p.id, t.origin.origin, c.id))}">${face(imageOf(c.id), labelOf(c.id))}</span>`).join('');
  // The closure, and the class that waits for it: a pizza the world calls vegetarian wears the leaf; one it calls neither is "not known", and says why.
  let closure = '';
  if (t.closure.closed) {
    const veg = p.vegetarian ? `<span class="badge veg" title="${esc(p.vegetarian.meaning)}"${why(p.vegetarian.at)}><i aria-hidden="true">🌿</i>${esc(p.vegetarian.label)}</span>`
      : p.nonVegetarian ? `<span class="badge nonveg" title="${esc(p.nonVegetarian.meaning)}"${why(p.nonVegetarian.at)}>${esc(p.nonVegetarian.label)}</span>`
        : `<span class="badge unknown-veg" title="${esc(words('pizzeria-veg-unknown-why', { pizza: p.label }))}">${esc(words('pizzeria-veg-unknown'))}</span>`;
    closure = `<div class="closure ${p.closed ? 'is-closed' : 'is-open'}">${veg}`
      + `<span class="crust-says" title="${esc(words(p.closed ? 'pizzeria-crust-closed-why' : 'pizzeria-crust-open-why', { pizza: p.label }))}">${esc(words(p.closed ? 'pizzeria-crust-closed' : 'pizzeria-crust-open'))}</span>`
      + `<button type="button" class="crust-button" data-close="${esc(p.id)}" data-on="${p.closed ? '0' : '1'}" title="${esc(words(p.closed ? 'pizzeria-open-title' : 'pizzeria-close-title', { pizza: p.label }))}">${esc(words(p.closed ? 'pizzeria-open' : 'pizzeria-close'))}</button></div>`;
  }
  let oven = '';
  if (p.oven) {
    const o = p.oven;
    oven = o.wentIn
      ? `<div class="bake ${o.baked ? 'done' : o.baking ? 'on' : 'unknown'}"><span class="bake-says" data-bake="${esc(p.id)}">${esc(bakeWords(p))}</span><button type="button" data-take-out="${esc(p.id)}" title="${esc(words('pizzeria-take-out-title', { pizza: p.label }))}">${esc(words('pizzeria-take-out'))}</button></div>`
      : `<div class="bake off"><button type="button" data-bake-now="${esc(p.id)}" title="${esc(words('pizzeria-bake-title', { pizza: p.label, time: clockTime(worldNow(), { seconds: false }) }))}">${esc(words('pizzeria-bake'))}</button></div>`;
  }
  const ingredients = p.ingredients.length ? `<p class="ingredients" title="${esc(propertyWords(t.ingredients.ingredient))}"><span>${esc(words('pizzeria-ingredients'))}</span> ${p.ingredients.map((i) => `<em class="${i.stated ? 'stated' : 'concluded'}">${esc(i.label)}</em>`).join(', ')}</p>` : '';
  return `<article class="pizza thing${clash}${p.oven?.baking ? ' baking' : ''}${p.oven?.baked ? ' baked' : ''}" data-thing="${esc(p.id)}" data-pizza="${esc(p.id)}" data-drop="pizza" data-drag="pizza">`
    + `<header><h3>${esc(p.label)}</h3>${from}${p.price != null ? `<span class="price"${why(p.priceAt)}>${esc(money(p.price))}</span>` : ''}</header>`
    + `<div class="plate">${pie(p)}${p.base ? '' : `<span class="no-base-says">${esc(words('pizzeria-no-base'))}</span>`}</div>`
    + (p.clashes.length ? `<p class="clash-says">${p.clashes.map((c) => `<span${why(c.at)}>${esc(clashWords(c))}</span>`).join(' ')}</p>` : '')
    + `<div class="badges">${p.badges.map((b) => badge(b)).join('')}</div>${closure}`
    + `<div class="toppings">${baseChips}${chips || `<span class="none-yet">${esc(words('pizzeria-no-toppings'))}</span>`}</div>${ingredients}`
    + `<footer><button type="button" class="add" data-add-topping="${esc(p.id)}">+ ${esc(words('pizzeria-add-topping'))}</button>`
    + (t.crust.base ? `<button type="button" data-set-base="${esc(p.id)}">${esc(words('pizzeria-set-base'))}</button>` : '')
    + (t.origin.origin && plan.countries.length ? `<button type="button" data-set-country="${esc(p.id)}">${esc(words('pizzeria-set-country'))}</button>` : '')
    + `</footer>${oven}</article>`;
}
const clashWords = (c) => Tools.articled(Tools.articled(words('pizzeria-clash', { name: labelOf(c.subject), a: c.labels[0] ?? '', b: c.labels[1] ?? '' }), c.labels[0] ?? ''), c.labels[1] ?? '');
// What a pizza in the oven says of its time, from the world's own values: when it is ready, or that the world cannot tell (no base, no bake time).
function bakeWords(p) {
  const o = p.oven;
  if (!o.readyAt) return words('pizzeria-oven-unknown', { time: clockTime(o.wentIn, { seconds: false }) });
  if (o.baked) return words('pizzeria-baked', { time: clockTime(o.readyAt, { seconds: false }) });
  return words('pizzeria-baking', { time: clockTime(o.readyAt, { seconds: false }), left: clockText(Math.max(0, leftOf(p))) });
}
// The seconds a baking pizza has left, moved on with the world's clock between two looks (the world's own count, read at the look).
const shownLeft = new Map();
function leftOf(p) {
  const n = p.oven?.secondsLeft;
  if (n == null) return null;
  const left = countAt(shownLeft.get(p.id) ?? null, n, passed(view.clock, readAt), Number(view.clock?.speed) || 1) - passed(view.clock, readAt);
  shownLeft.set(p.id, left);
  return left;
}

// ------------------------------------------------------------------------------------------------ the shelves beside the counter
// How many pizzas a topping (or a base) is on, as the world says it from the topping's own end (is a topping of: the Inverse rule's conclusions).
const usedBy = (id, pizzas, property) => (pizzas.length ? `<span class="used" title="${esc(`${labelOf(id)} ${propertyWords(property)} ${pizzas.map(labelOf).join(', ')}`)}">×${pizzas.length}</span>` : '');
const chilies = (heat) => (heat ? `<span class="heat" aria-hidden="true">${'🌶️'.repeat(Math.max(0, Math.min(3, Math.round(heat))))}</span>` : '');
function toppingChip(t, kind) {
  const title = kind ? words(kind.stated ? 'pizzeria-stated-member' : 'pizzeria-concluded-member', { name: t.label, class: kind.label }) : t.label;
  return `<span class="chip topping thing ${kind?.stated === false ? 'concluded' : 'stated'}${t.spicy ? ' spicy' : ''}${t.clashes.length ? ' clash' : ''}" data-thing="${esc(t.id)}" data-topping="${esc(t.id)}" data-drag="topping" data-drop="topping" title="${esc(Tools.articled(title, kind?.label ?? ''))}"${kind && !kind.stated ? why(kind.at) : ''}>`
    + `${face(t.image, t.label)}<b>${esc(t.label)}</b>${t.level ? `<span class="level" title="${esc(factWords(t.id, T().spice.spiciness, t.level.id))}">${chilies(t.level.heat) || esc(t.level.label)}</span>` : ''}`
    + `${t.spicy ? `<span class="spicy-mark" title="${esc(classLabel(T().spice.spicy))}"${why(t.spicyAt)}>🔥</span>` : ''}${usedBy(t.id, t.on, T().tray.toppingOf)}</span>`;
}
function tray() {
  const box = $('tray');
  box.hidden = !plan.tubs.length;
  if (box.hidden) return;
  const byId = new Map(plan.toppings.map((t) => [t.id, t]));
  box.innerHTML = `<h2>${esc(words('pizzeria-tray'))}</h2><p class="hint">${esc(words('pizzeria-tray-hint'))}</p><div class="tubs">` + plan.tubs.map((tub) => {
    const members = tub.members.map((id) => byId.get(id));
    const apart = tub.disjointWith.length ? `<span class="apart" title="${esc(words('pizzeria-disjoint', { classes: tub.disjointWith.map(classLabel).join(', ') }))}">⊥ ${tub.disjointWith.length}</span>` : '';
    return `<div class="tub depth-${Math.min(3, tub.depth)}${members.some((m) => m.clashes.length) ? ' clash' : ''}" data-tub="${esc(tub.class)}" data-drop="tub"><h3><span>${esc(tub.label)}</span>${apart}`
      + `<button type="button" class="new" data-new-in="${esc(tub.class)}" title="${esc(Tools.articled(words('pizzeria-new-thing', { class: tub.label }), tub.label))}">+</button></h3>`
      + `<div class="members">${members.map((m) => toppingChip(m, m.kinds.find((k) => k.class === tub.class))).join('') || (tub.depth ? `<span class="none-yet">${esc(words('pizzeria-tub-empty'))}</span>` : '')}</div></div>`;
  }).join('') + '</div>';
}
function shelf(id, title, hint, items, html) {
  const box = $(id);
  box.hidden = !items.length;
  if (!box.hidden) box.innerHTML = `<h2>${esc(title)}</h2>${hint ? `<p class="hint">${esc(hint)}</p>` : ''}<div class="row">${items.map(html).join('')}</div>`;
}
function shelves() {
  const t = T();
  shelf('bases', words('pizzeria-bases'), '', plan.bases, (b) => `<span class="chip base thing kind-${b.kind}${b.clashes.length ? ' clash' : ''}" data-thing="${esc(b.id)}" data-base="${esc(b.id)}" data-drag="base">${face(b.image, b.label)}<b>${esc(b.label)}</b>`
    + `${b.minutes != null ? `<small title="${esc(propertyWords(t.oven.minutes))}">${esc(words('pizzeria-base-minutes', { minutes: b.minutes }))}</small>` : ''}${usedBy(b.id, b.under, t.crust.baseOf)}</span>`);
  shelf('rack', words('pizzeria-rack'), words('pizzeria-rack-hint'), plan.levels, (l) => `<span class="chip level-jar thing" data-thing="${esc(l.id)}" data-level="${esc(l.id)}" data-drag="level" data-drop="level">${face(l.image, l.label)}<b>${esc(l.label)}</b>${chilies(l.heat)}</span>`);
  shelf('countries', words('pizzeria-countries'), '', plan.countries, (c) => `<span class="chip country thing" data-thing="${esc(c.id)}" data-country="${esc(c.id)}" data-drag="country">${face(c.image, c.label)}<b>${esc(c.label)}</b></span>`);
}
function oven() {
  const box = $('oven'), t = T();
  box.hidden = !t.oven.wentIn || !plan.pizzas.length;
  if (box.hidden) return;
  const inside = plan.pizzas.filter((p) => p.oven?.wentIn);
  box.innerHTML = `<h2>${esc(words('pizzeria-oven'))}<span id="oven-clock" class="oven-clock"></span></h2><div class="mouth${inside.some((p) => p.oven.baking) ? ' lit' : ''}">`
    + (inside.map((p) => `<span class="chip in-oven ${p.oven.baked ? 'done' : p.oven.baking ? 'on' : 'unknown'}" data-in-oven="${esc(p.id)}" data-drag="pizza">${face(p.image, p.label)}<b>${esc(p.label)}</b><small data-bake="${esc(p.id)}">${esc(bakeWords(p))}</small></span>`).join('')
      || `<p class="hint">${esc(words('pizzeria-oven-empty'))}</p>`) + '</div>';
}
// What is ice cream stands on the counter in the cold case, beside the pizzas: no pizza, and a topping can still be dropped on it (the world then has something to say).
const dessertCard = (d) => `<article class="dessert thing${d.clashes.length ? ' clash' : ''}" data-thing="${esc(d.id)}" data-dessert="${esc(d.id)}" data-drop="dessert"><h3>${esc(d.label)}</h3>`
  + `<div class="glass">${face(d.image, d.label)}</div><p class="cold-says"><b>${esc(words('pizzeria-cold'))}</b> ${esc(words('pizzeria-cold-hint'))}</p></article>`;
function clashList() {
  const box = $('clashes');
  box.hidden = !plan.clashes.length;
  if (box.hidden) return;
  box.innerHTML = `<h2>${esc(words(plan.clashes.length === 1 ? 'pizzeria-clash-one' : 'pizzeria-clash-many', { count: plan.clashes.length }))}</h2>`
    + `<ul>${plan.clashes.map((c) => `<li data-clash="${esc(c.subject)}"><span${why(c.at)}>${esc(clashWords(c))}</span></li>`).join('')}</ul><p class="hint">${esc(words('pizzeria-clash-how'))}</p>`;
}
function carriedList() {
  const aside = $('carried'), kinds = $('carried-kinds');
  unknownsInto($('carried-things'), plan.carried, {
    heading: words('pizzeria-carried'), headingTitle: words('pizzeria-carried-title'),
    itemTitle: (p) => words('pizzeria-carried-item', { name: p.label }), onPress: (b) => Card.show(b.dataset.unknown, b),
  });
  kinds.innerHTML = plan.carriedKinds.length ? `<h3 class="not-drawn" title="${esc(words('pizzeria-carried-kinds-title'))}">${esc(words('pizzeria-carried-kinds'))}</h3>`
    + plan.carriedKinds.map((k) => `<div class="carried-kind" data-kind="${esc(k.property)}"><span>${esc(k.words)}</span><b>${k.count}</b></div>`).join('') : '';
  aside.hidden = !plan.carried.length && !plan.carriedKinds.length;
  aside.dataset.placed = '1';
}

// ------------------------------------------------------------------------------------------------ the world's bar, the counts, the card, the pick
const tellParent = () => { if (window.parent !== window) window.parent.postMessage({ type: 'erb-changed', reload: true }, location.origin); };
const Card = cardPopup({ engine, keepOpenOn: '.pencil, .unknown', onChanged: () => { guard(); tellParent(); } });
const Bar = worldBar({ engine, onChanged: () => { guard(); tellParent(); } });
const Facts = factsBar({ tools: Tools, words, view: () => view, picked: () => Pick.picked(), draw: lightFacts({ Links, pick: () => Pick, view: () => view }), watch: true, readAt: () => readAt });
// The links of what is pointed at or picked, drawn over the page between the things it shows (each thing where it stands now).
const threads = $('threads');
for (const [kind, size] of [['stated', 7], ['concluded', 6], ['bad', 5], ['warn', 5]]) {
  const m = mk('marker', { id: `rel-arrow-${kind}`, class: `rel-arrow ${kind}`, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: size, markerHeight: size, orient: 'auto-start-reverse' }, threads.querySelector('defs'));
  mk('path', { d: 'M0 0L10 5L0 10z' }, m);
}
const main = document.querySelector('main');
function anchorOf(id) {
  const el = main.querySelector(`[data-thing="${CSS.escape(id)}"]`);
  if (!el) return null;
  const target = el.querySelector('.pie') ?? el.querySelector('img, .face') ?? el;
  const r = target.getBoundingClientRect(), m = main.getBoundingClientRect();
  if (!r.width) return null;
  return { x: r.x + r.width / 2 - m.x, y: r.y + r.height / 2 - m.y, r: Math.min(r.width, r.height) / 2 + 2 };
}
Links.install({ svg: threads, layers: { links: $('layer-links'), 'link-words': $('layer-link-words') }, people: new Map(), anchorOf, L: null });
const drawn = () => new Set(plan?.drawn ?? []);
// (the one link drawn red: a topping on something the world also calls ice cream, the fact the contradiction came from)
const linksOf = (id) => { const trap = new Set(plan.pizzas.filter((p) => p.alsoDessert).map((p) => p.id)); return view.links.filter((l) => (l.subject === id || l.object === id) && drawn().has(l.subject) && drawn().has(l.object))
  .map((l) => ({ s: l.subject, o: l.object, words: l.words || l.property, state: l.stated ? 'stated' : 'concluded', bad: l.property === T().pie.topping && trap.has(l.subject) })); };
const Pick = picking({ root: main, label: (id) => labelOf(id), changed: (id) => {
  for (const el of main.querySelectorAll('.lit')) el.classList.remove('lit');
  if (!id || !plan) { Links.show([], null); return; }
  const lines = dragging ? [] : linksOf(id);
  Links.show(lines, [id, ...lines.flatMap((l) => [l.s, l.o])]);
  // (a topping pointed at lights its pieces on every pizza that has it, and a pizza its toppings in the tray)
  for (const el of main.querySelectorAll(`[data-piece="${CSS.escape(id)}"], [data-chip="${CSS.escape(id)}"]`)) el.classList.add('lit');
  for (const l of lines) for (const other of [l.s, l.o]) if (other !== id) main.querySelector(`[data-thing="${CSS.escape(other)}"]`)?.classList.add('lit');
} });
main.addEventListener('pointerover', (e) => { const el = e.target.closest?.('[data-thing]'); if (el && !dragging) Pick.point(el.dataset.thing); });
main.addEventListener('pointerout', (e) => { const el = e.target.closest?.('[data-thing]'); if (el && !el.contains(e.relatedTarget) && Pick.hovered() === el.dataset.thing) Pick.point(null); });

// ------------------------------------------------------------------------------------------------ changing the world: one fact a gesture
async function edit(ops) {
  if (!ops?.length) return;
  try { await api('POST', '/api/world/edit', { ops }); say(''); } catch (e) { console.error(e); say(e.message); }
  await guard();
  tellParent();
}
const state = (subject, property, object) => ({ op: 'state', subject, property, object });
// The closure, as the one fact it is: these are all the pizza's toppings (said), or that taken back.
const closeOps = (pizza, on) => [{ op: on ? 'state' : 'unstate', subject: pizza, property: T().closure.closed, value: true }];
const bakeOps = (pizza) => [{ op: 'state', subject: pizza, property: T().oven.wentIn, value: worldNow() }];
const takeOutOps = (pizza) => { const p = plan.pizzas.find((x) => x.id === pizza); return p?.oven?.wentIn ? [{ op: 'unstate', subject: pizza, property: T().oven.wentIn, value: p.oven.wentIn }] : []; };
// A new thing of a class: somebody new by the name a person gives, stated to be of the class, in one change.
async function newOf(cls, anchor) {
  const name = await ask(anchor, Tools.articled(words('pizzeria-new-thing-ask', { class: classLabel(cls) }), classLabel(cls)));
  if (name) await edit([{ op: 'join', label: name }, { op: 'state', subjectNamed: name, property: typeProperty(), object: cls }]);
}

// What a thing dropped on another would state: { ops, says } (says: the fact in the world's words, shown before the drop), or null where nothing would be said.
function dropOf(src, target) {
  if (!target) return null;
  const t = T(), to = target.dataset;
  const fact = (s, p, o) => (holdsStated(s, p, o) ? { ops: [], says: words('pizzeria-drop-already', { fact: factWords(s, p, o) }) } : { ops: [state(s, p, o)], says: factWords(s, p, o) });
  if (src.kind === 'topping') {
    if (to.drop === 'pizza' && t.pie.topping) return fact(to.pizza, t.pie.topping, src.id);
    if (to.drop === 'dessert' && t.pie.topping) return fact(to.dessert, t.pie.topping, src.id);
    if (to.drop === 'tub') return fact(src.id, typeProperty(), to.tub);
    if (to.drop === 'level' && t.spice.spiciness) return fact(src.id, t.spice.spiciness, to.level);
  }
  if (src.kind === 'base' && to.drop === 'pizza' && t.crust.base) return fact(to.pizza, t.crust.base, src.id);
  if (src.kind === 'country' && to.drop === 'pizza' && t.origin.origin) return fact(to.pizza, t.origin.origin, src.id);
  if (src.kind === 'level' && to.drop === 'topping' && t.spice.spiciness) return fact(to.topping, t.spice.spiciness, src.id);
  if (src.kind === 'pizza' && t.oven.wentIn) {
    const p = plan.pizzas.find((x) => x.id === src.id);
    if (to.drop === 'oven' && !p?.oven?.wentIn) return { ops: bakeOps(src.id), says: `${labelOf(src.id)} ${propertyWords(t.oven.wentIn)} ${clockTime(worldNow(), { seconds: false })}` };
    if (to.drop === 'counter' && src.from === 'oven') return { ops: takeOutOps(src.id), says: words('pizzeria-take-out-title', { pizza: labelOf(src.id) }) };
  }
  return null;
}
// A drag: a copy of the thing follows the pointer, whatever it would say something of is marked, and the fact is said in words before it is dropped.
let dragging = null;
const hint = $('drop-hint');
const targetAt = (x, y) => { for (const el of document.elementsFromPoint(x, y)) { let at = el.closest?.('[data-drop]'); while (at) { if (dropOf(dragging.src, at)) return at; at = at.parentElement?.closest?.('[data-drop]'); } } return null; };
main.addEventListener('pointerdown', (e) => {
  if (dragging || e.button !== 0 || e.target.closest('button, .pencil, .pencil-host, input, a')) return;      // (one drag at a time: a second finger starts nothing)
  const el = e.target.closest('[data-drag]');
  if (!el || !plan) return;
  const kind = el.dataset.drag, id = el.dataset.inOven ?? el.dataset.thing ?? el.dataset.chip;
  const start = { x: e.clientX, y: e.clientY };
  let ghost = null;
  const move = (ev) => {
    if (!dragging && Math.hypot(ev.clientX - start.x, ev.clientY - start.y) < 6) return;
    if (!dragging) {
      dragging = { src: { kind, id, from: el.dataset.inOven ? 'oven' : null } };
      ghost = document.createElement('div');
      ghost.className = 'drag-ghost';
      ghost.innerHTML = kind === 'pizza' ? `<span class="mini">${el.querySelector('.pie')?.outerHTML ?? face(imageOf(id), labelOf(id))}</span><b>${esc(labelOf(id))}</b>` : `${face(imageOf(id), labelOf(id))}<b>${esc(labelOf(id))}</b>`;
      document.body.append(ghost);
      document.documentElement.classList.add('dragging');
      Pick.point(null);
      for (const t of document.querySelectorAll('[data-drop]')) t.classList.toggle('drop-ok', !!dropOf(dragging.src, t)?.ops.length);
    }
    ev.preventDefault();
    ghost.style.transform = `translate(${ev.clientX + 10}px, ${ev.clientY + 10}px)`;
    const at = targetAt(ev.clientX, ev.clientY), would = at ? dropOf(dragging.src, at) : null;
    for (const t of document.querySelectorAll('.drop-on')) if (t !== at) t.classList.remove('drop-on');
    at?.classList.add('drop-on');
    hint.hidden = !would; hint.textContent = would?.says ?? '';
    hint.classList.toggle('nothing', !!would && !would.ops.length);
    hint.style.transform = `translate(${Math.min(ev.clientX + 14, innerWidth - 260)}px, ${ev.clientY + 44}px)`;
  };
  const up = async (ev) => {
    for (const [type, fn] of [['pointermove', move], ['pointerup', up], ['pointercancel', up]]) document.removeEventListener(type, fn);
    if (!dragging) return;
    const at = ev.type === 'pointerup' ? targetAt(ev.clientX, ev.clientY) : null, would = at ? dropOf(dragging.src, at) : null;
    ghost?.remove(); hint.hidden = true; dragging = null;
    document.documentElement.classList.remove('dragging');
    for (const t of document.querySelectorAll('.drop-ok, .drop-on')) t.classList.remove('drop-ok', 'drop-on');
    suppressClick = true; setTimeout(() => { suppressClick = false; }, 0);
    if (would?.ops.length) await edit(would.ops);
  };
  document.addEventListener('pointermove', move, { passive: false }); document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);
});
let suppressClick = false;

// A small list beside a button, for a hand with no room to drag: pick one and the fact is stated. Each line says the fact first.
let menu = null;
function closeMenu() { menu?.remove(); menu = null; }
function choose(anchor, title, items) {
  closeMenu();
  return new Promise((resolve) => {
    menu = document.createElement('div');
    menu.className = 'choose'; menu.setAttribute('role', 'dialog');
    menu.innerHTML = `<b>${esc(title)}</b>${items.map((i, n) => `<button type="button" data-n="${n}"${i.already ? ' class="already"' : ''} title="${esc(i.says)}">${face(i.image, i.label)}<span>${esc(i.label)}</span>${i.note ? `<small>${i.note}</small>` : ''}</button>`).join('')}`;
    document.body.append(menu);
    const r = anchor.getBoundingClientRect(), w = Math.min(280, innerWidth - 16);
    menu.style.width = `${w}px`;
    menu.style.left = `${Math.max(8, Math.min(r.left, innerWidth - w - 8))}px`;
    const h = menu.offsetHeight;
    menu.style.top = `${r.bottom + 6 + h > innerHeight && r.top - 6 - h > 0 ? r.top - 6 - h : Math.min(r.bottom + 6, Math.max(8, innerHeight - h - 8))}px`;
    menu.addEventListener('click', (e) => { const b = e.target.closest('button[data-n]'); if (b) { const pickd = items[Number(b.dataset.n)]; closeMenu(); resolve(pickd); } });
    const away = (e) => { if (menu && !menu.contains(e.target)) { document.removeEventListener('pointerdown', away, true); closeMenu(); resolve(null); } };
    setTimeout(() => document.addEventListener('pointerdown', away, true), 0);
  });
}
// A name asked beside a button (a new pizza, a new topping): Enter says it, Escape or a press elsewhere lets it go.
function ask(anchor, question) {
  closeMenu();
  return new Promise((resolve) => {
    menu = document.createElement('form');
    menu.className = 'choose ask';
    menu.innerHTML = `<b>${esc(question)}</b><input type="text" autocomplete="off" enterkeyhint="done" aria-label="${esc(question)}">`;
    document.body.append(menu);
    const r = anchor.getBoundingClientRect(), w = Math.min(280, innerWidth - 16);
    menu.style.width = `${w}px`; menu.style.left = `${Math.max(8, Math.min(r.left, innerWidth - w - 8))}px`; menu.style.top = `${Math.min(r.bottom + 6, innerHeight - 90)}px`;
    const box = menu.querySelector('input');
    box.focus();
    const done = (v) => { document.removeEventListener('pointerdown', away, true); closeMenu(); resolve(v); };
    const away = (e) => { if (menu && !menu.contains(e.target)) done(null); };
    menu.addEventListener('submit', (e) => { e.preventDefault(); done(box.value.trim() || null); });
    box.addEventListener('keydown', (e) => { if (e.key === 'Escape') done(null); });
    setTimeout(() => document.addEventListener('pointerdown', away, true), 0);
  });
}
async function pickFor(anchor, title, candidates, factOf) {
  const picked = await choose(anchor, title, candidates.map((c) => { const [s, p, o] = factOf(c.id); return { ...c, says: factWords(s, p, o), already: holdsStated(s, p, o) }; }));
  if (picked && !picked.already) { const [s, p, o] = factOf(picked.id); await edit([state(s, p, o)]); }
}
document.addEventListener('click', (e) => {
  if (suppressClick || !plan) return;
  const b = e.target.closest('button');
  if (!b || !document.body.contains(b)) return;
  const d = b.dataset, t = T();
  const guardEdit = (ops) => edit(ops).catch((err) => { console.error(err); say(err.message); });
  if (d.takeOff) guardEdit([{ op: 'unstate', subject: d.of, property: t.pie.topping, object: d.takeOff }]);
  else if (d.close) guardEdit(closeOps(d.close, d.on === '1'));
  else if (d.bakeNow) guardEdit(bakeOps(d.bakeNow));
  else if (d.takeOut) guardEdit(takeOutOps(d.takeOut));
  else if (d.addTopping) pickFor(b, words('pizzeria-choose-topping', { pizza: labelOf(d.addTopping) }), plan.toppings.map((x) => ({ id: x.id, label: x.label, image: x.image, note: x.level ? chilies(x.level.heat) : '' })), (id) => [d.addTopping, t.pie.topping, id]);
  else if (d.setBase) pickFor(b, words('pizzeria-choose-base', { pizza: labelOf(d.setBase) }), plan.bases.map((x) => ({ id: x.id, label: x.label, image: x.image })), (id) => [d.setBase, t.crust.base, id]);
  else if (d.setCountry) pickFor(b, words('pizzeria-choose-country', { pizza: labelOf(d.setCountry) }), plan.countries.map((x) => ({ id: x.id, label: x.label, image: x.image })), (id) => [d.setCountry, t.origin.origin, id]);
  else if (d.newIn) newOf(d.newIn, b);
  else if (d.newPizza !== undefined) newOf(t.pie.pizza, b);
});

// ------------------------------------------------------------------------------------------------ the explainer (the same one every page of the world opens)
let explainerReady = false, handed = null;
const pageWindow = () => { let w = window; for (;;) { let up = null; try { up = w.parent !== w && w.parent.document ? w.parent : null; } catch { up = null; } if (!up) return w; w = up; } };
async function explain() {
  const X = window.EffortlessExplainer;
  if (!X) return;
  const served = (await api('GET', '/world-tables/explainer/rulebook-explainer-dag/stamp.json')).stamp;
  if (served !== window.__EFFORTLESS_EXPLAINER__?.stamp) { handed = null; await X.refresh(); }
  if (served !== window.__EFFORTLESS_EXPLAINER__?.stamp) return;
  if (!explainerReady) { X.init({ mode: 'modal', corner: 'bottom-right', cardWindow: pageWindow, routing: { navigateTable: (table) => X.openModal(table || null) } }); explainerReady = true; } else X.enhanceCells(document);
  const { rows, at } = await api('GET', '/api/tables/rows');
  const these = JSON.stringify([rows, at]);
  if (these === handed) return;
  handed = these;
  X.setRows(rows, { now: at });
}

// ------------------------------------------------------------------------------------------------ the world, looked at every couple of seconds
// What moves with the clock is painted on every look and every second between looks; the page is drawn again only when what the world says changed.
function paintClock() {
  if (!plan) return;
  const now = worldNow();
  const clock = $('oven-clock');
  if (clock && now) clock.textContent = clockTime(now, { seconds: !!view.clock?.running });
  for (const p of plan.pizzas) {
    if (!p.oven?.wentIn) continue;
    const says = bakeWords(p);
    for (const el of main.querySelectorAll(`[data-bake="${CSS.escape(p.id)}"]`)) if (el.textContent !== says) el.textContent = says;
    const ring = main.querySelector(`[data-ring="${CSS.escape(p.id)}"] .arc`);
    if (ring && p.oven.readyAt) {
      const whole = (Date.parse(p.oven.readyAt) - Date.parse(p.oven.wentIn)) / 1000, left = Math.max(0, leftOf(p) ?? 0), circ = 2 * Math.PI * 112;
      ring.setAttribute('stroke-dasharray', `${(circ * (whole > 0 ? 1 - Math.min(1, left / whole) : 1)).toFixed(1)} ${circ.toFixed(1)}`);
    }
  }
}
async function look() {
  const next = await api('GET', '/api/world'), got = Date.now();
  readAt = steadyReadAt(view?.clock, readAt, next.clock, got);
  view = next;
  const p = pizzeriaPlan(view, BINDINGS);
  // (what the world says about time moves with the clock: it is painted on every look and is no reason to draw the page again)
  const timeless = { ...p, clock: null, pizzas: p.pizzas.map((x) => ({ ...x, oven: x.oven ? { ...x.oven, secondsLeft: null } : null })) };
  const key = JSON.stringify([timeless, view.texts?.['pizzeria-title'], engine()]);
  Card.lookAgain();
  Facts.render();
  if (key === seen) { plan = p; paintClock(); return; }
  Bar.lookAgain();
  notesInto(main, view, { words, onPick: (id) => Pick.pick(id) });
  // (what each pizza had on it the last time it was drawn: a topping that is new lands on it)
  before = plan ? new Map(plan.pizzas.map((x) => [x.id, new Set(x.toppings.map((t) => t.id))])) : null;
  const closedBefore = plan ? new Set(plan.pizzas.filter((x) => x.closed).map((x) => x.id)) : null, vegBefore = plan ? new Set(plan.pizzas.filter((x) => x.vegetarian).map((x) => x.id)) : null;
  seen = key; plan = p;
  for (const id of [...shownLeft.keys()]) if (!plan.pizzas.some((x) => x.id === id && x.oven?.baking)) shownLeft.delete(id);
  $('title').textContent = words('pizzeria-title');
  $('world-name').textContent = view.world?.Label ?? '';
  $('lede').textContent = words('pizzeria-lede');
  document.title = `${words('pizzeria-title')}: ${view.world?.Label ?? ''}`;
  const note = $('note');
  note.hidden = !plan.none;
  note.textContent = plan.none ? words('pizzeria-none', { world: view.world?.Label ?? '' }) : '';
  $('counter-title').textContent = T().pie.pizza ? words('pizzeria-counter') : '';
  $('counter').innerHTML = plan.pizzas.map(pizzaCard).join('') + plan.desserts.map(dessertCard).join('') + (T().pie.pizza ? `<button type="button" class="new-pizza" data-new-pizza title="${esc(words('pizzeria-new-pizza'))}"><span>+</span>${esc(words('pizzeria-new-pizza'))}</button>` : '');
  // (a crust that has just been closed draws itself shut, and a pizza the world has just called vegetarian shows its leaf arriving)
  if (closedBefore) for (const x of plan.pizzas) {
    const card = main.querySelector(`[data-pizza="${CSS.escape(x.id)}"]`);
    if (x.closed && !closedBefore.has(x.id)) card?.classList.add('just-closed');
    if (x.vegetarian && !vegBefore.has(x.id)) card?.classList.add('just-veg');
  }
  clashList(); oven(); tray(); shelves(); carriedList();
  Pick.sync((id) => !!main.querySelector(`[data-thing="${CSS.escape(id)}"]`));
  pencils(main, { label: (id) => labelOf(id), open: (id, el) => Card.show(id, el) });
  paintClock();
  explain().catch((e) => console.error(e));
}
const guard = () => look().catch((e) => { console.error(e); say(e.message); });
window.addEventListener('message', (e) => { if (e.origin === location.origin && e.data?.type === 'erb-look') guard(); });
(function again() { setTimeout(() => { guard().then(again); }, view?.clock?.running ? 1000 : 2500); })();
const sized = () => { const r = main.getBoundingClientRect(); threads.setAttribute('width', r.width); threads.setAttribute('height', main.scrollHeight); threads.setAttribute('viewBox', `0 0 ${r.width} ${main.scrollHeight}`); };
(function frame() { sized(); if (plan && view?.clock?.running) paintClock(); Links.paint(); requestAnimationFrame(frame); })();
await guard();

// For the tests and the films: the plan, what a drop would say, the gestures by name, and the shared pieces' own handles.
window.pizzeria = {
  plan: () => plan, bindings: () => BINDINGS,
  point: (id) => Pick.point(id), pick: (id) => Pick.pick(id), picked: () => Pick.picked(),
  wouldSay: (kind, id, target) => dropOf({ kind, id }, document.querySelector(target))?.says ?? null,
  close: (pizza, on = true) => edit(closeOps(pizza, on)), bake: (pizza) => edit(bakeOps(pizza)), takeOut: (pizza) => edit(takeOutOps(pizza)),
  lightLinks: (chosen, quiet) => Links.light(chosen, view.links, quiet),
  facts: { open: (kind) => Facts.open(kind), pin: (key, on) => Facts.pin(key, on), chosen: () => Facts.chosen(), all: () => Facts.facts() },
  related: () => Links.lines().map((l) => ({ s: l.s, o: l.o, words: l.words, state: l.state })),
  look: guard,
};
