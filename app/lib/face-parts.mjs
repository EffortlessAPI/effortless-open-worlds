// The optional parts of a drawn face (portraits.mjs face(): { face: { ... } } of a world file, worlds/README.md "Portraits"): more shapes of hair,
// what somebody wears, what they hold, and a mood. Each is a small drawing in the face's own coordinates, a 64 by 64 picture with an adult's head a
// circle of 16.5 at (32, 29); a child's head is two lower, and what is worn moves with it. A face that names none of them is drawn without this file,
// so a picture a world already holds stays the picture it was.
const INK = '#2b2b33';

// ------------------------------------------------------------------ hair: { behind, front }, each (colour) => drawing; behind goes under the shoulders and the head
const CAP = 'M15.5 26 Q15.5 9.5 32 10.5 Q48.5 9.5 48.5 26 Q44.5 18.5 32 18.5 Q19.5 18.5 15.5 26 Z';        // (the short hair's own shape)
const cap = (c) => `<path d="${CAP}" fill="${c}"/>`;
const dots = (c, points, r) => points.map(([x, y, own]) => `<circle cx="${x}" cy="${y}" r="${own ?? r}" fill="${c}"/>`).join('');
const sides = (pairs) => pairs.flatMap(([x, y, r]) => [[32 - x, y, r], [32 + x, y, r]]);
export const MORE_HAIR = {
  bob: { behind: (c) => `<path d="M13 25 Q9.5 44 16 45.5 L48 45.5 Q54.5 44 51 25 Q48 9 32 9 Q16 9 13 25 Z" fill="${c}"/>`, front: cap },
  fringe: { behind: (c) => `<path d="M13 25 Q9 50 15 55 L49 55 Q55 50 51 25 Q48 9 32 9 Q16 9 13 25 Z" fill="${c}"/>`, front: (c) => `<path d="M15 30 Q13 9.5 32 9.5 Q51 9.5 49 30 L46 25.5 L18 25.5 Z" fill="${c}"/>` },
  ponytail: { behind: (c) => `<path d="M42 13 Q62 9 58.5 34 Q57 45 51 47 Q53.5 32 46 23 Z" fill="${c}"/>`, front: cap },
  pigtails: { behind: (c) => dots(c, sides([[22, 24, 7], [23.5, 33, 5]])) + dots('#e7536a', sides([[18.5, 21]]), 2.4), front: cap },
  wavy: { behind: (c) => dots(c, sides([[16, 22], [18, 30], [17.5, 38], [18.5, 46], [14, 51]]), 6) + `<rect x="17" y="16" width="30" height="36" fill="${c}"/>`, front: (c) => `<path d="M14.5 29 Q13 9 31 9 Q51 8 49.5 29 Q47 20 39 18 Q34 16.5 31 13.5 Q27 20 20 21 Q16 23 14.5 29 Z" fill="${c}"/>` },
  afro: { behind: (c) => `<circle cx="32" cy="23" r="22.5" fill="${c}"/>`, front: (c) => `<path d="M15 28 Q14 9 32 9 Q50 9 49 28 Q45 19 32 19 Q19 19 15 28 Z" fill="${c}"/>` },
  locs: { behind: (c) => [13, 17.5, 22, 42, 46.5, 51].map((x, i) => `<path d="M${x} 20 V${i % 2 ? 53 : 49}" stroke="${c}" stroke-width="4.2" stroke-linecap="round"/>`).join(''), front: (c) => cap(c) + [20, 26, 32, 38, 44].map((x) => `<path d="M${x} 12.5 V18.5" stroke="#ffffff" stroke-opacity=".18" stroke-width="1.2"/>`).join('') },
  swept: { behind: () => '', front: (c) => `<path d="M15.2 29 Q12 8 33 8.5 Q52 9 48.8 27 Q47 19 40 16 Q33 27 17.5 24.5 Z" fill="${c}"/>` },
  sidepart: { behind: () => '', front: (c) => `<path d="M15.4 27 Q13.5 10 25 10 Q28 7.5 38 8.5 Q51 10 48.6 27 Q47.5 20 44 17.5 Q33 19 25 14.5 Q21 20 15.4 27 Z" fill="${c}"/>` },
  quiff: { behind: () => '', front: (c) => `<path d="M15.6 26 Q14 14 20 11 Q24 3 38 3.5 Q46 4 45 11 Q50 15 48.4 26 Q46 19 42 17.5 Q31 20 22 17 Q17.5 20 15.6 26 Z" fill="${c}"/>` },
  flattop: { behind: () => '', front: (c) => `<path d="M15.6 26 L16 6.5 Q16 4.5 18 4.5 L46 4.5 Q48 4.5 48 6.5 L48.4 26 Q46 18 42 17.5 L22 17.5 Q18 18 15.6 26 Z" fill="${c}"/>` },
  buzz: { behind: () => '', front: (c) => `<path d="M15.5 25 Q16.5 12 32 12 Q47.5 12 48.5 25 Q45 17.5 32 17.5 Q19 17.5 15.5 25 Z" fill="${c}" fill-opacity=".82"/>` },
  receding: { behind: () => '', front: (c) => `<path d="M15.3 29 Q12.5 17 20 14.5 Q21.5 20 18.6 29 Z M48.7 29 Q51.5 17 44 14.5 Q42.5 20 45.4 29 Z M23 14.2 Q32 9.5 41 14.2 Q32 12.4 23 14.2 Z" fill="${c}"/>` },
  mohawk: { behind: () => '', front: (c) => `<path d="M26.5 19 Q25 4 32 1.5 Q39 4 37.5 19 Q32 16.5 26.5 19 Z" fill="${c}"/>` },
};
// Beards beyond the plain one (beard: true): over the whole jaw, and down to the chest. Each has its own mouth.
const BEARD_MOUTH = '<path d="M27.6 39.4 Q32 42.8 36.4 39.4" stroke="#d98a7c" stroke-width="2" fill="none" stroke-linecap="round"/>';
export const BEARDS = {
  full: (c) => `<path d="M15.6 29 Q15 48.6 32 49.4 Q49 48.6 48.4 29 Q46.4 35 41 35.2 Q36.4 33.4 32 35.2 Q27.6 33.4 23 35.2 Q17.6 35 15.6 29 Z" fill="${c}"/>${BEARD_MOUTH}`,
  long: (c) => `<path d="M15.6 29 Q15 46 22 54 Q27 61.5 32 61.5 Q37 61.5 42 54 Q49 46 48.4 29 Q46.4 35 41 35.2 Q36.4 33.4 32 35.2 Q27.6 33.4 23 35.2 Q17.6 35 15.6 29 Z" fill="${c}"/>${BEARD_MOUTH}`,
  stubble: (c) => `<path d="M16 32 Q17.4 45.6 32 46 Q46.6 45.6 48 32 Q45 37 40 36 Q32 33.6 24 36 Q19 37 16 32 Z" fill="${c}" fill-opacity=".28"/><path d="M27 38 Q32 42.5 37 38" stroke="#7a2e2e" stroke-width="1.7" fill="none" stroke-linecap="round"/>`,
};
// Hair that stands up has no room under a hat: it is the short hair there.
export const UNDER_A_HAT = { spiky: 'short', curly: 'short', bun: 'short', quiff: 'short', flattop: 'short', mohawk: 'buzz', afro: 'short' };

