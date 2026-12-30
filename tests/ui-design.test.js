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

test("the system shares one clean cobalt and cool-white design language", () => {
  for (const token of [
    "--brand:#3267e9",
    "--canvas:#f5f7fc",
    "Manrope",
    "IBM Plex Sans Thai",
    ".workspace-layout{",
    ".section-tabs{",
    ".dialog-layer{",
    ".dialog-card{",
    ".auth-page{",
    ".auth-card{",
    ".auth-logo{",
    "linear-gradient(100deg,#348fe8 0%,#1474e2 100%)",
    "@media(max-width:680px)",
    "prefers-reduced-motion:reduce"
  ]) assert.ok(css.includes(token), "missing design feature: " + token);
  assert.ok(!worker.includes("Sarabun"), "TH Sarabun must not be used");
  assert.ok(!/[\u{1F300}-\u{1FAFF}]/u.test(client), "browser UI must not contain emoji");
});

test("authentication is a single centered white card with logo, not a split panel", () => {
  assert.ok(client.includes('document.body.classList.toggle("auth-shell", authPage)'));
  assert.ok(client.includes('class="auth-page"'));
  assert.ok(client.includes('class="auth-card"'));
  assert.ok(client.includes('class="auth-logo"><img src="__IDCHOICE_LOGO__" alt="IDCHOICE"'));
  assert.ok(!client.includes("auth-story"), "remove the illustration side panel");
  assert.ok(!client.includes("auth-art-wrap"), "remove the split-screen illustration");
  assert.ok(css.includes("body.auth-shell{"));
  assert.ok(css.includes("display:flex;"));
  assert.ok(css.includes("justify-content:center;"));
  assert.ok(css.includes("border-radius:28px"));
});

test("login fields use icon-led pill controls and preserve the original interactions", () => {
  assert.ok(client.includes('class="card narrow auth-login-card"'));
  assert.ok(client.includes('class="title auth-login-title">เข้าสู่ระบบ'));
  assert.ok(client.includes('id="registerLink"'));
  assert.ok(client.includes('id="forgotLink"'));
  assert.ok(client.includes('id="passkeyLogin"'));
  assert.ok(client.includes('name="identifier" autocomplete="username" placeholder="อีเมลหรือชื่อผู้ใช้" required'));
  assert.ok(client.includes('name="password" type="password" autocomplete="current-password" placeholder="รหัสผ่าน" required'));
  assert.ok(css.includes("border-radius:999px"));
  assert.ok(css.includes("auth-user input{"));
  assert.ok(css.includes("auth-password input{"));
});

test("the workspace uses the same persistent desktop side rail and responsive mobile menu", () => {
  assert.ok(css.includes(".workspace-layout{\n  display:grid;"));
  assert.ok(css.includes(".section-tabs{\n  display:flex;\n  flex-direction:column;"));
  assert.ok(css.includes('.user-section-tabs::before{content:"YOUR WORKSPACE"}'));
  assert.ok(css.includes('.admin-section-tabs::before{content:"ADMIN CONSOLE"}'));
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

test("notifications use centered rectangular dialogs, not SweetAlert or browser popup methods", () => {
  for (const token of ["function showMessage", "function askConfirm", "function askInput", ".dialog-layer{", ".dialog-card{"]) {
    assert.ok(client.includes(token) || css.includes(token), "missing dialog behavior: " + token);
  }
  assert.ok(!client.includes("alert("));
  assert.ok(!client.includes("confirm("));
  assert.ok(!client.includes("prompt("));
  assert.ok(!client.includes("SweetAlert"));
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

test("demo and consent routes retain the shared design palette", () => {
  for (const marker of [
    'if (path === "/demo" && method === "GET")',
    'if (path === "/demo/dashboard" && method === "GET")',
    'if (path === "/oauth/authorize" && method === "GET")'
  ]) {
    const routeIndex = worker.indexOf(marker);
    const styleStart = worker.indexOf("<style>", routeIndex);
    const styleEnd = worker.indexOf("</style>", styleStart);
    assert.ok(routeIndex >= 0 && styleStart > routeIndex && styleEnd > styleStart);
    const routeCss = worker.slice(styleStart + 7, styleEnd);
    assert.ok(routeCss.includes("#3267e9"));
    assert.ok(routeCss.includes("#f5f7fc"));
  }
});
