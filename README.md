# IDCHOICE

**Your Identity. Your Choice.**

IDCHOICE is a privacy-first digital identity platform. This repository is the source for the production Worker, profile catalog, migrations, security controls and automated tests.

> **Milestone 1 status:** implementation and security hardening are deployed to production. Automated checks pass. End-to-end sign-in, email delivery, Passkey/MFA enrollment and data-sharing flows still require verification with an authorized test account and browser.

## Production environment

- Production domain: [https://idchoice.mywebapp.website](https://idchoice.mywebapp.website)
- GitHub source repository: [shph-watko/idchooice](https://github.com/shph-watko/idchooice)
- Production Cloudflare Worker: `idchoice` (one “o”)
- Production D1 database: `idchoice-db` (APAC)
- Production R2 bucket: `idchoice-private` (private)
- Transactional email sender: `no-reply@notify.mywebapp.website`

The similarly named `idchooice` Worker and its resources are isolated staging resources. They are not attached to the production hostname.

## Implemented application capabilities

The production Worker includes registration and email verification, password login and reset, Passkey/WebAuthn, TOTP MFA, MFA recovery codes, trusted devices and sessions, profile read/write, private document upload/download, account export/deletion, notifications, audit logging, OpenID Connect and approved Partner consent/scope workflows.

The profile catalog contains 20 categories and 261 fields. Account controls and write-only password actions are not treated as shareable profile values.

## Security baseline

- Profile values are encrypted at rest with AES-GCM using per-value random IVs and authenticated user/category/field context.
- Profile key derivation is purpose-separated from the existing MFA key. `PROFILE_ENCRYPTION_KEY` takes precedence when configured; otherwise a domain-separated subkey is derived from `MFA_ENCRYPTION_KEY`.
- Legacy profile rows are migrated lazily on authenticated reads using conditional updates.
- R2 remains private and document access is authorized by the Worker.
- Partner access is enforced server-side using approved scopes and user consent.
- Secrets, PINs, recovery codes, TOTP seeds and production data must never be committed to Git.

See [Security](docs/security.md), [Architecture](docs/architecture.md) and [Milestone 1](docs/milestone-1.md).

## Development checks

Requires Node.js 20 or newer.

```bash
npm test
npm run check
```

The current GitHub Actions suite passes 16 tests, including the 20-category/261-field catalog, AES-GCM round-trip, field-bound encryption context and lazy migration behavior.

## Deployment safety

- Production Worker updates must preserve its D1, R2, email and secret bindings.
- Apply additive production migrations only after reviewing the live schema.
- Never replace the production D1 database or seed it with test data.
- Keep the production domain attached to Worker `idchoice`; do not route it to the isolated staging Worker `idchooice`.
- End-to-end production verification must use an authorized test account. Do not test by changing or deleting an existing user's data.
