// CLAUDE.md says how the project is now, and stays short; how each thing came to be is in notes/.
//
// Until 2026-12-22 CLAUDE.md was 215 KB of dated paragraphs, several of them about code deleted days before (a hand-written
// model, a four-tab app): a session read all of it on every turn and could not tell what was current. This holds the split:
// the file is small, every file or folder it names exists, and every note is reachable from it.
//
// Run: node --test testing/app/working-notes.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const text = fs.readFileSync(path.join(ROOT, 'CLAUDE.md'), 'utf8');
const MOST = 16000;

test('CLAUDE.md is short enough to be read whole', () => {
  assert.ok(text.length <= MOST, `CLAUDE.md is ${text.length} characters, over ${MOST}: say the ruling in a line or two there and put its story in a note of notes/`);
});

test('every file and folder CLAUDE.md names is there', () => {
  // A name in backticks that looks like a path of this repository (it has a slash or a file ending, and no space, wildcard or placeholder).
  const named = [...text.matchAll(/`([^`\s]+)`/g)].map((m) => m[1])
    .filter((n) => /^[\w.@-]+(\/[\w.@-]*)+$|^[\w.-]+\.(md|mjs|js|json|sh|py)$/.test(n) && !/^(https?:|\/api\/|ns\/)/.test(n) && !n.includes('<'));
  const found = (n) => [n, `testing/app/${n}`, `app/lib/${n}`].some((p) => fs.existsSync(path.join(ROOT, p)));
  const gone = [...new Set(named)].filter((n) => !found(n.replace(/\/$/, '')));
  assert.deepEqual(gone, [], `CLAUDE.md names what is not in the repository: ${gone.join(', ')}`);
});

test('every note is linked from CLAUDE.md, and every link from it answers', () => {
  const links = [...text.matchAll(/\]\(([^)#]+)\)/g)].map((m) => m[1]).filter((l) => !/^https?:/.test(l));
  for (const l of links) assert.ok(fs.existsSync(path.join(ROOT, l)), `CLAUDE.md links to ${l}, which is not there`);
  const notes = fs.readdirSync(path.join(ROOT, 'notes')).filter((f) => f.endsWith('.md') && f !== 'README.md');
  const unlinked = notes.filter((f) => !links.includes(`notes/${f}`));
  assert.deepEqual(unlinked, [], `notes that CLAUDE.md does not point to: ${unlinked.join(', ')}`);
});
