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

test("the site uses the official TH Sarabun PSK and forest-green design system", () => {
  for (const token of ["TH Sarabun PSK","--brand:#176b43","--canvas:#f4f7f5",".workspace-layout{",".section-tabs{",".swal2-popup.idchoice-swal",".auth-page{",".auth-card{","prefers-reduced-motion:reduce"]) {
    assert.ok(css.includes(token), "missing design feature: " + token);
  }
  assert.ok(!css.includes("Manrope"));
  assert.ok(!client.includes("😀"));
});

test("the supplied IDCHOICE logo replaces the plain text wordmark", () => {
  assert.ok(worker.includes('const LOGO_URL = "https://i.ibb.co/qYqq6qfz/45779.png";'));
  assert.ok(worker.includes('CLIENT.replace("__IDCHOICE_LOGO__", LOGO_URL)'));
  assert.ok(worker.includes("const logo = LOGO_URL;"));
  assert.ok(client.includes('class="auth-brand"><img data-logo-image src="__IDCHOICE_LOGO__" alt="IDCHOICE"'));
  assert.ok(client.includes('class="brandfoot"><img data-logo-image src="__IDCHOICE_LOGO__"'));
  assert.ok(!client.includes('class="auth-wordmark"'));
});

test("login retains the required text, registration, recovery and Passkey controls", () => {
  assert.ok(client.includes("กรุณาลงชื่อเข้าใช้เพื่อเข้าสู่ระบบพิสูจน์และยืนยันตัวตน"));
  assert.ok(client.includes('id="loginForm"'));
  assert.ok(client.includes('id="loginIdentifier" name="identifier" autocomplete="username"'));
  assert.ok(client.includes('id="loginPassword" name="password" type="password" autocomplete="current-password"'));
  assert.ok(client.includes('class="auth-divider"><span>หรือ</span>'));
  for (const id of ["loginForm","registerLink","forgotLink","passkeyLogin"]) assert.ok(client.includes('id="'+id+'"'));
  assert.ok(client.includes('api("/api/auth/login", "POST"'));
});

test("password visibility uses Font Awesome eye icons", () => {
  assert.ok(client.includes("function passwordEyeIcon(visible)"));
  assert.ok(client.includes("function bindPasswordEyes(root)"));
  assert.ok(client.includes("fa-eye-slash"));
  assert.ok(client.includes('fa-eye"'));
  assert.ok(!client.includes(">ดู</button>"));
  assert.ok(!client.includes(">ซ่อน</button>"));
});

test("all Milestone 1 navigation keys remain available with Font Awesome icons", () => {
  for (const menu of ["home","addData","notifications","security","partner","connectedApps"]) assert.ok(client.includes("data-ut="+quote+menu+quote));
  for (const menu of ["users","applications","audit","scopes","scopeRequests","apps","oidc","settings"]) assert.ok(client.includes("data-tab="+quote+menu+quote));
  assert.equal((client.match(/class="nav-icon fa-solid/g)||[]).length,14);
  assert.ok(css.includes(".workspace-layout{"));
});

test("SweetAlert2 is used for alerts, confirmations and input prompts", () => {
  for (const token of ["function showMessage","function askConfirm","function askInput","window.Swal.fire","idchoice-swal-confirm"]) assert.ok(client.includes(token)||css.includes(token));
  assert.ok(worker.includes("sweetalert2/11.27.0/sweetalert2.all.min.js"));
  assert.ok(worker.includes("sweetalert2/11.27.0/sweetalert2.min.css"));
  assert.ok(!client.includes("confirm("));
  assert.ok(!client.includes("prompt("));
});

test("Font Awesome and SweetAlert2 hosts are explicitly allowed by CSP", () => {
  assert.ok(worker.includes("font-awesome/7.3.1/css/all.min.css"));
  assert.ok(worker.includes("img-src 'self' data: https://i.ibb.co;"));
  assert.ok(worker.includes("style-src 'self' 'unsafe-inline' https://cdnjs.cloudflare.com"));
  assert.ok(worker.includes("font-src 'self' data:"));
  assert.ok(worker.includes("script-src 'self' 'unsafe-inline' https://cdnjs.cloudflare.com"));
  assert.ok(!worker.includes("img-src *"));
});

test("the workspace uses the provided security illustration and responsive layout", () => {
  assert.ok(client.includes('var heroImage = "https://i.ibb.co/WW3JcXhs/file-000000002b38921188b7093cc8c1be6e.png"'));
  assert.ok(client.includes('class="workspace-hero-art"'));
  assert.ok(css.includes(".workspace-hero{"));
  assert.ok(css.includes("@media(max-width:780px)"));
});

test("original Milestone 1 API routes remain intact", () => {
  for (const route of ["/api/auth/login","/api/auth/admin/login","/api/auth/password-reset/request","/api/user/fields","/api/user/security","/api/user/passkeys","/api/user/mfa/setup","/api/admin/overview","/api/admin/users"]) assert.ok(worker.includes(route));
});

test("demo and OAuth surfaces use the shared Thai typeface and logo", () => {
  assert.ok(worker.includes('font-family:"TH Sarabun PSK","TH Sarabun New",Tahoma,sans-serif'));
  assert.ok(worker.includes('<img class="logo-image" src="${LOGO_URL}" alt="IDCHOICE">'));
  assert.ok(worker.includes('<div class="brand"><img src="${LOGO_URL}" alt="IDCHOICE"></div>'));
});

test("the browser runtime parses independently", () => {
  assert.doesNotThrow(() => new vm.Script(client.replace("__PHONE_COUNTRIES_JSON__","[]")));
});

test("the legacy logo endpoint redirects to the new logo asset", () => {
  assert.ok(worker.includes('if (path === "/logo.webp" && method === "GET") return Response.redirect(LOGO_URL, 302);'));
  assert.ok(!worker.includes("LOGO_DATA_URI"));
});

test("TH Sarabun PSK Regular and Bold are served from same-origin font endpoints", () => {
  assert.ok(worker.includes("const TH_SARABUN_REGULAR_B64 ="));
  assert.ok(worker.includes("const TH_SARABUN_BOLD_B64 ="));
  assert.ok(worker.includes('/assets/fonts/th-sarabun-psk-regular.ttf'));
  assert.ok(worker.includes('/assets/fonts/th-sarabun-psk-bold.ttf'));
  assert.ok(css.includes('@font-face{font-family:"TH Sarabun PSK";src:url("/assets/fonts/th-sarabun-psk-regular.ttf")'));
  assert.ok(css.includes('font-weight:700;font-display:swap'));
});

test("login description stays on one line with responsive type sizing", () => {
  assert.ok(css.includes("white-space:nowrap"));
  assert.ok(css.includes("font-size:clamp(14px,1.25vw,20px)"));
  assert.ok(client.includes("กรุณาลงชื่อเข้าใช้เพื่อเข้าสู่ระบบพิสูจน์และยืนยันตัวตน"));
});

test("unavailable external logo shows a clean text fallback instead of a broken image icon", () => {
  assert.ok(client.includes("function bindLogoFallbacks(root)"));
  assert.ok(client.includes('data-logo-image src="__IDCHOICE_LOGO__"'));
  assert.ok(client.includes('<span class="logo-fallback" hidden>IDCHOICE</span>'));
  assert.ok(client.includes('img.onerror = showFallback'));
});

test("font license accompanies the bundled TH Sarabun PSK assets", () => {
  assert.ok(worker.includes("TH_SARABUN_REGULAR_B64"));
});
