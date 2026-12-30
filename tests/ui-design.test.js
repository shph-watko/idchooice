import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const worker = await readFile(new URL("../src/worker/index.js", import.meta.url), "utf8");
const cssStart = worker.indexOf("const CSS = ") + "const CSS = ".length;
const cssEnd = worker.indexOf(";\nconst CLIENT = ", cssStart);
const css = JSON.parse(worker.slice(cssStart, cssEnd));
const clientStart = worker.indexOf("const CLIENT = ") + "const CLIENT = ".length;
const clientEnd = worker.indexOf(";\nconst FIELD_CATALOG", clientStart);
const client = JSON.parse(worker.slice(clientStart, clientEnd));
const quote = String.fromCharCode(34);

test("the complete product uses one modern cobalt design system", () => {
  for (const token of [
    "--brand:#3267e9",
    "--brand-dark:#2451c9",
    "--canvas:#f5f7fc",
    "IBM Plex Sans Thai",
    ".auth-stage{",
    ".auth-form-area{",
    ".auth-story{",
    ".workspace-layout{",
    "grid-template-columns:248px minmax(0,1fr)",
    ".section-tabs{",
    ".dialog-layer{",
    ".dialog-card{",
    "@media(max-width:760px)",
    "prefers-reduced-motion:reduce"
  ]) assert.ok(css.includes(token), "missing design feature: " + token);
  assert.ok(worker.includes("Manrope") && worker.includes("IBM Plex Sans Thai"));
  assert.ok(!worker.includes("Sarabun"), "TH Sarabun must not be used");
  assert.ok(!/[\u{1F300}-\u{1FAFF}]/u.test(client), "browser UI must not contain emoji");
});

test("login, registration and recovery share a split white-card authentication frame", () => {
  assert.ok(client.includes('document.body.classList.toggle("auth-shell", authPage)'));
  assert.ok(client.includes('<section class="auth-form-area">'));
  assert.ok(client.includes('class="auth-story"'));
  assert.ok(client.includes('class="auth-art-wrap"'));
  assert.ok(client.includes("ตัวตนดิจิทัล<br>ที่คุณควบคุมได้"));
  assert.ok(client.includes("auth-field auth-user"));
  assert.ok(client.includes("auth-field auth-password"));
  assert.ok(css.includes("body.auth-shell{"));
  assert.ok(css.includes("linear-gradient(128deg,#173f91 0%,#2868c5 48%,#4f62c4 100%)"));
  assert.ok(css.includes("body.auth-shell .auth-story{grid-column:2;grid-row:1}"), "illustration must sit on the right of the form");
  assert.ok(css.includes("grid-template-rows:minmax(620px,auto)"));
});

test("the workspace is restructured around a persistent desktop side rail", () => {
  assert.ok(css.includes(".workspace-layout{\n  display:grid;"));
  assert.ok(css.includes(".section-tabs{\n  display:flex;\n  flex-direction:column;"));
  assert.ok(css.includes('.user-section-tabs::before{content:"YOUR WORKSPACE"}'));
  assert.ok(css.includes('.admin-section-tabs::before{content:"ADMIN CONSOLE"}'));
  assert.ok(css.includes("@media(max-width:760px)"));
  assert.ok(css.includes(".section-tabs{\n    flex-direction:row;"));
});

test("all Milestone 1 user and admin navigation keys remain available", () => {
  for (const menu of ["home", "addData", "notifications", "security", "partner", "connectedApps"]) {
    assert.ok(client.includes("data-ut=" + quote + menu + quote), "missing user menu: " + menu);
  }
  for (const menu of ["users", "applications", "audit", "scopes", "scopeRequests", "apps", "oidc", "settings"]) {
    assert.ok(client.includes("data-tab=" + quote + menu + quote), "missing admin menu: " + menu);
  }
  assert.ok(client.split('class="nav-icon"').length - 1 >= 14, "menus should use SVG line icons");
});

test("system notifications use centered rectangular dialogs, not SweetAlert or browser popups", () => {
  for (const token of ["function showMessage", "function askConfirm", "function askInput", "window.alert=function(message){showMessage(message);}", ".dialog-layer{", ".dialog-card{"]) {
    assert.ok(client.includes(token) || css.includes(token), "missing dialog behavior: " + token);
  }
  assert.ok(!client.includes("alert("), "browser alert() must not be used");
  assert.ok(!client.includes("confirm("), "browser confirm() must not be used");
  assert.ok(!client.includes("prompt("), "browser prompt() must not be used");
  assert.ok(!client.includes("SweetAlert"), "SweetAlert2 must not be added");
});

test("existing Milestone 1 authentication, user and admin API routes remain intact", () => {
  for (const route of [
    "/api/auth/login",
    "/api/auth/password-reset/request",
    "/api/user/fields",
    "/api/user/security",
    "/api/user/passkeys",
    "/api/user/mfa/setup",
    "/api/admin/overview",
    "/api/admin/users"
  ]) assert.ok(worker.includes(route), "missing existing API route: " + route);
});

test("browser runtime still parses independently", () => {
  const executableClient = client.replace("__PHONE_COUNTRIES_JSON__", "[]");
  assert.doesNotThrow(() => new vm.Script(executableClient));
});

test("demo and consent pages carry the same cobalt, cool-white visual language", () => {
  const routes = [
    'if (path === "/demo" && method === "GET")',
    'if (path === "/demo/dashboard" && method === "GET")',
    'if (path === "/oauth/authorize" && method === "GET")'
  ];
  for (const marker of routes) {
    const routeIndex = worker.indexOf(marker);
    const styleStart = worker.indexOf("<style>", routeIndex);
    const styleEnd = worker.indexOf("</style>", styleStart);
    assert.ok(routeIndex >= 0 && styleStart > routeIndex && styleEnd > styleStart, "missing route styles: " + marker);
    const routeCss = worker.slice(styleStart + 7, styleEnd);
    assert.ok(routeCss.includes("#3267e9"), "route is missing the shared cobalt accent");
    assert.ok(routeCss.includes("#f5f7fc"), "route is missing the shared canvas color");
    assert.ok(routeCss.includes("Manrope") && routeCss.includes("IBM Plex Sans Thai"));
  }
});
