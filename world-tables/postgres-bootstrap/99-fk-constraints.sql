-- ============================================================================
-- 99-fk-constraints.sql — FK CONSTRAINTS (off by default)
-- ============================================================================
-- Demos must never fail on FK violations, so init-db.sh SKIPS this file
-- unless EFFORTLESS_ENFORCE_FKS=true is set in the environment.
--
--   EFFORTLESS_ENFORCE_FKS=true bash init-db.sh    # apply constraints
--   bash init-db.sh                                # leave them documented but unenforced
--
-- The rulebook always documents the FK relationships, and 01-drop-and-create-tables.sql
-- always installs the supporting indexes inline. This file just declares the actual
-- enforcement. Idempotent: every constraint is dropped if present, then added.
-- ============================================================================

-- Individuals
ALTER TABLE individuals DROP CONSTRAINT IF EXISTS fk_individuals_reasoning;
ALTER TABLE individuals ADD CONSTRAINT fk_individuals_reasoning
  FOREIGN KEY (reasoning) REFERENCES reasoning (reasoning_id);

-- IsParentOfLinks
ALTER TABLE is_parent_of_links DROP CONSTRAINT IF EXISTS fk_is_parent_of_links_subject;
ALTER TABLE is_parent_of_links ADD CONSTRAINT fk_is_parent_of_links_subject
  FOREIGN KEY (subject) REFERENCES individuals (individual_id);
ALTER TABLE is_parent_of_links DROP CONSTRAINT IF EXISTS fk_is_parent_of_links_object;
ALTER TABLE is_parent_of_links ADD CONSTRAINT fk_is_parent_of_links_object
  FOREIGN KEY (object) REFERENCES individuals (individual_id);
ALTER TABLE is_parent_of_links DROP CONSTRAINT IF EXISTS fk_is_parent_of_links_reasoning;
ALTER TABLE is_parent_of_links ADD CONSTRAINT fk_is_parent_of_links_reasoning
  FOREIGN KEY (reasoning) REFERENCES reasoning (reasoning_id);

-- IsFriendOfLinks
ALTER TABLE is_friend_of_links DROP CONSTRAINT IF EXISTS fk_is_friend_of_links_subject;
ALTER TABLE is_friend_of_links ADD CONSTRAINT fk_is_friend_of_links_subject
  FOREIGN KEY (subject) REFERENCES individuals (individual_id);
ALTER TABLE is_friend_of_links DROP CONSTRAINT IF EXISTS fk_is_friend_of_links_object;
ALTER TABLE is_friend_of_links ADD CONSTRAINT fk_is_friend_of_links_object
  FOREIGN KEY (object) REFERENCES individuals (individual_id);
ALTER TABLE is_friend_of_links DROP CONSTRAINT IF EXISTS fk_is_friend_of_links_reasoning;
ALTER TABLE is_friend_of_links ADD CONSTRAINT fk_is_friend_of_links_reasoning
  FOREIGN KEY (reasoning) REFERENCES reasoning (reasoning_id);

-- HasHomeLinks
ALTER TABLE has_home_links DROP CONSTRAINT IF EXISTS fk_has_home_links_subject;
ALTER TABLE has_home_links ADD CONSTRAINT fk_has_home_links_subject
  FOREIGN KEY (subject) REFERENCES individuals (individual_id);
ALTER TABLE has_home_links DROP CONSTRAINT IF EXISTS fk_has_home_links_object;
ALTER TABLE has_home_links ADD CONSTRAINT fk_has_home_links_object
  FOREIGN KEY (object) REFERENCES individuals (individual_id);
ALTER TABLE has_home_links DROP CONSTRAINT IF EXISTS fk_has_home_links_reasoning;
ALTER TABLE has_home_links ADD CONSTRAINT fk_has_home_links_reasoning
  FOREIGN KEY (reasoning) REFERENCES reasoning (reasoning_id);

-- IsSpouseOfLinks
ALTER TABLE is_spouse_of_links DROP CONSTRAINT IF EXISTS fk_is_spouse_of_links_subject;
ALTER TABLE is_spouse_of_links ADD CONSTRAINT fk_is_spouse_of_links_subject
  FOREIGN KEY (subject) REFERENCES individuals (individual_id);
