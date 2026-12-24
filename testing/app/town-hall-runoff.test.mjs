// A tie at the close is a runoff, not a loss (2026-12-24, the owner on the second cut of "No Count to Redo": "When the vote is tied, they should both come back
// to the seats"). Until this date the Town Hall concluded that when the polls had closed and nobody won, everybody had lost: two candidates tied for the most votes were
// both Lost, walked out of the chamber, and a regulation one of them championed was Failed. Now a candidate who has (or shares) the most votes has not lost;
// Lost is "the polls are closed and this candidate does not have the most votes"; a candidate tied for the most at the close is In a runoff (a class the world defines).
// Run: node --test testing/app/town-hall-runoff.test.mjs        (port 44124)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';

function townHall() {
  const hubPath = path.join(tempDir('town-hall-runoff-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'town-hall.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const ask = async (port, engine, method, url, body) => {
  const r = await fetch(`http://127.0.0.1:${port}${url}`, { method, headers: { 'content-type': 'application/json', ...(engine ? { 'X-ERB-Backend': engine } : {}) }, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json(); if (!r.ok) throw new Error(`${method} ${url}: ${j.error}`); return j;
};
const classesOf = (t, id) => t.isA.filter((m) => m.individual === id).map((m) => m.class);

test('two candidates tied for the most at the close are in a runoff: neither lost, nobody elected, their champion\'s regulation neither passed nor failed; a third with fewer votes lost', { timeout: 15 * 60 * 1000 }, async () => {
  const port = 44124, app = await startApp({ port, env: { RULEBOOK_PATH: townHall() } });
  try {
    // The built-in world: Ivo for Odile, Pia for June (one each), Tomas has not voted. Bram arrives as a third candidate with no ballot. The polls close.
    await ask(port, null, 'POST', '/api/world/edit', { ops: [{ op: 'join', label: 'Bram' }] });
    await ask(port, null, 'POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'Bram', property: 'isA', object: 'Candidate' }, { op: 'state', subject: 'Bram', property: 'runsAt', object: 'HarborHall' }, { op: 'clock', at: '2026-12-20T15:00:20Z', running: false }] });
    for (const engine of ['typescript', 'postgres', 'owl']) {
      const t = await ask(port, engine, 'GET', '/api/world');
      for (const who of ['Odile', 'June']) {
        const c = classesOf(t, who);
        assert.ok(c.includes('TiedCandidate'), `${engine}: ${who} is Tied`);
        assert.ok(c.includes('RunoffCandidate'), `${engine}: ${who} is In a runoff`);
        assert.ok(!c.includes('LostCandidate'), `${engine}: ${who} has not lost (a tie at the close is a runoff)`);
        assert.ok(!c.includes('ElectedCandidate'), `${engine}: nobody is elected`);
      }
      assert.ok(classesOf(t, 'Bram').includes('LostCandidate'), `${engine}: Bram, with fewer votes, lost`);
      assert.ok(!classesOf(t, 'Bram').includes('RunoffCandidate'), `${engine}: Bram is not in the runoff`);
      const rule = classesOf(t, 'SidewalkRule');
      assert.ok(!rule.includes('PassedRegulation') && !rule.includes('FailedRegulation'), `${engine}: the Sidewalk rule is neither Passed nor Failed (its champion is in a runoff): ${rule}`);
    }
    // One ballot more for Odile ends the runoff: she is Elected, June has lost, and the rule passes.
    await ask(port, null, 'POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'Tomas', property: 'votesFor', object: 'Odile' }] });
    for (const engine of ['typescript', 'postgres', 'owl']) {
      const t = await ask(port, engine, 'GET', '/api/world');
      assert.ok(classesOf(t, 'Odile').includes('ElectedCandidate') && !classesOf(t, 'Odile').includes('RunoffCandidate'), `${engine}: Odile elected, no runoff`);
      assert.ok(classesOf(t, 'June').includes('LostCandidate'), `${engine}: June lost`);
      assert.ok(classesOf(t, 'SidewalkRule').includes('PassedRegulation'), `${engine}: the rule passed`);
    }
  } finally { app.stop(); }
});
