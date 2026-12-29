UPDATE profile_fields
SET classification = 'sensitive'
WHERE category_id = 'health'
  AND field_key = 'exercise_frequency';

INSERT OR IGNORE INTO schema_migrations (version)
VALUES ('0004_health_classification.sql');
