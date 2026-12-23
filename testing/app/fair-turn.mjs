import fs from 'node:fs';
import { clockTime } from '../../app/public/time-words.js';
// A turn on a ride, for a test of the Family Fair (notes/the-fair-turns-and-its-board.md): the facts the Fair's drop states (whose, which ride, when they
// joined, whose turn they stood behind), as ops of POST /api/world/edit. `ridingAt(who, ride, now, checkSeconds)` is somebody on the ride at `now`: a turn
// with nobody ahead that joined the ride's check seconds before, so its check is over at `now` (the Comet's is 3 s, the Big Wheel's and the
// merry-go-round's 5).
export const CHECK = { Comet: 3, BigWheel: 5, MerryGoRound: 5 };
// A turn is named as the Fair's drop names it (fair-turn-label): the ride's label, never its id, and a time of day on a 12-hour clock, never an instant
// ("Nora's turn on Big Wheel, 2:59:55 PM"), by the app's own time-words.
const FAIR = JSON.parse(fs.readFileSync(new URL('../../worlds/family-fair.world.json', import.meta.url), 'utf8'));
const labelOf = (id) => FAIR.individuals.find((i) => i.id === id)?.label ?? id;
export const turnLabel = (who, ride, at) => `${labelOf(who)}'s turn on ${labelOf(ride)}, ${clockTime(at)}`;
export function turnOps(who, ride, joined, behind) {
  const label = turnLabel(who, ride, joined);
  return [{ op: 'join', label }, { op: 'state', subjectNamed: label, property: 'isA', object: 'Turn' }, { op: 'state', subjectNamed: label, property: 'isTurnOf', object: who },
    { op: 'state', subjectNamed: label, property: 'isTurnOn', object: ride }, { op: 'state', subjectNamed: label, property: 'joinedLineAt', value: joined },
    ...(behind ? [{ op: 'state', subjectNamed: label, property: 'isBehind', objectNamed: behind }] : [])];
}
export const ridingAt = (who, ride, now, check = CHECK[ride]) => turnOps(who, ride, new Date(Date.parse(now) - check * 1000).toISOString().replace('.000Z', 'Z'));
