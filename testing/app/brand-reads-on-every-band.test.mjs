// The app's name in the purple band reads the same on every page that draws it (found by the film of short 07, 2026-12-25: on the comparison of two versions
// at home, /compare/<world>/v<a>/<world>/v<b>, "Effortless Open World Editor" was drawn in link blue on the purple band and could barely be read).
// worlds.css whitened a.front-brand only under body.worlds, and the comparison page's body is "admin compare". The name's colour is now the band's own, so
// any page that draws the band draws the name the same.
// Run: node --test testing/app/brand-reads-on-every-band.test.mjs        (port 44205)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 44205;
// The brand as it is drawn: the colour of its name and of its line under it, and how it stands out from the band behind it (WCAG contrast).
const BRAND = `(() => { const a = document.querySelector('header.front-band a.front-brand'); if (!a || a.closest('[hidden]')) return null;
  const rgb = (c) => c.match(/[\\d.]+/g).slice(0, 3).map(Number), lum = (c) => { const [r, g, b] = rgb(c).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const name = getComputedStyle(a.querySelector('b')).color, sub = getComputedStyle(a.querySelector('span')).color, link = getComputedStyle(a).color;
  const band = '#1d1670', probe = document.createElement('i'); probe.style.color = band; document.body.append(probe); const back = getComputedStyle(probe).color; probe.remove();
  const contrast = (lum(name) + 0.05) / (lum(back) + 0.05);
  return { name, sub, link, text: a.querySelector('b').textContent, contrast: Math.round(contrast * 10) / 10 }; })()`;

test('the app\'s name is white on the band at home and on the comparison of two versions', { timeout: 10 * 60 * 1000 }, async () => {
  const app = await startApp({ port: PORT, env: { RUN_AS: '' } });
  const page = await openPage(`http://localhost:${PORT}/`, { timeoutMs: 60000 });
  const gate = (js) => `(() => { const r = document.getElementById('gate')?.shadowRoot; if (!r) return null; ${js} })()`;
  try {
    await page.size(1600, 900);
    await page.until(gate(`return [...r.querySelectorAll('button')].some((b) => /Donny/.test(b.textContent))`), 'the door');
    await page.run(gate(`[...r.querySelectorAll('button')].find((b) => /Donny/.test(b.textContent)).click()`));
    await page.until(`document.querySelectorAll('.world .house-card').length === 1 && !!document.querySelector('header.front-band a.front-brand b')?.textContent`, 'home, with its band');
    const home = await page.run(BRAND);
    assert.equal(home.name, 'rgb(255, 255, 255)', 'at home the name is white');
    const world = await page.run(`document.querySelector('.world')?.dataset.world ?? null`);
    assert.ok(world, 'the starter world at home');
    await page.goto(`http://localhost:${PORT}/compare/${world}/v1/${world}/v1`);
    await page.until(`!!document.getElementById('band') && !document.getElementById('band').hidden && !!document.querySelector('#front-name')?.textContent`, 'the comparison at home, with its band', 60000);
    const compare = await page.run(BRAND);
    assert.equal(compare.text, home.text, 'the same name');
    assert.deepEqual([compare.name, compare.sub, compare.link], [home.name, home.sub, home.link], `on the comparison the name is drawn as at home (it is ${compare.name}, contrast ${compare.contrast} to the band)`);
    assert.ok(compare.contrast >= 7, `and it reads on the band (contrast ${compare.contrast})`);
  } finally { await page.close(); app.stop(); }
});

test('every page that draws the band takes the name\'s colour from the band, not from the page\'s own class', () => {
  const pages = fs.readdirSync(path.join(PROJECT, 'app/public')).filter((f) => f.endsWith('.html') && /class="front-brand"/.test(fs.readFileSync(path.join(PROJECT, 'app/public', f), 'utf8')));
  assert.ok(pages.includes('worlds.html') && pages.includes('compare.html'), `the pages that draw the brand: ${pages.join(', ')}`);
  for (const f of pages) assert.match(fs.readFileSync(path.join(PROJECT, 'app/public', f), 'utf8'), /<header class="front-band"[^>]*>\s*<a class="front-brand"/, `${f}: the brand stands in the band`);
  const css = fs.readFileSync(path.join(PROJECT, 'app/public/worlds.css'), 'utf8');
  assert.doesNotMatch(css, /body\.\w+ a\.front-brand/, 'no rule colours the brand for one page\'s body alone');
});
