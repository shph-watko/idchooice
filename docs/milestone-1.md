# Milestone 1 — Core Platform

## Scope

This milestone establishes the foundation for the IDCHOICE platform. It includes:

1. Project architecture and repository conventions.
2. IDCHOICE design-system foundation and responsive User Portal shell.
3. Core account, credential, session, verification and recovery data model.
4. Passkey, TOTP and trusted-device data model.
5. User dashboard and notification schema.
6. Personal and contact profile data model.
7. Family, health and education profile data model.
8. Career, finance, skills and interests profile data model.
9. The remaining profile categories through category 20.
10. Profile catalog, field status model and validation foundation.

## Current implementation status

- [x] GitHub repository initialized.\n- [x] Initial responsive User Portal shell and IDCHOICE design system committed.\n- [x] Worker `idchooice` deployed with a temporary workers.dev preview hostname.\n- [x] Worker D1, R2, and Static Assets bindings verified.\n- [x] GitHub Actions syntax checks and profile-catalog tests passed.
- [x] Architecture and security baseline documented.
- [x] D1 database created in APAC.
- [x] Private R2 bucket created in APAC.
- [x] Core D1 tables created.
- [x] Twenty profile categories seeded.
- [x] Profile field catalog added to source control.
- [x] Worker health/readiness foundation added.
- [x] Initial responsive portal shell added.
- [x] Bind D1 and R2 to the Worker.
- [x] Deploy the Worker to an isolated preview endpoint (workers.dev enabled; direct HTTP smoke test remains to be confirmed).
- [ ] Verify the deployed readiness and catalog endpoints from an external HTTP client.
- [ ] Implement and test registration/login/password recovery, including a real email delivery provider.
- [ ] Implement and test passkey enrollment and assertion.
- [ ] Implement TOTP enrollment, verification, recovery codes and trusted-device lifecycle.
- [ ] Implement trusted-device lifecycle and session management.
- [ ] Implement profile read/write APIs and per-field validation.
- [ ] Implement upload authorization and private-file lifecycle.
- [ ] Connect the dashboard to authenticated user data.
- [ ] Complete end-to-end security and regression testing.

## Acceptance criteria

Milestone 1 is complete only when:

- Database migrations can be applied repeatably to a clean environment.
- The profile catalog contains all agreed categories and fields.
- Profile values are isolated by user and protected by server-side authorization.
- Sensitive data is encrypted before storage.
- Password and token material are never stored in plaintext.
- Passkey and MFA flows pass positive and negative tests.
- Private files cannot be accessed without authorization.
- The User Portal is responsive and connected to real account data.
- Automated checks and end-to-end tests pass.

A schema or visual shell by itself does not mark an authentication or profile-management feature complete.


## Current deployment notes

- The Worker is deployed as `idchooice` and bound to D1 `idchooice-db`, R2 `idchooice-private-files`, and the Static Assets binding.
- The account-level workers.dev subdomain is enabled for preview: `https://idchooice.hr-phonixcenter.workers.dev`.
- The requested custom hostname was supplied as `idchoice.mywepapp.website`. Cloudflare currently has a similarly named hostname `idchoice.mywebapp.website` mapped to a different Worker named `idchoice`. No custom-domain or DNS changes have been made. Confirm the intended spelling before routing production traffic.
- `/dashboard` is currently only covered by the static single-page fallback. The actual administrator login and Admin Portal have not yet been implemented.
- The deployed preview is a non-production foundation shell. No registration, authentication, profile CRUD, passkey, MFA, or partner data-sharing flow is complete yet.
- The connected GitHub repository is currently public. Consider changing it to private before adding production business logic or operational documentation. No credentials or real user data were added to the repository.
