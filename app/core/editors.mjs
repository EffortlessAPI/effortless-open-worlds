// Where each form's rulebook editor runs, and whether it answers (the routes that start one are routes/editors.mjs).
import fs from 'node:fs';
import path from 'node:path';
import { EDITOR_UI_PORT, CONCEPT_EDITOR_UI_PORT, TABLES_EDITOR_UI_PORT } from './env.mjs';

// ------------------------------------------------------------------ the rulebook editors (each its own container)
// Each form of the rulebook has the generated rulebook editor, in a container of its own, on
// ports start.sh pins. A page links to it: straight there when it answers, otherwise to
// /editor.html, which asks for it to be started here and goes there when it does. Starting one
// is this project's own `./start.sh --editor` (or --concept-editor): the platform's launcher,
// which brings the editor up to date, starts the container and then follows its log for ever.
// The launcher is let go as soon as the editor answers; the container stays.
//
// Where an editor runs. With Docker (a developer's machine) in a container of its own, at its own
// port. Without it (a published site, which has one address) here, as this app's user
// (edit-rulebook.sh --host, which start.sh runs when there is no docker), under /editor/<form>/ of
// this app, which passes every request there on to it (EDITOR_BASE_PATH tells the editor so).
// `url` is where a link sends a person; `probe` is where this app asks whether it answers.
// The editors are started by this project's start.sh, which counts docker as `command -v docker`
// does: a file on the PATH that can run. This app counts it the same way.
const runnable = (file) => { try { fs.accessSync(file, fs.constants.X_OK); return fs.statSync(file).isFile(); } catch { return false; } };
const hasDocker = () => (process.env.PATH || '').split(path.delimiter).some((dir) => dir && runnable(path.join(dir, 'docker')));
const WITHOUT_DOCKER = !hasDocker();
const editorAt = (form, flag, port) => {
  const base = `/editor/${form}/`;
  return WITHOUT_DOCKER
    ? { form, flag, port, base, url: base, probe: `http://127.0.0.1:${port}${base}__boot/status` }
    : { form, flag, port, base: null, url: `http://localhost:${port}`, probe: `http://localhost:${port}` };
};
const EDITORS = {
  ontology: editorAt('ontology', '--editor', EDITOR_UI_PORT),
  concept: editorAt('concept', '--concept-editor', CONCEPT_EDITOR_UI_PORT),
  tables: { ...editorAt('tables', '--tables-editor', TABLES_EDITOR_UI_PORT), follows: true },
};
const editorOf = (req) => {
  const editor = EDITORS[String(req.query.form ?? '')];
  if (!editor) throw new Error(`There is no rulebook editor for the form ${JSON.stringify(req.query.form ?? '')}: the forms are ${Object.keys(EDITORS).join(' and ')}`);
  return editor;
};
async function answers(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 1500);
  try {
    return (await fetch(url, { signal: controller.signal })).ok;
  } catch (e) {
    return false;
  } finally {
    clearTimeout(timer);
  }
}
// An editor without Docker answers its boot page before its build is done; it is running when the
// page it serves is the editor itself (its state is ready, or degraded: up with a failed step).
async function editorAnswers(editor) {
  if (!editor.base) return answers(editor.probe);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 1500);
  try {
    const r = await fetch(editor.probe, { signal: controller.signal });
    return r.ok && ['ready', 'degraded'].includes((await r.json()).state);
  } catch (e) {
    return false;
  } finally {
    clearTimeout(timer);
  }
}
// running | starting (its launcher is at work: how long, and its last lines) | failed (the launcher gave up: why) | stopped
async function editorState(editor) {
  const { form, url } = editor;
  // follows: the editor is made level with the world when it is opened, so a link to it goes through its page (editor.html)
  const more = editor.follows ? { follows: true } : {};
  if (await editorAnswers(editor)) return { form, url, state: 'running', ...more };
  if (editor.launcher) return { form, url, state: 'starting', seconds: Math.round((Date.now() - editor.startedAt) / 1000), tail: editor.tail.slice(-4), ...more };
  if (editor.failed) return { form, url, state: 'failed', reason: editor.failed, ...more };
  return { form, url, state: 'stopped', ...more };
}

export { EDITORS, editorOf, editorAnswers, editorState };
