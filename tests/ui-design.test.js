import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const worker = await readFile(new URL("../src/worker/index.js", import.meta.url), "utf8");
const cssMatch = worker.match(/const CSS = '([\\s\\S]*?)';\\nconst CLIENT =/);
assert.ok(cssMatch, "production Worker should expose its embedded UI stylesheet");
const css = cssMatch[1];

test("production UI uses the refreshed privacy-first design system", () => {
  for (const token of [
    "--jade:#087f70",
    "PRIVATE BY DESIGN",
    ".workspace-caption",
    ".secure-chip",
    ".tabs button.active",
    "@media(max-width:760px)",
    "prefers-reduced-motion:reduce"
  ]) {
    assert.ok(css.includes(token), `missing UI design token: ${token}`);
  }
});

test("existing user navigation actions are retained", () => {
  for (const menu of ["home", "addData", "notifications", "security", "partner", "connectedApps"]) {
    assert.ok(worker.includes(`data-ut=\\\" ${menu}\\\"`.replace(" ", "")), `missing user menu: ${menu}`);
  }
});

test("existing admin navigation actions are retained", () => {
  for (const menu of ["users", "applications", "audit", "scopes", "scopeRequests", "apps", "oidc", "settings"]) {
    assert.ok(worker.includes(`data-tab=\\\" ${menu}\\\"`.replace(" ", "")), `missing admin menu: ${menu}`);
  }
});

test("UI event handlers still call the existing application flows", () => {
  for (const route of [
    "/api/auth/login",
    "/api/auth/password-reset/request",
    "/api/user/fields",
    "/api/user/security",
    "/api/admin/overview",
    "/api/admin/users"
  ]) {
    assert.ok(worker.includes(route), `missing existing application route: ${route}`);
  }
});
