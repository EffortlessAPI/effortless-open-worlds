// The day, shared by every widget: u runs from 0 to 1, the clock runs unevenly, the sky and the light follow the hour.
export const CLOCK = [[0, 6.5], [0.10, 7], [0.30, 8.5], [0.55, 15], [0.75, 16.5], [1, 30.5]];
export const GO = 0.10, ARRIVE = 0.285, IN_CLASS = 0.30, BELL = 0.55, HOME_BY = 0.75;
export const hourOf = (u) => { for (let i = 1; i < CLOCK.length; i++) if (u <= CLOCK[i][0]) { const [u0, h0] = CLOCK[i - 1], [u1, h1] = CLOCK[i]; return h0 + ((u - u0) / (u1 - u0)) * (h1 - h0); } return CLOCK.at(-1)[1]; };
// The day's u at an hour of the world's day (the inverse of hourOf): a world with a clock tells the street its hour, and the street's sky, light and people follow it.
export const uOfHour = (hour) => { let h = ((hour % 24) + 24) % 24; if (h < CLOCK[0][1]) h += 24; for (let i = 1; i < CLOCK.length; i++) if (h <= CLOCK[i][1]) { const [u0, h0] = CLOCK[i - 1], [u1, h1] = CLOCK[i]; return u0 + ((h - h0) / (h1 - h0)) * (u1 - u0); } return 1; };
export const clamp01 = (x) => Math.max(0, Math.min(1, x));
// The night (the hours the picture is dark for) goes by one and a half times as fast as the day (owner, 2026-12-13): nothing happens on
// the street then, and whoever watches is waiting for the morning. `advance` is the clock's one step: where the day is after dt seconds.
export const NIGHT_PACE = 1.5;
export const isNight = (at) => { const h = hourOf(at) % 24; return h >= 18.8 || h < 5.6; };
export const advance = (at, dt, sp) => at + (dt * sp * (isNight(at) ? NIGHT_PACE : 1)) / 60;
export const phaseOf = (u) => (u < GO ? 'Waking up' : u < IN_CLASS ? 'Heading to school' : u < BELL ? 'At school' : u < HOME_BY ? 'Heading home' : 'Evening at home');
export const SKY = [[0, '#142041'], [5, '#142041'], [6.5, '#f4a96b'], [8, '#8ecbff'], [16, '#8ecbff'], [17.8, '#f19a6e'], [19.3, '#142041'], [24, '#142041']];
export const mix = (a, b, f) => { const c = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const [x, y] = [c(a), c(b)]; return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * f)).join(',')})`; };
export const skyOf = (hour) => { const h = hour % 24; for (let i = 1; i < SKY.length; i++) if (h <= SKY[i][0]) return mix(SKY[i - 1][1], SKY[i][1], (h - SKY[i - 1][0]) / (SKY[i][0] - SKY[i - 1][0])); return SKY.at(-1)[1]; };
export const STAND = 0.067, TRANSIT = 0.035;      // 2 s at the slowest speed standing at the front; the walk in through the door, round behind the wall and out to the playground
export const schoolTimes = () => { const t1 = ARRIVE + STAND, t2 = t1 + TRANSIT, t4 = BELL - STAND, t3 = t4 - TRANSIT; return { t1, t2, t3, t4 }; };
// How light it is, 0 at night to 1 by day: the ground, the sidewalks, the road, the mountains and the plants go dark with the sky.
export const DAY = [[0, 0], [5, 0], [6.5, 0.55], [8, 1], [16, 1], [17.8, 0.55], [19.3, 0], [24, 0]];
export const daylight = (hour) => { const h = hour % 24; for (let i = 1; i < DAY.length; i++) if (h <= DAY[i][0]) { const [h0, f0] = DAY[i - 1], [h1, f1] = DAY[i]; return f0 + ((h - h0) / (h1 - h0)) * (f1 - f0); } return 0; };
// The world's own now, to the second, as a page draws it (never a value of the world): the engine's reading of the world's clock (the answer's `clock`:
// its WorldNow, whether it runs, its speed), moved on at the clock's speed since the page read it (`readAt`, the time outside, in ms). Null for a world
// with no clock. Shared by every visualizer that draws the world's time (the Fair's rides, the Family Map's clock), never copied.
export const worldNowOf = (clock, readAt) => {
  if (!clock?.now) return null;
  const t = Date.parse(clock.now) + (clock.running ? (Date.now() - readAt) * (Number(clock.speed) || 0) : 0);
  return new Date(Math.floor(t / 1000) * 1000).toISOString().replace('.000Z', 'Z');
};
// When a page reads the world again, the time it tells must not go back: the engine read its clock a moment before the page heard the answer, so a fresh
// reading can be a little behind the one the page has been moving on since the last look (at ten times, a quarter second on the way is two and a half
// seconds of the world's). The page then takes the new look as read that much earlier (the instant `readAt` it returns, in ms), and its clock, and every
// count it moves on from the same look, carry on from where they were (owner, 2026-12-22, the Valley Flyer: "one countdown of 'time left' that actually
// moves in the right direction"). Behind by more than two seconds of outside time, the clock was set back or slowed: the new reading is believed.
//   readAt = steadyReadAt(oldView.clock, oldReadAt, newView.clock, Date.now())
export const steadyReadAt = (was, wasReadAt, clock, readAt) => {
  if (!was?.running || !clock?.running || !was.now || !clock.now) return readAt;
  const sp = Number(clock.speed) || 0;
  if (!sp || sp !== Number(was.speed)) return readAt;
  const behind = (Date.parse(was.now) + (readAt - wasReadAt) * sp - Date.parse(clock.now)) / sp;      // in outside ms, whichever way the clock runs
  return behind > 0 && behind <= 2000 ? readAt - behind : readAt;
};
// A clock face in a picture, telling the world's own time (the kitchen's wall clock, the railway's station clock; owner, 2026-12-22: "the town needs a train
// station clock somewhere on the screen so that the time is measured against that"): a round face with its hours marked, two hands, and the time in digits
// on a dark plate under it. Drawn with the page's own `mk` into `parent` (its centre at the parent's origin); `r` is the face's radius, `digitsClass` the
// class the page styles the digits by. paintClockFace sets it to an instant (the world's UTC, as worldNowOf gives it) and the words for the digits.
export function clockFace(mk, parent, { r = 32, digitsClass = 'clock-face-digits', faceClass = 'clock-face-dial' } = {}) {
  const k = r / 32;
  mk('circle', { class: faceClass, r, fill: '#fffdf5', stroke: '#1c2a3a', 'stroke-width': 4 * k }, parent);
  for (let h = 0; h < 12; h++) { const a = (h / 12) * Math.PI * 2; mk('path', { d: `M${(Math.sin(a) * 26 * k).toFixed(1)} ${(-Math.cos(a) * 26 * k).toFixed(1)}L${(Math.sin(a) * 30 * k).toFixed(1)} ${(-Math.cos(a) * 30 * k).toFixed(1)}`, stroke: '#1c2a3a', 'stroke-width': 2 * k }, parent); }
  const hour = mk('path', { class: 'hour', d: `M0 0V${(-17 * k).toFixed(1)}`, stroke: '#1c2a3a', 'stroke-width': 4 * k, 'stroke-linecap': 'round' }, parent);
  const minute = mk('path', { class: 'minute', d: `M0 0V${(-26 * k).toFixed(1)}`, stroke: '#1c2a3a', 'stroke-width': 2.6 * k, 'stroke-linecap': 'round' }, parent);
  mk('circle', { r: 3 * k, fill: '#1c2a3a' }, parent);
  mk('rect', { x: -38 * k, y: 35 * k, width: 76 * k, height: 24 * k, rx: 6 * k, fill: '#1c2a3a' }, parent);
  const digits = mk('text', { class: digitsClass, y: 53 * k }, parent);
  return { hour, minute, digits };
}
export function paintClockFace(els, iso, text) {
  if (!els || !iso) return;
  const d = new Date(iso), h = d.getUTCHours() % 12, m = d.getUTCMinutes();
  els.hour.setAttribute('transform', `rotate(${(h * 30 + m / 2).toFixed(1)})`);
  els.minute.setAttribute('transform', `rotate(${(m * 6).toFixed(1)})`);
  if (els.digits.textContent !== text) els.digits.textContent = text;
}
