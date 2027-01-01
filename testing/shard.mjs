// One part of the test files of several, for machines that run the parts at the same time: `--shard 2/4` of run-all.mjs. The files are dealt longest first
// (by the record's times), each to the part with the least to do, so the parts take about as long as each other and every file is in exactly one of them.
// On one machine the parts are not run together: many tests share a port with another.
export function shard(files, secondsOf, which) {
  const [, at, of] = /^(\d+)\/(\d+)$/.exec(String(which)) ?? [];
  if (!of || Number(at) < 1 || Number(at) > Number(of)) throw new Error(`--shard takes a part of how many, like 2/4, not ${JSON.stringify(which)}`);
  const parts = Array.from({ length: Number(of) }, () => ({ seconds: 0, files: [] }));
  const time = (f) => secondsOf(f) ?? 60;          // (a file in no record has no time: taken for a long one)
  for (const f of [...files].sort((a, b) => time(b) - time(a) || a.localeCompare(b))) {
    const least = parts.reduce((m, p) => (p.seconds < m.seconds ? p : m));
    least.seconds += time(f);
    least.files.push(f);
  }
  return parts[Number(at) - 1].files.sort();
}
