// A datetime that names the same instant is the same stated fact (2026-12-23). The Corner Kitchen states `dueAt` as 2026-12-21T17:10:00Z; the workbook
// that goes out and comes back wrote the same instant as 2026-12-21T17:10:00+00:00, and the import un-stated each such fact and stated it again: three
// phantom pairs in the changes of a workbook nobody had edited. A workbook sent out and straight back is no change; one edited cell is exactly that change.
// Run: node --test testing/tables/workbook-instants.test.mjs        (port 44180; needs the network: the hosted rulebook-to-xlsx and xlsx-to-rulebook)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';

const PORT = 44180, BASE = `http://127.0.0.1:${PORT}`;
function kitchen() {
  const hubPath = path.join(tempDir('workbook-instants-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds/corner-kitchen.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
async function job(kind, body) {
  const answer = await fetch(`${BASE}/api/world-admin/jobs/${kind}`, { method: 'POST', headers: body ? {} : { 'content-type': 'application/json' }, ...(body ? { body } : {}) });
  const started = await answer.json();
  assert.equal(answer.status, 200, `${kind}: ${started.error}`);
  for (;;) {
    const now = await (await fetch(`${BASE}/api/world-admin/jobs/${kind}`)).json();
    if (!now.running) return now;
    await new Promise((r) => setTimeout(r, 250));
  }
}
const download = async (kind) => {
  const res = await fetch(`${BASE}/api/world-admin/jobs/${kind}/download`);
  assert.equal(res.status, 200, `the ${kind} download`);
  return Buffer.from(await res.arrayBuffer());
};

test('a workbook of the Corner Kitchen sent out and straight back is no change; one edited cell is exactly one change', { timeout: 15 * 60 * 1000 }, async () => {
  const app = await startApp({ port: PORT, env: { RULEBOOK_PATH: kitchen(), XLSX_IMPORT_TIMEOUT_MS: '180000' } });
  try {
    const out = await job('tables-export');
    assert.ok(out.ok, `Excel out: ${out.error}`);
    const book = await download('tables-export');

    const back = await job('tables-import', book);
    assert.ok(back.ok, `the workbook taken back in: ${back.error}`);
    assert.equal(back.result.changes.total, 0, `an unedited workbook changes nothing: ${JSON.stringify(back.result.changes)}`);

    const dir = tempDir('workbook-instants-edit-'), file = path.join(dir, 'in.xlsx'), edited = path.join(dir, 'out.xlsx');
    fs.writeFileSync(file, book);
    const py = spawnSync('python3', ['-I', '-c', `
import sys, openpyxl
wb = openpyxl.load_workbook(sys.argv[1]); ws = wb['Individuals']
head = [c.value for c in ws[1]]; key, col = 0, head.index('DueSoonMinutes')
for row in ws.iter_rows(min_row=2):
    if row[key].value == 'CrumbBakery':
        assert row[col].value in (15, '15'), row[col].value
        row[col].value = 30; break
else: raise SystemExit('no CrumbBakery')
wb.save(sys.argv[2])`, file, edited], { encoding: 'utf8' });
    assert.equal(py.status, 0, py.stderr);

    const one = await job('tables-import', fs.readFileSync(edited));
    assert.ok(one.ok, `the edited workbook taken in: ${one.error}`);
    // exactly the edited cell: its new statement added, the old one no longer stated, and nothing else
    assert.deepEqual(one.result.changes.tables, { Statements: {
      added: ['CrumbBakery|dueSoonMinutes|30'],
      changed: [{ key: 'CrumbBakery|dueSoonMinutes|15', fields: { IsStated: [true, false] } }],
      removed: [] } }, 'the edited cell is the one change');
  } finally { await app.stop(); }
});