ALTER TABLE is_spouse_of_links DROP CONSTRAINT IF EXISTS fk_is_spouse_of_links_object;
ALTER TABLE is_spouse_of_links ADD CONSTRAINT fk_is_spouse_of_links_object
  FOREIGN KEY (object) REFERENCES individuals (individual_id);
ALTER TABLE is_spouse_of_links DROP CONSTRAINT IF EXISTS fk_is_spouse_of_links_reasoning;
ALTER TABLE is_spouse_of_links ADD CONSTRAINT fk_is_spouse_of_links_reasoning
  FOREIGN KEY (reasoning) REFERENCES reasoning (reasoning_id);

-- AttendsLinks
ALTER TABLE attends_links DROP CONSTRAINT IF EXISTS fk_attends_links_subject;
ALTER TABLE attends_links ADD CONSTRAINT fk_attends_links_subject
  FOREIGN KEY (subject) REFERENCES individuals (individual_id);
ALTER TABLE attends_links DROP CONSTRAINT IF EXISTS fk_attends_links_object;
ALTER TABLE attends_links ADD CONSTRAINT fk_attends_links_object
  FOREIGN KEY (object) REFERENCES individuals (individual_id);
ALTER TABLE attends_links DROP CONSTRAINT IF EXISTS fk_attends_links_reasoning;
ALTER TABLE attends_links ADD CONSTRAINT fk_attends_links_reasoning
  FOREIGN KEY (reasoning) REFERENCES reasoning (reasoning_id);

-- IsAncestorOfLinks
ALTER TABLE is_ancestor_of_links DROP CONSTRAINT IF EXISTS fk_is_ancestor_of_links_subject;
ALTER TABLE is_ancestor_of_links ADD CONSTRAINT fk_is_ancestor_of_links_subject
  FOREIGN KEY (subject) REFERENCES individuals (individual_id);
ALTER TABLE is_ancestor_of_links DROP CONSTRAINT IF EXISTS fk_is_ancestor_of_links_object;
ALTER TABLE is_ancestor_of_links ADD CONSTRAINT fk_is_ancestor_of_links_object
  FOREIGN KEY (object) REFERENCES individuals (individual_id);
ALTER TABLE is_ancestor_of_links DROP CONSTRAINT IF EXISTS fk_is_ancestor_of_links_reasoning;
ALTER TABLE is_ancestor_of_links ADD CONSTRAINT fk_is_ancestor_of_links_reasoning
  FOREIGN KEY (reasoning) REFERENCES reasoning (reasoning_id);

-- IsChildAtHomeOfLinks
ALTER TABLE is_child_at_home_of_links DROP CONSTRAINT IF EXISTS fk_is_child_at_home_of_links_subject;
ALTER TABLE is_child_at_home_of_links ADD CONSTRAINT fk_is_child_at_home_of_links_subject
  FOREIGN KEY (subject) REFERENCES individuals (individual_id);
ALTER TABLE is_child_at_home_of_links DROP CONSTRAINT IF EXISTS fk_is_child_at_home_of_links_object;
ALTER TABLE is_child_at_home_of_links ADD CONSTRAINT fk_is_child_at_home_of_links_object
  FOREIGN KEY (object) REFERENCES individuals (individual_id);
ALTER TABLE is_child_at_home_of_links DROP CONSTRAINT IF EXISTS fk_is_child_at_home_of_links_reasoning;
ALTER TABLE is_child_at_home_of_links ADD CONSTRAINT fk_is_child_at_home_of_links_reasoning
  FOREIGN KEY (reasoning) REFERENCES reasoning (reasoning_id);

-- IsSpouseAtHomeOfLinks
ALTER TABLE is_spouse_at_home_of_links DROP CONSTRAINT IF EXISTS fk_is_spouse_at_home_of_links_subject;
ALTER TABLE is_spouse_at_home_of_links ADD CONSTRAINT fk_is_spouse_at_home_of_links_subject
  FOREIGN KEY (subject) REFERENCES individuals (individual_id);
ALTER TABLE is_spouse_at_home_of_links DROP CONSTRAINT IF EXISTS fk_is_spouse_at_home_of_links_object;
ALTER TABLE is_spouse_at_home_of_links ADD CONSTRAINT fk_is_spouse_at_home_of_links_object
  FOREIGN KEY (object) REFERENCES individuals (individual_id);