// ------------------------------------------------------------------ what is worn: name -> (colour, { skin, shirt }) => drawing. The first colour is the one it has when none is given.
const peaked = (crown, band, badge) => `<path d="M11.5 14 Q32 -2 52.5 14 L48.5 20 L15.5 20 Z" fill="${crown}"/><rect x="15.5" y="16.6" width="33" height="5" fill="${band}"/><path d="M16.5 21.4 Q32 18 47.5 21.4 Q44 26.4 32 26 Q20 26.4 16.5 21.4 Z" fill="#17171c"/><circle cx="32" cy="12.6" r="3" fill="${badge}"/>`;
const shoulders = (fill) => `<path d="M6 64 Q8 50.5 26 47.5 L38 47.5 Q56 50.5 58 64 Z" fill="${fill}"/>`;
// On the head (a hat covers the top of the hair).
const HATS = {
  hardhat: ['#f0b93a', (c) => `<path d="M14.5 21.5 Q14.5 5 32 5 Q49.5 5 49.5 21.5 Z" fill="${c}"/><path d="M28 5.2 h8 v16 h-8 Z" fill="#ffffff" fill-opacity=".45"/><rect x="10.5" y="20" width="43" height="4.4" rx="2.2" fill="${c}"/><rect x="10.5" y="22.6" width="43" height="1.8" rx=".9" fill="#000000" fill-opacity=".18"/>`],
  firehelmet: ['#c8362b', (c) => `<path d="M15.5 21 Q14.5 3.5 32 3.5 Q49.5 3.5 48.5 21 Z" fill="${c}"/><path d="M8.5 24.5 Q12 18.5 32 18.5 Q52 18.5 55.5 24.5 Q32 20.5 8.5 24.5 Z" fill="#8f231b"/><path d="M27 8 h10 v6 Q36 18.5 32 20 Q28 18.5 27 14 Z" fill="#f0c33a"/>`],
  chefhat: ['#ffffff', (c) => `<g fill="${c}" stroke="#c3ccd6" stroke-width="1"><circle cx="22.5" cy="9" r="7"/><circle cx="41.5" cy="9" r="7"/><circle cx="32" cy="7" r="7"/></g><path d="M20 10 h24 v12 Q32 18 20 22 Z" fill="${c}"/><path d="M19 15.5 v7 Q32 18.5 45 22.5 v-7" fill="${c}" stroke="#c3ccd6" stroke-width="1"/>`],
  nursecap: ['#ffffff', (c) => `<path d="M19 18 L22.5 6 Q32 3 41.5 6 L45 18 Q32 13 19 18 Z" fill="${c}" stroke="#c3ccd6" stroke-width="1"/><path d="M30.6 6.6 h2.8 v2.6 h2.6 v2.8 h-2.6 v2.6 h-2.8 v-2.6 h-2.6 v-2.8 h2.6 Z" fill="#d83a2b"/>`],
  policecap: ['#22355c', (c) => peaked(c, '#14203a', '#f0c33a')],
  pilotcap: ['#f4f6f9', (c) => peaked(c, '#1c2740', '#d9a92f') + '<path d="M22 13 h6.5 M35.5 13 h6.5" stroke="#d9a92f" stroke-width="2" stroke-linecap="round"/>'],
  drivercap: ['#4b5563', (c) => peaked(c, '#2f3742', '#c3ccd6')],
  gradcap: ['#23232b', (c) => `<path d="M18 13 v8 Q32 25.5 46 21 v-8 Z" fill="${c}"/><path d="M32 2.5 L57 11 L32 19.5 L7 11 Z" fill="${c}" stroke="#4a4a57" stroke-width=".8"/><path d="M32 11 L50.5 13.5 V23" stroke="#e3b12f" stroke-width="1.6" fill="none"/><circle cx="50.5" cy="24" r="2.2" fill="#e3b12f"/>`],
  strawhat: ['#e6bd60', (c) => `<path d="M20 18 Q19 4.5 32 4.5 Q45 4.5 44 18 Z" fill="${c}"/><path d="M19.8 13 h24.4 v4.5 h-24.4 Z" fill="#b6423b"/><ellipse cx="32" cy="18.8" rx="27" ry="4.6" fill="${c}"/><path d="M8 19.5 Q32 25 56 19.5" stroke="#b98f35" stroke-width="1.1" fill="none"/>`],
  sunhat: ['#e58fb0', (c) => `<path d="M19 18 Q18 5.5 32 5.5 Q46 5.5 45 18 Z" fill="${c}"/><path d="M5 24 Q12 14.5 32 14.5 Q52 14.5 59 24 Q32 17.5 5 24 Z" fill="${c}"/><path d="M19 15.6 Q32 12.4 45 15.6" stroke="#ffffff" stroke-width="2.4" fill="none"/>`],
  widehat: ['#8a5a2b', (c) => `<path d="M21 17 Q19 3.5 27 5 Q32 8 37 5 Q45 3.5 43 17 Z" fill="${c}"/><path d="M5 15 Q12 20 32 16 Q52 20 59 15 Q54 24.5 32 21.5 Q10 24.5 5 15 Z" fill="${c}"/><path d="M21 15.4 Q32 12.6 43 15.4" stroke="#3a2513" stroke-width="2" fill="none"/>`],
  bucket: ['#e8b92f', (c) => `<path d="M19 17 Q20 5.5 32 5.5 Q44 5.5 45 17 Z" fill="${c}"/><path d="M19 15 L10 24.5 Q32 17.5 54 24.5 L45 15 Q32 11.5 19 15 Z" fill="${c}"/><path d="M19 15.6 Q32 12 45 15.6" stroke="#000000" stroke-opacity=".22" stroke-width="1.4" fill="none"/>`],
  beanie: ['#3b6fb6', (c) => `<circle cx="32" cy="5" r="4" fill="#f4efe6"/><path d="M15 21 Q14.5 6 32 6 Q49.5 6 49 21 Z" fill="${c}"/><rect x="13.5" y="17" width="37" height="6.6" rx="3.3" fill="${c}"/><rect x="13.5" y="17" width="37" height="6.6" rx="3.3" fill="#ffffff" fill-opacity=".35"/>`],
  beret: ['#b6423b', (c) => `<path d="M14.5 20 Q8 14 16 9.5 Q26 3.5 42 6 Q56 9 52 17 Q50 21.5 41 18.5 Q28 14.5 14.5 20 Z" fill="${c}"/><path d="M32 5.5 L33.5 1.5" stroke="${c}" stroke-width="2.2" stroke-linecap="round"/>`],
  flatcap: ['#7b6a55', (c) => `<path d="M14 20.5 Q12 8.5 31 7.5 Q50 7 51 18 Q52 22 47 21.5 Q32 15.5 14 20.5 Z" fill="${c}"/><path d="M15 20.5 Q32 15 48 21 Q46 25.5 32 23 Q21 22 15 20.5 Z" fill="#000000" fill-opacity=".3"/>`],
  pillbox: ['#2f6f9b', (c) => `<path d="M19.5 17.5 L20.5 7 Q32 3.4 43.5 7 L44.5 17.5 Q32 12.6 19.5 17.5 Z" fill="${c}"/><path d="M19.8 14.6 Q32 9.8 44.2 14.6" stroke="#f0c33a" stroke-width="2" fill="none"/>`],
  tophat: ['#23232b', (c) => `<path d="M21 17 L19.5 1 Q32 -1 44.5 1 L43 17 Z" fill="${c}"/><path d="M20.8 12.4 h22.4 l-.4 3.6 h-21.6 Z" fill="#b6423b"/><ellipse cx="32" cy="17.4" rx="20" ry="3.4" fill="${c}"/>`],
  crown: ['#f0c33a', (c) => `<path d="M17.5 19 L15 5 L24 11 L32 2.5 L40 11 L49 5 L46.5 19 Q32 14 17.5 19 Z" fill="${c}" stroke="#b98a1c" stroke-width=".9"/><circle cx="32" cy="11.5" r="2.1" fill="#d83a2b"/><circle cx="23.5" cy="14" r="1.6" fill="#3b6fb6"/><circle cx="40.5" cy="14" r="1.6" fill="#3b9b6f"/>`],
  partyhat: ['#8a5bb6', (c) => `<path d="M19.5 19.5 L32 0 L44.5 19.5 Q32 14 19.5 19.5 Z" fill="${c}"/><path d="M26.4 8.8 L36.6 7.2 M23 14.2 L40.4 12.8" stroke="#f0c33a" stroke-width="2.4"/><circle cx="32" cy="3.4" r="3.2" fill="#e7536a"/>`],
  surgeoncap: ['#4fa9a4', (c) => `<path d="M14.8 23.5 Q12 6.5 32 6.5 Q52 6.5 49.2 23.5 Q32 15 14.8 23.5 Z" fill="${c}"/><path d="M15 21 Q32 12.6 49 21" stroke="#ffffff" stroke-opacity=".5" stroke-width="1.2" fill="none"/>`],
  cyclehelmet: ['#d8552b', (c) => `<path d="M14 21.5 Q13 5 32 5 Q51 5 50 21.5 Q32 16 14 21.5 Z" fill="${c}"/><path d="M24 7 Q21 12 21.5 18 M32 5.5 V17 M40 7 Q43 12 42.5 18" stroke="#ffffff" stroke-width="2.2" fill="none"/><path d="M16.5 24 Q18 42 29 45.6 M47.5 24 Q46 42 35 45.6" stroke="${INK}" stroke-width="1.3" fill="none"/>`],
  bandana: ['#d83a2b', (c) => `<path d="M48 19 L57 15.5 L54.5 21 L57.5 26 L48 22.5 Z" fill="${c}"/><path d="M15.2 24.5 Q13.5 10 32 10 Q50.5 10 48.8 24.5 Q32 15 15.2 24.5 Z" fill="${c}"/>` + dots('#ffffff', [[23, 16.5], [32, 13.6], [41, 16.5], [27.5, 13.2], [36.5, 13.2]], 1.1)],
  wig: ['#f3f1ea', (c) => `<g fill="${c}" stroke="#bfb9a8" stroke-width=".9">` + dots(c, sides([[17, 40], [18, 33], [17.5, 26], [15, 19], [10, 13.4]]), 4.8) + dots(c, [[32, 11]], 5.6) + `</g>`],
  turban: ['#e08a2e', (c) => `<path d="M14.6 25 Q9 4 32 4 Q55 4 49.4 25 Q43 14.5 32 20 Q21 14.5 14.6 25 Z" fill="${c}"/><path d="M15 20 Q24 10 44 7 M49 20 Q40 10 20 7 M32 19.6 V13" stroke="#000000" stroke-opacity=".2" stroke-width="1.5" fill="none"/>`],
  headscarf: ['#8a5bb6', (c) => `<path fill-rule="evenodd" d="M32 8 Q52.5 8 52 31 Q51.5 45 57 59 L7 59 Q12.5 45 12 31 Q11.5 8 32 8 Z M32 14.5 Q19.2 15 19 28.5 Q19.4 44 32 44.6 Q44.6 44 45 28.5 Q44.8 15 32 14.5 Z" fill="${c}"/><path d="M19.5 37 Q24 50 42 54 M45 34 Q44 44 36 47.5" stroke="#000000" stroke-opacity=".2" stroke-width="1.4" fill="none"/>`],
  spacehelmet: ['#f4f6f9', (c) => `<path d="M5 64 Q7 48 20 47 L44 47 Q57 48 59 64 Z" fill="${c}"/><circle cx="32" cy="28" r="22.5" fill="#bfe0f2" fill-opacity=".1" stroke="${c}" stroke-width="4.4"/><path d="M17 20 Q21 12 29 10.5" stroke="#ffffff" stroke-width="2.6" fill="none" stroke-linecap="round"/><rect x="24" y="53" width="16" height="8" rx="1.6" fill="#c3ccd6"/><circle cx="28" cy="57" r="1.5" fill="#d83a2b"/><circle cx="32.4" cy="57" r="1.5" fill="#3b9b6f"/><circle cx="36.6" cy="57" r="1.5" fill="#3b6fb6"/>`],
};
// Also on the head, with the hair as it is.
const ON_THE_HEAD = {
  headset: [INK, (c) => `<path d="M14.8 28 Q13.5 8.6 32 8.6 Q50.5 8.6 49.2 28" stroke="${c}" stroke-width="2.8" fill="none"/><rect x="11" y="24.5" width="6.4" height="11" rx="3" fill="${c}"/><rect x="46.6" y="24.5" width="6.4" height="11" rx="3" fill="${c}"/><path d="M49.8 35 Q49 43.4 39.5 42.4" stroke="${c}" stroke-width="1.7" fill="none"/><circle cx="38.6" cy="42.2" r="2.1" fill="${c}"/>`],
  headphones: ['#d83a2b', (c) => `<path d="M14.4 28 Q13 7.6 32 7.6 Q51 7.6 49.6 28" stroke="${INK}" stroke-width="3.4" fill="none"/><rect x="9.4" y="22.5" width="8.4" height="14" rx="4" fill="${c}"/><rect x="46.2" y="22.5" width="8.4" height="14" rx="4" fill="${c}"/>`],
  headband: ['#d83a2b', (c) => `<path d="M15.8 24.6 Q32 14.6 48.2 24.6 L49 20 Q32 9.6 15 20 Z" fill="${c}"/>`],
  headlamp: ['#4b5563', (c) => `<path d="M15.8 23 Q32 14 48.2 23 L48.8 19.6 Q32 10 15.2 19.6 Z" fill="${c}"/><circle cx="32" cy="15.4" r="4.6" fill="#ffe98a" stroke="${c}" stroke-width="1.6"/>`],
  visor: ['#3b9b6f', (c) => `<path d="M15.8 22.6 Q32 13.4 48.2 22.6 L48.8 19 Q32 9.6 15.2 19 Z" fill="${c}"/><path d="M15.5 22.4 Q32 13 48.5 22.4 Q54 25 50 27 Q32 19.5 14 27 Q10 25 15.5 22.4 Z" fill="${c}" fill-opacity=".8"/>`],
};
// On the face.
const ON_THE_FACE = {
  sunglasses: ['#23232b', (c) => `<path d="M18.5 26.5 h27 M19 26.5 h11.5 v4 q-1 5.5 -5.8 5.5 q-5 0 -5.7 -5.5 Z M33.5 26.5 h11.5 v4 q-.7 5.5 -5.7 5.5 q-4.8 0 -5.8 -5.5 Z" fill="${c}" stroke="${c}" stroke-width="1.3" stroke-linejoin="round"/><path d="M22 28.5 l3 0 M36.5 28.5 l3 0" stroke="#ffffff" stroke-opacity=".55" stroke-width="1.4" stroke-linecap="round"/>`],
  goggles: ['#5fb6d9', (c) => `<path d="M15.6 29.4 h33" stroke="${INK}" stroke-width="2.6"/><rect x="18.6" y="23.8" width="26.8" height="12.4" rx="6" fill="${c}" fill-opacity=".5" stroke="${INK}" stroke-width="1.8"/><path d="M23 27 l4 0" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/>`],
  mask: ['#9fd3e0', (c) => `<path d="M17.5 31 L21 34 M46.5 31 L43 34" stroke="#ffffff" stroke-width="1.2"/><path d="M20 34 Q32 29.5 44 34 L43 41 Q32 49.5 21 41 Z" fill="${c}"/><path d="M22.5 37 Q32 34 41.5 37 M23.5 40.4 Q32 38 40.5 40.4" stroke="#ffffff" stroke-opacity=".8" stroke-width="1.1" fill="none"/>`],
  weldmask: ['#4b5563', (c) => `<path d="M14.5 14 Q32 4 49.5 14 L48.5 37 Q42 50 32 50 Q22 50 15.5 37 Z" fill="${c}"/><rect x="20.5" y="22" width="23" height="11" rx="2" fill="#1b2a24"/><rect x="22.5" y="24" width="19" height="7" rx="1" fill="#3fae7a"/><path d="M25 30 l5 -5" stroke="#ffffff" stroke-opacity=".65" stroke-width="1.6"/><path d="M26 39 h12 M27.5 42.6 h9" stroke="#000000" stroke-opacity=".3" stroke-width="1.5"/>`],
  clownnose: ['#e2382d', (c) => `<circle cx="32" cy="34.4" r="3.6" fill="${c}"/>`],
  facepaint: ['#3b9b6f', (c) => `<path d="M25.5 23.6 L28 30 L25.5 36.6 L23 30 Z M38.5 23.6 L41 30 L38.5 36.6 L36 30 Z" fill="${c}" fill-opacity=".8"/>`],
};
// On the shoulders, over the shirt and under the head.
const ON_THE_BODY = {
  labcoat: ['#f7fafc', (c) => `<path d="M6 64 Q8 50.5 25 47.5 L32 61 L39 47.5 Q56 50.5 58 64 Z" fill="${c}"/><path d="M25 47.5 L21.5 53.5 L26 55 L31.6 64 M39 47.5 L42.5 53.5 L38 55 L32.4 64" stroke="#b7c3cf" stroke-width="1.1" fill="none"/>`],
  suit: [null, (c, { shirt }) => `<path d="M25.5 46.5 L32 50 L38.5 46.5 L35.5 64 L28.5 64 Z" fill="#ffffff"/><path d="M25 46.6 L19.5 51.5 L22.5 55 L20.8 56.5 L29.6 64 L30 64 L26.5 50 Z M39 46.6 L44.5 51.5 L41.5 55 L43.2 56.5 L34.4 64 L34 64 L37.5 50 Z" fill="${c ?? shirt}"/><path d="M25 46.6 L19.5 51.5 L22.5 55 L20.8 56.5 L29.6 64 L30 64 L26.5 50 Z M39 46.6 L44.5 51.5 L41.5 55 L43.2 56.5 L34.4 64 L34 64 L37.5 50 Z" fill="#000000" fill-opacity=".28"/>`],
  collar: ['#ffffff', (c) => `<path d="M25.5 46 L32 51 L28 57 L21.6 49.4 Z M38.5 46 L32 51 L36 57 L42.4 49.4 Z" fill="${c}" stroke="#00000022" stroke-width=".8"/>`],
  tie: ['#b6423b', (c) => `<path d="M29.6 49.4 L34.4 49.4 L33.6 52.6 L35.4 64 L28.6 64 L30.4 52.6 Z" fill="${c}"/><path d="M30.2 52.8 h3.6" stroke="#000000" stroke-opacity=".3" stroke-width="1"/>`],
  bowtie: ['#23232b', (c) => `<path d="M32 51 L25 47 V55 Z M32 51 L39 47 V55 Z" fill="${c}"/><circle cx="32" cy="51" r="1.9" fill="${c}"/>`],
  scrubs: [null, (c, { skin }) => `<path d="M26 46.5 L32 56 L38 46.5 Z" fill="${skin}"/><path d="M25.4 46.5 L32 56.8 L38.6 46.5" stroke="#000000" stroke-opacity=".28" stroke-width="1.8" fill="none"/>`],
  stethoscope: [INK, (c) => `<path d="M24.4 47.4 Q22.5 59 31.5 59.4 Q40.5 59 39.6 47.4" stroke="${c}" stroke-width="2.1" fill="none"/><circle cx="31.6" cy="60" r="3.1" fill="#c3ccd6" stroke="${c}" stroke-width="1.5"/>`],
  apron: ['#f4efe6', (c) => `<path d="M24.5 52 L23.5 47.6 M39.5 52 L40.5 47.6" stroke="${c}" stroke-width="2.6"/><path d="M22.5 51.5 Q32 55 41.5 51.5 L46 64 L18 64 Z" fill="${c}"/><path d="M22.5 51.5 Q32 55 41.5 51.5" stroke="#00000022" stroke-width="1" fill="none"/>`],
  overalls: ['#3b5f9b', (c) => `<path d="M23.5 57 L19.5 48.6 M40.5 57 L44.5 48.6" stroke="${c}" stroke-width="4"/><path d="M21.5 54.5 h21 l2 9.5 h-25 Z" fill="${c}"/><circle cx="23.8" cy="56.6" r="1.4" fill="#f0c33a"/><circle cx="40.2" cy="56.6" r="1.4" fill="#f0c33a"/>`],
  vest: ['#f08a2b', (c) => `<path d="M8.6 64 Q10 52.5 21.5 48.8 L29 64 Z M55.4 64 Q54 52.5 42.5 48.8 L35 64 Z" fill="${c}"/><path d="M15.5 50.8 L20.5 64 M48.5 50.8 L43.5 64" stroke="#f6f27a" stroke-width="3"/>`],
  stripes: ['#ffffff', (c) => [14, 21, 43, 50].map((x) => `<path d="M${x} ${x < 20 || x > 45 ? 53.5 : 50} V64" stroke="${c}" stroke-width="3"/>`).join('') + `<path d="M28.6 52 V64 M35.4 52 V64" stroke="${c}" stroke-width="3"/>`],
  neckerchief: ['#d83a2b', (c) => `<path d="M23 46.6 Q32 53 41 46.6 L42 50.6 Q36 55 34 54.6 L36.5 61 L32 57.6 L27.5 61 L30 54.6 Q28 55 22 50.6 Z" fill="${c}"/>`],
  scarf: ['#d8552b', (c) => `<path d="M21 46.5 Q32 53.5 43 46.5 L44.5 51.5 Q32 59 19.5 51.5 Z" fill="${c}"/><path d="M36 53 L43 52 L45 64 L37.5 64 Z" fill="${c}"/><path d="M37.6 60.6 h7" stroke="#ffffff" stroke-opacity=".55" stroke-width="1.6"/>`],
  clerical: ['#23232b', (c) => `${shoulders(c)}<path d="M25.6 46 Q32 51 38.4 46 L39 49.6 Q32 54 25 49.6 Z" fill="${c}"/><path d="M29.2 48 h5.6 v3.8 h-5.6 Z" fill="#ffffff"/>`],
  robe: ['#23232b', (c) => `${shoulders(c)}<path d="M26.5 46.5 L32 50 L37.5 46.5 L38.4 50 L32 53 L25.6 50 Z M29.6 51.6 L32 52.8 L31.4 62 L27.4 62 Z M34.4 51.6 L32 52.8 L32.6 62 L36.6 62 Z" fill="#ffffff"/>`],
  hoodie: [null, () => `<path d="M17.5 50.6 Q32 62 46.5 50.6 Q42 44.6 38 46 Q32 51.6 26 46 Q22 44.6 17.5 50.6 Z" fill="#000000" fill-opacity=".25"/><path d="M28.4 54 v7 M35.6 54 v7" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round"/>`],
  chefjacket: ['#ffffff', (c) => `${shoulders(c)}<path d="M25.6 46.5 L32 51.5 L38.4 46.5 L40 50.5 L32 56 L24 50.5 Z" fill="${c}" stroke="#b7c3cf" stroke-width="1"/>` + dots('#7c8896', [[28, 57.4], [36, 57.4], [28, 62], [36, 62]], 1.3)],
  chain: ['#e3b12f', (c) => dots(c, [[21, 50], [23, 54], [26, 57.4], [43, 50], [41, 54], [38, 57.4]], 2) + `<circle cx="32" cy="59.6" r="4" fill="${c}" stroke="#a87b12" stroke-width="1"/>`],
  medal: ['#e3b12f', (c) => `<path d="M25 47 L32 57 L39 47" stroke="#3b6fb6" stroke-width="3" fill="none"/><circle cx="32" cy="58.6" r="4.4" fill="${c}" stroke="#a87b12" stroke-width="1"/>`],
  pearls: ['#ffffff', (c) => dots(c, [[24.6, 48.6], [27, 51], [30, 52.4], [34, 52.4], [37, 51], [39.4, 48.6]], 1.7)],
  badge: ['#f0c33a', (c) => `<path d="M43.5 52.4 L45 55.4 L48.4 55.8 L46 58.2 L46.6 61.6 L43.5 60 L40.4 61.6 L41 58.2 L38.6 55.8 L42 55.4 Z" fill="${c}"/>`],
  lanyard: ['#3b6fb6', (c) => `<path d="M25.4 47.4 L32 57 L38.6 47.4" stroke="${c}" stroke-width="1.8" fill="none"/><rect x="27.4" y="56" width="9.2" height="7" rx="1" fill="#ffffff"/><path d="M29.4 58.6 h5 M29.4 60.6 h3.4" stroke="#7c8896" stroke-width="1"/>`],
  whistle: ['#c3ccd6', (c) => `<path d="M25.4 47.4 L31 57 M38.6 47.4 L33 57" stroke="#d83a2b" stroke-width="1.5"/><path d="M28.6 56.4 h9.4 v2.6 h-3 a3.4 3.4 0 1 1 -6.4 0 Z" fill="${c}"/>`],
  tapemeasure: ['#f0c93a', (c) => `<path d="M25 46.6 Q20 50 20.5 64 M39 46.6 Q44 50 43.5 64" stroke="${c}" stroke-width="4" fill="none"/><path d="M18.6 55 h2 M18.6 59 h2 M43.6 55 h2 M43.6 59 h2" stroke="${INK}" stroke-width="1"/>`],
};
export const WEARS = { ...Object.fromEntries(Object.keys(HATS).map((k) => [k, 'hat'])), ...Object.fromEntries(Object.keys(ON_THE_HEAD).map((k) => [k, 'head'])), ...Object.fromEntries(Object.keys(ON_THE_FACE).map((k) => [k, 'face'])), ...Object.fromEntries(Object.keys(ON_THE_BODY).map((k) => [k, 'body'])) };
const WORN = { ...HATS, ...ON_THE_HEAD, ...ON_THE_FACE, ...ON_THE_BODY };
export const worn = (name, color, context) => WORN[name][1](color ?? WORN[name][0], context);

