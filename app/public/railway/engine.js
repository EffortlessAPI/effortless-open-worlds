// One engine of the railway, drawn the same wherever it is drawn: on the map, in the control room's list, in its portrait and in the scenes (owner, 2026-12-31: "Samson looks
// like Samson everywhere ... You'd spot him before you read his name"). What it looks like is what the world says of it: its paint, and how much it weighs, so an engine of
// ninety tons is drawn bigger than one of thirty-eight. Pure: it gives SVG as text and touches no page.
//
//   engineArt({ paint, tons })   { svg, front, back, tall, chimney: { x, y }, cab: { x, y, r } }: drawn facing +x with the rails at y = 0, its middle at x = 0; `front` and `back` are how far it
//                                reaches each way. Its wheels are groups of class `wheel`, each with a `.spoke` to turn.
//   engineImage({ paint, tons }) the same as a whole <svg>, 64 by 64, for a list or a portrait
const INK = '#1c2430', IRON = '#2a3038', BRASS = '#d9b25a';
const rgb = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => `#${rgb(a).map((v, i) => Math.round(v + (rgb(b)[i] - v) * t).toString(16).padStart(2, '0')).join('')}`;
const isHex = (c) => /^#[0-9a-f]{6}$/i.test(String(c ?? ''));
// An engine the world says nothing of the paint or the weight of is drawn in iron grey, at a middling size.
const PLAIN = '#5b6673', MIDDLING = 55, BIG = 65;