ALTER TABLE is_spouse_at_home_of_links DROP CONSTRAINT IF EXISTS fk_is_spouse_at_home_of_links_reasoning;
ALTER TABLE is_spouse_at_home_of_links ADD CONSTRAINT fk_is_spouse_at_home_of_links_reasoning
  FOREIGN KEY (reasoning) REFERENCES reasoning (reasoning_id);

-- LivesAtLinks
ALTER TABLE lives_at_links DROP CONSTRAINT IF EXISTS fk_lives_at_links_subject;
ALTER TABLE lives_at_links ADD CONSTRAINT fk_lives_at_links_subject
  FOREIGN KEY (subject) REFERENCES individuals (individual_id);
ALTER TABLE lives_at_links DROP CONSTRAINT IF EXISTS fk_lives_at_links_object;
ALTER TABLE lives_at_links ADD CONSTRAINT fk_lives_at_links_object
  FOREIGN KEY (object) REFERENCES individuals (individual_id);
ALTER TABLE lives_at_links DROP CONSTRAINT IF EXISTS fk_lives_at_links_reasoning;
ALTER TABLE lives_at_links ADD CONSTRAINT fk_lives_at_links_reasoning
  FOREIGN KEY (reasoning) REFERENCES reasoning (reasoning_id);

-- IsGrandparentOfLinks
ALTER TABLE is_grandparent_of_links DROP CONSTRAINT IF EXISTS fk_is_grandparent_of_links_subject;
ALTER TABLE is_grandparent_of_links ADD CONSTRAINT fk_is_grandparent_of_links_subject
  FOREIGN KEY (subject) REFERENCES individuals (individual_id);
ALTER TABLE is_grandparent_of_links DROP CONSTRAINT IF EXISTS fk_is_grandparent_of_links_object;
ALTER TABLE is_grandparent_of_links ADD CONSTRAINT fk_is_grandparent_of_links_object
  FOREIGN KEY (object) REFERENCES individuals (individual_id);
ALTER TABLE is_grandparent_of_links DROP CONSTRAINT IF EXISTS fk_is_grandparent_of_links_reasoning;
ALTER TABLE is_grandparent_of_links ADD CONSTRAINT fk_is_grandparent_of_links_reasoning
  FOREIGN KEY (reasoning) REFERENCES reasoning (reasoning_id);

-- IsSiblingOfLinks
ALTER TABLE is_sibling_of_links DROP CONSTRAINT IF EXISTS fk_is_sibling_of_links_subject;
ALTER TABLE is_sibling_of_links ADD CONSTRAINT fk_is_sibling_of_links_subject
  FOREIGN KEY (subject) REFERENCES individuals (individual_id);
ALTER TABLE is_sibling_of_links DROP CONSTRAINT IF EXISTS fk_is_sibling_of_links_object;
ALTER TABLE is_sibling_of_links ADD CONSTRAINT fk_is_sibling_of_links_object
  FOREIGN KEY (object) REFERENCES individuals (individual_id);
ALTER TABLE is_sibling_of_links DROP CONSTRAINT IF EXISTS fk_is_sibling_of_links_reasoning;
ALTER TABLE is_sibling_of_links ADD CONSTRAINT fk_is_sibling_of_links_reasoning
  FOREIGN KEY (reasoning) REFERENCES reasoning (reasoning_id);

-- TeachesAtLinks
ALTER TABLE teaches_at_links DROP CONSTRAINT IF EXISTS fk_teaches_at_links_subject;
ALTER TABLE teaches_at_links ADD CONSTRAINT fk_teaches_at_links_subject
  FOREIGN KEY (subject) REFERENCES individuals (individual_id);
ALTER TABLE teaches_at_links DROP CONSTRAINT IF EXISTS fk_teaches_at_links_object;
ALTER TABLE teaches_at_links ADD CONSTRAINT fk_teaches_at_links_object
  FOREIGN KEY (object) REFERENCES individuals (individual_id);
ALTER TABLE teaches_at_links DROP CONSTRAINT IF EXISTS fk_teaches_at_links_reasoning;
ALTER TABLE teaches_at_links ADD CONSTRAINT fk_teaches_at_links_reasoning
  FOREIGN KEY (reasoning) REFERENCES reasoning (reasoning_id);

