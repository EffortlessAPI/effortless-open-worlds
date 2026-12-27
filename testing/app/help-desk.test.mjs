import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

test('Hack-q routes calls by skill and remembers who passed a call back', async () => {
  const hubPath = path.join(tempDir('hack-q-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT,'worlds/hack-q.world.json'),'utf8'), hubPath);
  layWorld({hubPath, world:Object.fromEntries(Object.entries(rows).map(([k,data]) => [k,{data}]))});
  const app = await startApp({port:44832,env:{RULEBOOK_PATH:hubPath}});
  let page;
  try {
    page = await openPage('http://127.0.0.1:44832/help-desk/');
    const wait = async expr => {
      await page.until('('+expr+') || document.querySelector("#error")?.textContent',expr);
      assert.equal(await page.run('document.querySelector("#error").textContent'),'');
    };
    const count = 'document.querySelectorAll("#agents [data-call=Call0]").length';
    const click = (mentor,n=1) => page.run('document.querySelector("[data-mentor='+mentor+'] [data-call=Call0] button:nth-of-type('+n+')").click()');
    await wait('document.querySelectorAll("#agents section").length===3');
    assert.equal(await page.run(count),2);
    await click('Jo');
    await wait(count+'===1');
    await click('Jo',2);
    await wait('document.querySelector("[data-mentor=Lin] [data-call=Call0]")');
    assert.equal(await page.run(count),1);
    await click('Lin');
    await wait('document.querySelector("[data-mentor=Lin] [data-call=Call0] button")?.textContent==="Resolve"');
    await click('Lin');
    await wait('document.querySelector("#other [data-call=Call0]")');
    assert.equal(await page.run(count),0);
    await page.run('document.querySelector("input").value="Ana debugging"; document.querySelectorAll("input")[1].value="B8"; document.querySelector("form").requestSubmit()');
    await wait('document.querySelector("#agents").textContent.includes("Ana debugging")');
    assert.equal(await page.run('[...document.querySelectorAll("article")].filter(x=>x.textContent.includes("Ana debugging")).length'),2);
    if (process.env.DESK_SHOT) await page.shot(process.env.DESK_SHOT,{width:1120,height:1040});
  } finally { await page?.close(); app.stop(); }
});
