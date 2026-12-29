# IDCHOICE

**Your Identity. Your Choice.**

IDCHOICE is a privacy-first digital identity platform. This repository contains the application foundation, data model, profile catalog, and Cloudflare Worker runtime.

> **Development status:** Milestone 1 is in progress. This codebase is not production-ready and does not yet provide production authentication, passkey enrollment, MFA verification, partner authorization, or data-sharing APIs.

## Project configuration

- Primary domain target: `https://idchoice.mywepapp.website` (DNS/domain spelling must be confirmed before production routing)
- Admin route target: `/dashboard` (currently a placeholder route; Admin authentication is not implemented)\n- Preview URL: `https://idchooice.hr-phonixcenter.workers.dev` (non-production)
- GitHub repository: `shph-watko/idchooice`
- Cloudflare Worker: `idchooice`
- Cloudflare D1: `idchooice-db`
- Cloudflare R2: `idchooice-private-files`

## Foundation stack

- Cloudflare Workers for the server runtime
- Cloudflare D1 (SQLite) for relational application data
- Cloudflare R2 for private object storage
- TypeScript/JavaScript modules with a dependency-light runtime
- Native Node.js test runner for catalog and domain tests

## Repository layout

```text
database/
  migrations/       D1 SQL migrations
docs/
  architecture.md   System boundaries and data flows
  security.md       Security and privacy baseline
src/
  domain/           Profile catalog and domain rules
  worker/           Cloudflare Worker entry point
  web/              Initial design-system and portal shell
tests/              Automated tests
scripts/            Local development utilities
```

## Development checks

Requires Node.js 20 or newer.

```bash
npm test
npm run check
```

## Deployment safety

- Never commit credentials, PINs, API secrets, TOTP seeds, recovery codes, or production data.
- Worker secrets must be configured as Cloudflare secrets, not source constants.
- D1 migrations must be reviewed and applied in order.
- R2 objects containing personal data must remain private; serve them only through authenticated, authorization-checked handlers.
- Do not route the live domain to this Worker until the domain spelling, current DNS target, migrations, and security checks have been verified.

## Milestone 1 acceptance

Milestone 1 covers the foundation, design system, account security foundation, user dashboard foundation, and the complete 20-category profile data model. Production authentication and account-security flows must not be represented as complete until their backend and end-to-end tests have passed.
