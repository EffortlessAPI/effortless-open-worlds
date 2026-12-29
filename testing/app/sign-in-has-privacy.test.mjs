// A person is asked for their email on the landing page, so the page says where the privacy policy and the terms are (2026-12-28: a reader of
// the ontologies site found the sign-in with no such link). They are the hub's pages, named by PageTexts rows like the credit link beside them.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT } from '../her-app/lib.mjs';

const read = (f) => fs.readFileSync(path.join(PROJECT, f), 'utf8');
const rows = Object.fromEntries(JSON.parse(read('effortless-rulebook/effortless-rulebook.json')).PageTexts.data.map((r) => [r.PageTextId, r.Text]));

test('the rulebook names the hub\'s privacy and terms pages', () => {
  assert.equal(rows['landing-privacy-url'], 'https://www.effortlessapi.com/rulebook/privacy');
  assert.equal(rows['landing-terms-url'], 'https://www.effortlessapi.com/rulebook/terms');
  assert.ok(rows['landing-privacy-link'] && rows['landing-terms-link']);
});

test('the landing page draws both links beside the sign-in, from those rows', () => {
  const html = read('app/public/worlds.html');
  const signIn = html.indexOf('id="gate"'), film = html.indexOf('id="landing-film"');
  for (const id of ['landing-privacy-link', 'landing-terms-link']) {
    const at = html.indexOf(`id="${id}"`);
    assert.ok(at > signIn && at < film, `${id} is not between the sign-in and the film`);
  }
  const js = read('app/public/home.js');
  for (const id of ['landing-privacy-url', 'landing-privacy-link', 'landing-terms-url', 'landing-terms-link']) assert.ok(js.includes(`'${id}'`), `home.js does not read ${id}`);
});
