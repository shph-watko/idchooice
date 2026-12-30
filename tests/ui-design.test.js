import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const worker = await readFile(new URL("../src/worker/index.js", import.meta.url), "utf8");

const cssPrefix = "const CSS = ";
const cssStart = worker.indexOf(cssPrefix);
const clientMarker = ";\nconst CLIENT = ";
const cssEnd = worker.indexOf(clientMarker, cssStart);
assert.ok(cssStart >= 0 && cssEnd > cssStart, "production Worker should expose its embedded UI stylesheet");
const css = JSON.parse(worker.slice(cssStart + cssPrefix.length, cssEnd));

const clientPrefix = "const CLIENT = ";
const clientStart = worker.indexOf(clientPrefix, cssEnd);
const catalogMarker = ";\nconst FIELD_CATALOG";
const clientEnd = worker.indexOf(catalogMarker, clientStart);
assert.ok(clientStart >= 0 && clientEnd > clientStart, "production browser runtime should exist");
const client = JSON.parse(worker.slice(clientStart + clientPrefix.length, clientEnd));
const escapedQuote = String.fromCharCode(34);
const iconMarker = "class=" + escapedQuote + "nav-icon" + escapedQuote;

test("production UI is rebuilt as an editorial identity console", () => {
  for (const token of [
    "--accent:#c45136",
    "--rail:#222a29",
    ".workspace-grid{",
    ".side-tabs{",
    ".auth-stage{",
    ".auth-story{",
    ".auth-story h2{",
    ".dialog-card{",
    "@media(max-width:760px)",
    "prefers-reduced-motion:reduce"
  ]) {
    assert.ok(css.includes(token), "missing design system feature: " + token);
  }
  assert.ok(!css.includes("gradient"), "avoid generic gradient-heavy visual styling");
  assert.ok(css.includes("border-radius:2px"), "use the requested crisp rectangular visual language");
  assert.ok(worker.includes("DM Sans") && worker.includes("IBM Plex Sans Thai"), "use modern sans-serif typography");
  assert.ok(!worker.includes("Sarabun"), "do not use TH Sarabun fonts");
});

test("auth screens use a distinct split-screen brand layout", () => {
  assert.ok(client.includes("authPage ? ' auth-stage' : ''"), "shell should detect authentication layouts");
  assert.ok(client.includes("class=\"auth-story\""), "shell should add the identity story panel");
  assert.ok(client.includes("Your identity.<br>On your terms."), "brand message should be rendered in auth layout");
});

test("the UI uses centered rectangular dialogs instead of browser popups", () => {
  for (const token of [".dialog-layer{", ".dialog-card{", ".dialog-actions{"]) {
    assert.ok(css.includes(token), "missing centered dialog style: " + token);
  }
  for (const token of ["function showMessage", "function askConfirm", "function askInput", "window.alert=function(message){showMessage(message);}"]) {
    assert.ok(client.includes(token), "missing custom dialog behavior: " + token);
  }
  assert.ok(!client.includes("alert("), "browser alert() must not be used");
  assert.ok(!client.includes("confirm("), "browser confirm() must not be used");
  assert.ok(!client.includes("prompt("), "browser prompt() must not be used");
  assert.ok(!client.includes("SweetAlert"), "do not add SweetAlert2");
});

test("navigation uses SVG line icons and retains every Milestone 1 user menu", () => {
  for (const menu of ["home", "addData", "notifications", "security", "partner", "connectedApps"]) {
    assert.ok(client.includes("data-ut=" + escapedQuote + menu + escapedQuote), "missing user menu: " + menu);
  }
  assert.ok(client.split(iconMarker).length - 1 >= 14, "user and admin navigation should use inline SVG icons");
});

test("all Milestone 1 admin navigation actions remain available", () => {
  for (const menu of ["users", "applications", "audit", "scopes", "scopeRequests", "apps", "oidc", "settings"]) {
    assert.ok(client.includes("data-tab=" + escapedQuote + menu + escapedQuote), "missing admin menu: " + menu);
  }
});

test("existing Milestone 1 API calls remain intact", () => {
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

test("embedded browser application source parses independently", () => {
  const executableClient = client.replace("__PHONE_COUNTRIES_JSON__", "[]");
  assert.doesNotThrow(() => new vm.Script(executableClient));
});

test("UI status indicators use SVG and text, not emoji or sticker glyphs", () => {
  assert.ok(client.includes("function statusIcon(ok)"), "missing reusable SVG status icon");
  assert.ok(client.includes("class=\"status-icon\""), "status indicators should render SVG");
  assert.ok(!client.includes("String.fromCodePoint.apply"), "country selectors should not generate flag emoji");
  assert.ok(!/[\u{1F300}-\u{1FAFF}]/u.test(client), "browser UI should not contain emoji characters");
  assert.ok(!/[✓✕]/u.test(client), "status labels should not rely on decorative glyphs");
});

test("demo and OAuth consent pages share the new production design language", () => {
  for (const marker of [
    'if (path === "/demo" && method === "GET")',
    'if (path === "/demo/dashboard" && method === "GET")',
    'if (path === "/oauth/authorize" && method === "GET")'
  ]) {
    const routeIndex = worker.indexOf(marker);
    const styleStart = worker.indexOf("<style>", routeIndex);
    const styleEnd = worker.indexOf("</style>", styleStart);
    assert.ok(routeIndex >= 0 && styleStart > routeIndex && styleEnd > styleStart, "missing route stylesheet: " + marker);
    const routeCss = worker.slice(styleStart + 7, styleEnd);
    assert.ok(routeCss.includes("#c45136"), "route should use the vermilion accent: " + marker);
    assert.ok(routeCss.includes("#f1efe8"), "route should use the warm paper canvas: " + marker);
    assert.ok(routeCss.includes("border-radius:2px"), "route should retain the rectangular design: " + marker);
  }
});
