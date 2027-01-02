// From filming the School view (2027-01-01): a school's count of students was pointed at and the minus of its popup pressed, so that the school became big. A big school
// is a taller and wider building, its count is somewhere else, and the popup went there with it: the next move of the pointer found it far away and closed it.
// The popup stays where it is from a press of its − or + until it goes, and the control pressed stays under the pointer, whatever is drawn again behind it.
// Run: node --test testing/app/street-pressed-control-stays.test.mjs        (port 45081; SHOTS_DIR=<folder> keeps a picture)
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { change, hubOf, worldOf, worldSays } from './world.mjs';

const PORT = 45081, pause = (ms) => new Promise((r) => setTimeout(r, ms));

test('the minus pressed until a school is big, and the plus until it is small: the control stays under the pointer, and the popup stays open', { timeout: 180000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: { RULEBOOK_PATH: hubOf('from-scratch') } });
  await change(app, { op: 'view', id: 'Street', on: true }, ...['Dev', 'Elsie', 'Ada'].map((label) => ({ op: 'join', label, portrait: label })), ...['First School', 'Second School'].map((label) => ({ op: 'join', label })));
  await change(app, { op: 'bring', terms: ['attends', 'School', 'Student', 'BigSchool'] });
  const t = await worldOf(app), id = (label) => t.individuals.find((i) => i.label === label).id;
  await change(app, { op: 'state', subject: 'Ada', property: 'attends', object: id('First School') }, ...['Dev', 'Elsie'].map((who) => ({ op: 'state', subject: who, property: 'attends', object: id('Second School') })), { op: 'set', values: { BigSchoolMinSize: 4 } });
  const page = await openPage(`http://127.0.0.1:${PORT}/street/?backend=typescript`, { timeoutMs: 60000 });
  const school = id('Second School'), middle = (sel) => page.run(`(() => { const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
  const big = `!!document.querySelector('.school.big[data-school="${school}"]')`, count = `.school[data-school="${school}"] .student-count`;
  try {
    await page.size(1400, 900);
    await page.until(`document.querySelector('${count}')`, 'the school and its count');
    await pause(600);
    const at0 = await middle(count);
    await page.hover(...at0);
    await page.until(`!document.getElementById('why-pop').hidden && document.querySelector('#why-pop [data-why-step]')`, 'the popup of the count');
    await pause(200);
    // A press, the world's answer, and the pointer moved a hair: what is under it, and is the popup there.
    const under = (at) => page.run(`document.elementFromPoint(${at})?.closest('[data-why-step]')?.dataset.whyStep ?? 'not the control'`);
    const press = async (step, at, size) => {
      await page.click(...at);
      await worldSays(app, (w) => Number(w.world.BigSchoolMinSize) === size, `a big school has ${size}`);
      await page.until(`${big} === ${size <= 2}`, `the school is ${size <= 2 ? 'big' : 'small'}`);
      await pause(700);
      const where = await under(at);
      await page.hover(at[0] + 2, at[1] + 1);
      await pause(450);
      assert.deepEqual([size, where, await page.run(`!document.getElementById('why-pop').hidden`), await under([at[0] + 2, at[1] + 1])], [size, step, true, step], 'the control under the pointer, the popup open');
    };
    const minus = await middle('#why-pop [data-why-step="-1"]');
    await press('-1', minus, 3);
    await press('-1', minus, 2);
    const moved = await middle(count);
    assert.ok(Math.hypot(moved[0] - at0[0], moved[1] - at0[1]) > 20, `the count itself is somewhere else now (${at0} -> ${moved})`);
    if (process.env.SHOTS_DIR) await page.shot(path.join(process.env.SHOTS_DIR, 'street-pressed-control.png'), { width: 1400, height: 900 });
    await press('-1', minus, 1);
    const plus = await middle('#why-pop [data-why-step="1"]');
    await press('1', plus, 2);
    await press('1', plus, 3);
    assert.match(await page.run(`document.querySelector('#why-pop .why-head').textContent`), /^Second School: small/, 'it says what the school is now');
    // Away from it, it goes; pointed at again, the count has it beside it again.
    await page.hover(5, 890);
    await page.until(`document.getElementById('why-pop').hidden`, 'the popup goes when the pointer leaves');
    await page.hover(...await middle(count));
    await page.until(`!document.getElementById('why-pop').hidden`, 'and comes back at the count');
    const gap = await page.run(`(() => { const p = document.getElementById('why-pop').getBoundingClientRect(), c = document.querySelector('${count}').getBoundingClientRect(); return Math.min(Math.abs(c.top - p.bottom), Math.abs(p.top - c.bottom)); })()`);
    assert.ok(gap < 20, `beside the count (${gap} px)`);
    assert.deepEqual((await page.errors()).filter((e) => !/favicon/.test(e)), []);
  } finally { await page.close(); app.stop(); }
});
