// The HermiT validator's answers (notes/the-validator.md): the world from one thing's point of view, and who vouches for each line of it.
// The page (public/validator/) decides nothing: every line, its mark and every sentence it shows come from here (lib/validator.mjs).
import { createValidator } from '../lib/validator.mjs';
import { ws, owl, tablesEngine, engineOf, engineIdOf } from '../core/rows.mjs';
import { route, takeFiles, worldNow } from '../core/state.mjs';

const validator = createValidator({ ws, owl, tablesEngine, worldNow, engineOf });
const said = (v) => typeof v === 'string' && v !== '';

export function mount(app) {
// ?thing=<an individual's id> (none: the one the server opens on); ?check=1: who vouches for each line (HermiT and the engines are asked, once for
// the rows as they stand); ?fresh=1 with it: asked again though the rows stand.
app.get('/api/validator', route(async (req) => {
  await takeFiles(engineOf(req));
  return validator.answer(req, { thing: said(req.query.thing) ? req.query.thing : null, check: req.query.check === '1', fresh: req.query.fresh === '1' });
}));
// The world's competency questions about one thing, each answered by the world, by HermiT and by the closed world.
app.get('/api/validator/questions', route(async (req) => {
  if (!said(req.query.thing)) throw new Error('Say whose questions: ?thing=<id>');
  return validator.questions(req, req.query.thing, engineIdOf(req));
}));
}
