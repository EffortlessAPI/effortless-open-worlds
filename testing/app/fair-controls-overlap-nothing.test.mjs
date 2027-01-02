// The Fair's own controls keep clear of each other and of its picture at 560, 940 and 1400 px, on its own page and framed as in a stop (2027-01-01, met filming: at 560 the
// counts lay over the Dashboard tab, "Not drawn here" over the picture, and "Has ridden" stood at the very left edge). They are one row over the picture, a second line of it
// where the page is narrow; the list of what is not drawn hangs over the picture only while it is open.
// Run: node --test testing/app/fair-controls-overlap-nothing.test.mjs        (port 45126; SHOTS_DIR=<folder> keeps a picture of each)
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fairByHand, joins } from './fair-by-hand.mjs';

const WIDTHS = [[560, 800], [940, 800], [1400, 1000]], wait = (ms) => new Promise((r) => setTimeout(r, ms));
// What overlaps what in the page `d`, and the text that stands closer than 8 px to an edge.
const faults = (d) => `(() => { const d = ${d}, W = d.documentElement.clientWidth, b = (e) => e.getBoundingClientRect(), shown = (e) => { const r = b(e); return r.width > 0 && r.height > 0 && !e.closest('[hidden]'); };
  const meets = (a, c) => a.left < c.right - 0.5 && a.right > c.left + 0.5 && a.top < c.bottom - 0.5 && a.bottom > c.top + 0.5;
  const bar = d.querySelector('#world-bar iframe'), at = b(bar), inBar = [...bar.contentDocument.querySelectorAll('button')].filter((e) => e.getBoundingClientRect().width > 0 && e.getBoundingClientRect().height > 0).map((e) => { const r = e.getBoundingClientRect(); return { name: 'bar ' + e.textContent.trim().slice(0, 8), r: { left: at.left + r.left, right: at.left + r.right, top: at.top + r.top, bottom: at.top + r.bottom } }; }).filter((x) => x.r.right <= at.right && x.r.bottom <= at.bottom);
  const controls = [...[...d.querySelectorAll('#faces button, .fact-count, .unknowns-toggle, #unzoom')].filter(shown).map((e) => ({ name: e.textContent.trim(), r: b(e), e })), ...inBar];
  const bad = [];
  controls.forEach((c, i) => { if (c.r.left < 4 || c.r.right > W - 4) bad.push(c.name + ' is at the edge'); for (const o of controls.slice(i + 1)) if (meets(c.r, o.r)) bad.push(c.name + ' over ' + o.name); });
  const svg = d.getElementById('fair'), pic = b(svg);
  if (pic.width) for (const c of controls) { if (c.e?.id === 'unzoom') { for (const t of svg.querySelectorAll('.wheel-rot > circle, .gondola, .coaster-car, .height-board, .plate-sign, .person, .ride-timer, .busy-sign')) if (meets(c.r, b(t))) bad.push(c.name + ' over the ' + t.getAttribute('class')); } else if (meets(c.r, pic)) bad.push(c.name + ' over the picture'); }
  const walk = d.createTreeWalker(d.body, NodeFilter.SHOW_TEXT);
  for (let n; (n = walk.nextNode());) { const e = n.parentElement; if (!n.data.trim() || !e || !shown(e) || e.closest('svg, script, style, pre, #under-bar, #card-pop')) continue; const g = d.createRange(); g.selectNodeContents(n); for (const r of g.getClientRects()) if (r.width > 0 && (r.left < 8 || r.right > W - 4)) { bad.push('no margin: ' + n.data.trim().slice(0, 40) + ' ' + Math.round(r.left)); break; } }
  return bad; })()`;

test('at 560, 940 and 1400 px no control of the Fair lies over another or over the picture, and its text keeps a margin', { timeout: 15 * 60 * 1000 }, async () => {
  const fair = await fairByHand(45126, {}), { page } = fair, errors = [];
  const shoot = (name, [w, h]) => (process.env.SHOTS_DIR ? page.shot(path.join(process.env.SHOTS_DIR, `controls-${name}-${w}.png`), { width: w, height: h }) : null);
  try {
    await fair.set(...joins('A lost hat', 'HeightBoard').slice(0, 1));                // (something the Fair has no drawing for)
    await page.run(`window.fair.moveTo('Nora', { ride: 'Ferry' })`);
    await fair.at('12:02:00');
    await page.until(`!document.getElementById('ridden').hidden && !document.getElementById('carried').hidden`, 'somebody has ridden, and something is not drawn');
    const look = async (d, name, size) => {
      for (const [view, go] of [['whole', 'zoom(null)'], ['alone', `zoom('Ferry')`], ['board', `face('board')`]]) {
        await page.run(`(${d}).defaultView.fair.${go}`); await wait(900);
        await shoot(`${name}-${view}`, size);
        const bad = await page.run(faults(d));
        if (bad.length) errors.push(`${name}, ${view}, ${size[0]} px: ${bad.join('; ')}`);
        if (view === 'board') await page.run(`(${d}).defaultView.fair.face('picture')`);
      }
    };
    for (const size of WIDTHS) { await page.size(...size); await look('document', 'page', size); }
    // the list of what is not drawn, opened from its button, lies under the button and inside the page
    await page.size(560, 800); await page.run(`window.fair.zoom(null)`); await wait(500);
    const button = () => page.run(`(() => { const r = document.querySelector('.unknowns-toggle').getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; })()`), shut = await button();
    const faces = `document.getElementById('faces').getBoundingClientRect().top`, before = await page.run(faces);
    await page.click(shut[0] + shut[2] / 2, shut[1] + shut[3] / 2);
    await page.until(`document.querySelector('#carried .unknown')?.offsetParent`, 'the list, open');
    await shoot('list-open', [560, 800]);
    const list = await page.run(`(() => { const r = document.getElementById('carried').getBoundingClientRect(); return { left: r.left, right: r.right, height: r.height }; })()`);
    assert.ok(list.left >= 0 && list.right <= 560 && list.height > 60, `the list is whole in the page: ${JSON.stringify(list)}`);
    assert.equal(await page.run(faces), before, 'and nothing of the row moved');
    await page.click(...(await button()).slice(0, 2).map((v) => v + 12));
    // a count's list is under the row, never over it
    await page.run(`window.fair.facts.open('stated')`); await wait(400);
    assert.ok(await page.run(`document.getElementById('facts-pop').getBoundingClientRect().top >= document.getElementById('world-facts').getBoundingClientRect().bottom`), 'the list of a count is under the counts');
    await shoot('facts-open', [560, 800]);
    await page.run(`window.fair.facts.open(null)`);
    // framed, as a stop frames it
    await page.goto('http://127.0.0.1:45126/project.json');
    for (const size of WIDTHS) {
      await page.size(...size);
      await page.run(`(() => { document.documentElement.innerHTML = '<body style="margin:0;overflow:hidden"><iframe id="pane" style="border:0;display:block;width:${size[0]}px;height:${size[1]}px"></iframe></body>'; document.getElementById('pane').src = '/fair/?backend=typescript'; return true; })()`);
      const d = `document.getElementById('pane').contentDocument`;
      await page.until(`(${d})?.defaultView?.fair?.plan()?.rides.length && !(${d}).getElementById('ridden').hidden && (${d}).querySelector('#world-bar iframe')?.contentDocument?.querySelector('button')`, `the Fair in a frame of ${size[0]}`);
      await wait(800);
      await look(d, 'framed', size);
    }
    assert.deepEqual(errors, []);
    assert.deepEqual((await page.errors()).filter((e) => !/favicon/.test(e)), []);
  } finally { await fair.stop(); }
});
