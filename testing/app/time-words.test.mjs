// Every time a person reads is on a 12-hour clock, written by one module (owner, 2026-12-23: "ALL of the clocks should be 12hr, no military time. US Folks
// don't know military time as well"). Until this date the header's clock, the Fair's Dashboard, a turn's name, a card's moments and the railway's and the
// map's clocks read 15:06:59, each page with a formatter of its own (the kitchen's and the garage's already said "5:30 pm", in a way of their own).
// app/public/time-words.js is the one: this holds what it writes, and that no page of the app writes a time by hand again.
// Run: node --test testing/app/time-words.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { PROJECT } from '../her-app/lib.mjs';
import { clockTime, momentWords, durationWords, fromNowWords } from '../../app/public/time-words.js';

const ROWS = { 'time-seconds': '{n} s', 'time-minutes': '{n} min', 'time-hours': '{n} h', 'time-ago': '{d} ago', 'time-in': 'in {d}', 'time-now': 'now' };
const words = (k, v) => ROWS[k].replace(/\{(\w+)\}/g, (_, x) => v[x]);

test('a time of day reads on a 12-hour clock, a length in seconds and minutes, a moment against now as ago or in', () => {
  assert.equal(clockTime('2026-12-20 15:01:05+00:00'), '3:01:05 PM', 'an instant as Postgres spells it');
  assert.equal(clockTime('2026-12-20T15:01:05.000Z'), '3:01:05 PM', 'and as JavaScript does');
  assert.equal(clockTime('2026-12-20T00:00:00Z'), '12:00:00 AM', 'midnight');
  assert.equal(clockTime('2026-12-20T12:30:00Z', { seconds: false }), '12:30 PM', 'noon and a half, without seconds');
  assert.equal(clockTime('not a time'), 'not a time', 'what is not an instant keeps its own words');
  assert.equal(momentWords('2026-12-20T09:00:00Z', '2026-12-20T15:00:00Z'), '9:00:00 AM', 'on the world\'s day, the time of day');
  assert.equal(momentWords('2026-12-19T09:00:00Z', '2026-12-20T15:00:00Z'), 'Dec 19, 9:00:00 AM', 'on another day, the day too');
  assert.deepEqual([15, 90, 120, 3900].map((n) => durationWords(n, words)), ['15 s', '1 min 30 s', '2 min', '1 h 5 min']);
  assert.deepEqual([-75, 30, 0].map((n) => fromNowWords(n, words)), ['1 min 15 s ago', 'in 30 s', 'now']);
});

test('no page of the app writes a time of day by hand: each asks time-words.js', () => {
  const files = execFileSync('git', ['ls-files', '-co', '--exclude-standard', 'app/public', 'app/lib', 'app/server.js', 'app/routes', 'app/core'], { cwd: PROJECT, encoding: 'utf8' }).split('\n')
    .filter((f) => /\.(m?js|html)$/.test(f) && !/^app\/public\/(rulespeak|world-docs|vendor)\/|explainer|node_modules|time-words\.js$/.test(f));
  // (an instant cut to its hours and minutes, a locale's own time, or hours padded by hand into a clock: each a 24-hour clock or a formatter of its own)
  const HAND = [/\.slice\(11,\s*1[69]\)/, /toLocaleTimeString/, /getUTCHours\(\)\)\.padStart/, /padStart\(2, '0'\)\}:\$\{String\(Math\.floor\(\(hour/];
  const found = files.flatMap((f) => fs.readFileSync(path.join(PROJECT, f), 'utf8').split('\n').map((line, n) => [f, n + 1, line]))
    .filter(([, , line]) => HAND.some((re) => re.test(line))).map(([f, n, line]) => `${f}:${n}: ${line.trim().slice(0, 120)}`);
  assert.deepEqual(found, [], 'a time of day written by hand');
});
