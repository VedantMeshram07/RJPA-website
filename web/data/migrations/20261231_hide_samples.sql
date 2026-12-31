-- Hide sample/placeholder content that is not real client content. Rows are kept (unpublished), not deleted.
BEGIN;
UPDATE notices SET is_published=0 WHERE is_dummy=1;
UPDATE gallery_items SET is_published=0 WHERE is_dummy=1;
UPDATE voices SET is_published=0 WHERE is_dummy=1;
UPDATE donors SET is_published=0 WHERE is_dummy=1;
UPDATE resources SET is_published=0 WHERE is_dummy=1 AND kind='file';
UPDATE timeline_items SET is_dummy=0 WHERE id IN ('tl-1','tl-2','tl-3','tl-4','tl-5');
UPDATE team_members SET is_dummy=0 WHERE id IN ('team-rokde','team-patil','team-gote','team-sirsat');
COMMIT;
