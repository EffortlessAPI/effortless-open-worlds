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
//   the crust closed, or opened again                                the closure { op: 'close' }: the toppings stated are all it has (what the vegetarian class waits for)
//   a pizza moved to another stage (its button, its Stage menu,     the moments its stage is worked out from, said and taken back in one change (stages.js
//   a chip dragged out of the oven)                                  moveOps): into the oven, delivered, or back to any earlier stage. A baked pizza is in
//                                                                    its box by the world's clock: nobody takes it out (owner, 2026-12-28)
//   (in a world without the stages) a pizza put in the oven, or taken out   <pizza> went into the oven at <the world's now>, or that taken back
//   a new pizza, a new topping in a tub                              somebody new by that name, stated to be of that class
//   the crust twisted like a rope, or untwisted                      the value the rope crust's class is defined over, stated or taken back
//   a guest dragged onto a pizza (or picked)                         <pizza> is for <guest>
//   a pizza put in an oven the world has                             <pizza> went into the oven at <the world's now>, and <oven> bakes <pizza>, in one change
//   one more, or one fewer, at once in an oven                       <oven> holds <n> pizzas at once
//   a pizza in the oven that no oven is said to bake, dragged onto one  <oven> bakes <pizza>
//
// Shared with the Street, never copied: the drawing helpers (../street/scene/svg.js), one individual's card (../street/scene/card.js), the world's bar and
// the three counts (worldbar.js, factsbar.js), picking and the edit pencils (pick.js), a drag that states a fact, the lists beside a button and the explainer's
// marks (dropfact.js), the links of what is picked (../street/widgets/links.js), the list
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
import { dropFact, choose, ask, explainMarks, whyIcon } from '../street/scene/dropfact.js';
import { pizzeriaPlan, scatter, seedOf, seeded, ropeStrands } from './plan.js';
import { LANES, moveOps } from './stages.js';
import { worldChanged, onWorldChanged } from '../world-changes.js';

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
// The explainer's mark beside what the world worked out (dropfact.js whyIcon): a small i of its own after the value, never part of it, on the cell of the
// world's tables that says the value (plan.js cellOf). A price is a number and its currency; the mark stands apart from both.
const why = (at) => whyIcon(at, words('explain-icon'));
const face = (image, label) => (image ? `<img src="${esc(image)}" alt="" draggable="false">` : `<span class="face">${esc(String(label).slice(0, 1))}</span>`);
const money = (n) => words('pizzeria-price', { price: Number(n).toFixed(2) });
const worldNow = () => worldNowOf(view?.clock, readAt);

// ------------------------------------------------------------------------------------------------ a pizza, from above
const MARKS = { cheesy: '🧀', meaty: '🍖', spicy: '🌶️', interesting: '✨', italian: '🇮🇹',
  rope: '<svg viewBox="0 0 18 12" width="17" height="11"><path d="M1.5 8.5c2-7 3.5 2 5-2s3 2 5-2 3 2 5-2" fill="none" stroke="#a8702f" stroke-width="2.6" stroke-linecap="round"/></svg>' };
