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

test("the system shares a modern white and blue design language", () => {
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
    ".auth-illustration{",
    ".auth-brand{",
    ".auth-login-form{",
    "background:#1678f2",
    "@media(max-width:680px)",
    "prefers-reduced-motion:reduce"
  ]) assert.ok(css.includes(token), "missing design feature: " + token);
  assert.ok(!worker.includes("Sarabun"));
  assert.ok(!/[\u{1F300}-\u{1FAFF}]/u.test(client));
});

test("authentication uses a simple centered IDCHOICE sign-in layout", () => {
  assert.ok(client.includes('class="auth-card-top"'));
  assert.ok(client.includes('class="auth-wordmark">IDCHOICE</div>'));
  assert.ok(client.includes('กรุณาลงชื่อเข้าใช้เพื่อเข้าสู่ระบบพิสูจน์และยืนยันตัวตน'));
  assert.ok(css.includes(".auth-card{\n  width:min(100%,560px);"));
  assert.ok(css.includes(".auth-divider:before"));
  assert.ok(!client.includes('class="auth-visual"'));
});

test("login preserves account, password, remember me, passkey, registration and recovery controls", () => {
  assert.ok(client.includes('id="loginForm"'));
  assert.ok(client.includes('id="loginIdentifier" name="identifier" autocomplete="username"'));
  assert.ok(client.includes('id="loginPassword" name="password" type="password" autocomplete="current-password"'));
  assert.ok(client.includes('id="passkeyLogin"'));
  assert.ok(client.includes('class="auth-divider"><span>หรือ</span>'));
  for(const id of ["loginForm","registerLink","forgotLink","passkeyLogin"]) assert.ok(client.includes('id="'+id+'"'));
  assert.ok(client.includes('name="remember"'));
  assert.ok(client.includes('api("/api/auth/login", "POST"'));
  assert.ok(client.includes('data-eye="loginPassword"'));
});

test("the workspace retains the desktop side rail and responsive mobile navigation", () => {
  assert.ok(css.includes(".workspace-layout{\n  display:grid;"));
  assert.ok(css.includes(".section-tabs{\n  display:flex;\n  flex-direction:column;"));
  assert.ok(css.includes('.user-section-tabs::before{content:"YOUR WORKSPACE"}'));
  assert.ok(css.includes('.admin-section-tabs::before{content:"ADMIN CONSOLE"}'));
  assert.ok(css.includes(".section-tabs{\n    flex-direction:row;"));
});

test("all Milestone 1 user and admin navigation keys remain available", () => {
  for (const menu of ["home","addData","notifications","security","partner","connectedApps"]) assert.ok(client.includes("data-ut="+quote+menu+quote));
  for (const menu of ["users","applications","audit","scopes","scopeRequests","apps","oidc","settings"]) assert.ok(client.includes("data-tab="+quote+menu+quote));
  assert.ok(client.split('class="nav-icon"').length-1>=14);
});

test("notifications use centered dialogs, not SweetAlert or browser popup methods", () => {
  for(const token of ["function showMessage","function askConfirm","function askInput",".dialog-layer{",".dialog-card{"]) assert.ok(client.includes(token)||css.includes(token));
  assert.ok(!client.includes("alert("));
  assert.ok(!client.includes("confirm("));
  assert.ok(!client.includes("prompt("));
  assert.ok(!client.includes("SweetAlert"));
});

test("existing Milestone 1 auth, user and admin API routes remain intact", () => {
  for(const route of ["/api/auth/login","/api/auth/password-reset/request","/api/user/fields","/api/user/security","/api/user/passkeys","/api/user/mfa/setup","/api/admin/overview","/api/admin/users"]) assert.ok(worker.includes(route));
});

test("browser runtime parses independently", () => {
  assert.doesNotThrow(()=>new vm.Script(client.replace("__PHONE_COUNTRIES_JSON__","[]")));
});

test("demo and OAuth surfaces retain the shared palette", () => {
  for(const marker of ['if (path === "/demo" && method === "GET")','if (path === "/demo/dashboard" && method === "GET")','if (path === "/oauth/authorize" && method === "GET")']) {
    const route=worker.indexOf(marker),start=worker.indexOf("<style>",route),end=worker.indexOf("</style>",start);
    assert.ok(route>=0&&start>route&&end>start);
    const routeCss=worker.slice(start+7,end);
    assert.ok(routeCss.includes("#3267e9"));
    assert.ok(routeCss.includes("#f5f7fc"));
  }
});

test("the supplied identity illustration is used in the workspace hero while login keeps the reference's clean layout", () => {
  assert.ok(client.includes('var heroImage = "https://i.ibb.co/WW3JcXhs/file-000000002b38921188b7093cc8c1be6e.png"'));
  assert.ok(client.includes('class="workspace-hero-art"'));
  assert.ok(css.includes(".workspace-hero{"));
  assert.ok(!client.includes('class="auth-hero-image"'));
});

test("the refreshed workspace uses a desktop side rail and mobile horizontal navigation without changing menu keys", () => {
  assert.ok(css.includes(".workspace-layout{\n  display:grid;grid-template-columns:246px minmax(0,1fr);"));
  assert.ok(css.includes(".section-tabs{\n  position:sticky;top:88px;display:flex;flex-direction:column;"));
  assert.ok(css.includes("@media(max-width:780px)"));
  for(const menu of ["home","addData","notifications","security","partner","connectedApps","users","applications","audit","scopes","scopeRequests","apps","oidc","settings"]) {
    assert.ok(client.includes('data-ut="'+menu+'"') || client.includes('data-tab="'+menu+'"'));
  }
});

test("the content security policy allows the supplied hero image host without opening all external images", () => {
  assert.ok(worker.includes("img-src 'self' data: https://i.ibb.co;"));
  assert.ok(!worker.includes("img-src *"));
});

test("password visibility uses accessible SVG eye icons instead of text labels", () => {
  assert.ok(client.includes("function passwordEyeIcon(visible)"));
  assert.ok(client.includes("function bindPasswordEyes(root)"));
  assert.ok(client.includes('button.innerHTML = passwordEyeIcon(visible)'));
  assert.ok(!client.includes(">ดู</button>"));
  assert.ok(!client.includes(">ซ่อน</button>"));
  assert.ok(css.includes(".password-eye svg{"));
});

test("login buttons use a vertical light-to-dark gradient with a visible or divider", () => {
  assert.ok(css.includes("linear-gradient(180deg,#8bc4fb 0%,#4b98e9 42%,#1c65c2 100%)"));
  assert.ok(css.includes(".auth-divider:before"));
  assert.ok(css.includes(".auth-divider:after"));
  assert.ok(css.includes(".passkey-button"));
});
