// What testing/run-all.mjs says of one test file, from how `node --test --test-reporter=tap` ended and what it wrote.
//
// A file is green when node exits 0, in time, AND at least one of its tests ran and passed. A file whose tests were ALL skipped or
// marked todo exits 0 as well, and used to be recorded green: a reader could not tell "checked" from "never looked" (2026-12-24).
// A file with some tests passing and others todo (testing/app/lap.test.mjs has three todo steps) is still green.
export function verdict({ code, late = false, limitSeconds = 0, text }) {
  const count = (name) => Number(new RegExp(`^# ${name} (\\d+)`, 'm').exec(text)?.[1] ?? 0);
  const pass = count('pass');
  const fail = count('fail');
  const skipped = count('skipped') + count('todo');
  const nothingRan = code === 0 && !late && pass === 0 && skipped > 0;
  const why = late ? `past ${limitSeconds} s` : nothingRan ? 'every test was skipped or todo: none checked anything' : null;
  return { green: code === 0 && !late && !nothingRan, pass, fail, skipped, ...(why ? { why } : {}) };
}
