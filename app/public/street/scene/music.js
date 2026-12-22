// Music: a tune for each part of the street's day (owner, 2026-12-19: "Let's give the UI music. A track for each part of the day.").
//
// The tunes are written here as notes and played by the browser's own synthesiser (Web Audio): no recording is loaded, so nothing is anybody else's.
// A day on the street is short (half a minute at 2x), so a part of it lasts a few seconds. Every track therefore keeps ONE pulse and one key (C major
// and its relative minor): the tune changes at the next half bar, in time, and the day is heard as one piece whose arrangement follows the clock.
// A browser plays nothing until somebody asks for it, so the music is off until the note button is pressed; whether it is on is the PERSON's (kept in
// this browser), never the world's.
import { GO, IN_CLASS, BELL, HOME_BY, hourOf, isNight } from './clock.js';

// Which part of the day it is: the clock's own phases, with the night (the hours the picture is dark for) as a part of its own.
export const PARTS = ['waking', 'toSchool', 'atSchool', 'headingHome', 'evening', 'night'];
export const partOf = (u) => {
  if (isNight(u)) return 'night';
  if (u < GO || hourOf(u) >= 24) return 'waking';            // (the hour before the day begins again is the morning's)
  return u < IN_CLASS ? 'toSchool' : u < BELL ? 'atSchool' : u < HOME_BY ? 'headingHome' : 'evening';
};

const STEP = 0.3;                           // an eighth note at 100 beats a minute: the one pulse every track keeps
const SCALE = [0, 2, 4, 5, 7, 9, 11];       // C major; a note is a step of it (0 is middle C, 7 the C above, -1 the B below)
const midi = (d) => 60 + 12 * Math.floor(d / 7) + SCALE[((d % 7) + 7) % 7];
const hz = (m) => 440 * 2 ** ((m - 69) / 12);
const _ = null;
// A track is four bars of eight steps. chords: the step of the scale each bar's chord stands on. tune: the note of each step (blank: a rest).
// up: how many steps of the scale the tune is played above where it is written. hold: how long a note of the tune rings, in steps.
// bass: 'walk' (every beat, up and down the chord), 'beat' (the first and third beat), 'bar' (once a bar). tick: a soft click off the beat.
// block: a wood block on the third beat. pad: how loud the held chord is.
export const TRACKS = {
  waking: { chords: [0, 3, 0, 4], voice: 'sine', up: 7, hold: 5, level: 0.16, pad: 0.035, bass: 'bar',
    tune: [0, _, 2, _, 4, _, _, _,  5, _, 3, _, 7, _, _, _,  4, _, 2, _, 7, _, _, _,  6, _, 4, _, 1, _, _, _] },
  toSchool: { chords: [0, 4, 5, 3], voice: 'triangle', up: 0, hold: 1.6, level: 0.2, pad: 0.02, bass: 'walk', tick: true,
    tune: [0, 2, 4, _, 4, 2, 4, _,  4, 6, 8, _, 6, 4, 6, _,  5, 7, 9, _, 7, 5, 7, _,  7, 5, 3, _, 5, 3, 1, _] },
  atSchool: { chords: [0, 3, 4, 0], voice: 'square', up: 0, hold: 1.1, level: 0.07, pad: 0.02, bass: 'beat', block: true,
    tune: [4, _, 4, 2, 0, _, 2, _,  5, _, 5, 3, 7, _, 5, _,  8, 6, 4, 6, 8, _, 6, _,  7, _, 4, _, 0, _, _, _] },
  headingHome: { chords: [0, 5, 1, 4], voice: 'triangle', up: 0, hold: 2.2, level: 0.19, pad: 0.03, bass: 'beat', tick: true,
    tune: [7, _, 4, 2, 4, _, 2, _,  5, _, 2, 0, 2, _, 0, _,  3, _, 1, 3, 5, _, 3, _,  4, _, 6, _, 4, 1, _, _] },
  evening: { chords: [5, 3, 0, 4], voice: 'sine', up: 0, hold: 4, level: 0.2, pad: 0.045, bass: 'bar',
    tune: [4, _, _, _, 2, _, 0, _,  3, _, _, _, 5, _, 3, _,  4, _, _, _, 2, _, 0, _,  1, _, _, _, -1, _, _, _] },
  night: { chords: [5, 3, 5, 2], voice: 'sine', up: 0, hold: 7, level: 0.1, pad: 0.04, bass: null,
    tune: [9, _, _, _, _, _, 7, _,  _, _, 7, _, _, _, 5, _,  9, _, _, _, _, _, 11, _,  _, _, 6, _, _, _, _, _] },
};

const KEY = 'worlds.music', LOUD = 0.55;
let ctx = null, master = null, echo = null, hiss = null, timer = null;
let on = false, wanted = 'waking', playing = 'waking', step = 0, nextAt = 0;

