#!/usr/bin/env node
// Writes the figures of testing/results/ into the documents that name them (the library, and what each figure is: tools/results.mjs).
//
//   node tools/write-results.mjs            write every document's marked figures
//   node tools/write-results.mjs --collect  first remake conformance.json, session-tests.json and tests.json from their sources
//   node tools/write-results.mjs --check    say which documents differ from what would be written; exit 1 if any
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, compare, collectConformance, collectSessionTests, collectTests } from './results.mjs';

const args = process.argv.slice(2);
if (args.includes('--collect')) { collectConformance(); collectSessionTests(); collectTests(); console.log('testing/results: conformance.json, session-tests.json, tests.json made from their sources'); }
const changed = Object.entries(compare()).filter(([, d]) => d.now !== d.wanted);
if (args.includes('--check')) {
  if (changed.length) { console.error(`these documents differ from the figures in testing/results/: ${changed.map(([f]) => f).join(', ')}\nrun: node tools/write-results.mjs`); process.exit(1); }
  console.log('every marked figure is what the results say');
} else {
  for (const [file, d] of changed) { fs.writeFileSync(path.join(PROJECT, file), d.wanted); console.log(`wrote ${file}`); }
  if (!changed.length) console.log('every document already says what the results say');
}
