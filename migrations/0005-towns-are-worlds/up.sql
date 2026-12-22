-- 0005-towns-are-worlds: On 2026-12-22 a town became one type of world, and the rulebook's tables Towns, TownTexts and TownTemplates were renamed Worlds, WorldTexts and WorldTemplates (RulebookVersions.Town is World). A stage that people already use keeps their towns in the table "towns" and each saved version's town in the column rulebook_versions.town: this carries both into the new table and column, so everybody's worlds and saved versions are still theirs after the release. WorldTexts and WorldTemplates need nothing: their rows are the release's own.
-- Runs once per stage, in the publish's own transaction, after the table changes. Never edited after it has run.
-- NOT YET RUN ON ANY STAGE, and written without seeing how a stage treats a renamed table (whether "towns" and the column "town" are still there when this runs). Each step looks first, so it is safe either way; read the stage's own schema before the first publish that carries it.
DO $$
BEGIN
  IF to_regclass('public.towns') IS NOT NULL THEN
    INSERT INTO worlds (world_id, label, app_user, created_at, started_from)
    SELECT town_id, label, app_user, created_at, started_from FROM towns
    ON CONFLICT (world_id) DO NOTHING;
  END IF;
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'rulebook_versions' AND column_name = 'town') THEN
    UPDATE rulebook_versions SET world = town WHERE world IS NULL AND town IS NOT NULL;
  END IF;
END $$;
