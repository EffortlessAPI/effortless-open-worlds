// A conflict, settled: the reader keeps the rows here or the rulebook file (what a conflict is, and what each choice does, is
// conflict() in core/state.mjs).
import { ws, explainer, engineOf, fill } from '../core/rows.mjs';
import { route, write, fileState, saveAll, hubName, takeHub, rememberFile, forgetConceptFileVersion } from '../core/state.mjs';

export function mount(app) {
app.post('/api/world-admin/conflict', route((req) => write(async () => {
  const keep = req.body?.keep;
  if (keep !== 'mine' && keep !== 'file') throw new Error(`keep is mine or file, not ${JSON.stringify(keep ?? null)}`);
  if (!ws.hubChangedOnDisk()) throw new Error(fill(explainer.text('conflict-none'), { file: hubName }));
  const engine = engineOf(req);
  if (keep === 'file') {
    ws.discard();                                                        // the unsaved changes go; the file is not read yet
    const taken = await takeHub(engine);
    return { message: [explainer.text('conflict-kept-file'), taken || fill(explainer.text('conflict-file-same'), { file: hubName })].join(' '), ...fileState() };
  }
  // A file that is not a rulebook (it does not parse, it has no version) cannot be version 1: said, and
  // the rows here are kept all the same.
  let kept;
  try {
    ws.takeFile({ keepRows: true });
    rememberFile(ws.hub);
    forgetConceptFileVersion();
    kept = explainer.text('conflict-file-kept');
  } catch (e) { kept = fill(explainer.text('conflict-file-not-kept'), { reason: e.message }); }
  const saved = await saveAll({ body: { name: fill(explainer.text('versions-name-conflict'), { file: hubName }) } }, { force: true });
  return { ...saved, message: [fill(explainer.text('conflict-kept-mine'), { file: hubName, number: saved.version }), kept].filter(Boolean).join(' '), ...fileState() };
})));
}
