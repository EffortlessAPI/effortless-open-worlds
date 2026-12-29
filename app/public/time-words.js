// Times as a person reads them: the one place every page of the app turns a time into words (owner, 2026-12-23: "ALL of the clocks should be 12hr, no
// military time. US Folks don't know military time as well"). A clock in a header, a card's moment, a turn's name, a wall clock's digits, a dashboard's
// "2 min ago": each is one of the functions below, never a page's own. A time typed into a box (a datetime-local input) is the browser's, and may read
// 24-hour; what is shown of it is these.
//
// The world's clock is UTC (its instants are read as instants, `2026-12-20 15:01:05+00:00` or `2026-12-20T15:01:05Z`); nothing here moves a time to the
// reader's zone, so every reader of a film sees the same 3:01:05 PM.
//
//   clockTime(v)                     "3:01:05 PM"        (seconds: false  "3:01 PM")
//   momentWords(v, now)              the clock time on the world's day, "Dec 19, 3:01:05 PM" on another (or with no world's now to compare with)
//   durationWords(seconds, words)    "15 s", "1 min 30 s", "1 h 5 min"           (words: the page's rows time-seconds, time-minutes, time-hours)
//   fromNowWords(seconds, words)     "2 min ago", "in 30 s", "now"               (seconds: the instant less now; rows time-ago, time-in, time-now)
//   isoInstant(v)                    "2026-12-25T18:05:18Z"  (what a copy of a time gives)
//   readInstant(text)                a pasted or typed time, as ms (NaN when it is none): ISO-8601, or "6:05:18 PM 2026-12-25" as the clock shows it
//   pickerValue(v), fromPicker(v, like)   a date-and-time box's value, and what it chose written in the shape of the value it replaces
//
// Loaded as a module (`import { clockTime } from '/time-words.js'`), or from a classic script by `import('/time-words.js')`.

// An instant the world gives, in ms; NaN when it is not one (a blank, a word).
export const instantMs = (v) => {
  if (v instanceof Date) return v.getTime();
  if (typeof v === 'number') return v;
  const s = String(v ?? '').trim();
  if (!/^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}/.test(s)) return NaN;
  let t = s.replace(' ', 'T').replace(/([+-]\d{2})$/, '$1:00');
  if (!/(Z|[+-]\d{2}:?\d{2})$/.test(t)) t += 'Z';                    // (an instant with no zone is the world's, UTC)
  return Date.parse(t);
};

// The time of day on a 12-hour clock: "3:01:05 PM", "12:00 AM". Not an instant: its own words, as they were.
export function clockTime(v, { seconds = true } = {}) {
  const ms = instantMs(v);
  if (!Number.isFinite(ms)) return String(v ?? '');
  const d = new Date(ms), h = d.getUTCHours(), m = String(d.getUTCMinutes()).padStart(2, '0'), s = String(d.getUTCSeconds()).padStart(2, '0');
  return `${h % 12 || 12}:${m}${seconds ? `:${s}` : ''} ${h < 12 ? 'AM' : 'PM'}`;
}

// The world's day of an instant, "2026-12-20" (to compare two moments' days, and for a title that names the day).
export const dayOf = (v) => { const ms = instantMs(v); return Number.isFinite(ms) ? new Date(ms).toISOString().slice(0, 10) : ''; };

// A moment as a person reads it beside the world's clock: the time of day on the world's day; on another day, the day too ("Dec 19, 3:01:05 PM").
export function momentWords(v, now, { seconds = true } = {}) {
  const ms = instantMs(v);
  if (!Number.isFinite(ms)) return String(v ?? '');
  if (now != null && dayOf(v) === dayOf(now)) return clockTime(ms, { seconds });
  const d = new Date(ms);
  return `${d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', ...(now == null || d.getUTCFullYear() !== new Date(instantMs(now)).getUTCFullYear() ? { year: 'numeric' } : {}), timeZone: 'UTC' })}, ${clockTime(ms, { seconds })}`;
}

// An instant as it is copied and pasted: ISO-8601 in UTC, to the second ("2026-12-25T18:05:18Z"). '' when it is not one.
export const isoInstant = (v) => { const ms = instantMs(v); return Number.isFinite(ms) ? new Date(Math.floor(ms / 1000) * 1000).toISOString().replace('.000Z', 'Z') : ''; };

