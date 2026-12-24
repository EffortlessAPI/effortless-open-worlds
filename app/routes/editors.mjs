// The rulebook editors: whether a form's editor runs, and starting one (this project's own ./start.sh, with the form's flag).
// Where each editor runs is core/editors.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { PROJECT, RUN_DIR, START_SCRIPT, TABLES_EDITOR_DIR, EDITOR_START_LIMIT_MS } from '../core/env.mjs';
import { cliEnv, engineOf } from '../core/rows.mjs';
import { route, openedEditor, prepareTablesEditor } from '../core/state.mjs';
import { EDITORS, editorOf, editorAnswers } from '../core/editors.mjs';
import '../core/shutdown.mjs';       // the signals that stop the site end it there (after the copies are closed); the launchers go with it, below

// One launcher at a time: each runs the effortless CLI in this project before it starts its container.
// A launcher has done its work when its editor answers. It is left following the container's log
// (into .run/editor-<form>.log) and goes when this app does. One that neither answers nor ends
// is stopped after EDITOR_START_LIMIT_MS, so the other form's editor is not kept waiting behind it.
let launching = Promise.resolve();
function startEditor(editor) {
  if (editor.launcher) return;
  editor.failed = null;
  editor.tail = [];
  editor.startedAt = Date.now();
  editor.launcher = launching.then(() => new Promise((resolve) => {
    fs.mkdirSync(RUN_DIR, { recursive: true });
    const log = fs.createWriteStream(path.join(RUN_DIR, `editor-${editor.form}.log`));
    // (the editor without Docker runs the `effortless` command: the app's own, as the jobs' are; the tables' editor is told its folder, which is this app's)
    const env = { ...cliEnv(), ...(editor.base ? { EDITOR_BASE_PATH: editor.base } : {}), TABLES_EDITOR_DIR };
    const child = spawn('bash', [START_SCRIPT, editor.flag], { cwd: PROJECT, env, stdio: ['ignore', 'pipe', 'pipe'] });
    editor.child = child;
    const keep = (data) => { log.write(data); editor.tail = [...editor.tail, ...String(data).split('\n').map((l) => l.trim()).filter(Boolean)].slice(-12); };
    child.stdout.on('data', keep);
    child.stderr.on('data', keep);
    let settled = false;
    const settle = (failed) => {
      if (settled) return;
      settled = true;
      clearInterval(watch);
      editor.launcher = null;
      editor.failed = failed;
      resolve();
    };
    const began = Date.now();
    const watch = setInterval(async () => {
      if (await editorAnswers(editor)) return settle(null);
      if (Date.now() - began < EDITOR_START_LIMIT_MS) return;
      settle([`The editor did not answer at ${editor.url} within ${Math.round(EDITOR_START_LIMIT_MS / 1000)} s, so its launcher was stopped.`, ...editor.tail.slice(-6)].join('\n'));
      child.kill();
    }, 1000);
    const ended = async (why) => {
      log.end();
      editor.child = null;
      settle((await editorAnswers(editor)) ? null : [why, ...editor.tail.slice(-6)].join('\n'));
    };
    child.on('error', (e) => ended(e.message));
    child.on('close', (code) => ended(`${path.relative(PROJECT, START_SCRIPT)} ${editor.flag} ended (${code ?? 'stopped'}) before the editor answered at ${editor.url}.`));
  }));
  launching = editor.launcher;
}

export function mount(app) {
// The launchers go with the app, however it is stopped (a signal ends it in core/shutdown.mjs).
process.on('exit', () => { for (const editor of Object.values(EDITORS)) editor.child?.kill(); });
app.get('/api/editor', route((req) => openedEditor(editorOf(req), engineOf(req))));
app.post('/api/editor/start', route(async (req) => {
  const editor = editorOf(req);
  if (!(await editorAnswers(editor))) {
    if (editor.follows && !editor.launcher) await prepareTablesEditor(engineOf(req));      // its folder: the editor's own files and the tables as they are now
    startEditor(editor);
  }
  return openedEditor(editor, engineOf(req));
}));

}
