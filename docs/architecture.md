# IDCHOICE Architecture

## 1. Platform boundaries

IDCHOICE is divided into three application areas:

- **User Portal:** account, personal profile, profile completion, notifications, sessions, passkeys and privacy settings.
- **Developer Portal:** organization applications, verified-partner onboarding, approved scopes, API credentials, sandbox and documentation.
- **Admin Portal:** organization review, user support, scope governance, risk monitoring and audited administrative operations.

The three portals share identity and authorization services but do not share unrestricted UI or API permissions.

## 2. Production runtime and storage

- Production hostname: `https://idchoice.mywebapp.website`.
- Production Cloudflare Worker: `idchoice`.
- Production D1 database: `idchoice-db`.
- Production R2 bucket: `idchoice-private`.
- Worker bindings include `DB`, `FILES`, and `EMAIL`; authentication and mail credentials are configured as Cloudflare secrets.
- The Worker is deployed with the existing compatibility date and `nodejs_compat` flag.

The similarly named `idchooice` Worker, D1 `idchooice-db`, and R2 `idchooice-private-files` are isolated staging resources. They are not connected to the production hostname.

## 3. Data isolation and encryption

Every user-owned record carries a `user_id`. Every organization-owned record carries an `organization_id`. Queries are scoped by the authenticated principal and validated on the server. Client-supplied identifiers are never sufficient authorization.

User-entered profile values are encrypted with AES-GCM before persistence. Each value receives a fresh 96-bit IV, and the user ID, category and field key are authenticated as additional data. A ciphertext moved to a different user or field fails authentication.

The profile encryption key is derived with a purpose-specific domain prefix. The Worker prefers `PROFILE_ENCRYPTION_KEY`; the current deployment falls back to a derived subkey from `MFA_ENCRYPTION_KEY`. Envelopes carry a key-version label. Key rotation must retain decryption access to older key versions.

Legacy profile rows are migrated lazily when read through authorized application paths. A compare-and-set update ensures a concurrent edit is not overwritten.

R2 stores private binary objects. Public URLs to identity documents are prohibited.

## 4. Request flow

1. Worker receives the request and assigns a request identifier.
2. Request origin and method are validated.
3. Authentication middleware establishes the principal.
4. Authorization middleware checks the requested resource and action.
5. Input is validated and database values are bound using prepared statements.
6. Profile values are encrypted before being written to D1.
7. The result is returned with security headers.
8. Security-relevant actions are written to an audit record without logging raw secrets or sensitive field values.

## 5. Profile data model

The 20 profile categories contain 261 fields. Each field has a stable identifier, UI input type and risk classification.

Profile values have explicit states:

- `completed`
- `missing`
- `declined`
- `not_applicable`
- `invalid`
- `pending_verification`

An absent value is not interpreted as consent. A profile-completion percentage is a usability indicator only and must not pressure users to provide sensitive data.

Password fields are write-only account actions. They are never profile values or partner-shareable data.

## 6. Authentication boundaries

Password credentials, passkey public-key credentials, TOTP factors, recovery codes, trusted devices and sessions are stored separately. Biometric templates and device PINs remain with the authenticator and are never collected by IDCHOICE.

MFA recovery codes are random, stored as hashes and consumed once. Regeneration revokes earlier codes. Password-reset requests return a generic response whether or not an account exists.

End-to-end testing of registration, email delivery, Passkey, TOTP, recovery and reset flows remains a production acceptance task.

## 7. Partner data access boundary

Partner data access is the intersection of:
- scopes approved by IDCHOICE administrators for that application,
- scopes requested by that application,
- scopes consented to by the user,
- policy and token restrictions,
- and data that the user has actually supplied.

This intersection is enforced by the Worker for every protected request. UI checks alone are insufficient.

## 8. Deployment boundary

Only Worker `idchoice` is attached to the production hostname. Staging Worker `idchooice` remains isolated. Production deployments must preserve existing D1, R2, email and secret bindings, and must not reset or replace the production database.
