import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const worker = await readFile(new URL("../src/worker/index.js", import.meta.url), "utf8");
const cssStart = worker.indexOf("const CSS = '") + "const CSS = '".length;
const cssEnd = worker.indexOf("';", cssStart);
assert.ok(cssStart > 0 && cssEnd > cssStart, "production Worker should expose its embedded UI stylesheet");
const css = worker.slice(cssStart, cssEnd);
const escapedQuote = String.fromCharCode(92) + '"';

test("production UI uses the refreshed privacy-first design system", () => {
  for (const token of [
    "--jade:#087f70",
    ".workspace-caption",
    ".workspace-grid{",
    ".side-tabs{",
    ".secure-chip",
    ".tabs button.active",
    "@media(max-width:760px)",
    "prefers-reduced-motion:reduce"
  ]) {
    assert.ok(css.includes(token), `missing UI design token: ${token}`);
  }
  assert.ok(worker.includes("PRIVATE BY DESIGN"), "missing privacy-first header identity");
  assert.ok(worker.includes("เมนูบัญชีผู้ใช้") && worker.includes("เมนูผู้ดูแลระบบ"), "missing accessible workspace navigation labels");
});

test("existing user navigation actions are retained", () => {
  for (const menu of ["home", "addData", "notifications", "security", "partner", "connectedApps"]) {
    assert.ok(worker.includes("data-ut=" + escapedQuote + menu + escapedQuote), `missing user menu: ${menu}`);
  }
});

test("existing admin navigation actions are retained", () => {
  for (const menu of ["users", "applications", "audit", "scopes", "scopeRequests", "apps", "oidc", "settings"]) {
    assert.ok(worker.includes("data-tab=" + escapedQuote + menu + escapedQuote), `missing admin menu: ${menu}`);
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
