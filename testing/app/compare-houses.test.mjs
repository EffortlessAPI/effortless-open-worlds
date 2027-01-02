// Two houses compared at home (notes/comparing-versions.md; owner, 2026-12-24). The two cases the films wait for:
//   the Town Hall, two counts of one election: the clerk's count has one ballot more (Tomas votes for June) and the Property chain rule on, the campaign's
//     copy has neither. Who leads, who is elected and who has lost differ because of the ballot; who represents whom differs because of the rule;
//   A Brake Job, one job card under June's rules and today's: the test drive ticked and Replace pads not, saved with Transitive off and with it on. The
//     same facts are on record in both; the Invoice is Ready in one and Waiting in the other, because of the rule.
// And where the comparison is reached from: a house dropped on a house offers Compare beside the mix; the line under a house that says what it changed
// since the one before is the way to the comparison of the two; its address is /compare/<world>/v<a>/<world>/v<b>, and a reload comes back to it; one of
// the four worlds opens from it as the mix a drop opens.
//
// Run: node --test testing/app/compare-houses.test.mjs        (port 43917)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43917;
const lines = (selector) => `[...document.querySelectorAll(${JSON.stringify(selector)})].map((el) => el.innerText.replace(/\\s+/g, ' ').trim())`;
const shownAnswer = `document.querySelector('#worlds .cmp-world-cell') && !document.body.classList.contains('computing')`;
const said = (l) => (l.kind === 'class' ? `${l.subject.label}: ${l.words}` : `${l.subject.label} ${l.words} ${l.object?.label ?? ''}`.trim());

