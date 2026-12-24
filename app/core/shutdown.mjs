// How the site ends when it is told to stop (SIGINT, SIGTERM, SIGHUP): ONE place that waits for what has to be finished first, and then exits once.
//
// An area that has something to finish registers it: onShutdown(name, run, { left }). run() is awaited (every task at once); left() says, when the
// time is out, what it had not finished. Nothing waits for ever: after SHUTDOWN_LIMIT_MS (30 s) the site says which tasks were skipped, and what
// each said it had left, and exits all the same. Until 2026-12-23 each area had its own handler: the copies' started an async close nobody waited
// for, and the editors' called process.exit(0) at once, so a person's world engines were never closed and their saved work never pulled.
const LIMIT_MS = Number(process.env.SHUTDOWN_LIMIT_MS || 30000);
const tasks = [];
let ending = false;

export function onShutdown(name, run, { left = () => '' } = {}) {
  tasks.push({ name, run, left });
}

async function shutdown(signal) {
  if (ending) return;
  ending = true;
  console.log(`shutting down (${signal}): finishing ${tasks.map((t) => t.name).join(', ') || 'nothing'}, for at most ${LIMIT_MS / 1000} s`);
  let timer;
  const out = new Promise((resolve) => { timer = setTimeout(() => resolve('time'), LIMIT_MS); });
  const finished = new Set();
  const all = Promise.all(tasks.map((t) => Promise.resolve().then(t.run).then(() => finished.add(t.name), (e) => { finished.add(t.name); console.error(`shutting down: ${t.name} failed: ${e.message}`); })));
  const result = await Promise.race([all.then(() => 'done'), out]);
  clearTimeout(timer);
  if (result === 'time') for (const t of tasks) if (!finished.has(t.name)) console.error(`shutting down: ${t.name} was skipped, not finished in ${LIMIT_MS / 1000} s${t.left() ? `: ${t.left()}` : ''}`);
  process.exit(0);
}
for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.on(signal, () => { shutdown(signal); });
