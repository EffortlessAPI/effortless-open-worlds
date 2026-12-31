// A value a person works out by dividing, where the divisor is 0 (found 2026-12-29): the OWL engine answered "Infinity", which is not JSON, so the world could not
// be read on it at all, while the TypeScript and Postgres engines left the value blank. Holds, on the three engines alike: the divided value is blank, what reads it
// is what a blank makes it, and it is worked out once the divisor is a number again.
// Run: node --test testing/app/divide-by-zero.test.mjs        (port 44893)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { askedWorld } from '../../app/lib/asked-world.mjs';
import { change, valueOf } from './world.mjs';

const ASKED = [...['Comet', 'CometBoard', 'TheFairground', 'Nora'].map((id) => ['only', id]), ['CometBoard.minHeight', '0'], ['Nora.heightCm', '168'],
  ['TheFairground.hasCustomer', 'Nora'], ['new', 'NoraTurn:Nora on the Comet'], ['NoraTurn.isA', 'Turn'], ['NoraTurn.isTurnOf', 'Nora'], ['NoraTurn.isTurnOn', 'Comet'],
  ['NoraTurn.joinedLineAt', '2026-12-20T13:59:50Z'],
  ['value', 'share:Turn:number:share of the minimum'], ['formula.share', '={{riderHeightCm}} / {{rideMinCm}}'],
  ['value', 'isFarOver:Turn:boolean:is far over'], ['formula.isFarOver', '={{share}} > 1.5'],
  ['world.ClockIsRunning', 'false']];

test('a value divided by 0 is blank on the three engines, and the world reads on each', { timeout: 10 * 60 * 1000 }, async () => {
  const hubPath = path.join(tempDir('divide-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const file = askedWorld(JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8')), new URLSearchParams(ASKED).toString());
  const rows = worldRows(JSON.stringify(file), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  const app = await startApp({ port: 44893, env: { RULEBOOK_PATH: hubPath } });
  try {
    const onEach = async (why) => {
      const read = {};
      for (const engine of ['typescript', 'postgres', 'owl']) {
        const t = await app.api('GET', `/api/world?backend=${engine}`);
        read[engine] = ['share', 'isFarOver'].map((p) => String(valueOf(t, 'NoraTurn', p)));
      }
      console.log(why, JSON.stringify(read));
      assert.deepEqual(read.owl, read.typescript, `${why} (owl)`);
      assert.deepEqual(read.postgres, read.typescript, `${why} (postgres)`);
      return read.typescript;
    };
    await onEach('a sign of 0');
    await change(app, { op: 'state', subject: 'CometBoard', property: 'minHeight', value: 100 });
    assert.deepEqual(await onEach('a sign of 100'), ['1.68', 'true']);
  } finally { app.stop(); }
});
