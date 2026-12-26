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