test('two counts of one election and one job card under two sets of rules: compared at home, from a house dropped on a house', { timeout: 15 * 60 * 1000 }, async () => {
  const app = await startApp({ port: PORT, env: { RUN_AS: '' } });
  const page = await openPage(`http://localhost:${PORT}/`, { timeoutMs: 60000 });
  const gate = (js) => `(() => { const r = document.getElementById('gate')?.shadowRoot; if (!r) return null; ${js} })()`;
  const ask = (method, url, body) => `fetch(${JSON.stringify(url)}, { method: ${JSON.stringify(method)}, headers: { 'content-type': 'application/json', 'X-ERB-Backend': 'typescript' }, body: ${body ? JSON.stringify(JSON.stringify(body)) : 'undefined'} }).then(async (r) => { const j = await r.json(); if (!r.ok) throw new Error(j.error); return j; })`;
  const edit = (...ops) => page.run(ask('POST', '/api/world/edit', { ops }));
  const save = (name) => page.run(ask('POST', '/api/world-admin/save', { name }));
  try {
    await page.size(1920, 1080);
    await page.until(gate(`return [...r.querySelectorAll('button')].some((b) => /Donny/.test(b.textContent))`), 'the door');
    await page.run(gate(`[...r.querySelectorAll('button')].find((b) => /Donny/.test(b.textContent)).click()`));
    await page.until(`document.querySelectorAll('.world .house-card').length === 1`, 'Donny\'s starter world');
    // the Town Hall, the polls closed: the clerk's count (v2) and the campaign's copy (v3)
    await page.run(ask('POST', '/api/worlds', { from: 'world:town-hall', label: 'Harbor Hall' }));
    await page.run(ask('POST', '/api/houses/open', { at: { world: 'harbor-hall', number: 1 } }));
    await edit({ op: 'clock', at: '2026-12-20T15:05:00Z' }, { op: 'state', subject: 'Tomas', property: 'votesFor', object: 'June' });
    await save('The clerk\'s count');
    await edit({ op: 'unstate', subject: 'Tomas', property: 'votesFor', object: 'June' }, { op: 'rule', rule: 'chain', on: false });
    await save('The campaign\'s copy');
    await page.run(ask('POST', '/api/copies/site/pull'));
    // A Brake Job: June (v2: Transitive off) and Today (v3: Transitive on), the same ticks in both
    await page.run(ask('POST', '/api/worlds', { from: 'world:brake-job', label: 'A Brake Job' }));
    await page.run(ask('POST', '/api/houses/open', { at: { world: 'a-brake-job', number: 1 } }));
    await edit({ op: 'state', subject: 'OrderPads', property: 'isDone', value: true }, { op: 'state', subject: 'TestDrive', property: 'isDone', value: true }, { op: 'rule', rule: 'transitive', on: false });
    await save('June');
    await edit({ op: 'rule', rule: 'transitive', on: true });
    await save('Today');
    await page.run(ask('POST', '/api/copies/site/pull'));

    // the answer, for the job card: nothing differs on record, one rule differs, and the Invoice is Ready or Waiting because of it
    const job = await page.run(ask('GET', '/api/houses/compare?a=a-brake-job/v2&b=a-brake-job/v3'));
    assert.deepEqual([job.record.facts, job.rules.differ.map((i) => [i.kind, i.label, i.a, i.b])], [[], [['rule', 'Transitive', false, true]]]);
    assert.deepEqual(job.headline.map((h) => [said(h), h.holds, h.cause, h.decidedBy]), [['Invoice: Waiting', 'b', 'rules', { items: ['transitive'], how: 'alone' }], ['Invoice: Ready', 'a', 'rules', { items: ['transitive'], how: 'alone' }]]);
    assert.ok(job.conclusions.lines.every((l) => l.cause === 'rules'), 'every conclusion that differs is the rule\'s');
    assert.ok(job.conclusions.lines.some((l) => said(l) === 'Replace pads comes before Invoice' && l.holds === 'b'), 'with Transitive on, Replace pads comes before the Invoice');
    assert.deepEqual([job.worlds.ab.holds, job.worlds.ba.holds], [['Invoice|isA|WaitingStep'], ['Invoice|isA|ReadyStep']], 'June\'s facts under today\'s rules: the Invoice waits');

    // home: each house says what it changed since the one before, and that line is the way to the comparison of the two
    await page.goto(`http://localhost:${PORT}/worlds`);
    await page.until(`document.querySelectorAll('.world .house-card').length === 7`, 'the houses');
    const hall = `[...document.querySelectorAll('.world')].find((w) => /Harbor Hall/.test(w.querySelector('.world-name').textContent))`;
    const card = (n) => `${hall}.querySelector('.house-card[data-version="${n}"]')`;
    assert.match(await page.run(`${card(3)}.querySelector('.since').innerText`), /^Since v2: taken back: Tomas votes for June · Property chain switched off$/);
    assert.match(await page.run(`${card(3)}.querySelector('.rules-line').innerText`), /^Every rule on but Property chain$/, 'a house says which rules are on');
    assert.equal(await page.run(`${card(3)}.querySelector('.since a.since-compare').getAttribute('href')`), '/compare/harbor-hall/v2/harbor-hall/v3');
    // the clerk's count dropped on the campaign's copy: Compare, beside the mix
    await page.run(`(() => { const from = ${card(2)}, into = ${card(3)}, dt = new DataTransfer();
      from.dispatchEvent(new DragEvent('dragstart', { bubbles: true, dataTransfer: dt }));
      into.dispatchEvent(new DragEvent('dragover', { bubbles: true, cancelable: true, dataTransfer: dt }));
      into.dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: dt })); from.dispatchEvent(new DragEvent('dragend', { bubbles: true })); return true; })()`);
    await page.until(`document.querySelector('#drop-pop #drop-compare')`, 'Compare, in the list a drop opens');
    assert.deepEqual(await page.run(lines('#drop-pop .drop-actions button')), ['Open the mix', 'Compare them', 'Cancel']);
    await page.run(`document.getElementById('drop-compare').click()`);
    await page.until(`location.pathname === '/compare/harbor-hall/v2/harbor-hall/v3' && ${shownAnswer}`, 'the comparison, at its address');

    // the page: the ballot decides the race, the rule decides who represents whom
    // (a world has one name since 2027-01-01, the one it goes by at Home: a house opens under it, whatever the file it began from was called)
    assert.deepEqual(await page.run(lines('.cmp-version')), ['v2 The clerk\'s count Harbor Hall', 'v3 The campaign\'s copy Harbor Hall']);
    assert.deepEqual(await page.run(lines('#headline .cmp-why')), ['because of the facts Decided by Tomas votes for June']);
    const heads = await page.run(lines('#headline .cmp-line.head'));
    for (const line of ['June: Leading in v2 only', 'June: Elected in v2 only', 'Odile: Lost in v2 only', 'June: Tied in v3 only', 'Odile: Tied in v3 only']) assert.ok(heads.includes(line), `${line}: ${heads}`);
    assert.deepEqual(await page.run(lines('#on-record .cmp-line')), ['Tomas votes for June in v2 only']);
    assert.deepEqual(await page.run(lines('#rules .cmp-line')), ['Property chain on in v2 off in v3']);
    const byRule = await page.run(lines('#conclusions [data-group="rules"] .cmp-line'));
    assert.deepEqual(byRule.filter((l) => /is represented by/.test(l)).sort(), ['Ivo is represented by June in v2 only', 'Pia is represented by Odile in v2 only', 'Tomas is represented by June in v2 only']);
    assert.ok(!(await page.run(lines('#conclusions [data-group="facts"] .cmp-line'))).some((l) => /is represented by/.test(l)), 'no representation line is under the ballot');
    // the cross worlds settle it: the clerk's ballots under the campaign's rules still elect June; the campaign's ballots under the clerk's rules still tie
    assert.match((await page.run(lines('#worlds [data-world="ab"]')))[0], /June: Elected/);
    assert.match((await page.run(lines('#worlds [data-world="ba"]')))[0], /June: Tied.*Odile: Tied/);
    assert.equal(await page.run('document.documentElement.scrollWidth <= window.innerWidth'), true, 'nothing runs off the side');
    // a reload comes back to it, and swapping the two is the other address
    await page.reload();
    await page.until(`location.pathname === '/compare/harbor-hall/v2/harbor-hall/v3' && ${shownAnswer}`, 'the same comparison after a reload');
    await page.run(`document.getElementById('swap').click()`);
    await page.until(`location.pathname === '/compare/harbor-hall/v3/harbor-hall/v2' && ${shownAnswer}`, 'the two, swapped');
    assert.ok((await page.run(lines('#headline .cmp-line.head'))).includes('June: Elected in v2 only'), 'swapped, a line still names the version that holds it');
    // one of the four opens as the mix a drop opens: the campaign's copy holding the clerk's ballots (here ba: v2's facts under v3's rules)
    await page.run(`document.querySelector('#worlds [data-world="ba"] [data-open]').click()`);
    await page.until(`location.pathname.startsWith('/worlds/harbor-hall/v3')`, 'the mix, at the address of the house whose rules it has');
    const mix = await page.run(ask('GET', '/api/world'));
    assert.deepEqual([mix.unsaved > 0, mix.links.some((l) => l.subject === 'Tomas' && l.property === 'votesFor' && l.object === 'June'), mix.rules.find((r) => r.RuleId === 'chain').IsEnabled,
      mix.isA.some((m) => m.individual === 'June' && m.class === 'ElectedCandidate'), mix.links.some((l) => l.property === 'isRepresentedBy')], [true, true, false, true, false], 'unsaved: the clerk\'s ballots, the campaign\'s rules, June elected, nobody represented');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
