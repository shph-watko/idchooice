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


## Profile data encryption at rest

The production Worker encrypts user-entered profile values before writing them to D1 using AES-GCM.

- Each value uses a fresh 96-bit random IV.
- Additional authenticated data binds the ciphertext to the user ID, category, and field key. Copying a ciphertext to another user's row or field therefore fails authentication.
- The profile-data key is purpose-separated by hashing the configured secret with the `IDCHOICE_PROFILE_DATA_V1:` domain prefix.
- The Worker prefers `PROFILE_ENCRYPTION_KEY` when configured. Until that separately managed secret is available, it uses a domain-separated subkey derived from the existing `MFA_ENCRYPTION_KEY`. This is not the same key material used directly by TOTP encryption.
- Ciphertext envelopes include a key-version label so a future key migration can distinguish key sources.
- Legacy rows are migrated lazily on authenticated reads. The update is conditional on the original stored value, preventing an older read from overwriting a concurrent user edit.
- Profile columns duplicated in `user_profiles` (prefix, custom prefix, first name, last name and phone) are also migrated on read and written as authenticated ciphertext for new registrations and profile edits.
- File-object bytes remain in the private R2 bucket; the relational file references are treated as profile data and encrypted when saved in `user_data`.

Do not rotate or replace `MFA_ENCRYPTION_KEY` until ciphertext written under the current key version has been migrated or the old key has been retained for decryption. Use a planned key-version migration and test recovery before changing production secrets.
