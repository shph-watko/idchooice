CREATE TABLE IF NOT EXISTS schema_migrations (
  version TEXT PRIMARY KEY,
  applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT OR IGNORE INTO schema_migrations (version) VALUES
  ('0001_core.sql'),
  ('0002_profile_catalog.sql'),
  ('0003_schema_migrations.sql');
