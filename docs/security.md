# Security and Privacy Baseline

## Secrets

- Never place administrator identity codes, PINs, passwords, API secrets, TOTP seeds, recovery codes, session tokens, or encryption keys in source control.
- Use Cloudflare Worker secrets for production secret material.
- Hash passwords with a reviewed password-hashing implementation and per-password salt.
- Store session and recovery tokens as hashes, not raw bearer values.
- Encrypt sensitive profile values and private file metadata with a versioned application key.

## Authentication

- Use secure, HttpOnly, SameSite cookies for browser sessions.
- Apply CSRF protection to state-changing cookie-authenticated requests.
- Rotate session identifiers after login and privilege changes.
- Rate-limit login, verification, password-reset, and recovery operations.
- Revoke sessions on logout, password change, account recovery, and suspicious activity.
- Do not treat a remembered device as permanent authentication; use bounded expiry and server-side revocation.

## Passkeys and MFA

- Use WebAuthn/FIDO2 with strict origin and RP ID validation.
- Store public-key credentials, never biometric templates or authenticator PINs.
- For Google Authenticator and Duo Mobile TOTP, encrypt seeds at rest and show the seed/QR only during enrollment.
- Generate single-use recovery codes and store only their hashes.
- Require re-authentication for high-risk account changes.

## Profile and file privacy

- Keep R2 private.
- Authorize every file access on the server.
- Validate file size, extension, MIME type and content signature.
- Use opaque object keys; do not expose storage keys to partners.
- Apply field-level authorization and data minimization.
- Treat health, religion, race, accessibility, financial and identity-document data as restricted for policy purposes.

## Logging

- Log actor, action, target, outcome, timestamp and request ID.
- Never log passwords, PINs, session tokens, TOTP seeds, recovery codes, raw identity documents, or full sensitive profile values.
- User-facing errors must be simple Thai messages. Detailed diagnostics belong in protected operational logs.

## Administrative access

- Administrative actions must be auditable.
- High-risk data access should record the administrative actor and reason.
- Super Admin access must not bypass audit logging.
- Administrator credentials disclosed in chat or tickets must be rotated before production use.