// ------------------------------------------------------------------ what is held: name -> a drawing 20 by 20, at the front of the right shoulder, in a hand
const WOOD = '#a8703a', STEEL = '#8996a5', PAPER = '#ffffff';
export const HOLDS = {
  calculator: `<rect x="3" y="0" width="14" height="19" rx="2" fill="#3a4250"/><rect x="5" y="2.4" width="10" height="4" fill="#bfe3c4"/>` + [0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => `<rect x="${5 + c * 3.6}" y="${8.4 + r * 3.3}" width="2.6" height="2.2" fill="${c === 2 ? '#f0933a' : '#e9edf2'}"/>`)).join(''),
  book: `<path d="M1 3 Q6 0 10 3 Q14 0 19 3 V17 Q14 14 10 17 Q6 14 1 17 Z" fill="#3b6fb6"/><path d="M2.6 3.6 Q6.5 1.6 9.4 4 V15 Q6.5 13 2.6 14.6 Z M17.4 3.6 Q13.5 1.6 10.6 4 V15 Q13.5 13 17.4 14.6 Z" fill="${PAPER}"/>`,
  books: `<rect x="1" y="13" width="18" height="5" rx="1" fill="#b6423b"/><rect x="2.5" y="8" width="16" height="5" rx="1" fill="#3b9b6f"/><rect x="0.5" y="3" width="16" height="5" rx="1" fill="#3b6fb6"/><path d="M3 15.5 h12 M4.5 10.5 h11 M2.5 5.5 h11" stroke="#ffffff" stroke-width="1.2"/>`,
  ledger: `<rect x="2" y="0" width="16" height="19" rx="1.4" fill="#2f6b4f"/><rect x="4.6" y="2" width="11.6" height="15" fill="${PAPER}"/><path d="M6 5 h9 M6 8 h9 M6 11 h9 M6 14 h9" stroke="#9fb4c6" stroke-width="1"/><path d="M11.6 3 v13" stroke="#d83a2b" stroke-width="1"/>`,
  paper: `<path d="M3 0 h10 l4 4 v15 h-14 Z" fill="${PAPER}" stroke="#9aa7b5" stroke-width="1"/><path d="M6 7 h8 M6 10 h8 M6 13 h5" stroke="#5b6b7c" stroke-width="1.3"/>`,
  plans: `<rect x="0" y="3" width="20" height="14" fill="#2f6fa8"/><path d="M3 6 h6 v5 h-6 Z M9 8.5 h7 v5.5 h-10 v-3" stroke="#ffffff" stroke-width="1.1" fill="none"/>`,
  wrench: `<path d="M4 18 L12.4 8.6" stroke="${STEEL}" stroke-width="4" stroke-linecap="round"/><path d="M10 9.6 A5.6 5.6 0 0 1 16.4 1 L14 4.4 L15.6 6.8 L19.2 6 A5.6 5.6 0 0 1 10 9.6 Z" fill="${STEEL}"/>`,
  hammer: `<path d="M4 19 L12 7" stroke="${WOOD}" stroke-width="3.2" stroke-linecap="round"/><path d="M5.6 4.4 L9 .4 L19 7.6 L16.6 11 L12.8 8.4 Z" fill="#4b5563"/>`,
  brush: `<path d="M3.5 18 L11 9.5" stroke="${WOOD}" stroke-width="2.8" stroke-linecap="round"/><path d="M9.4 8.6 L12.4 11.6" stroke="${STEEL}" stroke-width="3"/><path d="M11 7.4 Q13 2 19 0 Q17.6 7 13.4 10 Z" fill="#3b6fb6"/>`,
  roller: `<path d="M5 19 V12 H15 V8" stroke="${STEEL}" stroke-width="1.8" fill="none"/><path d="M5 19 V14" stroke="#d83a2b" stroke-width="3.4" stroke-linecap="round"/><rect x="1" y="1" width="17" height="7" rx="2" fill="#f0b93a"/>`,
  palette: `<path d="M10 2 Q20 2 19.6 10 Q19 14 14.6 13 Q12 12.6 12.4 15.4 Q12.8 18.6 9 18.6 Q0.4 18 0.6 10 Q1 2 10 2 Z" fill="#d9a870"/><circle cx="6" cy="7" r="1.9" fill="#d83a2b"/><circle cx="11" cy="5.4" r="1.9" fill="#3b6fb6"/><circle cx="15.6" cy="8" r="1.9" fill="#3b9b6f"/><circle cx="5" cy="12.4" r="1.9" fill="#f0c33a"/>`,
  scissors: `<path d="M6.6 13 L14.4 0.6 M13.4 13 L5.6 0.6" stroke="${STEEL}" stroke-width="2.4" stroke-linecap="round"/><circle cx="5" cy="15.6" r="3" fill="none" stroke="#d83a2b" stroke-width="2"/><circle cx="15" cy="15.6" r="3" fill="none" stroke="#d83a2b" stroke-width="2"/>`,
  flowers: `<path d="M10 19 L10 9 M10 19 L5 8 M10 19 L15 8" stroke="#3b8b4f" stroke-width="1.6"/><circle cx="4.6" cy="6.4" r="3.6" fill="#e7536a"/><circle cx="15.4" cy="6.4" r="3.6" fill="#f0c33a"/><circle cx="10" cy="4" r="4" fill="#8a5bb6"/><g fill="#fff7e6"><circle cx="4.6" cy="6.4" r="1.2"/><circle cx="15.4" cy="6.4" r="1.2"/><circle cx="10" cy="4" r="1.3"/></g>`,
  plant: `<path d="M4 11 h12 l-2 8 h-8 Z" fill="#b5651d"/><path d="M10 11 V5 M10 8 Q3 8 2.6 2 Q9 2 10 8 Q11 1 17.6 1.4 Q17 7.6 10 8" fill="#3b9b6f" stroke="#2c7a55" stroke-width="1"/>`,
  parcel: `<rect x="1" y="3" width="18" height="15" rx="1" fill="#c8935a"/><path d="M8 3 h4 v15 h-4 Z" fill="#e9cfa0"/><path d="M1 7.4 h18" stroke="#9a6a38" stroke-width="1"/>`,
  letter: `<rect x="0.5" y="4" width="19" height="13" rx="1" fill="${PAPER}" stroke="#7c8896" stroke-width="1.2"/><path d="M1 5 L10 12 L19 5" stroke="#7c8896" stroke-width="1.3" fill="none"/>`,
  tray: `<ellipse cx="10" cy="15" rx="10" ry="2.6" fill="${STEEL}"/><path d="M5 5 h6 l-1.4 5 h-3.2 Z" fill="#b6423b"/><path d="M8 10 v4 M5.6 14 h4.8" stroke="#dfe6ec" stroke-width="1.3"/><rect x="12.6" y="8" width="4" height="6" fill="#f0c33a"/>`,
  cup: `<path d="M3 5 h12 l-1 13 h-10 Z" fill="${PAPER}" stroke="#c3ccd6" stroke-width="1"/><path d="M3.4 9 h11.2 l-.4 5 h-10.4 Z" fill="#8a5a2b"/><rect x="2" y="2.6" width="14" height="3" rx="1" fill="#5a3a22"/>`,
  microphone: `<path d="M4 19 L10.4 9.6" stroke="#4b5563" stroke-width="3.6" stroke-linecap="round"/><circle cx="13.6" cy="5.6" r="5" fill="#7c8896"/><path d="M10 3.4 L17 8.4 M12.6 1 L18 5.4" stroke="#dfe6ec" stroke-width="1"/>`,
  magnifier: `<path d="M3 18.6 L8 12.4" stroke="${WOOD}" stroke-width="3.4" stroke-linecap="round"/><circle cx="12" cy="7" r="6" fill="#d5ecf7" fill-opacity=".85" stroke="#3a4250" stroke-width="2"/>`,
  scales: `<path d="M10 1 V17 M5 18 h10 M2 4.4 h16" stroke="#c99a25" stroke-width="2"/><path d="M-.6 11 a4 3.4 0 0 0 7.2 0 Z M13.4 11 a4 3.4 0 0 0 7.2 0 Z" fill="#e3b12f"/><path d="M3 4.4 L-.4 11 M3 4.4 L6.4 11 M17 4.4 L13.6 11 M17 4.4 L20.4 11" stroke="#c99a25" stroke-width=".9"/>`,
  key: `<circle cx="6" cy="6" r="4.4" fill="none" stroke="#e3b12f" stroke-width="3"/><path d="M9.4 9.4 L18 18 M14 14 l3 -3 M16.6 16.6 l2.6 -2.6" stroke="#e3b12f" stroke-width="2.6"/>`,
  laptop: `<rect x="3" y="2" width="15" height="11" rx="1.2" fill="#3a4250"/><rect x="4.6" y="3.6" width="11.8" height="7.8" fill="#9fd8e8"/><path d="M6 6 h5 M6 8.6 h8" stroke="#2f6f9b" stroke-width="1.1"/><path d="M0 14 h21 l-1.6 3 h-17.8 Z" fill="#c3ccd6"/>`,
  spray: `<rect x="4" y="8" width="9" height="11" rx="2" fill="#4fb3d9"/><path d="M6.6 8 V4 h7 v2.4 h-3 v1.6" fill="#e9edf2" stroke="#7c8896" stroke-width=".9"/><path d="M15.6 2.6 h3.4 M15.6 5 h3 M15.4 7.4 l3.2 1" stroke="#7cc4e0" stroke-width="1.3"/>`,
  fish: `<path d="M1 10 Q7 2 14 9 L19.4 4.6 V15.6 L14 11 Q7 18 1 10 Z" fill="#5b93c6"/><circle cx="5" cy="9" r="1.1" fill="#ffffff"/><path d="M8.6 6.6 Q10.4 10 8.6 13.4" stroke="#ffffff" stroke-opacity=".6" stroke-width="1" fill="none"/>`,
  loaf: `<path d="M1 11 Q1 4 10 4 Q19 4 19 11 L17.6 17 H2.4 Z" fill="#d99a4e"/><path d="M6 5.6 l-1.4 4 M10.6 5 l-1.4 4 M15 5.8 l-1.4 4" stroke="#a8652a" stroke-width="1.6"/>`,
  pills: `<rect x="3" y="4.6" width="13" height="14" rx="1.6" fill="#f0933a"/><rect x="2" y="1" width="15" height="4.4" rx="1" fill="${PAPER}" stroke="#c3ccd6" stroke-width=".8"/><rect x="4.4" y="9" width="10.2" height="5.6" fill="${PAPER}"/><path d="M9.5 9.8 v4 M7.5 11.8 h4" stroke="#d83a2b" stroke-width="1.4"/>`,
  tooth: `<path d="M3 4 Q6 0 10 3 Q14 0 17 4 Q19 9 15 12 Q15 19 12.6 19 Q11 19 10 13 Q9 19 7.4 19 Q5 19 5 12 Q1 9 3 4 Z" fill="#ffffff" stroke="#9fb4c6" stroke-width="1.2"/>`,
  kitten: `<path d="M3 8 L3.4 1.6 L8 5 Z M17 8 L16.6 1.6 L12 5 Z" fill="#e09a4a"/><circle cx="10" cy="10.6" r="7.6" fill="#e09a4a"/><circle cx="7" cy="9.6" r="1.2" fill="${INK}"/><circle cx="13" cy="9.6" r="1.2" fill="${INK}"/><path d="M8.8 12.6 h2.4 l-1.2 1.4 Z" fill="#b6423b"/>`,
  bolt: `<path d="M12 0 L3 11 h5.4 L6.6 20 L17 8 h-6 Z" fill="#f6c52e" stroke="#c28a12" stroke-width="1"/>`,
  tap: `<path d="M2 8 h11 q5 0 5 6 h-4 q0 -2 -2 -2 h-10 Z" fill="${STEEL}"/><path d="M7.4 8 V4 M3.6 3.4 h7.6" stroke="#d83a2b" stroke-width="2.6" stroke-linecap="round"/><path d="M16 15.6 q-2 3 0 3.6 q2 -.6 0 -3.6" fill="#4fa9e0"/>`,
  coins: `<ellipse cx="7" cy="15.6" rx="6.4" ry="2.8" fill="#c99a25"/><ellipse cx="7" cy="12.6" rx="6.4" ry="2.8" fill="#e3b12f"/><ellipse cx="7" cy="9.6" rx="6.4" ry="2.8" fill="#c99a25"/><ellipse cx="7" cy="6.8" rx="6.4" ry="2.8" fill="#f0c94a"/><circle cx="15.4" cy="13.6" r="4.4" fill="#f0c94a" stroke="#c99a25" stroke-width="1.2"/>`,
  pricetag: `<path d="M1 9 L9 1 h9 v9 L10 18 Z" fill="#3b9b6f"/><circle cx="14.6" cy="4.6" r="1.7" fill="#ffffff"/><path d="M6 9.6 l4.6 4.6 M8.6 7 l4.6 4.6" stroke="#ffffff" stroke-width="1.4"/>`,
  bell: `<path d="M2 15 Q2 5 10 5 Q18 5 18 15 Z" fill="#e3b12f"/><rect x="0" y="15" width="20" height="3" rx="1.4" fill="#4b5563"/><circle cx="10" cy="3.6" r="1.8" fill="#4b5563"/>`,
  camera: `<rect x="0" y="5" width="20" height="13" rx="2" fill="#3a4250"/><path d="M6 5 l1.6 -3 h5 l1.6 3 Z" fill="#3a4250"/><circle cx="10" cy="11.4" r="4.6" fill="#9fd8e8" stroke="#e9edf2" stroke-width="1.5"/><circle cx="17" cy="8" r="1" fill="#f0c33a"/>`,
  guitar: `<path d="M9 11 L18.6 1" stroke="#5a3a22" stroke-width="2.8"/><path d="M16.8 .2 l3 3" stroke="#2b2b33" stroke-width="2.4"/><circle cx="5.6" cy="14.4" r="5" fill="#d9822b"/><circle cx="9.4" cy="10.6" r="3.6" fill="#d9822b"/><circle cx="7.4" cy="12.6" r="1.8" fill="#4a2a14"/>`,
  apple: `<path d="M10 6 Q4 2 2 8 Q1 15 7 18.6 Q10 17.4 13 18.6 Q19 15 18 8 Q16 2 10 6 Z" fill="#d83a2b"/><path d="M10 6 Q10 3 12 1" stroke="#5a3a22" stroke-width="1.6" fill="none"/><path d="M11 3.4 Q14 0 17 2 Q14 5 11 3.4 Z" fill="#3b9b6f"/>`,
  syringe: `<path d="M3 17 L6 14" stroke="${STEEL}" stroke-width="1.5"/><path d="M5 12.4 L12 5.4 L15 8.4 L8 15.4 Z" fill="#d5ecf7" stroke="#5b6b7c" stroke-width="1.2"/><path d="M13.6 7 L17.4 3.2 M15.4 1.2 L19.4 5.2" stroke="#5b6b7c" stroke-width="1.8"/>`,
  flask: `<path d="M7.4 1 h5.2 v6 L18 17 Q18 19 16 19 H4 Q2 19 2 17 L7.4 7 Z" fill="#eaf5fa" stroke="#5b6b7c" stroke-width="1.2"/><path d="M5 12.4 h10 L17 17 Q17 18 16 18 H4 Q3 18 3 17 Z" fill="#8a5bb6"/>`,
  suitcase: `<path d="M6.6 5 V2 h6.8 v3" stroke="#3a2513" stroke-width="1.8" fill="none"/><rect x="0.6" y="5" width="18.8" height="13" rx="1.8" fill="#8a5a2b"/><path d="M.6 10.6 h18.8" stroke="#5a3a22" stroke-width="1.2"/><rect x="8.4" y="9" width="3.2" height="3.6" fill="#e3b12f"/>`,
  cleaver: `<path d="M3 18.6 L6 14" stroke="#5a3a22" stroke-width="3.4" stroke-linecap="round"/><path d="M4.6 11.4 L13.6 .6 L19.6 6 L9.6 15.6 Z" fill="#c3ccd6" stroke="#7c8896" stroke-width="1"/>`,
  wheel: `<circle cx="10" cy="10" r="8.4" fill="none" stroke="#2b2b33" stroke-width="2.6"/><circle cx="10" cy="10" r="2.6" fill="#2b2b33"/><path d="M10 10 V18 M10 10 L2.6 7 M10 10 L17.4 7" stroke="#2b2b33" stroke-width="2"/>`,
  ball: `<circle cx="10" cy="10" r="8.6" fill="#ffffff" stroke="#2b2b33" stroke-width="1.2"/><path d="M10 5.6 L14 8.6 L12.6 13.2 H7.4 L6 8.6 Z" fill="#2b2b33"/><path d="M10 5.6 V1.6 M14 8.6 L18 7.4 M12.6 13.2 L15 17 M7.4 13.2 L5 17 M6 8.6 L2 7.4" stroke="#2b2b33" stroke-width="1.1"/>`,
  basket: `<path d="M4 9 Q10 -4 16 9" stroke="#8a5a2b" stroke-width="1.8" fill="none"/><path d="M1 8.6 h18 l-2.6 10 h-12.8 Z" fill="#c8935a"/><path d="M2 12 h16 M3 15 h14" stroke="#8a5a2b" stroke-width="1"/><circle cx="7" cy="7.6" r="2.6" fill="#d83a2b"/><circle cx="12.6" cy="7.4" r="2.6" fill="#3b9b6f"/>`,
  wand: `<path d="M3 18 L12 8" stroke="#5a3a22" stroke-width="2.4" stroke-linecap="round"/><path d="M14 0 L15.6 3.6 L19.6 4 L16.6 6.6 L17.4 10.4 L14 8.4 L10.6 10.4 L11.4 6.6 L8.4 4 L12.4 3.6 Z" fill="#f0c33a"/>`,
  balls: `<circle cx="4.6" cy="14" r="4" fill="#d83a2b"/><circle cx="10" cy="4.4" r="4" fill="#3b6fb6"/><circle cx="15.8" cy="13" r="4" fill="#f0c33a"/>`,
  phone: `<rect x="5" y="0" width="11" height="19" rx="2" fill="#2b2b33"/><rect x="6.4" y="2.4" width="8.2" height="13" fill="#9fd8e8"/><circle cx="10.5" cy="17.2" r=".9" fill="#ffffff"/>`,
};
export const held = (name, skin) => `<circle cx="47.5" cy="58" r="4.2" fill="${skin}"/><g transform="translate(37.5 38)">${HOLDS[name]}</g><path d="M43.8 57.6 Q47.5 54.6 51.2 57.6 Q51 61.6 47.5 62 Q44 61.6 43.8 57.6 Z" fill="${skin}"/>`;