// One note: a tone that swells in `attack` seconds and dies away by `seconds`.
function tone(at, note, seconds, voice, level, attack = 0.012, wet = true) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = voice; o.frequency.value = hz(note);
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(level, at + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, at + seconds);
  o.connect(g); g.connect(master); if (wet) g.connect(echo);
  o.start(at); o.stop(at + seconds + 0.05);
}
// A soft click: a breath of noise with the low of it taken out.
function click(at, level) {
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = hiss; f.type = 'highpass'; f.frequency.value = 6000;
  g.gain.setValueAtTime(level, at); g.gain.exponentialRampToValueAtTime(0.0001, at + 0.05);
  s.connect(f); f.connect(g); g.connect(master);
  s.start(at); s.stop(at + 0.06);
}
// What a track plays on one step of its four bars.
function playStep(track, i, at) {
  const bar = i >> 3, s = i & 7, root = track.chords[bar];
  if (s === 0) for (const d of [root, root + 2, root + 4]) tone(at, midi(d) - 12, STEP * 8.5, 'triangle', track.pad, STEP * 2, false);
  if (track.bass === 'walk' && s % 2 === 0) tone(at, midi([root, root + 2, root + 4, root + 2][s / 2]) - 24, STEP * 1.8, 'sine', 0.2);
  if (track.bass === 'beat' && s % 4 === 0) tone(at, midi(s ? root + 4 : root) - 24, STEP * 3.4, 'sine', 0.2);
  if (track.bass === 'bar' && s === 0) tone(at, midi(root) - 24, STEP * 7, 'sine', 0.16, 0.05);
  if (track.tick && s % 2 === 1) click(at, 0.035);
  if (track.block && s === 4) tone(at, 86, 0.07, 'sine', 0.09, 0.004, false);
  const d = track.tune[i];
  if (d !== null) tone(at, midi(d + track.up), STEP * track.hold, track.voice, track.level);
}
// The notes of the next quarter second, asked for a little ahead of when they sound. The tune changes at a half bar, never in the middle of a beat.
function ahead() {
  if (!ctx || ctx.state !== 'running') return;
  if (nextAt < ctx.currentTime) nextAt = ctx.currentTime + 0.05;
  while (nextAt < ctx.currentTime + 0.25) {
    if (step % 4 === 0) playing = wanted;
    playStep(TRACKS[playing], step % 32, nextAt);
    nextAt += STEP; step++;
  }
}
function begin() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    const squeeze = ctx.createDynamicsCompressor();
    master = ctx.createGain(); master.gain.value = 0.0001;
    master.connect(squeeze); squeeze.connect(ctx.destination);
    // A little room: each note is heard again, softer, a beat and a half later.
    const delay = ctx.createDelay(1), back = ctx.createGain(), wet = ctx.createGain();
    echo = ctx.createGain(); delay.delayTime.value = STEP * 1.5; back.gain.value = 0.28; wet.gain.value = 0.22;
    echo.connect(delay); delay.connect(back); back.connect(delay); delay.connect(wet); wet.connect(master);
    hiss = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * 0.06), ctx.sampleRate);
    const data = hiss.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  ctx.resume();
  master.gain.cancelScheduledValues(ctx.currentTime);
  master.gain.setTargetAtTime(LOUD, ctx.currentTime, 0.25);
  if (!timer) timer = setInterval(ahead, 60);
}
function end() {
  if (!ctx) return;
  master.gain.cancelScheduledValues(ctx.currentTime);
  master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.12);
  clearInterval(timer); timer = null;
  setTimeout(() => { if (!on) ctx.suspend(); }, 700);
}

export const Music = {
  // The person's own choice, as this browser keeps it. A browser lets nothing sound before somebody presses something on the page, so a choice kept
  // from before begins at the first press or key.
  restore() {
    on = localStorage.getItem(KEY) === 'on';
    if (!on) return;
    const first = () => { removeEventListener('pointerdown', first, true); removeEventListener('keydown', first, true); if (on) begin(); };
    addEventListener('pointerdown', first, true); addEventListener('keydown', first, true);
  },
  set(value) {
    on = !!value;
    localStorage.setItem(KEY, on ? 'on' : 'off');
    if (on) begin(); else end();
  },
  toggle() { Music.set(!on); return on; },
  // The day is at u: the tune that belongs to this part of it is the one to play.
  follow(u) { wanted = partOf(u); return wanted; },
  // A page nobody is looking at is silent.
  hush(hidden) { if (ctx && on) { if (hidden) ctx.suspend(); else ctx.resume(); } },
  on: () => on,
  state: () => ({ on, part: wanted, playing, sounding: !!ctx && ctx.state === 'running', steps: step }),
};
