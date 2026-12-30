import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const worker = await readFile(new URL("../src/worker/index.js", import.meta.url), "utf8");
const cssStart = worker.indexOf("const CSS = '") + "const CSS = '".length;
const cssEnd = worker.indexOf("';\nconst CLIENT", cssStart);
assert.ok(cssStart > 0 && cssEnd > cssStart, "production Worker should expose its embedded UI stylesheet");
const css = worker.slice(cssStart, cssEnd);
const escapedQuote = String.fromCharCode(92) + '"';
const clientStart = worker.indexOf('const CLIENT = "');
const clientEnd = worker.indexOf("\n\nasync function fetchHandler", clientStart);
assert.ok(clientStart > 0 && clientEnd > clientStart, "production client runtime should exist");
const client = worker.slice(clientStart, clientEnd);
const clientSource = vm.runInNewContext(client + "; CLIENT");
const quoteSlash = String.fromCharCode(92) + '"';
const iconMarker = "class=" + quoteSlash + "nav-icon" + quoteSlash;

test("production UI uses the editorial graphite and cobalt design system", () => {
  for (const token of [
    "--accent:#315ee8",
    ".workspace-caption",
    ".workspace-grid{",
    ".side-tabs{",
    ".secure-chip",
    ".tabs button.active",
    "@media(max-width:760px)",
    "prefers-reduced-motion:reduce"
  ]) {
    assert.ok(css.includes(token), "missing UI design token: " + token);
  }
  assert.ok(!css.includes("gradient"), "avoid gradient-heavy template styling");
  assert.ok(worker.includes("DM Sans") && worker.includes("IBM Plex Sans Thai"), "use modern sans-serif typography");
  assert.ok(!worker.includes("Sarabun"), "do not use TH Sarabun fonts");
});

test("the UI uses centered rectangular dialogs instead of browser popups", () => {
  for (const token of [".dialog-layer{", ".dialog-card{", ".dialog-actions{", "function showMessage", "function askConfirm", "function askInput"]) {
    assert.ok(worker.includes(token), "missing centered dialog feature: " + token);
  }
  assert.ok(!client.includes("alert("), "browser alert() must not be used");
  assert.ok(!client.includes("confirm("), "browser confirm() must not be used");
  assert.ok(!client.includes("prompt("), "browser prompt() must not be used");
  assert.ok(client.includes("window.alert=function(message){showMessage(message);}"), "global alerts should use the custom dialog");
});

test("navigation uses line icons and retains every original user menu", () => {
  for (const menu of ["home", "addData", "notifications", "security", "partner", "connectedApps"]) {
    assert.ok(worker.includes("data-ut=" + escapedQuote + menu + escapedQuote), "missing user menu: " + menu);
  }
  assert.ok(worker.split(iconMarker).length - 1 >= 14, "each user and admin menu should use an SVG icon");
  assert.ok(worker.includes("เมนูบัญชีผู้ใช้") && worker.includes("เมนูผู้ดูแลระบบ"), "keep accessible navigation labels");
});

test("existing admin navigation actions are retained", () => {
  for (const menu of ["users", "applications", "audit", "scopes", "scopeRequests", "apps", "oidc", "settings"]) {
    assert.ok(worker.includes("data-tab=" + escapedQuote + menu + escapedQuote), "missing admin menu: " + menu);
  }
});

test("UI event handlers still call the existing Milestone 1 application flows", () => {
  for (const route of [
    "/api/auth/login",
    "/api/auth/password-reset/request",
    "/api/user/fields",
    "/api/user/security",
    "/api/user/passkeys",
    "/api/user/mfa/setup",
    "/api/admin/overview",
    "/api/admin/users"
  ]) {
    assert.ok(worker.includes(route), "missing existing application route: " + route);
  }
});

test("embedded browser application source parses independently of Worker source", () => {
  const executableClient = clientSource.replace("__PHONE_COUNTRIES_JSON__", "[]");
  assert.doesNotThrow(() => new vm.Script(executableClient));
});