// The crust is the closure: drawn whole when the world says these are all the pizza's toppings, in pieces with gaps when nobody has said so.
// The crust's edge twisted like a rope (the RopeCrust widget: drawn on a pizza the world says is of the class the catalog binds): short slanted strands laid
// round the edge, each over the one before it (plan.js ropeStrands). The rope has two ends, and they are the closure: open, there is a gap between them and
// they hang loose (a topping could still come in); closed, they are tied in a knot (these are all its toppings). Pressing the gap ties it, pressing the knot
// unties it: the same one change as the button under the pizza.
const GAP_AT = 52;          // where the rope's two ends meet, in degrees round the pizza (to the lower right)
function rope(p, mid, width, open) {
  const w = width, gap = open ? 50 : 15, strands = ropeStrands(mid, w, { gapAt: GAP_AT, gap });
  const one = (t, cls = 'strand') => `<g transform="translate(${t.x.toFixed(1)} ${t.y.toFixed(1)}) rotate(${t.turn.toFixed(0)})"><ellipse class="${cls}" rx="${(t.length / 2).toFixed(1)}" ry="${(t.thick / 2).toFixed(1)}"/><path class="strand-shine" d="M${(-t.length * 0.26).toFixed(1)} ${(-t.thick * 0.17).toFixed(1)}q${(t.length * 0.26).toFixed(1)} ${(-t.thick * 0.2).toFixed(1)} ${(t.length * 0.52).toFixed(1)} 0"/></g>`;
  // (a place on the crust's middle line, as a frame of its own: x along the crust, y towards the middle of the pizza)
  const frame = (deg) => { const a = (deg * Math.PI) / 180; return `translate(${(Math.cos(a) * mid).toFixed(1)} ${(Math.sin(a) * mid).toFixed(1)}) rotate(${(deg + 90).toFixed(1)})`; };
  const n = (v) => (v * w).toFixed(1);
  const closes = !!plan.terms.closure.closes;
  if (open) {
    // The two loose ends: past its last strand each end of the rope peels away from the pizza, a little further and a little thinner with every strand,
    // towards the other end. Between them the gap, which ties the rope when pressed.
    const loose = (side) => {
      const from = side < 0 ? strands.at(-1) : strands[0], edge = GAP_AT + side * (gap / 2);
      return [1, 2, 3].map((i) => {
        const deg = edge - side * (i * 5.2 - 2.2), r = mid + i * i * 1.7, a = (deg * Math.PI) / 180;
        return { x: Math.cos(a) * r, y: Math.sin(a) * r, turn: from.turn + (deg - edge) - side * i * 11, length: from.length * (1 - i * 0.06), thick: from.thick * (1 - i * 0.09) };
      });
    };
    const before = loose(1).reverse(), after = loose(-1);           // (the rope's first end lies under its first strand, its last end over its last)
    const a0 = ((GAP_AT - gap / 2 + 15) * Math.PI) / 180, a1 = ((GAP_AT + gap / 2 - 15) * Math.PI) / 180, r = mid + 9, pt = (a) => `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
    const arc = `M${pt(a0)}A${r} ${r} 0 0 1 ${pt(a1)}`, b0 = ((GAP_AT - gap / 2) * Math.PI) / 180, b1 = ((GAP_AT + gap / 2) * Math.PI) / 180, wide = `M${(Math.cos(b0) * r).toFixed(1)} ${(Math.sin(b0) * r).toFixed(1)}A${r} ${r} 0 0 1 ${(Math.cos(b1) * r).toFixed(1)} ${(Math.sin(b1) * r).toFixed(1)}`;
    return `<g class="rope open" data-rope="${esc(p.id)}">${before.map((t) => one(t, 'strand loose')).join('')}${strands.map((t) => one(t)).join('')}${after.map((t) => one(t, 'strand loose')).join('')}`
      + (closes ? `<path class="gap-hint" d="${arc}"/><path class="tie-here" data-crust="${esc(p.id)}" data-on="1" d="${wide}" stroke-width="${n(3.2)}"><title>${esc(words('pizzeria-close-title', { pizza: p.label }))}</title></path>` : '') + '</g>';
  }
  // The knot: the two ends crossed over each other and pulled tight, their tips sticking out from the pizza.
  const knot = `<g class="knot"${closes ? ` data-crust="${esc(p.id)}" data-on="0"` : ''} transform="${frame(GAP_AT)}"><g class="knot-in">`
    + `<ellipse class="strand" cx="${n(-0.62)}" cy="${n(-0.86)}" rx="${n(0.3)}" ry="${n(0.66)}" transform="rotate(-40 ${n(-0.62)} ${n(-0.86)})"/><ellipse class="strand" cx="${n(0.62)}" cy="${n(-0.86)}" rx="${n(0.3)}" ry="${n(0.66)}" transform="rotate(40 ${n(0.62)} ${n(-0.86)})"/>`
    + `<ellipse class="strand" rx="${n(1.02)}" ry="${n(0.74)}"/><ellipse class="strand" rx="${n(0.4)}" ry="${n(0.84)}" transform="rotate(26)"/>`
    + `<path class="strand-shine" d="M${n(-0.72)} ${n(-0.22)}q${n(0.24)} ${n(-0.3)} ${n(0.46)} ${n(-0.12)}M${n(0.36)} ${n(0.16)}q${n(0.22)} ${n(0.12)} ${n(0.38)} ${n(-0.1)}"/>`
    + (closes ? `<title>${esc(words('pizzeria-open-title', { pizza: p.label }))}</title>` : '') + '</g></g>';
  return `<g class="rope tied" data-rope="${esc(p.id)}">${strands.map((t) => one(t)).join('')}${knot}</g>`;
}
// What stands round a pizza's picture (the PizzaOven widget's two classes, read by plan.js as `frame`): an oven while the world says it is baking (a brick
// arch with a steel-rimmed mouth, the fire showing round the pizza and a gauge on top), an open cardboard box once the world says it is baked (the lid up
// behind it, grease under it). It is drawn behind the pizza, on the same scale (the pizza's viewBox is -120 to 120), so it stands out of the plate on every side.
function frameOf(p) {
  const k = String(p.id).replace(/\W/g, '_');
  if (p.frame === 'oven') {
    return `<svg class="frame oven-frame" viewBox="-150 -170 300 320" aria-hidden="true" focusable="false">`
      + `<defs><pattern id="brick-${k}" width="46" height="24" patternUnits="userSpaceOnUse"><rect width="46" height="24" fill="#b44a2c"/><path d="M0 0H46M0 12H46M23 0V12M0 12V24M46 12V24" class="mortar"/><path d="M3 3H20M27 3H43M-18 15H-3M5 15H20" class="brick-shine"/></pattern>`
      + `<radialGradient id="fire-${k}" r=".5"><stop offset=".84" stop-color="#3a1406"/><stop offset=".93" stop-color="#e2572b"/><stop offset="1" stop-color="#ffc247"/></radialGradient></defs>`
      + `<path class="oven-body" d="M-146 148V-30C-146 -128 -80 -166 0 -166C80 -166 146 -128 146 -30V148Z" fill="url(#brick-${k})"/>`
      + `<path class="oven-trim" d="M-146 148V-30C-146 -128 -80 -166 0 -166C80 -166 146 -128 146 -30V148Z"/>`
      + `<circle class="oven-mouth" r="136"/><circle class="oven-fire" r="130" fill="url(#fire-${k})"/><circle class="oven-rim" r="133"/>`
      + `<g class="gauge" transform="translate(0 -152)"><circle r="10"/><path d="M0 0L6 -6"/></g>`
      + `<path class="handle" d="M-44 143H44"/>`
      + '</svg>';
  }
  if (p.frame === 'box') {
    return `<svg class="frame box-frame" viewBox="-150 -200 300 350" aria-hidden="true" focusable="false">`
      + `<path class="lid" d="M-140 -132L-120 -196H120L140 -132Z"/><path class="lid-in" d="M-128 -138L-111 -188H111L128 -138Z"/><path class="lid-fold" d="M-124 -164H124"/><circle class="lid-mark" cx="0" cy="-163" r="9"/>`
      + `<rect class="box-front" x="-140" y="-136" width="280" height="286" rx="8"/><rect class="box-floor" x="-140" y="-140" width="280" height="280" rx="10"/><rect class="box-in" x="-130" y="-130" width="260" height="260" rx="6"/>`
      + `<path class="crease" d="M-140 -140L-118 -118M140 -140L118 -118M-140 140L-118 118M140 140L118 118"/>`
      + `<g class="grease"><circle cx="-60" cy="40" r="26"/><circle cx="52" cy="-30" r="22"/><circle cx="8" cy="78" r="18"/></g>`
      + '</svg>';
  }
  return '';
}
function pie(p) {
  const base = p.base, deep = base === 'deep', R = deep ? 100 : 97, crust = Math.max(deep ? 19 : base === 'thin' ? 9 : 13, p.rope ? 15 : 0), inner = R - crust;
  const rnd = seeded(seedOf(p.id));
  const on = p.toppings.map((t) => plan.toppings.find((x) => x.id === t.id)).filter(Boolean);
  const spreads = [...on.filter((t) => t.spread && t.sauce), ...on.filter((t) => t.spread && !t.sauce)], pieces = on.filter((t) => !t.spread);      // (a sauce lies under what melts on it)
  const fresh = (id) => (before && before.has(p.id) && !before.get(p.id).has(id) ? ' fresh' : '');
  let s = `<svg class="pie${p.closed ? ' closed' : ''}${base ? '' : ' baseless'}${p.rope ? ' roped' : ''}" viewBox="-120 -120 240 240" role="img" aria-label="${esc(p.label)}">`;
  s += '<circle class="board" r="116"/><circle class="board-ring" r="108"/>';
  if (deep) s += '<circle class="pan" r="108"/><circle class="pan-in" r="103"/>';
  if (base) {
    // (the crust: a ring in pieces. Closed, the pieces meet and it is whole; open, there are gaps the board shows through: a topping could still come in)
    const mid = R - crust / 2, circ = 2 * Math.PI * mid, n = 7, dash = circ / n, dashes = p.closed ? `${dash.toFixed(2)} 0` : `${(dash * 0.64).toFixed(2)} ${(dash * 0.36).toFixed(2)}`, turn = Math.round(rnd() * 40);
    s += `<circle class="dough" r="${p.closed ? R - 1 : inner + 1.5}"/>`;
    if (p.rope) s += rope(p, mid, crust, !p.closed && !!plan.terms.closure.closes);
    else {
      s += `<circle class="crust" r="${mid}" stroke-width="${crust}" stroke-dasharray="${dashes}" transform="rotate(${turn})"/>`;
      s += `<circle class="crust-shine" r="${(mid + crust * 0.16).toFixed(1)}" stroke-width="${Math.max(2, crust * 0.2).toFixed(1)}" stroke-dasharray="${dashes}" transform="rotate(${turn})"/>`;
    }
    if (!p.closed && plan.terms.closure.closes && !p.rope) s += `<circle class="open-edge" r="${R + 2.5}"/>`;
    if (p.closed) for (let i = 0; i < 7; i++) { const a = rnd() * Math.PI * 2; s += `<ellipse class="char" cx="${(Math.cos(a) * mid).toFixed(1)}" cy="${(Math.sin(a) * mid).toFixed(1)}" rx="${(2 + rnd() * 3).toFixed(1)}" ry="${(1.2 + rnd() * 1.6).toFixed(1)}" transform="rotate(${Math.round((a * 180) / Math.PI + 90)} ${(Math.cos(a) * mid).toFixed(1)} ${(Math.sin(a) * mid).toFixed(1)})"/>`; }
  } else {
    s += '<circle class="no-base" r="96"/>';
    // (a pizza with no base stated still wears the rope the world says it has, round the place a base would be)
    if (p.rope) s += rope(p, R - crust / 2, crust, !p.closed && !!plan.terms.closure.closes);
  }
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
  return `<span class="earned"><span class="badge ${cls}${b.mark ? ` mark-${b.mark}` : ''}" title="${esc(b.meaning)}">${b.mark ? `<i aria-hidden="true">${MARKS[b.mark]}</i>` : ''}${esc(b.label)}</span>${why(b.at)}</span>`;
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
  if (t.closure.closes) {
    const veg = p.vegetarian ? `<span class="earned"><span class="badge veg" title="${esc(p.vegetarian.meaning)}"><i aria-hidden="true">🌿</i>${esc(p.vegetarian.label)}</span>${why(p.vegetarian.at)}</span>`
      : p.nonVegetarian ? `<span class="earned"><span class="badge nonveg" title="${esc(p.nonVegetarian.meaning)}">${esc(p.nonVegetarian.label)}</span>${why(p.nonVegetarian.at)}</span>`
        : `<span class="badge unknown-veg" title="${esc(words('pizzeria-veg-unknown-why', { pizza: p.label }))}">${esc(words('pizzeria-veg-unknown'))}</span>`;
    closure = `<div class="closure ${p.closed ? 'is-closed' : 'is-open'}">${veg}`
      + `<span class="crust-says" title="${esc(words(p.closed ? 'pizzeria-crust-closed-why' : 'pizzeria-crust-open-why', { pizza: p.label }))}">${esc(words(p.closed ? 'pizzeria-crust-closed' : 'pizzeria-crust-open'))}</span>`
      + `<button type="button" class="crust-button" data-close="${esc(p.id)}" data-on="${p.closed ? '0' : '1'}" title="${esc(words(p.closed ? 'pizzeria-open-title' : 'pizzeria-close-title', { pizza: p.label }))}">${esc(words(p.closed ? 'pizzeria-open' : 'pizzeria-close'))}</button></div>`;
  }
  let oven = '';
  if (p.stage) oven = stageStrip(p);
  else if (p.oven) {
    const o = p.oven, full = ovensFull();
    oven = o.wentIn
      ? `<div class="bake ${o.baked ? 'done' : o.baking ? 'on' : 'unknown'}"><span class="bake-says" data-bake="${esc(p.id)}">${esc(bakeWords(p))}</span><button type="button" data-take-out="${esc(p.id)}" title="${esc(words('pizzeria-take-out-title', { pizza: p.label }))}">${esc(words('pizzeria-take-out'))}</button></div>`
      // (an oven the world calls full takes no other pizza: the button says so, in the oven's own numbers)
      : full ? `<div class="bake off full"><button type="button" disabled title="${esc(fullWords(full))}">${esc(words('pizzeria-oven-full-button'))}</button><span class="bake-says">${esc(fullWords(full))}</span></div>`
        : `<div class="bake off"><button type="button" data-bake-now="${esc(p.id)}" title="${esc(words('pizzeria-bake-title', { pizza: p.label, time: clockTime(worldNow(), { seconds: false }) }))}">${esc(words('pizzeria-bake'))}</button></div>`;
  }
  // Whose it is and the time it is promised by (the TableGuests and PromisedTime widgets): the guest, the class the world works out when the pizza is wrong
  // for them, and where the pizza stands against its time, each the world's own line.
  let ticket = '';
  if (p.for.length || p.promise || p.wrong) {
    const guests = p.for.map((g) => { const guest = plan.guests.find((x) => x.id === g.id); return `<span class="for-guest ${g.stated ? 'stated' : 'concluded'}" title="${esc(factWords(p.id, t.guests.for, g.id))}">${face(guest.image, guest.label)}<b>${esc(words('pizzeria-ticket-for', { guest: guest.label }))}</b>${guest.vegetarian ? `<span class="veg-mark" title="${esc(guest.vegetarian.label)}">🌿</span>` : ''}</span>`; }).join('');
    const wrong = p.wrong ? `<span class="earned"><span class="badge wrong" title="${esc(p.wrong.meaning)}">${esc(p.wrong.label)}</span>${why(p.wrong.at)}</span>` : '';
    const state = p.promise ? promiseState(p) : null;
    ticket = `<div class="ticket ${state?.kind ?? ''}" data-ticket="${esc(p.id)}">${guests}${wrong}`
      + (p.promise ? `<span class="promise"><b>${esc(words('pizzeria-ticket-promised', { time: clockTime(p.promise.by, { seconds: false }) }))}</b>${state.says ? `<span class="earned"><span class="promise-says" data-promise="${esc(p.id)}"${state.title ? ` title="${esc(state.title)}"` : ''}>${esc(state.says)}</span>${why(state.at)}</span>` : ''}</span>` : '') + '</div>';
  }
  // The rope: what makes a pizza one of the class is the class's own definition, and the button states it or takes it back.
  const twist = plan.ropeSays && t.rope.rope ? (p.ropeStated
    ? `<button type="button" class="twist on" data-untwist="${esc(p.id)}" title="${esc(words('pizzeria-untwist-title', { fact: ropeFactWords(p.id) }))}">${esc(words('pizzeria-untwist'))}</button>`
    : `<button type="button" class="twist" data-twist="${esc(p.id)}" title="${esc(words('pizzeria-twist-title', { fact: ropeFactWords(p.id) }))}">${esc(words('pizzeria-twist'))}</button>`) : '';
  const ingredients = p.ingredients.length ? `<p class="ingredients" title="${esc(propertyWords(t.ingredients.ingredient))}"><span>${esc(words('pizzeria-ingredients'))}</span> ${p.ingredients.map((i) => `<em class="${i.stated ? 'stated' : 'concluded'}">${esc(i.label)}</em>`).join(', ')}</p>` : '';
  return `<article class="pizza thing${clash}${p.oven?.baking ? ' baking' : ''}${p.oven?.baked ? ' baked' : ''}${p.stage?.stage ? ` stage-${p.stage.stage}` : ''}${p.delivered ? ' quiet' : ''}" data-thing="${esc(p.id)}" data-pizza="${esc(p.id)}" data-drop="pizza" data-drag="pizza">`
    + `<header><h3>${esc(p.label)}</h3>${from}${p.price != null ? `<span class="price-tag"><span class="price">${esc(money(p.price))}</span>${why(p.priceAt)}</span>` : ''}</header>`
    + `${ticket}<div class="plate${p.frame ? ` framed frame-${p.frame}` : ''}"${p.frame ? ` data-frame="${p.frame}"` : ''}>${frameOf(p)}${pie(p)}${p.base ? '' : `<span class="no-base-says">${esc(words('pizzeria-no-base'))}</span>`}</div>`
    + (p.clashes.length ? `<p class="clash-says">${p.clashes.map((c) => `<span>${esc(clashWords(c))}</span>${why(c.at)}`).join(' ')}</p>` : '')
    + `<div class="badges">${p.badges.map((b) => badge(b)).join('')}</div>${closure}`
    + `<div class="toppings">${baseChips}${chips || `<span class="none-yet">${esc(words('pizzeria-no-toppings'))}</span>`}</div>${ingredients}`
    + `<footer><button type="button" class="add" data-add-topping="${esc(p.id)}">+ ${esc(words('pizzeria-add-topping'))}</button>`
    + (t.crust.base ? `<button type="button" data-set-base="${esc(p.id)}">${esc(words('pizzeria-set-base'))}</button>` : '')
    + (t.origin.origin && plan.countries.length ? `<button type="button" data-set-country="${esc(p.id)}">${esc(words('pizzeria-set-country'))}</button>` : '')
    + (t.guests.for && plan.guests.length ? `<button type="button" data-set-guest="${esc(p.id)}">${esc(words('pizzeria-set-guest'))}</button>` : '')
    + `${twist}</footer>${oven}</article>`;
}
// Where a pizza is in its stages (the OrderStages widget: stages.js), under its picture: what the world says of its stage and the button that moves it on
// to the next (into the oven; delivered, from its box: from the oven to the box is the world's clock), and a Stage menu that moves it to any stage, back or
// on (a hand with no room to drag, and every stage a list away). A pizza the world puts in no stage, or in two, has only the menu: a move puts it in one.
function stageStrip(p) {
  const s = p.stage, time = (v) => clockTime(v, { seconds: false }), id = esc(p.id);
  const button = (to, key, cls = '', data = `data-move="${to}" data-of="${id}"`) => `<button type="button" class="${cls}" ${data} title="${esc(words(`${key}-title`, { pizza: p.label, time: time(worldNow()) }))}">${esc(words(key))}</button>`;
  const menu = `<button type="button" class="stage-menu" data-stage-menu="${id}" title="${esc(words('pizzeria-stage-menu-title', { pizza: p.label }))}">${esc(words('pizzeria-stage-menu'))} ▾</button>`;
  const says = (text, at) => `<span class="earned"><span class="bake-says"${at ? '' : ''}>${esc(text)}</span>${why(at)}</span>`;
  let body = '', kind = 'off';
  if (s.stage === 'preparing') {
    const full = ovensFull();
    body = full ? `<button type="button" disabled title="${esc(fullWords(full))}">${esc(words('pizzeria-oven-full-button'))}</button><span class="bake-says">${esc(fullWords(full))}</span>`
      : button('baking', 'pizzeria-bake', '', `data-bake-now="${id}"`);
  } else if (s.inOven) {
    kind = s.stage === 'baking' ? 'on' : 'unknown';
    body = `<span class="bake-says" data-bake="${id}">${esc(bakeWords(p))}</span>${why(s.at)}`;
  } else if (s.stage === 'boxed') body = says(words('pizzeria-boxed', { time: time(p.oven?.readyAt) }), s.at) + button('delivered', 'pizzeria-deliver');
  else if (s.stage === 'delivered') body = says(words('pizzeria-delivered-at', { time: time(s.moments.deliveredAt) }), s.at);
  return `<div class="bake ${kind} stage-${s.stage ?? 'none'}" data-stage="${esc(s.stage ?? 'none')}">${body}${menu}</div>`;
}
// The one change that moves a pizza to a stage (stages.js moveOps), with the oven it goes into where the world has ovens: the one named, else the first with
// room. { ops } or { ops: [], says } with why nothing can be said (every oven full, no bake time).
function moveOf(id, to, named = null) {
  const p = plan.pizzas.find((x) => x.id === id), t = T();
  if (!p?.stage) return { ops: [], says: '' };
  const intoOven = to === 'baking' && !p.inOven && t.room.bakes && plan.ovens.length;
  const o = intoOven ? ovenFor(named) : null;
  if (o?.full) return { ops: [], says: fullWords(o) };
  const stated = plan.ovens.filter((x) => x.bakes.some((b) => b.id === id && b.stated)).map((x) => x.id);
  const move = moveOps(id, p.stage, to, t.stages, { now: worldNow(), ovens: { bakes: t.room.bakes, into: o?.id ?? null, stated } });
  return move.refused ? { ops: [], says: words('pizzeria-no-bake-time', { pizza: p.label }) } : { ops: move.ops, says: words('pizzeria-move-says', { pizza: p.label, stage: classLabel(t.stages[to]) }) };
}
async function moveTo(id, to, named = null) {
  const m = moveOf(id, to, named);
  if (!m.ops.length) { if (m.says) say(m.says); return; }
  await edit(m.ops);
}
// The visualizer that shows the same stages as a board of their own (the catalog's: another visualizer that implements OrderStages), installed in the
// world's views when it is not there yet (as the + of the row of views does), then gone to.
async function boardOfStages() {
  const all = await api('GET', '/api/views'), mine = new URL(location.href).pathname;
  const pick = (list) => list.find((v) => v.implements?.includes('OrderStages') && v.page && !v.page.startsWith(mine));
  return { view: pick(all.views ?? []) ?? pick(all.available ?? []) ?? null, installed: !!pick(all.views ?? []) };
}
async function toBoard() {
  const { view: board, installed } = await boardOfStages();
  if (!board) return;
  if (!installed) await api('POST', '/api/world/edit', { ops: [{ op: 'view', id: board.id, on: true }] });
  if (self !== top) top.location.href = `/?stop=${encodeURIComponent(board.id)}`;
  else location.href = `${board.page}${location.search}`;
}
// The fact that makes a pizza one with a rope crust, in the world's own words (the value the class is defined over).
const ropeFactWords = (pizza) => `${labelOf(pizza)} ${propertyWords(plan.ropeSays.property)} ${plan.ropeSays.value}`;
// Where a pizza stands against the time it is promised by, from the world's own values and classes: { kind, says, title, at }. In the oven, the world says
// when it is ready and so whether that is on time or late. Not in the oven, it says the last moment the pizza can go in, and once that moment has gone,
// that it is too late. Between two looks the seconds left to that moment move on with the world's clock.
function promiseState(p) {
  const pr = p.promise, time = (v) => clockTime(v, { seconds: false });
  // (a span of whole minutes is said in minutes, any other as a clock reads it)
  const span = (seconds) => { const s = Math.abs(Math.round(seconds ?? 0)); return s % 60 === 0 ? words('pizzeria-base-minutes', { minutes: s / 60 }) : clockText(s); };
  if (pr.late) return { kind: 'late', says: words('pizzeria-ticket-late', { ready: time(p.oven?.readyAt), late: span(pr.secondsLate), time: time(pr.by) }), title: pr.late.meaning, at: pr.late.at };
  if (pr.onTime) return { kind: 'on-time', says: words('pizzeria-ticket-on-time', { ready: time(p.oven?.readyAt), spare: span(pr.secondsLate), time: time(pr.by) }), title: pr.onTime.meaning, at: pr.onTime.at };
  if (pr.tooLate) return { kind: 'late', says: words('pizzeria-ticket-too-late', { start: time(pr.goInBy), time: time(pr.by) }), title: pr.tooLate.meaning, at: pr.tooLate.at };
  if (pr.goInBy && pr.secondsPastStart != null && !p.oven?.wentIn) return { kind: 'waiting', says: words('pizzeria-ticket-go-in', { start: time(pr.goInBy), left: clockText(Math.max(0, -pr.secondsPastStart - passed(view.clock, readAt))) }), title: '', at: null };
  return { kind: '', says: '', title: '', at: null };
}
// The oven the world calls full, when every oven it has is full (a pizza has nowhere to go): its own numbers, for the words that say so.
const ovensFull = () => (plan.ovens.length && plan.ovens.every((o) => o.full) ? plan.ovens[0] : null);
const fullWords = (o) => words('pizzeria-oven-full-title', { oven: o.label, holds: o.holds ?? '', count: o.count ?? '' });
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
  return `<span class="chip topping thing ${kind?.stated === false ? 'concluded' : 'stated'}${t.spicy ? ' spicy' : ''}${t.clashes.length ? ' clash' : ''}" data-thing="${esc(t.id)}" data-topping="${esc(t.id)}" data-drag="topping" data-drop="topping" title="${esc(Tools.articled(title, kind?.label ?? ''))}">`
    + `${face(t.image, t.label)}<b>${esc(t.label)}</b>${kind && !kind.stated ? why(kind.at) : ''}${t.level ? `<span class="level" title="${esc(factWords(t.id, T().spice.spiciness, t.level.id))}">${chilies(t.level.heat) || esc(t.level.label)}</span>` : ''}`
    + `${t.spicy ? `<span class="spicy-mark" title="${esc(classLabel(T().spice.spicy))}">🔥</span>${why(t.spicyAt)}` : ''}${t.vegetarian ? `<span class="veg-mark" title="${esc(classLabel(T().closure.vegetarianTopping))}">🌿</span>${why(t.vegetarianAt)}` : ''}${usedBy(t.id, t.on, T().tray.toppingOf)}</span>`;
}
const impossibleWords = (u) => { const [a, b] = u.because[0] ?? [{ label: '' }, { label: '' }]; return [u.label, a.label, b.label].reduce((text, name) => Tools.articled(text, name), words('pizzeria-impossible', { class: u.label, a: a.label, b: b.label })); };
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
  }).join('') + '</div>'
    // (a class nothing can be, a kind of two classes that share no member: the world's own finding, said under the tubs it is about)
    + plan.impossible.map((u) => `<p class="impossible" data-impossible="${esc(u.class)}"><b>${esc(u.label)}</b> <span>${esc(impossibleWords(u))}</span>${why(u.at)}</p>`).join('');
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
  // The guests at the table (the TableGuests widget): each with the pizza the world says is theirs, and the leaf the world gives a vegetarian.
  shelf('table', words('pizzeria-table'), words('pizzeria-table-hint'), plan.guests, (g) => `<span class="chip guest thing${g.clashes.length ? ' clash' : ''}" data-thing="${esc(g.id)}" data-guest="${esc(g.id)}" data-drag="guest">${face(g.image, g.label)}<b>${esc(g.label)}</b>`
    + `${g.vegetarian ? `<span class="veg-mark" title="${esc(g.vegetarian.label)}">🌿</span>${why(g.vegetarian.at)}` : ''}<small>${esc(g.pizzas.length ? g.pizzas.map(labelOf).join(', ') : words('pizzeria-guest-no-pizza'))}</small></span>`);
}
function oven() {
  const box = $('oven'), t = T();
  box.hidden = !t.oven.wentIn || !plan.pizzas.length;
  if (box.hidden) return;
  const inside = plan.pizzas.filter((p) => p.inOven);
  const chip = (p) => `<span class="chip in-oven ${p.oven.baked ? 'done' : p.oven.baking ? 'on' : 'unknown'}" data-in-oven="${esc(p.id)}" data-drag="pizza">${face(p.image, p.label)}<b>${esc(p.label)}</b><small data-bake="${esc(p.id)}">${esc(bakeWords(p))}</small></span>`;
  const mouth = (items) => `<div class="mouth${items.some((p) => p.oven.baking) ? ' lit' : ''}">${items.map(chip).join('') || `<p class="hint">${esc(words('pizzeria-oven-empty'))}</p>`}</div>`;
  const head = `<h2>${esc(words('pizzeria-oven'))}<span id="oven-clock" class="oven-clock"></span></h2>`;
  if (!plan.ovens.length) { box.innerHTML = head + mouth(inside); return; }
  // The ovens the world has (the OvenRoom widget): each with the pizzas it bakes, how many it holds at once and how many are baking now (the world's own
  // count, which lets a pizza go when its time is up), and the word the world has for an oven with no room left. A pizza in no oven of the world's is listed last.
  const housed = new Set(plan.ovens.flatMap((o) => o.bakes.map((b) => b.id)));
  const rest = inside.filter((p) => !housed.has(p.id));
  box.innerHTML = head + plan.ovens.map((o) => {
    const its = inside.filter((p) => o.bakes.some((b) => b.id === p.id));
    const room = o.holds != null && o.count != null ? `<span class="earned"><span class="room" title="${esc(`${o.label} ${propertyWords(t.room.holds)}: ${o.holds}`)}">${esc(words('pizzeria-oven-room', { count: o.count, holds: o.holds }))}</span>${why(o.countAt)}</span>` : '';
    const full = o.full ? `<span class="earned"><span class="badge full" title="${esc(o.full.meaning)}">${esc(o.full.label)}</span>${why(o.full.at)}</span>` : '';
    const step = o.holds != null && t.room.holds ? `<span class="holds-step"><button type="button" data-holds="${esc(o.id)}" data-to="${o.holds - 1}" ${o.holds <= 1 ? 'disabled' : ''} title="${esc(words('pizzeria-oven-fewer', { oven: o.label, holds: o.holds - 1 }))}" aria-label="${esc(words('pizzeria-oven-fewer', { oven: o.label, holds: o.holds - 1 }))}">−</button>`
      + `<button type="button" data-holds="${esc(o.id)}" data-to="${o.holds + 1}" title="${esc(words('pizzeria-oven-more', { oven: o.label, holds: o.holds + 1 }))}" aria-label="${esc(words('pizzeria-oven-more', { oven: o.label, holds: o.holds + 1 }))}">+</button></span>` : '';
    return `<div class="oven-room thing${o.full ? ' full' : ''}${o.clashes.length ? ' clash' : ''}" data-thing="${esc(o.id)}" data-oven="${esc(o.id)}" data-drop="oven"><h3>${face(o.image, o.label)}<b>${esc(o.label)}</b>${room}${full}${step}</h3>${mouth(its)}</div>`;
  }).join('')
    // (a pizza that went into the oven and that no oven of the world's is said to bake: the world is right to count it in none, so it stands apart under
    // words that say so; dropped on an oven, the missing fact is said)
    + (rest.length ? `<div class="oven-room no-oven" title="${esc(words('pizzeria-oven-none-title'))}"><h3><b>${esc(words('pizzeria-oven-none'))}</b></h3>${mouth(rest)}</div>` : '');
}
// What is ice cream stands on the counter in the cold case, beside the pizzas: no pizza, and a topping can still be dropped on it (the world then has something to say).
const dessertCard = (d) => `<article class="dessert thing${d.clashes.length ? ' clash' : ''}" data-thing="${esc(d.id)}" data-dessert="${esc(d.id)}" data-drop="dessert"><h3>${esc(d.label)}</h3>`
  + `<div class="glass">${face(d.image, d.label)}</div><p class="cold-says"><b>${esc(words('pizzeria-cold'))}</b> ${esc(words('pizzeria-cold-hint'))}</p></article>`;
// The pizzas the world says were delivered move down, out of the counter, into a section of their own: closed until somebody opens it (and kept open or
// closed as the page is drawn again), each a quieter card with its Stage menu, so a pizza is moved back from here.
function delivered() {
  const box = $('delivered'), done = plan.pizzas.filter((x) => x.delivered);
  box.hidden = !done.length;
  if (box.hidden) { box.innerHTML = ''; return; }
  const open = box.querySelector('details')?.open ?? false;
  box.innerHTML = `<details${open ? ' open' : ''}><summary><h2>${esc(words('pizzeria-delivered', { count: done.length }))}</h2></summary><p class="hint">${esc(words('pizzeria-delivered-hint'))}</p>`
    + `<div class="counter delivered-counter">${done.map(pizzaCard).join('')}</div></details>`;
}
// The way to the board of stages, beside the counter's heading: shown when the catalog has one for this world.
let boardSeen = null;
async function boardLink() {
  const el = $('to-board');
  if (!plan.pizzas.some((x) => x.stage)) { el.hidden = true; return; }
  if (boardSeen === null) boardSeen = (await boardOfStages()).view;
  el.hidden = !boardSeen;
  if (boardSeen) { el.textContent = words('pizzeria-to-board', { board: boardSeen.label }); el.title = words('pizzeria-to-board-title', { board: boardSeen.label }); }
}
function clashList() {
  const box = $('clashes');
  box.hidden = !plan.clashes.length;
  if (box.hidden) return;
  box.innerHTML = `<h2>${esc(words(plan.clashes.length === 1 ? 'pizzeria-clash-one' : 'pizzeria-clash-many', { count: plan.clashes.length }))}</h2>`
    + `<ul>${plan.clashes.map((c) => `<li data-clash="${esc(c.subject)}"><span>${esc(clashWords(c))}</span>${why(c.at)}</li>`).join('')}</ul><p class="hint">${esc(words('pizzeria-clash-how'))}</p>`;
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
const tellParent = () => worldChanged();      // (the page around this one, or the browser's other pages: ../world-changes.js)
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
  const lines = Drag.active() || !BINDINGS.LinksOnHover ? [] : linksOf(id);      // (the links are the LinksOnHover widget's: drawn while the catalog says this picture implements it)
  Links.show(lines, [id, ...lines.flatMap((l) => [l.s, l.o])]);
  // (a topping pointed at lights its pieces on every pizza that has it, and a pizza its toppings in the tray)
  for (const el of main.querySelectorAll(`[data-piece="${CSS.escape(id)}"], [data-chip="${CSS.escape(id)}"]`)) el.classList.add('lit');
  for (const l of lines) for (const other of [l.s, l.o]) if (other !== id) main.querySelector(`[data-thing="${CSS.escape(other)}"]`)?.classList.add('lit');
} });
main.addEventListener('pointerover', (e) => { const el = e.target.closest?.('[data-thing]'); if (el && !Drag.active()) Pick.point(el.dataset.thing); });
main.addEventListener('pointerout', (e) => { const el = e.target.closest?.('[data-thing]'); if (el && !el.contains(e.relatedTarget) && Pick.hovered() === el.dataset.thing) Pick.point(null); });

// ------------------------------------------------------------------------------------------------ changing the world: one fact a gesture
async function edit(ops) {
  if (!ops?.length) return;
  try { await api('POST', '/api/world/edit', { ops }); say(''); } catch (e) { console.error(e); say(e.message); }
  await guard();
  tellParent();
}
const state = (subject, property, object) => ({ op: 'state', subject, property, object });
// The closure, as the one change it is: the toppings stated of the pizza are all it has (said), or that taken back.
const closeOps = (pizza, on) => [{ op: 'close', subject: pizza, property: T().closure.closes, on }];
// A pizza goes into the oven at the world's now; in a world that has ovens it goes into one of them, said in the same change (the oven bakes the pizza), so
// the oven counts it. Taken out, both are taken back.
const bakeOps = (pizza, oven) => [{ op: 'state', subject: pizza, property: T().oven.wentIn, value: worldNow() }, ...(oven && T().room.bakes ? [state(oven, T().room.bakes, pizza)] : [])];
const takeOutOps = (pizza) => {
  const p = plan.pizzas.find((x) => x.id === pizza);
  if (!p?.oven?.wentIn) return [];
  return [{ op: 'unstate', subject: pizza, property: T().oven.wentIn, value: p.oven.wentIn },
    ...plan.ovens.filter((o) => o.bakes.some((b) => b.id === pizza && b.stated)).map((o) => ({ op: 'unstate', subject: o.id, property: T().room.bakes, object: pizza }))];
};
// Which oven a pizza goes into when the gesture names none: the only one, or the first with room. None: the world has no oven, and only the time is said.
const ovenFor = (named) => (named ? plan.ovens.find((o) => o.id === named) : plan.ovens.find((o) => !o.full) ?? plan.ovens[0]) ?? null;
// The rope crust, stated or taken back: the value its class is defined over (plan.ropeSays, read from the world's own definition).
const twistOps = (pizza, on) => (plan.ropeSays ? [{ op: on ? 'state' : 'unstate', subject: pizza, property: plan.ropeSays.property, value: plan.ropeSays.value }] : []);
const holdsOps = (oven, n) => [{ op: 'state', subject: oven, property: T().room.holds, value: n }];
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
  if (src.kind === 'guest' && to.drop === 'pizza' && t.guests.for) return fact(to.pizza, t.guests.for, src.id);
  if (src.kind === 'pizza' && t.oven.wentIn) {
    const p = plan.pizzas.find((x) => x.id === src.id);
    if (to.drop === 'oven' && p?.stage && !p.inOven) return moveOf(src.id, 'baking', to.oven ?? null);
    if (to.drop === 'oven' && !p?.stage && !p?.oven?.wentIn) {
      // (an oven the world calls full takes no other pizza: the drop says why and states nothing)
      const o = ovenFor(to.oven);
      if (o?.full) return { ops: [], says: fullWords(o) };
      return { ops: bakeOps(src.id, o?.id), says: `${labelOf(src.id)} ${propertyWords(t.oven.wentIn)} ${clockTime(worldNow(), { seconds: false })}${o ? `: ${factWords(o.id, t.room.bakes, src.id)}` : ''}` };
    }
    // (a pizza already in the oven, in none of the world's ovens, dropped on one of them: that oven bakes it, the one fact that was missing)
    if (to.drop === 'oven' && p?.oven?.wentIn && to.oven && t.room.bakes && !p.bakedIn.length) {
      const o = ovenFor(to.oven);
      return o?.full ? { ops: [], says: fullWords(o) } : fact(o.id, t.room.bakes, src.id);
    }
    // (out of the oven, back onto the counter: the pizza has not gone in, so it is preparing again)
    if (to.drop === 'counter' && src.from === 'oven') return p?.stage ? moveOf(src.id, 'preparing') : { ops: takeOutOps(src.id), says: words('pizzeria-take-out-title', { pizza: labelOf(src.id) }) };
  }
  return null;
}
// A drag (../street/scene/dropfact.js, shared): a copy of the thing follows the pointer, whatever it would say something of is marked, and the fact is said in
// words before it is dropped.
const Drag = dropFact({ root: main, hint: $('drop-hint'), dropOf, onDrop: (ops) => edit(ops), started: () => Pick.point(null),
  sourceOf: (el) => ({ kind: el.dataset.drag, id: el.dataset.inOven ?? el.dataset.thing ?? el.dataset.chip, from: el.dataset.inOven ? 'oven' : null }),
  ghost: (src, el) => (src.kind === 'pizza' ? `<span class="mini">${el.querySelector('.pie')?.outerHTML ?? face(imageOf(src.id), labelOf(src.id))}</span><b>${esc(labelOf(src.id))}</b>` : `${face(imageOf(src.id), labelOf(src.id))}<b>${esc(labelOf(src.id))}</b>`) });

// A list beside a button (dropfact.js choose), for a hand with no room to drag: pick one and the fact is stated. Each line says the fact first.
async function pickFor(anchor, title, candidates, factOf) {
  const picked = await choose(anchor, title, candidates.map((c) => { const [s, p, o] = factOf(c.id); return { ...c, says: factWords(s, p, o), already: holdsStated(s, p, o) }; }));
  if (picked && !picked.already) { const [s, p, o] = factOf(picked.id); await edit([state(s, p, o)]); }
}
document.addEventListener('click', (e) => {
  if (Drag.justEnded() || !plan) return;
  // (the rope's gap, or its knot: pressed, the crust is closed or opened, the one change the button under the pizza makes)
  const ends = e.target.closest?.('[data-crust]');
  if (ends) { edit(closeOps(ends.dataset.crust, ends.dataset.on === '1')).catch((err) => { console.error(err); say(err.message); }); return; }
  const b = e.target.closest('button');
  // A click on a thing picks it, and a click on nothing in the picture lets it go (street/scene/pick.js, as in every visualizer; a press that became a
  // drag is not a click: Drag.justEnded, above). Its pencil and the buttons on it keep their own clicks. Until 2027-01-01 a click here picked nothing.
  if (!b && !e.target.closest?.('.pencil, #card-pop, #facts-bar, .choose') && main.contains(e.target)) {
    const el = e.target.closest?.('[data-thing]');
    if (el && main.contains(el)) Pick.pick(el.dataset.thing); else if (Pick.picked()) Pick.pick(null);
    return;
  }
  if (!b || !document.body.contains(b)) return;
  const d = b.dataset, t = T();
  const guardEdit = (ops) => edit(ops).catch((err) => { console.error(err); say(err.message); });
  if (d.takeOff) guardEdit([{ op: 'unstate', subject: d.of, property: t.pie.topping, object: d.takeOff }]);
  else if (d.close) guardEdit(closeOps(d.close, d.on === '1'));
  else if (d.bakeNow) {
    // (several ovens with room: which one is asked; one, or none in the world: no question)
    const staged = !!plan.pizzas.find((x) => x.id === d.bakeNow)?.stage;
    const bake = (oven) => (staged ? moveTo(d.bakeNow, 'baking', oven).catch((err) => { console.error(err); say(err.message); }) : guardEdit(bakeOps(d.bakeNow, ovenFor(oven)?.id)));
    const open = plan.ovens.filter((o) => !o.full);
    if (open.length > 1) choose(b, words('pizzeria-choose-oven', { pizza: labelOf(d.bakeNow) }), open.map((o) => ({ id: o.id, label: o.label, image: o.image, says: factWords(o.id, t.room.bakes, d.bakeNow) }))).then((picked) => { if (picked) bake(picked.id); });
    else bake(null);
  }
  else if (d.move) moveTo(d.of, d.move).catch((err) => { console.error(err); say(err.message); });
  else if (d.stageMenu) {
    const p = plan.pizzas.find((x) => x.id === d.stageMenu);
    choose(b, words('pizzeria-choose-stage', { pizza: p.label }), LANES.map((l) => ({ id: l.stage, label: classLabel(t.stages[l.stage]), image: null, says: moveOf(p.id, l.stage).says, already: p.stage.stage === l.stage })))
      .then((picked) => { if (picked && !picked.already) moveTo(p.id, picked.id).catch((err) => { console.error(err); say(err.message); }); });
  }
  else if (d.toBoard !== undefined) toBoard().catch((err) => { console.error(err); say(err.message); });
  else if (d.twist) guardEdit(twistOps(d.twist, true));
  else if (d.untwist) guardEdit(twistOps(d.untwist, false));
  else if (d.holds) guardEdit(holdsOps(d.holds, Number(d.to)));
  else if (d.setGuest) pickFor(b, words('pizzeria-choose-guest', { pizza: labelOf(d.setGuest) }), plan.guests.map((x) => ({ id: x.id, label: x.label, image: x.image })), (id) => [d.setGuest, t.guests.for, id]);
  else if (d.takeOut) guardEdit(takeOutOps(d.takeOut));      // (a world without the stages: in one with them, the Stage menu sends a pizza back to the counter)
  else if (d.addTopping) pickFor(b, words('pizzeria-choose-topping', { pizza: labelOf(d.addTopping) }), plan.toppings.map((x) => ({ id: x.id, label: x.label, image: x.image, note: x.level ? chilies(x.level.heat) : '' })), (id) => [d.addTopping, t.pie.topping, id]);
  else if (d.setBase) pickFor(b, words('pizzeria-choose-base', { pizza: labelOf(d.setBase) }), plan.bases.map((x) => ({ id: x.id, label: x.label, image: x.image })), (id) => [d.setBase, t.crust.base, id]);
  else if (d.setCountry) pickFor(b, words('pizzeria-choose-country', { pizza: labelOf(d.setCountry) }), plan.countries.map((x) => ({ id: x.id, label: x.label, image: x.image })), (id) => [d.setCountry, t.origin.origin, id]);
  else if (d.newIn) newOf(d.newIn, b);
  else if (d.newPizza !== undefined) newOf(t.pie.pizza, b);
});

// ------------------------------------------------------------------------------------------------ the world, looked at every couple of seconds
// What moves with the clock is painted on every look and every second between looks; the page is drawn again only when what the world says changed.
function paintClock() {
  if (!plan) return;
  const now = worldNow();
  const clock = $('oven-clock');
  if (clock && now) clock.textContent = clockTime(now, { seconds: !!view.clock?.running });
  // (the seconds a waiting pizza has left before it must go in move with the clock: the world's own count, moved on between looks)
  for (const p of plan.pizzas) {
    if (!p.promise) continue;
    const el = main.querySelector(`[data-promise="${CSS.escape(p.id)}"]`), says = promiseState(p).says;
    if (el && el.textContent !== says) el.textContent = says;
  }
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
  const timeless = { ...p, clock: null, pizzas: p.pizzas.map((x) => ({ ...x, oven: x.oven ? { ...x.oven, secondsLeft: null } : null, promise: x.promise ? { ...x.promise, secondsPastStart: x.promise.secondsPastStart == null ? null : 0 } : null,
    stage: x.stage ? { ...x.stage, since: null, toReady: null, bakedIfInAt: null } : null })) };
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
  $('counter').innerHTML = plan.pizzas.filter((x) => !x.delivered).map(pizzaCard).join('') + plan.desserts.map(dessertCard).join('') + (T().pie.pizza ? `<button type="button" class="new-pizza" data-new-pizza title="${esc(words('pizzeria-new-pizza'))}"><span>+</span>${esc(words('pizzeria-new-pizza'))}</button>` : '');
  delivered();
  boardLink().catch((e) => console.error(e));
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
  explainMarks(api).catch((e) => console.error(e));      // (the explainer every page of the world opens: dropfact.js)
}
const guard = () => look().catch((e) => { console.error(e); say(e.message); });
onWorldChanged(() => guard());      // (the page around says look, or another page of the browser changed the world: ../world-changes.js)
(function again() { setTimeout(() => { guard().then(again); }, view?.clock?.running ? 1000 : 2500); })();
const sized = () => { const r = main.getBoundingClientRect(); threads.setAttribute('width', r.width); threads.setAttribute('height', main.scrollHeight); threads.setAttribute('viewBox', `0 0 ${r.width} ${main.scrollHeight}`); };
(function frame() { sized(); if (plan && view?.clock?.running) paintClock(); Links.paint(); requestAnimationFrame(frame); })();
await guard();

// For the tests and the films: the plan, what a drop would say, the gestures by name, and the shared pieces' own handles.
window.pizzeria = {
  plan: () => plan, bindings: () => BINDINGS,
  point: (id) => Pick.point(id), pick: (id) => Pick.pick(id), picked: () => Pick.picked(),
  wouldSay: (kind, id, target) => dropOf({ kind, id }, document.querySelector(target))?.says ?? null,
  close: (pizza, on = true) => edit(closeOps(pizza, on)),
  bake: (pizza, oven) => (plan.pizzas.find((x) => x.id === pizza)?.stage ? moveTo(pizza, 'baking', oven) : edit(bakeOps(pizza, ovenFor(oven)?.id))),
  takeOut: (pizza) => (plan.pizzas.find((x) => x.id === pizza)?.stage ? moveTo(pizza, 'preparing') : edit(takeOutOps(pizza))),
  move: (pizza, to, oven) => moveTo(pizza, to, oven), wouldMove: (pizza, to) => moveOf(pizza, to).says, toBoard,
  twist: (pizza, on = true) => edit(twistOps(pizza, on)), holds: (oven, n) => edit(holdsOps(oven, n)),
  lightLinks: (chosen, quiet) => Links.light(chosen, view.links, quiet),
  facts: { open: (kind) => Facts.open(kind), pin: (key, on) => Facts.pin(key, on), chosen: () => Facts.chosen(), all: () => Facts.facts() },
  related: () => Links.lines().map((l) => ({ s: l.s, o: l.o, words: l.words, state: l.state })),
  look: guard,
};