// A time a person pasted or typed, as an instant (ms; NaN when it cannot be read): an ISO-8601 instant, with or without seconds, a fraction or a zone, a space
// for the T ("2026-12-25T18:05:18Z", "2026-12-25 18:05"), or a date and a 12-hour time in either order, as the world's clock shows them and a person selects
// and copies them ("6:05:18 PM 2026-12-25"). No zone is the world's, UTC. Anything else is NaN, never a guess.
export function readInstant(text) {
  const s = String(text ?? '').trim();
  if (/^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(:\d{2}(\.\d+)?)?\s*(Z|[+-]\d{2}(:?\d{2})?)?$/i.test(s)) return instantMs(s.replace(/\s+(?=[Z+-])/i, '').toUpperCase());
  const day = s.match(/\b(\d{4})-(\d{2})-(\d{2})\b/), time = s.match(/\b(\d{1,2}):(\d{2})(?::(\d{2}))?\s*([AP])\.?M\.?(?=\s|,|$)/i);
  if (!day || !time || s.replace(day[0], '').replace(time[0], '').replace(/[\s,·]/g, '') !== '') return NaN;
  const h = Number(time[1]);
  if (h < 1 || h > 12 || Number(time[2]) > 59 || Number(time[3] ?? 0) > 59) return NaN;
  const ms = Date.UTC(Number(day[1]), Number(day[2]) - 1, Number(day[3]), (h % 12) + (/p/i.test(time[4]) ? 12 : 0), Number(time[2]), Number(time[3] ?? 0));
  return new Date(ms).toISOString().slice(0, 10) === day[0] ? ms : NaN;
}

// A browser's date-and-time box (input type=datetime-local, step 1) shows the world's time, UTC, as "2026-12-25T18:05:18"; '' when the value is no instant.
export const pickerValue = (v) => isoInstant(v).slice(0, 19);
// What such a box chose, written in the shape of the value it replaces (`like`): "2026-12-25T18:05:18", with the zone `like` had when it was UTC's ("Z",
// "+00:00"), "Z" when it had another (the box chose a UTC time), none when it had none (the world reads no zone as UTC). '' when the box holds nothing.
export function fromPicker(v, like = '') {
  const s = String(v ?? '');
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(s)) return '';
  const wall = s.length === 16 ? `${s}:00` : s.slice(0, 19), zone = String(like ?? '').trim().match(/(Z|[+-]\d{2}(:?\d{2})?)$/i)?.[0] ?? '';
  return wall + (!zone ? '' : /^(z|[+-]00(:?00)?)$/i.test(zone) && !/^-/.test(zone) ? zone : 'Z');
}

// A value of the world as a list, a line or a note says it: a moment (a kind of fact whose Datatype is xsd:dateTime) as a person reads it beside the world's
// clock, anything else as the world spells it. Every list of facts writes a value through this (the words under a picture, the lists of the counts, the
// lists beside the graph): until 2026-12-25 they wrote the instant as it is stored.
export const valueWords = (value, datatype, now) => (datatype === 'xsd:dateTime' && Number.isFinite(instantMs(value)) ? momentWords(value, now) : String(value ?? ''));

// How long, in the largest two units that say it: "15 s", "1 min 30 s", "2 min", "1 h 5 min". `words(key, { n })` is the page's own rows.
export function durationWords(seconds, words) {
  const n = Math.round(Math.abs(Number(seconds)));
  if (!Number.isFinite(n)) return String(seconds ?? '');
  const h = Math.floor(n / 3600), m = Math.floor((n % 3600) / 60), s = n % 60;
  const part = (key, k) => words(key, { n: k });
  if (h) return [part('time-hours', h), m ? part('time-minutes', m) : ''].filter(Boolean).join(' ');
  if (m) return [part('time-minutes', m), s ? part('time-seconds', s) : ''].filter(Boolean).join(' ');
  return part('time-seconds', s);
}

// A moment against the world's now, given as the seconds from now to it: "2 min ago" (before now), "in 30 s" (after), "now" (within a second).
export function fromNowWords(seconds, words) {
  const n = Number(seconds);
  if (!Number.isFinite(n)) return '';
  if (Math.abs(n) < 1) return words('time-now', {});
  return words(n < 0 ? 'time-ago' : 'time-in', { d: durationWords(n, words) });
}