// ------------------------------------------------------------------ a mood: the eyes, the brows and the mouth, and what goes with them. FLUSH is the colour a mood gives the whole head, under the hair.
const eyes = (r = 2, dx = 0, dy = 0) => `<circle cx="${25.5 + dx}" cy="${30 + dy}" r="${r}" fill="#22201f"/><circle cx="${38.5 + dx}" cy="${30 + dy}" r="${r}" fill="#22201f"/>`;
const wide = (r = 4.2, p = 1.8) => `<g fill="#ffffff" stroke="#22201f" stroke-width="1"><circle cx="25.2" cy="29.6" r="${r}"/><circle cx="38.8" cy="29.6" r="${r}"/></g><circle cx="25.2" cy="29.6" r="${p}" fill="#22201f"/><circle cx="38.8" cy="29.6" r="${p}" fill="#22201f"/>`;
const line = (d, w = 2, c = '#22201f') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const MOUTH = '#7a2e2e';
const shutUp = line('M22 31 Q25.5 26.6 29 31 M35 31 Q38.5 26.6 42 31');                                     // eyes closed, smiling
const shutDown = line('M22 29.4 Q25.5 33 29 29.4 M35 29.4 Q38.5 33 42 29.4');                                // eyes closed, resting
const halfLids = (skin) => `${eyes(2.4)}<path d="M21.6 26.4 h7.8 v3.4 h-7.8 Z M34.6 26.4 h7.8 v3.4 h-7.8 Z" fill="${skin}"/>${line('M21.8 29.8 h7.4 M34.8 29.8 h7.4', 1.7)}`;
const grin = `<path d="M23 35.4 Q32 37.4 41 35.4 Q39.6 45 32 45 Q24.4 45 23 35.4 Z" fill="${MOUTH}"/><path d="M24 36 Q32 37.8 40 36 L39.2 38.6 Q32 40 24.8 38.6 Z" fill="#ffffff"/>`;
export const FLUSH = Object.fromEntries(Object.entries({ angry: ['#e2382d', .28], shouting: ['#e2382d', .2], scared: ['#9cc6ea', .4], sick: ['#7fb04f', .45] }).map(([mood, [c, o]]) => [mood, `<circle cx="32" cy="29" r="16.5" fill="${c}" fill-opacity="${o}"/>`]));
export const MOODS = {
  happy: () => eyes(2.2) + line('M22 24 Q25.5 21.6 29 24 M35 24 Q38.5 21.6 42 24', 1.6) + grin + dots('#f08a8a', [[20.6, 35], [43.4, 35]], 2.6).replaceAll('/>', ' fill-opacity=".5"/>'),
  laughing: () => shutUp + `<path d="M22 34.6 Q32 36.6 42 34.6 Q41 46.4 32 46.4 Q23 46.4 22 34.6 Z" fill="${MOUTH}"/><path d="M23 35.2 Q32 37 41 35.2 L40.4 38 Q32 39.4 23.6 38 Z" fill="#ffffff"/><path d="M27 43.6 Q32 40.6 37 43.6 Q35 46.2 32 46.2 Q29 46.2 27 43.6 Z" fill="#e7536a"/>` + `<path d="M17 31 q-4.6 3.4 -2.4 6 q3.4 .6 2.4 -6 M47 31 q4.6 3.4 2.4 6 q-3.4 .6 -2.4 -6" fill="#58b4e6"/>`,
  angry: () => eyes(2.3, 0, 1) + line('M20 23.4 L29.4 28 M44 23.4 L34.6 28', 3) + line('M25 42.4 Q32 36.4 39 42.4', 2.4, MOUTH) + line('M51 8 v4 M49 15 h-4 M57 15 h-3.6 M51 18 v3.6', 2.4, '#d83a2b'),
  shouting: () => eyes(2.2) + line('M20.4 23.6 L29.2 27.2 M43.6 23.6 L34.8 27.2', 2.8) + `<ellipse cx="32" cy="40.4" rx="6.6" ry="5.4" fill="${MOUTH}"/><path d="M26.6 37.4 Q32 34.6 37.4 37.4 L36.4 39 H27.6 Z" fill="#ffffff"/>` + line('M52 34 l5 -2.4 M53 39.6 h5.4 M52 45 l5 2.4', 2.2, '#d83a2b'),
  worried: () => eyes(2.1) + line('M21 26 L28.6 22.6 M43 26 L35.4 22.6', 2) + line('M26 40.6 Q28 38 30 40 Q32 42 34 40 Q36 38 38 40.6', 1.9, MOUTH) + '<path d="M47.6 15 q-5 6.6 0 8.4 q5 -1.8 0 -8.4" fill="#58b4e6"/>',
  scared: () => wide(4.8, 1.3) + line('M20 21.6 L27.6 19.6 M44 21.6 L36.4 19.6', 2) + `<path d="M24.6 43 Q25 37.4 32 37.4 Q39 37.4 39.4 43 Q36 41 32 42.6 Q28 41 24.6 43 Z" fill="${MOUTH}"/>` + line('M11.5 22 q-2.4 3 0 6 q2.4 3 0 6 M52.5 22 q2.4 3 0 6 q-2.4 3 0 6', 1.6, '#5b93c6'),
  surprised: () => wide(4.4, 2) + line('M21 21.4 Q25 18.8 29 21.4 M35 21.4 Q39 18.8 43 21.4', 2) + `<ellipse cx="32" cy="40.6" rx="3.8" ry="4.6" fill="${MOUTH}"/>`,
  sad: () => eyes(2.1, 0, .6) + line('M21 26.4 L28.6 23.6 M43 26.4 L35.4 23.6', 2) + line('M26 42 Q32 36.6 38 42', 2.2, MOUTH),
  crying: () => line('M22 29 Q25.5 32.6 29 29 M35 29 Q38.5 32.6 42 29') + line('M21 25.6 L28.6 22.8 M43 25.6 L35.4 22.8', 2) + `<path d="M23 32 h4.4 v12 q-2.2 3 -4.4 0 Z M36.6 32 h4.4 v12 q-2.2 3 -4.4 0 Z" fill="#58b4e6"/>` + `<path d="M27.6 43.6 Q32 36.4 36.4 43.6 Z" fill="${MOUTH}"/>`,
  tired: ({ skin }) => halfLids(skin) + line('M22.4 34.4 Q25.5 36.2 28.6 34.4 M35.4 34.4 Q38.5 36.2 41.6 34.4', 1.5, '#7a5a8a') + line('M21.4 25.4 L28.8 24 M42.6 25.4 L35.2 24', 1.7) + `<ellipse cx="32" cy="41" rx="3.6" ry="2.6" fill="${MOUTH}"/>`,
  sleeping: () => shutDown + line('M29 40.6 Q32 42.4 35 40.6', 1.8, MOUTH) + line('M46.5 15 h5.4 l-5.4 6 h5.4', 2, '#3b6fb6') + line('M54.4 7.4 h3.8 l-3.8 4.4 h3.8', 1.6, '#3b6fb6'),
  sick: () => line('M22.4 27.4 l6 4.6 M28.4 27.4 l-6 4.6 M35.6 27.4 l6 4.6 M41.6 27.4 l-6 4.6', 1.9) + line('M25 41 q1.8 -2.8 3.6 0 t3.6 0 t3.6 0 t3.2 -.6', 1.9, '#4d5b2a') + `<path d="M36 40.6 L47.6 46.4" stroke="#ffffff" stroke-width="3.4" stroke-linecap="round"/><path d="M40 42.6 L47.2 46.2" stroke="#d83a2b" stroke-width="1.5" stroke-linecap="round"/>`,
  confused: () => eyes(2.1) + line('M21.4 25.6 L29 25.6', 2.2) + line('M35 22.4 Q39 18.6 43 21.8', 2.2) + line('M26.4 41.4 Q30 38.2 33 40.4 Q35.6 42 38 39', 2, MOUTH) + line('M50.6 11 q.4 -4.6 4 -4.2 q4 1 1.6 4.6 q-2.4 1.8 -2 4.4', 2.4, '#3b6fb6') + '<circle cx="54.2" cy="19.4" r="1.6" fill="#3b6fb6"/>',
  thinking: ({ skin }) => eyes(2.1, 1.4, -1.6) + line('M21.4 24 L29 24.6 M35 23 Q39 20 43 22.4', 2) + line('M29 40.4 Q33 39.4 36.4 38.4', 2.1, MOUTH) + `<path d="M22 50 Q22 43 27 42.6 L35 41.8 Q37.4 42.4 35.6 44.4 L31 45.4 Q33 48 30 54 Z" fill="${skin}" stroke="#00000033" stroke-width="1"/>`,
  loving: () => `<path d="M25.2 34 Q18.6 29.6 20.8 26.4 Q23.6 24 25.2 27 Q26.8 24 29.6 26.4 Q31.8 29.6 25.2 34 Z M38.8 34 Q32.2 29.6 34.4 26.4 Q37.2 24 38.8 27 Q40.4 24 43.2 26.4 Q45.4 29.6 38.8 34 Z" fill="#e2382d"/>` + grin,
  winking: () => `<circle cx="25.5" cy="30" r="2.2" fill="#22201f"/>` + line('M35 30.8 Q38.5 27 42 30.8') + line('M21.6 24 Q25 21.6 28.6 23.6', 1.8) + line('M25.4 37.6 Q32 44.6 39 36.6', 2.2, MOUTH),
  bored: ({ skin }) => halfLids(skin) + line('M21.6 25.4 h7.6 M34.8 25.4 h7.6', 1.9) + line('M27 41 h10', 2.1, MOUTH),
  shy: () => eyes(2, -1.4, 1) + line('M22 25 Q25.4 23.4 28.6 24.8 M35.4 24.8 Q38.6 23.4 42 25', 1.6) + dots('#ef6a7a', [[21.4, 36], [42.6, 36]], 3.6).replaceAll('/>', ' fill-opacity=".6"/>') + line('M28.6 40 Q32 42.4 35.4 40', 2, MOUTH),
  calm: () => shutDown + line('M26.4 38.6 Q32 43 37.6 38.6', 2, MOUTH),
};
