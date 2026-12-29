# Milestone 1 — Core Platform

## Scope

Milestone 1 establishes the production foundation and the first complete set of account, security and personal-data capabilities:

1. Project architecture and repository conventions.
2. Responsive IDCHOICE User Portal and design-system foundation.
3. Registration, email verification, login, logout and password recovery.
4. Passkey/WebAuthn, TOTP MFA, MFA recovery codes, trusted devices and sessions.
5. User dashboard, notification and privacy-settings foundations.
6. The full 20-category / 261-field profile catalog and profile CRUD.
7. Private document storage and authorized file handling.
8. Profile data export and account deletion.
9. Audit trail and production security hardening.

## Delivered and deployed

- [x] Production domain confirmed: `https://idchoice.mywebapp.website`.
- [x] Production Worker `idchoice` updated and deployed at 100% traffic.
- [x] Production D1 `idchoice-db` and R2 `idchoice-private` bindings preserved.
- [x] Existing admin, email, Gmail and MFA secret bindings preserved.
- [x] Existing user data preserved; no account was deleted or rewritten by deployment.
- [x] Existing registration/login, email verification, password reset, Passkey and TOTP flows retained.
- [x] MFA recovery-code storage, one-time consumption, regeneration and revocation added.
- [x] Password-reset requests use a generic response to avoid account enumeration.
- [x] Profile values are encrypted at rest with AES-GCM and field-bound authenticated data.
- [x] Profile identity columns (prefix, custom prefix, first/last name and phone) are encrypted at rest.
- [x] Legacy profile values are upgraded lazily on authenticated reads using compare-and-set updates.
- [x] Profile values written during document upload are encrypted too.
- [x] Production D1 migration for MFA recovery codes and password-reset request status applied.
- [x] Production Worker bindings verified after deployment.
- [x] The existing domain's DNS record was left unchanged and still maps to Worker `idchoice`.
- [x] GitHub Actions syntax/build checks passed.
- [x] 16 automated catalog, security and encryption tests passed.

## Remaining acceptance verification

The implementation is deployed, but these real-world checks have not been performed from this environment:

- [ ] Open the production site in a real browser and complete the full registration/email-verification/login journey with an authorized test account.
- [ ] Complete Passkey enrollment/assertion and TOTP enrollment/challenge, including a one-time recovery-code login.
- [ ] Verify real transactional email delivery, password-reset link opening and completion.
- [ ] Verify profile read/write across all 20 categories, including sensitive and restricted fields.
- [ ] Verify private R2 upload/download authorization and account export/deletion with a dedicated test account.
- [ ] Run browser-based regression tests for the user dashboard and Admin/Partner journeys.

The current execution environment could confirm Cloudflare deployment metadata and DNS/Worker mapping, but could not resolve or fetch the public hostname for an external HTTP smoke test. Do not treat the browser checks above as passed until they are completed.

## Data migration behavior

Existing profile records are not bulk-exported or rewritten by deployment. They are converted from legacy plaintext to AES-GCM ciphertext the first time an authenticated application path reads them. The migration uses a conditional update against the original value so concurrent edits are not overwritten.

The profile key prefers `PROFILE_ENCRYPTION_KEY` if configured. In the current deployment it uses a purpose-separated subkey derived from the existing `MFA_ENCRYPTION_KEY`; key rotation must preserve the ability to decrypt values written with earlier key versions.

## Important production/staging distinction

- Production Worker: `idchoice` (one “o”).
- Staging Worker: `idchooice` (two “o”).
- Production hostname: `idchoice.mywebapp.website`.

The staging Worker and its D1/R2 resources must not be routed to the production hostname.
