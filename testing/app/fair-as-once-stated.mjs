// The Family Fair as its file stated it until 2026-12-22 (testing/fixtures/timed-rides.world.json keeps that file for the tests of the clock, derived values and cards): Leo, Ivy and Max riding the Comet and Theo the merry-go-round, with no start said. The file now has the
// three queuing for the Comet and Theo with no ride (nobody starts under "No start time": fair-starts-with-nobody-without-a-start.test.mjs), but a test of
// what the world concludes about riders who ride with no start, or of a ride a rider is on, starts from riders who are riding: this puts them there, as the file
// text a test hands to worldRows(). It changes the four facts and nothing else.
export function asOnceStated(text) {
  const file = JSON.parse(text);
  const riding = [['Leo', 'Comet'], ['Ivy', 'Comet'], ['Max', 'Comet'], ['Theo', 'MerryGoRound']];
  const queuing = file.facts.filter((f) => f[1] === 'isQueuingFor' && riding.some(([who, ride]) => f[0] === who && f[2] === ride));
  if (queuing.length !== 3) throw new Error(`The Family Fair file does not state Leo, Ivy and Max queuing for the Comet (found ${queuing.length} of 3)`);
  file.facts = file.facts.filter((f) => !queuing.includes(f));
  file.facts.push(...riding.map(([who, ride]) => [who, 'isRiding', ride]));
  return JSON.stringify(file);
}
