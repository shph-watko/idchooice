# IDCHOICE Architecture

## 1. Platform boundaries

IDCHOICE is divided into three application areas:

- **User Portal:** account, personal profile, profile completion, notifications, sessions, passkeys and privacy settings.
- **Developer Portal:** organization applications, verified-partner onboarding, approved scopes, API credentials, sandbox and documentation.
- **Admin Portal:** organization review, user support, scope governance, risk monitoring and audited administrative operations.

The three portals share identity and authorization services but must not share unrestricted UI or API permissions.

## 2. Runtime and storage

- Cloudflare Worker `idchooice` is the intended application runtime.
- D1 database `idchooice-db` stores relational records.
- R2 bucket `idchooice-private-files` stores private uploaded objects.
- Worker bindings are named `DB` and `PRIVATE_FILES`.
- Production secrets are configured outside source control.

D1 stores metadata and encrypted sensitive values. R2 stores private binary objects. Public URLs to identity documents are prohibited.

## 3. Data isolation

Every user-owned record carries a `user_id`. Every organization-owned record carries an `organization_id`. Queries must be scoped by the authenticated principal and validated on the server. Client-supplied identifiers are never sufficient authorization.

Sensitive profile fields use application-layer encryption before persistence. The encryption key is supplied through a Cloudflare Worker secret and must be versioned for rotation.

## 4. Request flow

1. Worker receives the request and assigns a request identifier.
2. Request origin and method are validated.
3. Authentication middleware establishes the principal (to be implemented in the account milestone).
4. Authorization middleware checks the requested resource and action.
5. Input is validated and database values are bound using prepared statements.
6. The result is returned with security headers.
7. Security-relevant actions are written to an audit record without logging raw secrets or sensitive field values.

## 5. Profile data model

The 20 profile categories are represented in a catalog. Each field has a stable field identifier, UI input type, sensitivity classification, and optional partner scope identifier.

Profile values have explicit states:

- `completed`
- `missing`
- `declined`
- `not_applicable`
- `invalid`
- `pending_verification`

An absent value is not interpreted as consent. A profile-completion percentage is a usability indicator only and must not pressure users to provide sensitive data.

## 6. Authentication boundaries

Password credentials, passkey public-key credentials, TOTP factors, recovery codes, trusted devices, and sessions are stored separately. Biometric templates and device PINs remain with the authenticator and are never collected by IDCHOICE.

The account-security milestone must use reviewed WebAuthn and TOTP implementations, safe session cookies, CSRF protections, rate limits, recovery controls, and end-to-end tests before production use.

## 7. Partner data access boundary

Partner data sharing is not part of the first milestone's runtime. Future access must be the intersection of:

- scopes approved by IDCHOICE administrators for that application,
- scopes requested by that application,
- scopes consented to by the user,
- policy and token restrictions,
- and data that the user has actually supplied.

This intersection must be enforced by the Worker for every protected request. UI checks alone are insufficient.

## 8. Deployment boundary

The production hostname must not be routed to a partially implemented Worker. The currently configured domain spelling must be confirmed before DNS or Worker routes are changed.
