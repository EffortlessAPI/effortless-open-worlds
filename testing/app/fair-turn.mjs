// A turn on a ride, for a test of the Family Fair (notes/the-fair-turns-and-its-board.md): the facts the Fair's drop states (whose, which ride, when they
// joined, whose turn they stood behind), as ops of POST /api/world/edit. `ridingAt(who, ride, now, checkSeconds)` is somebody on the ride at `now`: a turn
// with nobody ahead that joined the ride's check seconds before, so its check is over at `now` (the Comet's is 10 s, the Big Wheel's and the
// merry-go-round's 5).
export const CHECK = { Comet: 10, BigWheel: 5, MerryGoRound: 5 };
export const turnLabel = (who, ride, at) => `${who}'s turn on ${ride}, ${at}`;
export function turnOps(who, ride, joined, behind) {
  const label = turnLabel(who, ride, joined);
  return [{ op: 'join', label }, { op: 'state', subjectNamed: label, property: 'isA', object: 'Turn' }, { op: 'state', subjectNamed: label, property: 'isTurnOf', object: who },
    { op: 'state', subjectNamed: label, property: 'isTurnOn', object: ride }, { op: 'state', subjectNamed: label, property: 'joinedLineAt', value: joined },
    ...(behind ? [{ op: 'state', subjectNamed: label, property: 'isBehind', objectNamed: behind }] : [])];
}
export const ridingAt = (who, ride, now, check = CHECK[ride]) => turnOps(who, ride, new Date(Date.parse(now) - check * 1000).toISOString().replace('.000Z', 'Z'));
