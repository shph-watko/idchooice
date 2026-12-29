-- Add MFA recovery codes and privacy-preserving password-reset status tickets.
-- Additive migration for the existing production idchoice-db database.

CREATE TABLE IF NOT EXISTS mfa_recovery_codes (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  code_hash TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL,
  used_at TEXT
);
CREATE INDEX IF NOT EXISTS mfa_recovery_codes_user_active_idx
  ON mfa_recovery_codes(user_id, created_at)
  WHERE used_at IS NULL;

CREATE TABLE IF NOT EXISTS password_reset_requests (
  id TEXT PRIMARY KEY,
  expires_at TEXT NOT NULL,
  opened_at TEXT,
  completed_at TEXT,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS password_reset_requests_expiry_idx
  ON password_reset_requests(expires_at);

ALTER TABLE password_reset_tokens ADD COLUMN request_id TEXT;
CREATE INDEX IF NOT EXISTS password_reset_tokens_request_idx
  ON password_reset_tokens(request_id);

CREATE TABLE IF NOT EXISTS schema_migrations (
  version TEXT PRIMARY KEY,
  applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT OR IGNORE INTO schema_migrations(version)
VALUES ('production-0001-mfa-recovery-password-reset-privacy');
