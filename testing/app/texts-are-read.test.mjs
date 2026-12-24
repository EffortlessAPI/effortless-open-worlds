// Every word a person reads is a row of PageTexts or WorldTexts, and every such row is read by something.
//
// Until 2026-12-22 about a sixth of the rows (225 of 1,387) were the words of pages that had been deleted (the four-tab app, the model written
// by hand, its ontology and cases pages): nothing read them, they were built into every engine and shipped in every release, and a reader of
// the rulebook could not tell the app's words from its leftovers. A row is read when its id is written somewhere in the app's own source or
// in another row of the rulebook, or when the source builds ids of its shape (a prefix before ${...} or a suffix after it: `boot-step-${id}`,
// `${key}-one`). A row nothing reads is deleted, or the page that should read it is fixed.
//
// Run: node --test testing/app/texts-are-read.test.mjs          UNREAD=1 prints the ids, one a line (what tools would delete)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { PROJECT } from '../her-app/lib.mjs';

const SOURCE = /\.(js|mjs|html|json|css|py|sh)$/;
const NOT_SOURCE = /^(app\/public\/(rulespeak|world-docs)\/|app\/platform\/|app\/node_modules\/)/;
const TEXT_TABLES = { PageTexts: 'PageTextId', WorldTexts: 'WorldTextId' };

export function unreadTexts() {
  const doc = JSON.parse(fs.readFileSync(path.join(PROJECT, 'effortless-rulebook', 'effortless-rulebook.json'), 'utf8'));
  const files = execFileSync('git', ['ls-files', 'app/server.js', 'app/routes', 'app/core', 'app/lib', 'app/public', 'worlds', 'server', 'world-copy', 'tools'], { cwd: PROJECT, encoding: 'utf8' })
    .split('\n').filter((f) => f && SOURCE.test(f) && !NOT_SOURCE.test(f));
  const code = files.map((f) => fs.readFileSync(path.join(PROJECT, f), 'utf8')).join('\n');
  // (another row may name a text: a stop's words, a tool's, a feature's)
  const otherRows = JSON.stringify(Object.fromEntries(Object.entries(doc).filter(([name, table]) => table && Array.isArray(table.data) && !TEXT_TABLES[name]).map(([name, table]) => [name, table.data])));
  const prefixes = new Set([...code.matchAll(/[`'"]([a-z][a-z0-9-]*-)\$\{/g), ...code.matchAll(/['"]([a-z][a-z0-9-]*-)['"]\s*\+/g)].map((m) => m[1]));
  const suffixes = new Set([...code.matchAll(/\}(-[a-z][a-z0-9-]*)[`'"]/g), ...code.matchAll(/\+\s*['"](-[a-z][a-z0-9-]*)['"]/g)].map((m) => m[1]));
  const written = (id, text) => new RegExp(`(?<![\\w-])${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w-])`).test(text);
  const read = (id) => written(id, code) || written(id, otherRows) || [...prefixes].some((p) => id.startsWith(p)) || [...suffixes].some((s) => id.endsWith(s));
  return Object.fromEntries(Object.entries(TEXT_TABLES).map(([name, key]) => [name, doc[name].data.map((row) => row[key]).filter((id) => !read(id))]));
}

test('every row of PageTexts and WorldTexts is read by a page, by the server or by another row', () => {
  const unread = unreadTexts();
  if (process.env.UNREAD) for (const [table, ids] of Object.entries(unread)) for (const id of ids) console.log(`UNREAD ${table} ${id}`);
  for (const [table, ids] of Object.entries(unread)) assert.deepEqual(ids, [], `${table}: ${ids.length} rows that nothing reads`);
});
