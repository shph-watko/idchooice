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
const quote = String.fromCharCode(34);
const iconMarker = "class=" + quote + "nav-icon" + quote;

test("production UI uses the electric cobalt and neon lime identity system", () => {
  for (const token of [
    "--brand:#4b5fff",
    "--lime:#d5f36b",
    "--navy:#151d38",
    ".workspace-layout{",
    ".section-tabs{",
    ".workspace-head{",
    ".auth-stage{",
    ".auth-story{",
    ".auth-story h2{",
    ".dialog-card{",
    "@media(max-width:760px)",
    "prefers-reduced-motion:reduce"
  ]) {
    assert.ok(css.includes(token), "missing design system feature: " + token);
  }
  assert.ok(css.includes("border-radius:14px"), "use the new contemporary product surfaces");
  assert.ok(!css.includes("#c45136"), "remove the previous vermilion theme");
  assert.ok(!css.includes("#f1efe8"), "remove the previous warm-paper canvas");
  assert.ok(!css.includes(".side-tabs"), "remove the old left-side navigation layout");
  assert.ok(worker.includes("Manrope") && worker.includes("IBM Plex Sans Thai"), "use modern sans-serif typography");
  assert.ok(!worker.includes("Sarabun"), "do not use TH Sarabun fonts");
});

test("auth screens use a distinct branded split-screen experience", () => {
  assert.ok(client.includes("authPage ? ' auth-stage' : ''"), "shell should detect authentication layouts");
  assert.ok(client.includes('class="auth-story"'), "shell should add the brand panel");
  assert.ok(client.includes("Your identity.<br>Your rules."), "brand message should be rendered in auth layout");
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
    assert.ok(client.includes("data-ut=" + quote + menu + quote), "missing user menu: " + menu);
  }
  assert.ok(client.split(iconMarker).length - 1 >= 14, "user and admin navigation should use inline SVG icons");
  assert.ok(client.includes('class="section-tabs user-section-tabs"'), "user navigation should use the horizontal menu");
  assert.ok(client.includes('class="section-tabs admin-section-tabs"'), "admin navigation should use the horizontal menu");
  assert.ok(!client.includes("side-tabs"), "the previous vertical navigation must be removed");
});

test("all Milestone 1 admin navigation actions remain available", () => {
  for (const menu of ["users", "applications", "audit", "scopes", "scopeRequests", "apps", "oidc", "settings"]) {
    assert.ok(client.includes("data-tab=" + quote + menu + quote), "missing admin menu: " + menu);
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
  assert.ok(client.includes('class="status-icon"'), "status indicators should render SVG");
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
    assert.ok(routeCss.includes("#4b5fff"), "route should use the electric cobalt accent: " + marker);
    assert.ok(routeCss.includes("#f4f6fc"), "route should use the cool-white canvas: " + marker);
    assert.ok(routeCss.includes("border-radius:14px"), "route should use the contemporary surface style: " + marker);
  }
});
