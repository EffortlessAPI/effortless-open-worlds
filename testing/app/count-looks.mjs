// A page's looks at the world, timed against a count on it (`selector`, an element whose data-seconds counts down between two looks), at their worst: put in with
// page.inEveryPage(looksOnAStep(selector)). Until the count is on the page an answer is heard 1.3 s after the world gave it, so the count runs over a second behind
// the world; from then on each look waits until the count has just stepped, and the world is read right then, a second lower. GitHub's 2-core runner did this by
// chance (run 52332832597, a card's count read as 10,9,8,6,5). The page also writes down each count as it is shown, for countsStood.
//   import { looksOnAStep, countsStood } from './count-looks.mjs';
export const looksOnAStep = (selector) => `(() => {
  const count = () => document.querySelector(${JSON.stringify(selector)})?.dataset.seconds ?? null, wait = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__counts = [];             // [the count, when it was first on the page (ms)]
  new MutationObserver(() => { const n = count(); if (n !== null && String(window.__counts.at(-1)?.[0]) !== n) window.__counts.push([Number(n), performance.now()]); })
    .observe(document, { subtree: true, childList: true, attributes: true, attributeFilter: ['data-seconds'] });
  const real = window.fetch.bind(window);
  window.fetch = async (url, options) => {
    const look = (options?.method ?? 'GET') === 'GET' && new URL(url?.url ?? url, location.href).pathname === '/api/world';
    if (!look) return real(url, options);
    const was = count();
    if (was === null) { const answer = await real(url, options); await wait(1300); return answer; }
    for (let i = 0; i < 150 && Number(was) > 1 && count() === was; i++) await wait(10);
    return real(url, options);
  };
})()`;
// How long each count stood on the page: `short` is those gone again within 400 ms, too soon to be read (a page shows each for half a second at least:
// countdown.js, countsShown). The first is left out, met part of the way, and the last is still on.
export async function countsStood(page) {
  const stood = (await page.run('window.__counts')).map(([n, at], i, all) => [n, i + 1 < all.length ? Math.round(all[i + 1][1] - at) : null]);
  return { short: stood.slice(1).filter(([, ms]) => ms !== null && ms < 400), said: stood.map(([n, ms]) => `${n}: ${ms ?? 'still on'}`).join(', ') };
}