export function engineArt({ paint = null, tons = null } = {}) {
  const main = isHex(paint) ? paint : PLAIN, t = Number.isFinite(Number(tons)) && tons !== null && tons !== '' ? Number(tons) : MIDDLING;
  const dark = mix(main, '#14202b', 0.34), deep = mix(main, '#14202b', 0.55), light = mix(main, '#ffffff', 0.42), big = t > BIG;
  // the size follows the weight, continuously: a small engine by its height, a big one by its length too
  const k = big ? 1.08 + Math.min(0.3, (t - BIG) / 100) : 0.72 + Math.max(0, Math.min(0.34, (t - 30) / 100));
  const p = [], put = (s) => p.push(s), edge = `stroke="${deep}" stroke-width="1" stroke-linejoin="round"`;
  const wheel = (x, r) => put(`<g class="wheel" transform="translate(${x} ${-r})"><circle r="${r}" fill="${IRON}"/><circle r="${(r - 1.3).toFixed(1)}" fill="none" stroke="#7a848e" stroke-width=".9"/><path class="spoke" d="M${-(r - 1.6)} 0H${r - 1.6}M0 ${-(r - 1.6)}V${r - 1.6}" stroke="#aab3bb" stroke-width="1.1"/><circle r="1.5" fill="${BRASS}"/></g>`);
  let front, back, tall, chimney, cab;
  if (big) {
    front = 47; back = 47; tall = 47; chimney = { x: 31, y: -47 }; cab = { x: -36.5, y: -32.5, r: 3.8 };
    put('<ellipse cx="0" cy="1" rx="48" ry="3.8" fill="#1b2a22" opacity=".22"/>');
    put(`<rect x="-45" y="-12" width="88" height="4.5" fill="${IRON}"/>`);                                                             // the frame
    put(`<path d="M-45 -12V-42H-20V-12Z" fill="${main}" ${edge}/><rect x="-44.5" y="-20" width="24" height="7.5" fill="${dark}"/>`);          // a tall cab
    put(`<rect x="-41" y="-38" width="15" height="12" rx="1.6" fill="#f6d68e"/><path d="M-33.5 -38V-26" stroke="${deep}" stroke-width="1.2"/>`);
    put(`<path d="M-49 -44.5Q-33 -49 -16 -44.5" fill="none" stroke="${IRON}" stroke-width="3.6" stroke-linecap="round"/>`);
    put(`<rect x="-21" y="-37" width="57" height="26" rx="10" fill="${main}" ${edge}/>`);                                               // the boiler, a great long one
    put(`<path d="M-15 -16.5H30" stroke="${dark}" stroke-width="7" stroke-linecap="round"/><path d="M-15 -33.4H28" stroke="${light}" stroke-width="2" stroke-linecap="round"/>`);
    for (const x of [-9, 4, 17]) put(`<path d="M${x} -36.6V-11.6" stroke="${BRASS}" stroke-width="1.7"/>`);
    put(`<path d="M-5 -36.5Q0 -46.5 5 -36.5Z" fill="${main}" ${edge}/><path d="M9 -36.5Q13 -43.5 17 -36.5Z" fill="${BRASS}" stroke="${deep}" stroke-width=".8"/>`);
    put(`<rect x="27" y="-37" width="14" height="25" rx="4" fill="${IRON}"/><path d="M25.5 -36V-44H36.5V-36Z" fill="${IRON}"/><rect x="23.5" y="-47" width="15" height="4.4" rx="1.6" fill="#3a434d"/>`);
    put(`<circle cx="41.5" cy="-27" r="4" fill="#fff3b0" stroke="${INK}" stroke-width="1.1"/>`);
    put(`<rect x="41" y="-15" width="4.5" height="7" fill="#c8432f"/><path d="M41 -8L51 1H35Z" fill="#4a535e"/>`);
    for (const x of [-34, -18, -2, 14]) wheel(x, 8);
    wheel(30, 5);
    put(`<path class="rod" d="M-34 -7.4H14" stroke="#cdd4da" stroke-width="2.4" stroke-linecap="round"/>`);
  } else {
    front = 33; back = 32; tall = 38; chimney = { x: 18, y: -38 }; cab = { x: -20, y: -24, r: 3.3 };
    put('<ellipse cx="0" cy="1" rx="33" ry="3.4" fill="#1b2a22" opacity=".2"/>');
    put(`<rect x="-31" y="-9.5" width="61" height="3.6" fill="${IRON}"/>`);
    put(`<path d="M-30 -9.5V-32H-10V-9.5Z" fill="${main}" ${edge}/><rect x="-29.5" y="-15" width="19" height="5" fill="${dark}"/>`);           // the cab
    put(`<rect x="-26" y="-28" width="12" height="9" rx="1.6" fill="#f6d68e"/><path d="M-34 -33.6Q-20 -37 -6.5 -33.6" fill="none" stroke="${IRON}" stroke-width="3.2" stroke-linecap="round"/>`);
    put(`<rect x="-10.5" y="-27" width="34" height="18" rx="8" fill="${main}" ${edge}/>`);                                                // the boiler
    put(`<rect x="-9" y="-20" width="21" height="11" rx="2" fill="${dark}"/><path d="M-5 -24.4H19" stroke="${light}" stroke-width="1.7" stroke-linecap="round"/>`);   // its water tank
    put(`<path d="M15 -26.6V-9.6" stroke="${BRASS}" stroke-width="1.5"/><path d="M-2 -26.6Q2.5 -35 7 -26.6Z" fill="${BRASS}" stroke="${deep}" stroke-width=".8"/>`);
    put(`<rect x="19" y="-26" width="8.5" height="16" rx="3" fill="${IRON}"/><path d="M14.6 -26L13.4 -36H22.6L21.4 -26Z" fill="${IRON}"/><rect x="11.8" y="-38.4" width="12.4" height="3.6" rx="1.5" fill="#3a434d"/>`);
    put(`<circle cx="27.8" cy="-18" r="3" fill="#fff3b0" stroke="${INK}" stroke-width="1"/><rect x="28" y="-11" width="3.2" height="5.5" fill="#c8432f"/><path d="M28 -6L36 .8H24.5Z" fill="#4a535e"/>`);
    for (const x of [-20, -3, 14]) wheel(x, 6.2);
    put(`<path class="rod" d="M-20 -5.8H14" stroke="#cdd4da" stroke-width="1.9" stroke-linecap="round"/>`);
  }
  return { svg: `<g transform="scale(${k.toFixed(3)})">${p.join('')}</g>`, front: front * k, back: back * k, tall: tall * k, chimney: { x: chimney.x * k, y: chimney.y * k }, cab: { x: cab.x * k, y: cab.y * k, r: cab.r * k }, big };
}

export function engineImage(of = {}) {
  const a = engineArt(of), s = Math.min(58 / (a.front + a.back + 8), 1.02), ground = a.big ? '#e9dcd2' : '#dcebf5';
  // (a big engine fills its frame and more; a small one stands in it with room round it)
  const fit = a.big ? s * 1.12 : s * 0.9;
  return `<svg viewBox="0 0 64 64"><rect width="64" height="64" fill="${ground}"/><rect y="50" width="64" height="14" fill="#b9cf9f"/><path d="M0 50.6H64" stroke="#56606b" stroke-width="2"/><g transform="translate(${(32 - ((a.front - a.back) / 2) * fit).toFixed(1)} 50) scale(${fit.toFixed(3)})">${a.svg}</g></svg>`;
}