-- IsClassmateOfLinks
ALTER TABLE is_classmate_of_links DROP CONSTRAINT IF EXISTS fk_is_classmate_of_links_subject;
ALTER TABLE is_classmate_of_links ADD CONSTRAINT fk_is_classmate_of_links_subject
  FOREIGN KEY (subject) REFERENCES individuals (individual_id);
ALTER TABLE is_classmate_of_links DROP CONSTRAINT IF EXISTS fk_is_classmate_of_links_object;
ALTER TABLE is_classmate_of_links ADD CONSTRAINT fk_is_classmate_of_links_object
  FOREIGN KEY (object) REFERENCES individuals (individual_id);
ALTER TABLE is_classmate_of_links DROP CONSTRAINT IF EXISTS fk_is_classmate_of_links_reasoning;
ALTER TABLE is_classmate_of_links ADD CONSTRAINT fk_is_classmate_of_links_reasoning
  FOREIGN KEY (reasoning) REFERENCES reasoning (reasoning_id);

-- MakesHomeWithLinks
ALTER TABLE makes_home_with_links DROP CONSTRAINT IF EXISTS fk_makes_home_with_links_subject;
ALTER TABLE makes_home_with_links ADD CONSTRAINT fk_makes_home_with_links_subject
  FOREIGN KEY (subject) REFERENCES individuals (individual_id);
ALTER TABLE makes_home_with_links DROP CONSTRAINT IF EXISTS fk_makes_home_with_links_object;
ALTER TABLE makes_home_with_links ADD CONSTRAINT fk_makes_home_with_links_object
  FOREIGN KEY (object) REFERENCES individuals (individual_id);
ALTER TABLE makes_home_with_links DROP CONSTRAINT IF EXISTS fk_makes_home_with_links_reasoning;
ALTER TABLE makes_home_with_links ADD CONSTRAINT fk_makes_home_with_links_reasoning
  FOREIGN KEY (reasoning) REFERENCES reasoning (reasoning_id);

-- PlaysAtLinks
ALTER TABLE plays_at_links DROP CONSTRAINT IF EXISTS fk_plays_at_links_subject;
ALTER TABLE plays_at_links ADD CONSTRAINT fk_plays_at_links_subject
  FOREIGN KEY (subject) REFERENCES individuals (individual_id);
ALTER TABLE plays_at_links DROP CONSTRAINT IF EXISTS fk_plays_at_links_object;
ALTER TABLE plays_at_links ADD CONSTRAINT fk_plays_at_links_object
  FOREIGN KEY (object) REFERENCES individuals (individual_id);
ALTER TABLE plays_at_links DROP CONSTRAINT IF EXISTS fk_plays_at_links_reasoning;
ALTER TABLE plays_at_links ADD CONSTRAINT fk_plays_at_links_reasoning
  FOREIGN KEY (reasoning) REFERENCES reasoning (reasoning_id);

-- TeachesLinks
ALTER TABLE teaches_links DROP CONSTRAINT IF EXISTS fk_teaches_links_subject;
ALTER TABLE teaches_links ADD CONSTRAINT fk_teaches_links_subject
  FOREIGN KEY (subject) REFERENCES individuals (individual_id);
ALTER TABLE teaches_links DROP CONSTRAINT IF EXISTS fk_teaches_links_object;
ALTER TABLE teaches_links ADD CONSTRAINT fk_teaches_links_object
  FOREIGN KEY (object) REFERENCES individuals (individual_id);
ALTER TABLE teaches_links DROP CONSTRAINT IF EXISTS fk_teaches_links_reasoning;
ALTER TABLE teaches_links ADD CONSTRAINT fk_teaches_links_reasoning
  FOREIGN KEY (reasoning) REFERENCES reasoning (reasoning_id);

-- IsSpouseAtHomeOfPaths
ALTER TABLE is_spouse_at_home_of_paths DROP CONSTRAINT IF EXISTS fk_is_spouse_at_home_of_paths_upper;
ALTER TABLE is_spouse_at_home_of_paths ADD CONSTRAINT fk_is_spouse_at_home_of_paths_upper
  FOREIGN KEY (upper) REFERENCES is_spouse_of_links (is_spouse_of_links_id);
