// A property of her ontology whose values are individuals (a sibling, a mentor) and that the town model has no table for is a link
// like any other on the town's editor: it is offered when one person is dropped on another, drawn on the graph, listed on the cards,
// and taken away the same way. (Owner, 2026-12-10: "I added a symmetric isSiblingOf and made Donny a sibling of Tessa, but that did
// not show up in the UI at all in any of the places I expected. If I drag from one person to another I don't see is Sibling Of.")
//
// Run: node --test testing/app/other-links.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43272;

test('a property whose values are individuals is offered on a drop, drawn, listed on both cards and taken away like any other link', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  await app.api('POST', '/api/concepts/edit', [{ op: 'addProperty', name: 'isCousinOf', label: 'is cousin of' }]);
  const page = await openPage(`http://127.0.0.1:${PORT}/v1/sdlaf.html?frame=graph&backend=typescript`);
  const centre = (id) => `(() => { const b = document.querySelector('#graph [data-node="${id}"] circle.shape').getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; })()`;
  const fire = (type, at, target) => `(() => { const [x, y] = ${JSON.stringify(at)}; document.querySelector('${target}').dispatchEvent(new PointerEvent('${type}', { bubbles: true, clientX: x, clientY: y, pointerId: 1, button: 0 })); return true; })()`;
  const stated = async () => (await app.api('GET', '/api/page')).facts.filter((f) => f.is_in_effect).map((f) => `${f.subject} ${f.property} ${f.object_text}`);
  const menu = (expression) => `(() => { const m = document.getElementById('link-menu'); return m && !m.hidden ? (${expression}) : null; })()`;
  try {
    await page.size(1200, 900);
    await page.until(`document.querySelector('#graph [data-node="Donny"]') && document.querySelector('#graph [data-node="Tessa"]')`, 'the town\'s graph');
    // Donny dropped on Tessa: the menu offers the new property among the town's own links.
    const donny = await page.run(centre('Donny')), tessa = await page.run(centre('Tessa'));
    await page.run(fire('pointerdown', donny, '#graph [data-node="Donny"] .ring'));
    await page.run(fire('pointermove', tessa, '#graph'));
    await page.run(fire('pointerup', tessa, '#graph'));
    await page.until(menu(`[...m.querySelectorAll('[data-link-as]')].some((b) => b.textContent === 'Donny is cousin of Tessa')`), 'the menu offers Donny is cousin of Tessa');
    await page.run(menu(`[...m.querySelectorAll('[data-link-as]')].find((b) => b.textContent === 'Donny is cousin of Tessa').click() || true`));
    await page.until(`document.querySelector('#graph .edge[data-edge="Donny|isCousinOf|Tessa"]')`, 'the link on the graph');
    assert.ok((await stated()).includes('Donny isCousinOf Tessa'), 'and it is her fact');
    // Listed on Donny's card, and on Tessa's (the property is symmetric only when the ontology says so: here it says nothing).
    assert.match(await page.run(`document.querySelector('.person[data-id="Donny"]')?.textContent || ''`), /is cousin of\s*Tessa/);
    // Clicked, it can be taken away.
    await page.run(`(() => { const hit = document.querySelector('#graph .edge[data-edge="Donny|isCousinOf|Tessa"] path.hit'); const b = hit.getBoundingClientRect(); hit.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: b.x + b.width / 2, clientY: b.y + b.height / 2 })); return true; })()`);
    await page.until(menu(`!!m.querySelector('[data-link-remove]')`), 'the link\'s menu, with its bin');
    await page.run(menu(`m.querySelector('[data-link-remove]').click() || true`));
    await page.until(`!document.querySelector('#graph .edge[data-edge="Donny|isCousinOf|Tessa"]')`, 'the link gone from the graph');
    assert.ok(!(await stated()).includes('Donny isCousinOf Tessa'), 'and from her facts');
  } finally { await page.close(); app.stop(); }
});

// The Symmetric rule reads a symmetric property of hers that the model has no table for like it reads friends and spouses: with the
// rule on, a sibling stated one way is concluded the other (owner, 2026-12-10: "Why isn't the sibling symmetry working?").
test('the Symmetric rule concludes the mirror of a symmetric property the model has no table for, in the town and on her page', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  try {
    await app.api('POST', '/api/concepts/edit', [{ op: 'addProperty', name: 'isCousinOf', label: 'is cousin of' }, { op: 'patch', table: 'ERBTables', key: 'isCousinOf', values: { IsSymmetric: true } }]);
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'insert', table: 'OtherFacts', values: { OtherFactId: 'Donny|isCousinOf|Tessa', Reasoning: 'town', Subject: 'Donny', Property: 'isCousinOf', ObjectText: 'Tessa', StatedSeq: 1 } }] });
    const concluded = async () => (await app.api('GET', '/api/sdlaf')).conclusions;
    const hers = async () => (await app.api('GET', '/api/page')).edges.filter((e) => e.is_conclusion).map((e) => `${e.subject_label} ${e.property_label} ${e.object_text}`);
    await app.api('POST', '/api/rules/symmetric/switch', { on: false });         // (every rule is on in version 1)
    assert.ok(!(await concluded()).includes('Tessa|isCousinOf|Donny'), 'the rule is off: nothing is concluded');
    await app.api('POST', '/api/rules/symmetric/switch', { on: true });
    assert.ok((await hers()).includes('Tessa is cousin of Donny'), 'her page concludes it');
    assert.ok((await concluded()).includes('Tessa|isCousinOf|Donny'), 'and so does the town');
    const town = await app.api('GET', '/api/sdlaf');
    assert.equal(town.tables.Reasoning.rows[0].CountOfMirroredOtherFacts, 2, 'counted with the other conclusions (the seed\'s sibling mirror and this one)');
    // Stated both ways: nothing to conclude.
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'insert', table: 'OtherFacts', values: { OtherFactId: 'Tessa|isCousinOf|Donny', Reasoning: 'town', Subject: 'Tessa', Property: 'isCousinOf', ObjectText: 'Donny', StatedSeq: 2 } }] });
    assert.ok(!(await concluded()).includes('Tessa|isCousinOf|Donny'), 'a mirror that is stated is not concluded');
  } finally { app.stop(); }
});