ALTER TABLE is_spouse_at_home_of_paths DROP CONSTRAINT IF EXISTS fk_is_spouse_at_home_of_paths_reasoning;
ALTER TABLE is_spouse_at_home_of_paths ADD CONSTRAINT fk_is_spouse_at_home_of_paths_reasoning
  FOREIGN KEY (reasoning) REFERENCES reasoning (reasoning_id);

-- IsGrandparentOfPaths
ALTER TABLE is_grandparent_of_paths DROP CONSTRAINT IF EXISTS fk_is_grandparent_of_paths_upper;
ALTER TABLE is_grandparent_of_paths ADD CONSTRAINT fk_is_grandparent_of_paths_upper
  FOREIGN KEY (upper) REFERENCES is_parent_of_links (is_parent_of_links_id);
ALTER TABLE is_grandparent_of_paths DROP CONSTRAINT IF EXISTS fk_is_grandparent_of_paths_lower;
ALTER TABLE is_grandparent_of_paths ADD CONSTRAINT fk_is_grandparent_of_paths_lower
  FOREIGN KEY (lower) REFERENCES is_parent_of_links (is_parent_of_links_id);
ALTER TABLE is_grandparent_of_paths DROP CONSTRAINT IF EXISTS fk_is_grandparent_of_paths_reasoning;
ALTER TABLE is_grandparent_of_paths ADD CONSTRAINT fk_is_grandparent_of_paths_reasoning
  FOREIGN KEY (reasoning) REFERENCES reasoning (reasoning_id);

-- IsChildAtHomeOfPaths
ALTER TABLE is_child_at_home_of_paths DROP CONSTRAINT IF EXISTS fk_is_child_at_home_of_paths_upper;
ALTER TABLE is_child_at_home_of_paths ADD CONSTRAINT fk_is_child_at_home_of_paths_upper
  FOREIGN KEY (upper) REFERENCES is_parent_of_links (is_parent_of_links_id);
ALTER TABLE is_child_at_home_of_paths DROP CONSTRAINT IF EXISTS fk_is_child_at_home_of_paths_reasoning;
ALTER TABLE is_child_at_home_of_paths ADD CONSTRAINT fk_is_child_at_home_of_paths_reasoning
  FOREIGN KEY (reasoning) REFERENCES reasoning (reasoning_id);

-- LivesAtPaths
ALTER TABLE lives_at_paths DROP CONSTRAINT IF EXISTS fk_lives_at_paths_upper;
ALTER TABLE lives_at_paths ADD CONSTRAINT fk_lives_at_paths_upper
  FOREIGN KEY (upper) REFERENCES makes_home_with_links (makes_home_with_links_id);
ALTER TABLE lives_at_paths DROP CONSTRAINT IF EXISTS fk_lives_at_paths_lower;
ALTER TABLE lives_at_paths ADD CONSTRAINT fk_lives_at_paths_lower
  FOREIGN KEY (lower) REFERENCES has_home_links (has_home_links_id);
ALTER TABLE lives_at_paths DROP CONSTRAINT IF EXISTS fk_lives_at_paths_reasoning;
ALTER TABLE lives_at_paths ADD CONSTRAINT fk_lives_at_paths_reasoning
  FOREIGN KEY (reasoning) REFERENCES reasoning (reasoning_id);

-- TeachesAtPaths
ALTER TABLE teaches_at_paths DROP CONSTRAINT IF EXISTS fk_teaches_at_paths_upper;
ALTER TABLE teaches_at_paths ADD CONSTRAINT fk_teaches_at_paths_upper
  FOREIGN KEY (upper) REFERENCES teaches_links (teaches_links_id);
ALTER TABLE teaches_at_paths DROP CONSTRAINT IF EXISTS fk_teaches_at_paths_lower;
ALTER TABLE teaches_at_paths ADD CONSTRAINT fk_teaches_at_paths_lower
  FOREIGN KEY (lower) REFERENCES attends_links (attends_links_id);
ALTER TABLE teaches_at_paths DROP CONSTRAINT IF EXISTS fk_teaches_at_paths_reasoning;
ALTER TABLE teaches_at_paths ADD CONSTRAINT fk_teaches_at_paths_reasoning
  FOREIGN KEY (reasoning) REFERENCES reasoning (reasoning_id);

-- 62 FK constraint(s) declared (off unless EFFORTLESS_ENFORCE_FKS=true).
