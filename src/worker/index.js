const APP_NAME = "IDCHOICE";
const SESSION_COOKIE = "idchoice_session";
const TRUST_COOKIE = "idc_trusted";
const encoder = new TextEncoder();
const PHONE_COUNTRIES = [{"iso":"AF","dial":"93","name":"Afghanistan"},{"iso":"AX","dial":"358","name":"Åland Islands"},{"iso":"AL","dial":"355","name":"Albania"},{"iso":"DZ","dial":"213","name":"Algeria"},{"iso":"AD","dial":"376","name":"Andorra"},{"iso":"AO","dial":"244","name":"Angola"},{"iso":"AQ","dial":"672","name":"Antarctica"},{"iso":"AR","dial":"54","name":"Argentina"},{"iso":"AM","dial":"374","name":"Armenia"},{"iso":"AW","dial":"297","name":"Aruba"},{"iso":"AU","dial":"61","name":"Australia"},{"iso":"AT","dial":"43","name":"Austria"},{"iso":"AZ","dial":"994","name":"Azerbaijan"},{"iso":"BH","dial":"973","name":"Bahrain"},{"iso":"BD","dial":"880","name":"Bangladesh"},{"iso":"BY","dial":"375","name":"Belarus"},{"iso":"BE","dial":"32","name":"Belgium"},{"iso":"BZ","dial":"501","name":"Belize"},{"iso":"BJ","dial":"229","name":"Benin"},{"iso":"BT","dial":"975","name":"Bhutan"},{"iso":"BO","dial":"591","name":"Bolivia"},{"iso":"BQ","dial":"599","name":"Caribbean Netherlands"},{"iso":"BA","dial":"387","name":"Bosnia"},{"iso":"BW","dial":"267","name":"Botswana"},{"iso":"BV","dial":"47","name":"Bouvet Island"},{"iso":"BR","dial":"55","name":"Brazil"},{"iso":"IO","dial":"246","name":"British Indian Ocean Territory"},{"iso":"BN","dial":"673","name":"Brunei"},{"iso":"BG","dial":"359","name":"Bulgaria"},{"iso":"BF","dial":"226","name":"Burkina Faso"},{"iso":"BI","dial":"257","name":"Burundi"},{"iso":"CV","dial":"238","name":"Cape Verde"},{"iso":"KH","dial":"855","name":"Cambodia"},{"iso":"CM","dial":"237","name":"Cameroon"},{"iso":"CA","dial":"1","name":"Canada"},{"iso":"CF","dial":"236","name":"Central African Republic"},{"iso":"TD","dial":"235","name":"Chad"},{"iso":"CL","dial":"56","name":"Chile"},{"iso":"CN","dial":"86","name":"China"},{"iso":"HK","dial":"852","name":"Hong Kong"},{"iso":"MO","dial":"853","name":"Macao"},{"iso":"CX","dial":"61","name":"Christmas Island"},{"iso":"CC","dial":"61","name":"Cocos Islands"},{"iso":"CO","dial":"57","name":"Colombia"},{"iso":"KM","dial":"269","name":"Comoros"},{"iso":"CG","dial":"242","name":"Congo - Brazzaville"},{"iso":"CK","dial":"682","name":"Cook Islands"},{"iso":"CR","dial":"506","name":"Costa Rica"},{"iso":"HR","dial":"385","name":"Croatia"},{"iso":"CU","dial":"53","name":"Cuba"},{"iso":"CW","dial":"599","name":"Curaçao"},{"iso":"CY","dial":"357","name":"Cyprus"},{"iso":"CZ","dial":"420","name":"Czechia"},{"iso":"KP","dial":"850","name":"North Korea"},{"iso":"CD","dial":"243","name":"Congo - Kinshasa"},{"iso":"DK","dial":"45","name":"Denmark"},{"iso":"DJ","dial":"253","name":"Djibouti"},{"iso":"EC","dial":"593","name":"Ecuador"},{"iso":"EG","dial":"20","name":"Egypt"},{"iso":"SV","dial":"503","name":"El Salvador"},{"iso":"GQ","dial":"240","name":"Equatorial Guinea"},{"iso":"ER","dial":"291","name":"Eritrea"},{"iso":"EE","dial":"372","name":"Estonia"},{"iso":"SZ","dial":"268","name":"Eswatini"},{"iso":"ET","dial":"251","name":"Ethiopia"},{"iso":"FK","dial":"500","name":"Falkland Islands"},{"iso":"FO","dial":"298","name":"Faroe Islands"},{"iso":"FJ","dial":"679","name":"Fiji"},{"iso":"FI","dial":"358","name":"Finland"},{"iso":"FR","dial":"33","name":"France"},{"iso":"GF","dial":"594","name":"French Guiana"},{"iso":"PF","dial":"689","name":"French Polynesia"},{"iso":"TF","dial":"262","name":"French Southern Territories"},{"iso":"GA","dial":"241","name":"Gabon"},{"iso":"GM","dial":"220","name":"Gambia"},{"iso":"GE","dial":"995","name":"Georgia"},{"iso":"DE","dial":"49","name":"Germany"},{"iso":"GH","dial":"233","name":"Ghana"},{"iso":"GI","dial":"350","name":"Gibraltar"},{"iso":"GR","dial":"30","name":"Greece"},{"iso":"GL","dial":"299","name":"Greenland"},{"iso":"GP","dial":"590","name":"Guadeloupe"},{"iso":"GT","dial":"502","name":"Guatemala"},{"iso":"GG","dial":"44","name":"Guernsey"},{"iso":"GN","dial":"224","name":"Guinea"},{"iso":"GW","dial":"245","name":"Guinea-Bissau"},{"iso":"GY","dial":"592","name":"Guyana"},{"iso":"HT","dial":"509","name":"Haiti"},{"iso":"HM","dial":"672","name":"Heard & McDonald Islands"},{"iso":"HN","dial":"504","name":"Honduras"},{"iso":"HU","dial":"36","name":"Hungary"},{"iso":"IS","dial":"354","name":"Iceland"},{"iso":"IN","dial":"91","name":"India"},{"iso":"ID","dial":"62","name":"Indonesia"},{"iso":"IR","dial":"98","name":"Iran"},{"iso":"IQ","dial":"964","name":"Iraq"},{"iso":"IE","dial":"353","name":"Ireland"},{"iso":"IM","dial":"44","name":"Isle of Man"},{"iso":"IL","dial":"972","name":"Israel"},{"iso":"IT","dial":"39","name":"Italy"},{"iso":"CI","dial":"225","name":"Côte d’Ivoire"},{"iso":"JP","dial":"81","name":"Japan"},{"iso":"JE","dial":"44","name":"Jersey"},{"iso":"JO","dial":"962","name":"Jordan"},{"iso":"KZ","dial":"7","name":"Kazakhstan"},{"iso":"KE","dial":"254","name":"Kenya"},{"iso":"KI","dial":"686","name":"Kiribati"},{"iso":"KW","dial":"965","name":"Kuwait"},{"iso":"KG","dial":"996","name":"Kyrgyzstan"},{"iso":"LA","dial":"856","name":"Laos"},{"iso":"LV","dial":"371","name":"Latvia"},{"iso":"LB","dial":"961","name":"Lebanon"},{"iso":"LS","dial":"266","name":"Lesotho"},{"iso":"LR","dial":"231","name":"Liberia"},{"iso":"LY","dial":"218","name":"Libya"},{"iso":"LI","dial":"423","name":"Liechtenstein"},{"iso":"LT","dial":"370","name":"Lithuania"},{"iso":"LU","dial":"352","name":"Luxembourg"},{"iso":"MG","dial":"261","name":"Madagascar"},{"iso":"MW","dial":"265","name":"Malawi"},{"iso":"MY","dial":"60","name":"Malaysia"},{"iso":"MV","dial":"960","name":"Maldives"},{"iso":"ML","dial":"223","name":"Mali"},{"iso":"MT","dial":"356","name":"Malta"},{"iso":"MH","dial":"692","name":"Marshall Islands"},{"iso":"MQ","dial":"596","name":"Martinique"},{"iso":"MR","dial":"222","name":"Mauritania"},{"iso":"MU","dial":"230","name":"Mauritius"},{"iso":"YT","dial":"262","name":"Mayotte"},{"iso":"MX","dial":"52","name":"Mexico"},{"iso":"FM","dial":"691","name":"Micronesia"},{"iso":"MC","dial":"377","name":"Monaco"},{"iso":"MN","dial":"976","name":"Mongolia"},{"iso":"ME","dial":"382","name":"Montenegro"},{"iso":"MA","dial":"212","name":"Morocco"},{"iso":"MZ","dial":"258","name":"Mozambique"},{"iso":"MM","dial":"95","name":"Myanmar"},{"iso":"NA","dial":"264","name":"Namibia"},{"iso":"NR","dial":"674","name":"Nauru"},{"iso":"NP","dial":"977","name":"Nepal"},{"iso":"NL","dial":"31","name":"Netherlands"},{"iso":"NC","dial":"687","name":"New Caledonia"},{"iso":"NZ","dial":"64","name":"New Zealand"},{"iso":"NI","dial":"505","name":"Nicaragua"},{"iso":"NE","dial":"227","name":"Niger"},{"iso":"NG","dial":"234","name":"Nigeria"},{"iso":"NU","dial":"683","name":"Niue"},{"iso":"NF","dial":"672","name":"Norfolk Island"},{"iso":"MK","dial":"389","name":"North Macedonia"},{"iso":"NO","dial":"47","name":"Norway"},{"iso":"OM","dial":"968","name":"Oman"},{"iso":"PK","dial":"92","name":"Pakistan"},{"iso":"PW","dial":"680","name":"Palau"},{"iso":"PA","dial":"507","name":"Panama"},{"iso":"PG","dial":"675","name":"Papua New Guinea"},{"iso":"PY","dial":"595","name":"Paraguay"},{"iso":"PE","dial":"51","name":"Peru"},{"iso":"PH","dial":"63","name":"Philippines"},{"iso":"PN","dial":"870","name":"Pitcairn"},{"iso":"PL","dial":"48","name":"Poland"},{"iso":"PT","dial":"351","name":"Portugal"},{"iso":"PR","dial":"1","name":"Puerto Rico"},{"iso":"QA","dial":"974","name":"Qatar"},{"iso":"KR","dial":"82","name":"South Korea"},{"iso":"MD","dial":"373","name":"Moldova"},{"iso":"RE","dial":"262","name":"Réunion"},{"iso":"RO","dial":"40","name":"Romania"},{"iso":"RU","dial":"7","name":"Russia"},{"iso":"RW","dial":"250","name":"Rwanda"},{"iso":"BL","dial":"590","name":"St. Barthélemy"},{"iso":"SH","dial":"290","name":"St. Helena"},{"iso":"MF","dial":"590","name":"St. Martin"},{"iso":"PM","dial":"508","name":"St. Pierre & Miquelon"},{"iso":"WS","dial":"685","name":"Samoa"},{"iso":"SM","dial":"378","name":"San Marino"},{"iso":"ST","dial":"239","name":"São Tomé & Príncipe"},{"iso":"SA","dial":"966","name":"Saudi Arabia"},{"iso":"SN","dial":"221","name":"Senegal"},{"iso":"RS","dial":"381","name":"Serbia"},{"iso":"SC","dial":"248","name":"Seychelles"},{"iso":"SL","dial":"232","name":"Sierra Leone"},{"iso":"SG","dial":"65","name":"Singapore"},{"iso":"SK","dial":"421","name":"Slovakia"},{"iso":"SI","dial":"386","name":"Slovenia"},{"iso":"SB","dial":"677","name":"Solomon Islands"},{"iso":"SO","dial":"252","name":"Somalia"},{"iso":"ZA","dial":"27","name":"South Africa"},{"iso":"GS","dial":"500","name":"South Georgia & South Sandwich Islands"},{"iso":"SS","dial":"211","name":"South Sudan"},{"iso":"ES","dial":"34","name":"Spain"},{"iso":"LK","dial":"94","name":"Sri Lanka"},{"iso":"PS","dial":"970","name":"Palestine"},{"iso":"SD","dial":"249","name":"Sudan"},{"iso":"SR","dial":"597","name":"Suriname"},{"iso":"SJ","dial":"47","name":"Svalbard & Jan Mayen"},{"iso":"SE","dial":"46","name":"Sweden"},{"iso":"CH","dial":"41","name":"Switzerland"},{"iso":"SY","dial":"963","name":"Syria"},{"iso":"TW","dial":"886","name":"Taiwan"},{"iso":"TJ","dial":"992","name":"Tajikistan"},{"iso":"TH","dial":"66","name":"Thailand"},{"iso":"TL","dial":"670","name":"Timor-Leste"},{"iso":"TG","dial":"228","name":"Togo"},{"iso":"TK","dial":"690","name":"Tokelau"},{"iso":"TO","dial":"676","name":"Tonga"},{"iso":"TN","dial":"216","name":"Tunisia"},{"iso":"TR","dial":"90","name":"Türkiye"},{"iso":"TM","dial":"993","name":"Turkmenistan"},{"iso":"TV","dial":"688","name":"Tuvalu"},{"iso":"UG","dial":"256","name":"Uganda"},{"iso":"UA","dial":"380","name":"Ukraine"},{"iso":"AE","dial":"971","name":"United Arab Emirates"},{"iso":"GB","dial":"44","name":"UK"},{"iso":"TZ","dial":"255","name":"Tanzania"},{"iso":"US","dial":"1","name":"US"},{"iso":"UY","dial":"598","name":"Uruguay"},{"iso":"UZ","dial":"998","name":"Uzbekistan"},{"iso":"VU","dial":"678","name":"Vanuatu"},{"iso":"VE","dial":"58","name":"Venezuela"},{"iso":"VN","dial":"84","name":"Vietnam"},{"iso":"WF","dial":"681","name":"Wallis & Futuna"},{"iso":"EH","dial":"212","name":"Western Sahara"},{"iso":"YE","dial":"967","name":"Yemen"},{"iso":"ZM","dial":"260","name":"Zambia"},{"iso":"ZW","dial":"263","name":"Zimbabwe"}];

function uid() {
  return Array.from(crypto.getRandomValues(new Uint8Array(16))).map(function (b) { return b.toString(16).padStart(2, "0"); }).join("");
}
function bytesToB64(bytes) {
  let s = "";
  for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function b64ToBytes(s) {
  const raw = atob(s.replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(raw, function (c) { return c.charCodeAt(0); });
}

function concatBytes() {
  const arrays = Array.from(arguments), out = new Uint8Array(arrays.reduce((n,a)=>n+a.length,0));
  let offset=0; for(const a of arrays){out.set(a,offset);offset+=a.length;} return out;
}
function cborDecode(bytes) {
  let offset=0;
  function length(add){if(add<24)return add;const sizes={24:1,25:2,26:4,27:8},size=sizes[add];if(!size||offset+size>bytes.length)throw new Error("WEBAUTHN_CBOR_INVALID");let n=0;for(let i=0;i<size;i++)n=n*256+bytes[offset++];return n;}
  function item(){if(offset>=bytes.length)throw new Error("WEBAUTHN_CBOR_TRUNCATED");const head=bytes[offset++],major=head>>5,add=head&31;if(add===31)throw new Error("WEBAUTHN_CBOR_INDEFINITE_UNSUPPORTED");const n=length(add);
    if(major===0)return n;if(major===1)return -1-n;
    if(major===2||major===3){if(offset+n>bytes.length)throw new Error("WEBAUTHN_CBOR_TRUNCATED");const part=bytes.slice(offset,offset+n);offset+=n;return major===2?part:new TextDecoder().decode(part);}
    if(major===4){const a=[];for(let i=0;i<n;i++)a.push(item());return a;}
    if(major===5){const m=new Map();for(let i=0;i<n;i++)m.set(item(),item());return m;}
    if(major===7&&add===20)return false;if(major===7&&add===21)return true;if(major===7&&add===22)return null;
    throw new Error("WEBAUTHN_CBOR_TYPE_UNSUPPORTED");
  }
  const result=item();if(offset!==bytes.length)throw new Error("WEBAUTHN_CBOR_TRAILING_DATA");return result;
}
function derEcdsaToRaw(b){if(b.length===64)return b;if(b.length<8||b[0]!==48)throw new Error("WEBAUTHN_SIGNATURE_INVALID");let p=2;if(b[p++]!==2)throw new Error("WEBAUTHN_SIGNATURE_INVALID");const rl=b[p++],r=b.slice(p,p+rl);p+=rl;if(b[p++]!==2)throw new Error("WEBAUTHN_SIGNATURE_INVALID");const sl=b[p++],v=b.slice(p,p+sl);function pad(x){while(x.length>32&&x[0]===0)x=x.slice(1);if(x.length>32)throw new Error("WEBAUTHN_SIGNATURE_INVALID");const o=new Uint8Array(32);o.set(x,32-x.length);return o;}return concatBytes(pad(r),pad(v));}
function parseClientData(encoded,type,challenge,origin){const raw=b64ToBytes(encoded),data=JSON.parse(new TextDecoder().decode(raw));if(data.type!==type||data.challenge!==challenge||data.origin!==origin||data.crossOrigin===true)throw new Error("WEBAUTHN_CLIENT_DATA_INVALID");return crypto.subtle.digest("SHA-256",raw);}
function webauthnRpId(request,env){const host=new URL(request.url).hostname,configured=String(env.PASSKEY_RP_ID||host).toLowerCase();if(host!==configured&&!host.endsWith("."+configured))throw new Error("WEBAUTHN_RP_ID_INVALID");return configured;}
async function consumeWebauthnChallenge(env,challenge,purpose){const row=await first(env,"SELECT * FROM webauthn_challenges WHERE challenge=? AND purpose=? AND expires_at>?",[challenge,purpose,new Date().toISOString()]);if(row)await run(env,"DELETE FROM webauthn_challenges WHERE id=?",[row.id]);return row;}
async function createWebauthnChallenge(env,userId,purpose){await run(env,"DELETE FROM webauthn_challenges WHERE expires_at<=?",[new Date().toISOString()]);const challenge=bytesToB64(crypto.getRandomValues(new Uint8Array(32))),now=new Date().toISOString();await run(env,"INSERT INTO webauthn_challenges (id,challenge,user_id,purpose,expires_at,created_at) VALUES (?,?,?,?,?,?)",[uid(),challenge,userId||null,purpose,new Date(Date.now()+300000).toISOString(),now]);return challenge;}
async function validateWebauthnClient(request,encoded,type,challenge){return await parseClientData(encoded,type,challenge,new URL(request.url).origin);}

async function sha256(value) {
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(value));
  return Array.from(new Uint8Array(digest)).map(function (b) { return b.toString(16).padStart(2, "0"); }).join("");
}
function cookieValue(request, name) {
  const cookie = request.headers.get("Cookie") || "";
  const part = cookie.split(";").map(function (x) { return x.trim(); }).find(function (x) { return x.startsWith(name + "="); });
  return part ? decodeURIComponent(part.slice(name.length + 1)) : "";
}
function cookie(name, value, age) {
  return name + "=" + encodeURIComponent(value) + "; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=" + age;
}
function clearCookie(name) {
  return name + "=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0";
}
function json(data, status, extraHeaders) {
  const headers = new Headers(extraHeaders || {});
  headers.set("Content-Type", "application/json; charset=utf-8");
  headers.set("Cache-Control", "no-store");
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("X-Frame-Options", "DENY");
  return new Response(JSON.stringify(data), { status: status || 200, headers: headers });
}
function fail(message, status) {
  return json({ ok: false, message: message || "ไม่สามารถทำรายการได้" }, status || 400);
}
async function bodyJson(request) {
  const size = Number(request.headers.get("Content-Length") || 0);
  if (size > 1024 * 1024) throw new Error("payload");
  return await request.json();
}
async function run(env, sql, params) {
  let statement = env.DB.prepare(sql);
  if (params && params.length) statement = statement.bind.apply(statement, params);
  return await statement.run();
}
async function first(env, sql, params) {
  let statement = env.DB.prepare(sql);
  if (params && params.length) statement = statement.bind.apply(statement, params);
  return await statement.first();
}
async function all(env, sql, params) {
  let statement = env.DB.prepare(sql);
  if (params && params.length) statement = statement.bind.apply(statement, params);
  const result = await statement.all();
  return result.results || [];
}
function ipAddress(request) {
  return request.headers.get("CF-Connecting-IP") || "unknown";
}
async function audit(env, actorType, actorId, action, targetType, targetId, metadata, request) {
  await run(env,
    "INSERT INTO audit_logs (id,actor_type,actor_id,action,target_type,target_id,metadata_json,ip_hash,created_at) VALUES (?,?,?,?,?,?,?,?,?)",
    [uid(), actorType, actorId || null, action, targetType || null, targetId || null, JSON.stringify(metadata || {}), await sha256(ipAddress(request)), new Date().toISOString()]);
}
async function checkRate(env, key) {
  const now = Date.now();
  const cutoff = new Date(now - 15 * 60 * 1000).toISOString();
  const row = await first(env, "SELECT COUNT(*) AS n FROM login_attempts WHERE attempt_key=? AND attempted_at>?", [key, cutoff]);
  return Number(row && row.n || 0) >= 8;
}
async function recordAttempt(env, key, success) {
  await run(env, "INSERT INTO login_attempts (attempt_key,attempted_at,success) VALUES (?,?,?)",
    [key, new Date().toISOString(), success ? 1 : 0]);
}
// Cloudflare Workers production WebCrypto caps PBKDF2 at 100,000 iterations.
const PASSWORD_HASH_ITERATIONS = 100000;
async function passwordHash(password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const material = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: salt, iterations: PASSWORD_HASH_ITERATIONS, hash: "SHA-256" }, material, 256);
  return "pbkdf2$" + PASSWORD_HASH_ITERATIONS + "$" + bytesToB64(salt) + "$" + bytesToB64(new Uint8Array(bits));
}
async function verifyPassword(password, stored) {
  try {
    const parts = String(stored || "").split("$");
    if (parts.length !== 4 || parts[0] !== "pbkdf2") return false;
    const iterations = Number(parts[1]);
    // Reject unsupported legacy hashes rather than throwing in the hosted Workers runtime.
    if (!Number.isInteger(iterations) || iterations < 10000 || iterations > PASSWORD_HASH_ITERATIONS) return false;
    if (!/^[A-Za-z0-9_-]{22}$/.test(parts[2]) || !/^[A-Za-z0-9_-]{43}$/.test(parts[3])) return false;
    const material = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: b64ToBytes(parts[2]), iterations: iterations, hash: "SHA-256" }, material, 256);
    const actual = bytesToB64(new Uint8Array(bits));
    return constantTimeEqual(actual, parts[3]);
  } catch (_) { return false; }
}
async function verifyAdminCredential(input, verifier, legacySecret) {
  const candidate = String(input || "");
  if (verifier) {
    const stored = String(verifier);
    if (stored.startsWith("pbkdf2$")) return await verifyPassword(candidate, stored);
    return constantTimeEqual(candidate, stored);
  }
  if (legacySecret) return constantTimeEqual(candidate, String(legacySecret));
  return false;
}
function constantTimeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let x = 0;
  for (let i = 0; i < a.length; i++) x |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return x === 0;
}
async function makeSession(env, accountType, userId, state, remember, request) {
  const token = bytesToB64(crypto.getRandomValues(new Uint8Array(32)));
  const now = new Date();
  const seconds = state === "mfa_pending" ? 600 : (remember ? 30 * 86400 : 12 * 3600);
  const expires = new Date(now.getTime() + seconds * 1000).toISOString();
  await run(env,
    "INSERT INTO sessions (id,token_hash,user_id,account_type,state,remember_me,ip_hash,user_agent_hash,expires_at,created_at,last_seen_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)",
    [uid(), await sha256(token), userId || null, accountType, state, remember ? 1 : 0,
      await sha256(ipAddress(request)), await sha256(request.headers.get("User-Agent") || ""), expires, now.toISOString(), now.toISOString()]);
  return { token: token, age: seconds };
}
async function loadSession(request, env) {
  const token = cookieValue(request, SESSION_COOKIE);
  if (!token) return null;
  const row = await first(env, "SELECT * FROM sessions WHERE token_hash=? AND expires_at>?", [await sha256(token), new Date().toISOString()]);
  if (!row || row.state === "revoked") return null;
  await run(env, "UPDATE sessions SET last_seen_at=? WHERE id=?", [new Date().toISOString(), row.id]);
  return row;
}
async function requireAdmin(request, env) {
  const session = await loadSession(request, env);
  return session && session.account_type === "admin" && session.state === "active" ? session : null;
}
async function requireUser(request, env) {
  const session = await loadSession(request, env);
  return session && session.account_type === "user" && session.state === "active" && session.user_id ? session : null;
}
async function getTrusted(request, env, userId) {
  const token = cookieValue(request, TRUST_COOKIE);
  if (!token) return false;
  const row = await first(env, "SELECT id FROM trusted_devices WHERE user_id=? AND token_hash=? AND expires_at>?", [userId, await sha256(token), new Date().toISOString()]);
  if (!row) return false;
  await run(env, "UPDATE trusted_devices SET last_used_at=? WHERE id=?", [new Date().toISOString(), row.id]);
  return true;
}
async function createMfaRecoveryCodes(env, userId) {
  const now = new Date().toISOString();
  const codes = [];
  const statements = [];
  await run(env, "DELETE FROM mfa_recovery_codes WHERE user_id=?", [userId]);
  for (let i = 0; i < 10; i++) {
    const code = base32Encode(crypto.getRandomValues(new Uint8Array(10)));
    codes.push(code);
    statements.push(
      env.DB.prepare("INSERT INTO mfa_recovery_codes (id,user_id,code_hash,created_at,used_at) VALUES (?,?,?,?,NULL)")
        .bind(uid(), userId, await sha256(code), now)
    );
  }
  await env.DB.batch(statements);
  return codes;
}
function base32Encode(buffer) {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  let bits = 0, value = 0, output = "";
  for (let i = 0; i < buffer.length; i++) {
    value = (value << 8) | buffer[i]; bits += 8;
    while (bits >= 5) { output += alphabet[(value >>> (bits - 5)) & 31]; bits -= 5; }
  }
  if (bits > 0) output += alphabet[(value << (5 - bits)) & 31];
  return output;
}
function base32Decode(input) {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  let bits = 0, value = 0; const out = [];
  const text = input.toUpperCase().replace(/=+$/g, "");
  for (let i = 0; i < text.length; i++) {
    const n = alphabet.indexOf(text[i]);
    if (n < 0) continue;
    value = (value << 5) | n; bits += 5;
    if (bits >= 8) { out.push((value >>> (bits - 8)) & 255); bits -= 8; }
  }
  return new Uint8Array(out);
}
async function totp(secret, timestamp) {
  const key = await crypto.subtle.importKey("raw", base32Decode(secret), { name: "HMAC", hash: "SHA-1" }, false, ["sign"]);
  const counter = Math.floor((timestamp || Date.now()) / 30000);
  const msg = new Uint8Array(8);
  let n = counter;
  for (let i = 7; i >= 0; i--) { msg[i] = n & 255; n = Math.floor(n / 256); }
  const mac = new Uint8Array(await crypto.subtle.sign("HMAC", key, msg));
  const offset = mac[mac.length - 1] & 15;
  const binary = ((mac[offset] & 127) << 24) | ((mac[offset + 1] & 255) << 16) | ((mac[offset + 2] & 255) << 8) | (mac[offset + 3] & 255);
  return String(binary % 1000000).padStart(6, "0");
}
async function verifyTotp(secret, code) {
  if (!/^\d{6}$/.test(String(code || ""))) return false;
  const now = Date.now();
  for (let drift = -1; drift <= 1; drift++) {
    if (constantTimeEqual(await totp(secret, now + drift * 30000), String(code))) return true;
  }
  return false;
}
async function encryptSecret(env, secret) {
  if (!env.MFA_ENCRYPTION_KEY) throw new Error("mfa_key");
  const raw = await crypto.subtle.digest("SHA-256", encoder.encode(env.MFA_ENCRYPTION_KEY));
  const key = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["encrypt"]);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const encrypted = await crypto.subtle.encrypt({ name: "AES-GCM", iv: iv }, key, encoder.encode(secret));
  const combined = new Uint8Array(iv.length + encrypted.byteLength);
  combined.set(iv, 0); combined.set(new Uint8Array(encrypted), iv.length);
  return bytesToB64(combined);
}
async function decryptSecret(env, value) {
  if (!env.MFA_ENCRYPTION_KEY) throw new Error("mfa_key");
  const combined = b64ToBytes(value);
  const iv = combined.slice(0, 12);
  const ciphertext = combined.slice(12);
  const raw = await crypto.subtle.digest("SHA-256", encoder.encode(env.MFA_ENCRYPTION_KEY));
  const key = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["decrypt"]);
  const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: iv }, key, ciphertext);
  return new TextDecoder().decode(plain);
}
async function profileDataKey(env, usage, keyVersion) {
  const version = keyVersion || (env.PROFILE_ENCRYPTION_KEY ? "profile-secret-v1" : "mfa-derived-v1");
  const secret = version === "profile-secret-v1" ? env.PROFILE_ENCRYPTION_KEY : env.MFA_ENCRYPTION_KEY;
  if (!secret) throw new Error("profile_encryption_key_unavailable");
  const material = await crypto.subtle.digest("SHA-256", encoder.encode("IDCHOICE_PROFILE_DATA_V1:" + secret));
  const key = await crypto.subtle.importKey("raw", material, "AES-GCM", false, [usage]);
  return { key: key, version: version };
}
async function encryptProfileValue(env, userId, category, field, value) {
  const keyInfo = await profileDataKey(env, "encrypt");
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const aad = encoder.encode("idchoice.profile.v1|" + userId + "|" + category + "|" + field);
  const clear = encoder.encode(JSON.stringify(value));
  const cipher = await crypto.subtle.encrypt({name:"AES-GCM",iv:iv,additionalData:aad},keyInfo.key,clear);
  return JSON.stringify({
    __idchoice: "profile-v1",
    key_version: keyInfo.version,
    iv: bytesToB64(iv),
    ciphertext: bytesToB64(new Uint8Array(cipher))
  });
}
async function decryptProfileValue(env, userId, category, field, envelope) {
  const keyInfo = await profileDataKey(env, "decrypt", envelope.key_version);
  const iv = b64ToBytes(envelope.iv);
  const ciphertext = b64ToBytes(envelope.ciphertext);
  const aad = encoder.encode("idchoice.profile.v1|" + userId + "|" + category + "|" + field);
  const clear = await crypto.subtle.decrypt({name:"AES-GCM",iv:iv,additionalData:aad},keyInfo.key,ciphertext);
  return JSON.parse(new TextDecoder().decode(clear));
}
function safeHtml(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
    return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
  });
}

function emailShell(origin, title, contentHtml) {
  const logo = String(origin || "https://idchoice.mywebapp.website") + "/logo.webp";
  return '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0;background:#f2f7f5;font-family:Arial,sans-serif;color:#18343a"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f2f7f5;padding:28px 12px"><tr><td align="center"><table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background:#fff;border:1px solid #deebe5;border-radius:16px;overflow:hidden"><tr><td style="background:#fff;padding:18px 26px;border-bottom:1px solid #e2ece7"><img src="' + safeHtml(logo) + '" width="190" alt="IDCHOICE" style="display:block;width:190px;max-width:70%;height:auto"></td></tr><tr><td style="padding:28px 26px"><h1 style="font-size:22px;line-height:1.35;margin:0 0 20px;color:#173b3e">' + safeHtml(title) + '</h1>' + contentHtml + '<p style="margin:28px 0 0;color:#718588;font-size:12px;line-height:1.6">อีเมลฉบับนี้ส่งโดยระบบ IDCHOICE โดยอัตโนมัติ กรุณาอย่าตอบกลับอีเมลนี้</p></td></tr></table><p style="font-size:11px;color:#94a7a2;margin:14px 0">IDCHOICE · Your Identity. Your Choice.</p></td></tr></table></body></html>';
}
let gmailAccessTokenCache = "";
let gmailAccessTokenExpiresAt = 0;
async function gmailAccessToken(env) {
  if (!env.GMAIL_CLIENT_ID || !env.GMAIL_CLIENT_SECRET || !env.GMAIL_REFRESH_TOKEN) throw new Error("GMAIL_OAUTH_NOT_CONFIGURED");
  if (gmailAccessTokenCache && Date.now() < gmailAccessTokenExpiresAt - 60000) return gmailAccessTokenCache;
  const form = new URLSearchParams({client_id:env.GMAIL_CLIENT_ID,client_secret:env.GMAIL_CLIENT_SECRET,refresh_token:env.GMAIL_REFRESH_TOKEN,grant_type:"refresh_token"});
  const response = await fetch("https://oauth2.googleapis.com/token",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:form.toString()});
  const payload = await response.json().catch(() => ({}));
  if (!response.ok || !payload.access_token) {
    console.error("IDCHOICE_GMAIL_OAUTH_ERROR",Number(response.status),String(payload.error||"unknown"));
    throw new Error("GMAIL_OAUTH_FAILED");
  }
  gmailAccessTokenCache = payload.access_token;
  gmailAccessTokenExpiresAt = Date.now() + Math.max(60,Number(payload.expires_in||3600))*1000;
  return gmailAccessTokenCache;
}
function utf8Base64(value) {
  const bytes = new TextEncoder().encode(String(value));
  let binary = "";
  for (let i=0;i<bytes.length;i+=0x8000) binary += String.fromCharCode(...bytes.subarray(i,i+0x8000));
  return btoa(binary);
}
function base64Url(value) { return utf8Base64(value).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,""); }
async function sendTransactionalEmail(env,to,subject,html,text) {
  if (!env.GMAIL_SENDER_EMAIL) throw new Error("GMAIL_SENDER_NOT_CONFIGURED");
  const recipient=String(to||"").trim(), sender=String(env.GMAIL_SENDER_EMAIL).trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient) || /[\r\n]/.test(recipient+sender)) throw new Error("GMAIL_INVALID_ADDRESS");
  const boundary="idchoice_"+crypto.randomUUID().replace(/-/g,"");
  const encodedSubject="=?UTF-8?B?"+utf8Base64(subject)+"?=";
  const message=[
    "From: IDCHOICE <"+sender+">","To: "+recipient,"Subject: "+encodedSubject,
    "MIME-Version: 1.0",'Content-Type: multipart/alternative; boundary="'+boundary+'"',"",
    "--"+boundary,"Content-Type: text/plain; charset=UTF-8","Content-Transfer-Encoding: base64","",utf8Base64(text||""),
    "--"+boundary,"Content-Type: text/html; charset=UTF-8","Content-Transfer-Encoding: base64","",utf8Base64(html||""),
    "--"+boundary+"--",""
  ].join("\r\n");
  const accessToken=await gmailAccessToken(env);
  const response=await fetch("https://gmail.googleapis.com/gmail/v1/users/me/messages/send",{
    method:"POST",headers:{"Authorization":"Bearer "+accessToken,"Content-Type":"application/json"},
    body:JSON.stringify({raw:base64Url(message)})
  });
  const payload=await response.json().catch(()=>({}));
  if(!response.ok||!payload.id){
    console.error("IDCHOICE_GMAIL_SEND_ERROR",Number(response.status),String(payload.error&&payload.error.status||"unknown"));
    if(response.status===401){gmailAccessTokenCache="";gmailAccessTokenExpiresAt=0;}
    throw new Error(response.status===429?"GMAIL_RATE_LIMIT":"GMAIL_SEND_FAILED");
  }
  return {id:payload.id,threadId:payload.threadId||null};
}
function emailSendFailureMessage(error) {
  const code=String(error && (error.code || error.message) || "");
  if(code==="GMAIL_OAUTH_NOT_CONFIGURED"||code==="GMAIL_SENDER_NOT_CONFIGURED") return "ระบบส่งอีเมล Gmail ยังตั้งค่าไม่ครบ กรุณาติดต่อผู้ดูแลระบบ";
  if(code==="GMAIL_OAUTH_FAILED") return "ไม่สามารถยืนยันตัวตนกับ Gmail ได้ กรุณาตรวจสอบ Google OAuth และสิทธิ์ gmail.send";
  if(code==="GMAIL_RATE_LIMIT") return "Gmail จำกัดการส่งอีเมลชั่วคราว กรุณารอสักครู่แล้วลองใหม่";
  if(code==="GMAIL_SEND_FAILED") return "Gmail ไม่สามารถส่งอีเมลได้ กรุณาตรวจสอบสิทธิ์และสถานะบัญชีผู้ส่ง";
  if(code==="GMAIL_INVALID_ADDRESS") return "กรุณาตรวจสอบอีเมลผู้ส่งและอีเมลผู้รับ";
  return "ไม่สามารถส่งอีเมลได้ในขณะนี้ กรุณาลองอีกครั้งภายหลัง";
}

function oidcIssuer(env) { return String(env.OIDC_ISSUER || "https://idchoice.mywebapp.website").replace(/\/+$/,""); }
function oidcHtml(value) { return String(value==null?"":value).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); }
async function oidcSigningKeyset(env) {
  const row=await first(env,"SELECT value_json FROM system_settings WHERE key='oidc_signing_keyset'");
  if(!row)throw new Error("OIDC_SIGNING_KEY_NOT_CONFIGURED");
  const stored=JSON.parse(row.value_json||"{}");
  if(!stored.kid||!stored.public_jwk||!stored.private_jwk_enc)throw new Error("OIDC_SIGNING_KEYSET_INVALID");
  const privateJwk=JSON.parse(await decryptSecret(env,stored.private_jwk_enc));
  return {kid:String(stored.kid),publicJwk:stored.public_jwk,privateJwk:privateJwk};
}
async function oidcPublicJwk(env) {
  const keys=await oidcSigningKeyset(env),jwk=keys.publicJwk;
  return {kty:"RSA",n:jwk.n,e:jwk.e,use:"sig",alg:"RS256",kid:keys.kid};
}
async function oidcSignJwt(env,claims) {
  const keys=await oidcSigningKeyset(env);
  const key=await crypto.subtle.importKey("jwk",keys.privateJwk,{name:"RSASSA-PKCS1-v1_5",hash:"SHA-256"},false,["sign"]);
  const enc=function(v){return bytesToB64(encoder.encode(JSON.stringify(v)));};
  const input=enc({alg:"RS256",typ:"JWT",kid:keys.kid})+"."+enc(claims);
  const signature=await crypto.subtle.sign("RSASSA-PKCS1-v1_5",key,encoder.encode(input));
  return input+"."+bytesToB64(new Uint8Array(signature));
}
function oidcNormalizeRedirect(uri) {
  try { const u=new URL(uri);if((u.protocol!=="https:"&&!(u.protocol==="http:"&&u.hostname==="localhost"))||u.username||u.password||u.hash)return null;return u.toString(); } catch(_){return null;}
}
async function oidcIssueCode(env,authRequest) {
  const code=bytesToB64(crypto.getRandomValues(new Uint8Array(32))),now=new Date().toISOString();
  await run(env,"INSERT INTO oidc_authorization_codes (id,code_hash,client_app_id,user_id,redirect_uri,scope_json,nonce_value,code_challenge,expires_at,created_at) VALUES (?,?,?,?,?,?,?,?,?,?)",
    [uid(),await sha256(code),authRequest.client_app_id,authRequest.user_id,authRequest.redirect_uri,authRequest.scope_json,authRequest.nonce_value,authRequest.code_challenge,new Date(Date.now()+60000).toISOString(),now]);
  return code;
}
async function oidcGetUserClaims(env,userId,scopes) {
  const user=await first(env,"SELECT id,email,username,email_verified FROM users WHERE id=? AND status='active'",[userId]);
  if(!user)return null;
  const profileRaw=await first(env,"SELECT first_name,last_name,locale FROM user_profiles WHERE user_id=?",[userId]);
  const profile=await readProfileRecord(env,userId,profileRaw);
  const claims={sub:user.id};
  if(scopes.includes("email")){claims.email=user.email;claims.email_verified=Number(user.email_verified)===1;}
  if(scopes.includes("profile")){
    const given=profile&&profile.first_name||"",family=profile&&profile.last_name||"";
    claims.preferred_username=user.username;
    if(given||family)claims.name=[given,family].filter(Boolean).join(" ");
    if(given)claims.given_name=given;if(family)claims.family_name=family;
    if(profile&&profile.locale)claims.locale=profile.locale;
  }
  return claims;
}
async function oidcClientById(env,clientId) {
  return await first(env,"SELECT p.id,p.name,p.client_id,p.client_secret_hash,p.redirect_uris_json,p.status,a.status AS application_status FROM partner_apps p JOIN partner_applications a ON a.id=p.application_id WHERE p.client_id=?",[clientId]);
}
function oidcClientActive(app) { return !!app&&app.status==="approved"&&["approved","api_enabled"].includes(app.application_status)&&!!app.client_secret_hash; }
async function oidcAuthenticateClient(request,body,env) {
  let id=String(body.client_id||""),secret=String(body.client_secret||"");
  const header=request.headers.get("Authorization")||"";
  if(header.startsWith("Basic ")){
    try{const decoded=atob(header.slice(6)),colon=decoded.indexOf(":");if(colon>0){id=decoded.slice(0,colon);secret=decoded.slice(colon+1);}}catch(_){return null;}
  }
  if(!id||!secret)return null;
  const app=await oidcClientById(env,id);
  if(!oidcClientActive(app)||!await verifyPassword(secret,app.client_secret_hash))return null;
  return app;
}
async function oidcReadRequestBody(request) {
  const type=request.headers.get("Content-Type")||"";
  if(type.includes("application/x-www-form-urlencoded")||type.includes("multipart/form-data")){
    const form=await request.formData(),out={};for(const [key,value] of form.entries())if(typeof value==="string")out[key]=value;return out;
  }
  return await bodyJson(request);
}

function headersForHtml() {
  return {
    "Content-Type": "text/html; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
    "Content-Security-Policy": "default-src 'self'; img-src 'self' data: https://i.ibb.co; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; script-src 'self' 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'"
  };
}
const LOGO_DATA_URI = "data:image/webp;base64,UklGRooXAABXRUJQVlA4IH4XAAAQzQCdASoaBEQBPwGAu1UrLy0opDSZceAgCWVu9TTkzDRRxVWoOPBiWw8/B58DqmbM/H+pN7x5nvOgso7ISfOv+27fPNOzIiZfKu2x2V8AL2L/kN6zAJ3o86r79o2MzniHqFjEGC6VDqZSeQEqHUyk8gJUOplJ5ASodTKTyAlQ6mUnkBKGR9Vi9Bv8ikPXnYkvJZCTuplJ5ASodTKTyAlQ6mUnkBKh1MpPICVDqZSeQEojkrn42YLSOBq4PIYOyk8gJUOplJ5ASodTKTyAlQ6mUnkBKh1MpPICUSVvbg36wvRvyjx0qHUyk8gJUOplJ5ASodTKTyAlQ6mUnkBKh1MpMhX+zHLKLTctw6oRfunOvIZ7tRwpqHsGtkYTHx1DqZSeQEqHUyk8gJUOplJ5ASodTKTyAlQ3E1FxqzZcz2KIFF+TVRw9XAXCbtFpf/5NpZ+15A+0WSN9rcIzY9P6mUnkBKh1MpPICVDqZSeQEqHUyk8gJUOplGzHnkparH8IQXNIC1Jxyy4t9IQTQlmyJOzMpFN6ksM+2C6mUnkBKh1MpPICVDqZHqUc30XwXUyk8f9D6PyHSI2fHBog/W/syZ8EqWr9OaAOFZLae+oxE2kZ8Cb+ftuyU1+8r3khfVfo+dTtExfkLglL0atgoYVRXWhQ4XlcRKq5wud7RS6SDac5jttJBlS//qiNZSFU1g0N/sART/7EpBEGfmfpT8rwkpnYQmKeEwYi3/6AwnStf4vvardmJ3fI8ladwYgOtJETZPZSLroUUM/LdbL3xJTKhHAncyPRLrMrFi/buYyxTEmqpUHg3cNeXLhGWdUzZsRFiUSJ4PrdZ1E/T11E6fHVLvP44IRMLnYbi1sS12/9ndzbRt8k2JhwRu5eFjQtXhmxbSc1hWSDlEqlZgOosRdDI5R3+PP0Xlpy22UI3hW3Cr8nKPmPHERlAA5IaFvDPxel+zWT0ZsSiu/pDDbtPVh7AhTCdKWDlAIb00xzTwgWtUve/ok89dhkJ7eysNTRLWYS1ljSd95XdBCu39r0GlQxj/31Fc7r6PQnSLqccdENykGQf649DuYwOlCZ9EuVl/ZRseu4UFTbAy6K1rr9TtqJdQ3CxFWagfKBBIvfFi3Mp1tJ53GaYRU9MJNVIuaGNu+ZXnv2k6N/atF0OXGDRQ8ZBCHkqay4uE3v22gZjK+b3hodLbYyb6r8771TjRlcb807fcCQKfx95JM53y+davlhoFxT/6/GZg1MPqlUGXTpC0i97Ea/izIFnlY6YuRMHhd7zdVPd8e6Fl1ktqNHoVNLBL7TrJgcJZe+yCmseKUM8zUTmKhIv3JgFQ7ZyGue22brlTZF7ydMikt02Acy/+8AimiLg4ZrQJVbCV/fCI+29G/KoDIpksGesyaivnMcPPd4Uf5JJ10YQ5vMiIxVV1qaqG+IxOWgmUid07l8nYyltwA4l2pehszvdUQkAYgisW//65gYrrtu+ixgP1dUWexElEtYC9gSmT/fA3KYuIXbEmQioaP4FsTYbKhJnbWz9yYR7DufCAxA9T9/wgltZrjbAXJxsEXVu8wOBq1YiZZ3zjsmQU2TGanRXf19pdy/PpP2zzmb99TkO1QotrC9J6m1porljtrrDdZQRegP1asZCbRWHxXVhPI4aNhiqMuqrc+Xj3b5S8G+zw71CU1ZetTbpTESt0+94A3UYQYPoVL1eEJZWJBBocq8GyGAB+ojfxJ7mXElugcqeFzBekK8jntaHkSmt3xRy9Avt4oU1dSGBtTc+LheRHqAI3RchLv00BRuTKrV3boqJeq3P1JxehyFh7XSesI6N3hcPBTLz1vpLq0zqIsTPaiMPCg4Bd2oS9BkORBpyVzeKOqeFNosAJpM7wzNfX0PJOI79jfRfBf+lTW8VJ5G+fBUQ9U05+y5jeFlhRG71MzavoEEvzSSswfG1/Hneur+no4/LqZT5qhlzG+i+S04ENsb6L4LqZTWhdsb6L3UOJXACHIaQR31bDwYgAGPD6Agv/5S/NJ1iAXSodTKTyAlR9eQEqHUyk8jfLmN9F8F04F9ifZjToxFbVPXlrxQ//xeDn5jfRfBdTKTyAlQ6mUnkBKh1MpPICVDqZSeQEqHVUlTwXUyk8gJUOplJ5ASodTKTyAlQ6mUnkBKh1MpPICVH15ASodTKTyAlQ6mUnkBKh1MpPICVDqZSeQEqHUyAAD+7zsAAAAAAAAj+M52xG2ruIpxESMNUKrlD0Ow1d/vj6hkLjFjNZjTsqRkt024OUUHnaQgumawJKWnLJ7mJQIhvSvcINS09P7+CTSXnsAAAAAALvFRNsd6TP7OQAo2mKg+/WsA/VeG9HoP2wF6AGxETw7llTW4z+dcSZEx0Qw4eqBRq14UPR3yhYNAAAAAAAY0A6+3Kv76xXIDMzurLASipdyhqWtTT3uph/y+mFrqQonzIqzpWiDBrXtAAAAAAA2lPit/+8vsDa64Pehy5O5Z8YdaeBegLfQtY6rkQmj6qj3b0yhYTbL/rDq05lqN94agmQfc/olKIZ/UvCJIshwjKYwNEfchqIQ/l7/2qSj5hnQH1IuCtBApB4G3/oeVF73Vhfm+iscWmbEPbY4gP6oCLqUCPBY0zSZuBB7iAAAAAABu6UxLY2dbWQ/p76fA7fxVC6UTBMmRF3jJQ1jqO8ybumUtDE16m32IwZopupUjx3S9vkVKkqYWt2Ga6L0yKSNaI3WNI08pNGLKTXio+HddKH9vJub3PaPZ9XL+rcTQ0schEP201xBLCNqNSNmtOZRb3qNmdYrgxHxdHezQCAUJseVDumm42k3uLF+pwM0xA9UJ1vpyicfyHRL/pCjEWqlBMcz8QrSz19dEswyxayBm67SkeDz8sGkQ55n1/dDAAAAAAAA/YM9JxYl/x8Y9umoxyHnA6iJKf/7Or5OQe8PTbbDYukKZDTnYQ1OyCOIVXstYab8l/QAQzt4hz1DJyliZZWhkSXj+F/JCyuSPk4hYFUfNMhFJAcPL+9AwfRZ0liDzpPlFXLgqXzrrLcrqvFkAZ/9R7BAAADK+GAAsJvc8UeKpQ/ltT8SjM77E3kOi8EDZ7TArfA+eGFZUxopZmBYKjcrFE+J1A3hpvq/Dmdq8rQF5+yILfkniUB+ghn0vtVLuXR87t0q9vy5BpBfX/L7EOr5Pv/E66fwmGbVkYNOu27b9JkBLg2YbAX1VH/6LbCBCQmA8XemaKw0/WQeALTY4QqVhginmmd9vv7JRvcHAtfupYycpTHToJ9xoL79+d7jN9UW+Ubo0jKTgYjc43dEHSFdZxORRphUvIONhRIaQ8z8viiUvZ8HUK/QNXJJZuxiOgyNprRZYAHFPovaRJwCTD8xDZuZ08RZGMSqqe+mwQkHQ0M5rSGfTyHt6/iVcYquPwYVX3R2w+Q76zCetbLc4s0NKEHRJlcfZA6CsWsQXdCYDo/HvlfGynZtT1VDittINPjDACRUs+2YRfYq2vIdvkO7lOtUTGb48tCMGf0Gyjd3WG4p2l9+R8cOJeaJ2I+qCJGgXkYSsxzeoKyuIC8sjFqy0ci1OLDxLuYq7UdP+d1304S27gSZ4X+8xSWYerJS0e+eK5jmNRBlB8zrZuq5Se4suiiVX1Poy63fnaucmp/3I8pO/imFOG1N6d/5Efx5NdlNjyhI5eVK/nxjFO+CQU38FMI8qfx1JcQb8wjs/wK6UdYsD/fTmYsL2BQompVsXiABn7YjUgHpyk7YmmGMlILuFpw0/GNAZdtgMO3FESOleEhWb9XOY6OxNRDC/jyGixiSyeYVK3ddrdhlqbNKpa3EbW3X4KQFmaCvBUNm1GrVPpi2vtuS2vYYWPWBQzy8JnKkvWic8hd2a9krlIQDqdnclC7JyImdo8/HfNRRUogj1KQaouF+Svh0XyNqat2PXzeeYVOyZeMpaEcnzS6pADrRqHbTleDKoqcJjFFSrwsO1UmDixFSRqiYkVTJDXiBDNFDi7euCgvhoXpe4WQ4YPPNHHniThKZtGe8ZFw+DdsZF7KtwlNQHiGHO526ss1MrjY+urMkBM0Vq1rdpDOGmAcVOY1BtfzLzf1qI528JeW4CkO6aYcYwLVqWJ0Ge/5r5zYXu/mJcV8nWlYq1M4+es/o0ZBSK4YdHzUMVFCXV0V2pXUNuQm0Xmzynqpnq3wOyKlqTkxL+Aj2mwcvFrMBWC9n894cRxQYicHL+YfDOK8pg33nPTXD1ZPrR6AQnygiDFDvciOBjFQ5VdIMyyqsG4xMFsvjYEAxMbWUXeOhwIQ4tvmjwi97R7ixflpI7PL/O0nB8gaac+2KrrybzLnMO0UyBbuye5n1dF707QO5FTgYquZTGzpX4XEkF4Nbibqx996b8GrZDxx/4v1CVsj7GUwHm2nQmd62uTmPC5L7Eu+fKekWCXlnoiuHDWUshNZUyT1zy4jQaygkroeNgvJibwPkOIVjImCZFvy59+0C1aeRUx0OazubqcfuSCTFccwrkVTRVV+Xldw1ZjExkocqdwJ8M//UJOfH9mQBadkaibPHAbiBrmi+9/VRBPlgfkl6pWI83Jw4wTzTPIOe3VVmXkttsBgNn95lU9mJEX1voObxMrirJIYwT5BLSKfY6FLqpe1desN4utktaMrYh9vLF64VO/KLIDYDgSrlIz5COsJ2hhJcWP5GGCcW83d85NLN03QAwggiIksHGTH1VNTNcd87AY0rzleFXYsv5E2kB84qrCjx0vI5NYxUJwvnw7DGHXoTUUbnWlHHJ6O3f621c9jTbzkCnUGWv1EN81VQv9X0+higtIgR1qCtQapUQUE+SxJ9CxFmKpDTXq9J/cgA+Dpb6u5QWTjjZq0uUvsAJ/kq50WyYC9yB5Qltx9izDKFXqOrh4kCQifMTGMx819lHLWQ6Z1TkyeY7s5lN1Ln2LGIjuOpvA9MyB9735Q9yeb/20kvGSYTpy0M+b8/lJt7+IMY75xcenTMk2H2R6euacI1HZ+OsreLZrEbXxmnUkuQBJIVHxbG7kvTrwMw+4W6xzgfv0pg4M+IJARrFOPtFhR/k46NWUkfd/42rHneVW90OVELgutBLU3gYBxuJH4y+Dh5pASdsQp/YhwcPQiQ6lmcmI2RqnYKQvSgUNFtNYdMiRXtJLG0hq+apDJPgnhUrp3FAgmhA3mPQchzMebItENjS2r4vIHN4TPq7X2jgOQXnRF0RdEXH1Qpb/yIUxnTG1ZF0CQVwT9rvhWov8woT/SHQl7FVVgHIWFhjd3qexmTHXUGR8+uNOC3leEwg88Fh8UGVbWiAD1sVEq2GTPBfn0dbJxPDycmzKMNQgKVSpd5LVv0BXuh2s+X7CtTbUeIbm5iBklzeegAdPK8xOE3CvA4Jbw87pshC3OIKkvs77pJipatdNxISPWvJMW7zwsJQUioOKj99jExtS0jX8ZPr/8dvNODjXUOctiRnHQQWSqq5oE7ySm3eViEc8+im+HBG3LdRActwsnluj4yJskjAn4HF1SgrrhqFrEfkw5p2tU1tX6H4LpD/cfk/vjZ4siFzjZI83DkIb27qH5HS+LjCVZZ4qS1urbzC/XkAxivHRuy1JZyRkDDNPED6sMg+oGNMSbVJDPN/3SJgelbototnJ9tiXhHJDjmMt7fJJNFbt67pjvJvYpa+XCFqjyqxh9r4rXNBpCGw+LgGcCcI1MPicmINFBoy+NnC0IaNJlBIbzEVhqumAwGLE5XpoPcFq/ocVz5rPy0lS67boIc5ui6Q+wQGT6uVle2xQ7hrJR76QGfzC9PW76/fnskyWHrAtOTeeXI4fkP2ZU5ElfjcwtYx6I5I1BE+Y6WuXpSbR6Pu99FBLS5bhOZE4EQwuEk5+prN/E3Xbn10/fOjHbew+zSUBu5IdOPL3UQeoBXxGGHyHpsO1tsgJhdXl7T+O3mm2kcTm4g+nCulTCK9Il0zFf3ZOzSxSN6Yt6K/b8PfrfA50j6FNoPK5wZOIWZf2RCQBV8QHSkAoVl3PPNt8Lkqjmrno2Zmb1iHkJGyx5/MpR50Cd2b+dkZdrUvO70CynR7UEb+4Of1rrqgT/J2OH2DL9lGrE3XPKCGLw4mJrdZy2HAuamSy4fumLILwsZJRh/T7fj2gR3XbTjwecC1V0JPEbHFWq2qcEZUPVwCJJ9amE9o+9gh9NjRtsXGNzH+cfzGV49d9mGyR+6sY9onlFqF2gP0rcYJMZAcTpG8Lld4KF4xdTLFgPBPQQOV0pQr5TnXA5HR+60LVzsjEgR4q8fURRnMplvkRqEXJdcZspqmScZ6xzNmaU+CM7wcXwsnp2ZMJgKP2hNtrzcSdhsH4vtXOs4zLPs/WGDWwG4O+wp3VahqheKJOF1X1/I2wtdfPTRwR5bo0b8d/Xb/vURNDRCVFUkrMZ5VIw7gP2cEBwniW0jPU+e9W0bfd4yi0cqvOrrNL++H709nxE6sY0Q+r+u1G9WOEH3seUJFU12Bf6lYfUi5o6IBcVBkOQLfDR7nySL2681caWriCDlwLHXqBZhNyY1LMp01MvQa08o2zDPL0gaJk9ZUw+2HGHe60MX+vr++naoRBSB6+FGJmmqrPOoyWHCQ1aOywkror2MPtgGqBzDlLB9HfdE73sgAWCiOdJ5h8kkdK9zx/sBPZo0WluOEswmhcVrO+ryS0dVgg8nm/9sMPopFUbq8RpPMNnV7PF8/3lTQ3pyITf7IrgWW6wp5vz+UnGYqEqJR0o9SG8FrRbBBKcmFElgNMUAURC48IHoUteZ+bBb4P9hMXkKQBDZPv5Ux23BYedTJbn12W79KtOba9z86JL2G/EJYYtlau5eeyNLSYgHI9ZBKRpT/jYIYH+NPz+ky+AivX6DdVm+XXd/BMyCwvnWxR4OyFVeizQjB9ec6KOt1rTaadPUyvybF7LcxUdqQSIAtV8XVCxcBxf8HhZz/PnlYZXF8V69hTQD8raRPyqS46U7zf3JUY3e3BNAwzKeadRD5BlT+QkjdBAFhgJQDXvQoqsevH5Ph4sJyXP6VH641lhijG1HZcjTAPcc2/LyP4cIR2Q8J7Bxfhzg9uQAMSiwrMiIn+AEb35k9hrC4/X3TWViB0iIAXPLgTuNdHid6lY/U0qiOxHC6wptzeTrz3+r9prwGZ+el2OP++5SHJ0BhqhoqjznJCJ1n1QDevjF/u/5T6ekPkBA3ieD+MT6JD9b/ycbZrbOay/wAAJIT4rTWaqH7UaZhD3tziaNmzS8eHlumV4Ut4ADnfytpHTYFZkUMtBKhV3Yvyk3qhJYpmQzfRBdAHIQXUKQw4LYyl19ZT77gGt2ETsGVpsD2ao0fWhub4jp5l4bBhdr8TbGgzMaTkV0WID3q0s+ygfEQTBHLs1mZiJxlMPrGG7TicgNyGUkMf1F9ziXAfOjpvRUW2dKceMnB+qSPADRisBi3nmsJ5FCZ9AuqkdQeF/p96vmZAh2TFJsCGc5hZGy4mRnJIQg/DIqik811yZNgjtDhVWZ0OS/S5AEkxzbG3qB8OaHViz6OhjpsRsXExDjViCx5NA3FJb5ASULfi6NHMhH5eXEBETW9vPxGf9gef/XawHkWknT2ex0O3KU/hdGdQKFiQuwAA48A4ALdgAddxc66owMdqb9sLedfjTri9f40s6FoIVkB5kRt82hDGMmYkOk2f8SwGgwZUC1QhUgd5eSlxCRLZJeej8OjHz5gQkExedtEgHAIzoq6HyWRZINYQ4G65lTQi2P/yx/iUlIoV75sZJVczrsv2qR1ZYaAaihHB3VwDwP24mAJ8IGD0JZ2c2YP6d/soLsgodPYP2HgBgs+WZbkTrLvzRmTYmzu4NNW7Ehcv67dl2WgsROB6XwtXUqnfI+s9iV34ZWxHk5Xf1eFw/633Gcp4c8PSTP+v/3NPxDN4BsaN8RkkW0irXAhuN+GnMhAAAAAAABDioZW+r74/eixVEqj5MIyb/mpSiFR3xa4kuEf+n5tp6sKDrsed+HNk3kG/KeV0HTNOSM96Iy5v76qFfwAAAAAAAADga2oAAAAAAAAAAAAAAAAAA==";
const CSS = ":root{ color-scheme:light; font-family:\"Manrope\",\"IBM Plex Sans Thai\",system-ui,sans-serif; font-synthesis:none; text-rendering:optimizeLegibility; -webkit-font-smoothing:antialiased; --canvas:#f5f7fc; --surface:#fff; --surface-soft:#f8faff; --ink:#17264c; --ink-2:#35415c; --muted:#77839a; --line:#e4e9f2; --brand:#3267e9; --brand-dark:#2451c9; --brand-soft:#edf0ff; --navy:#17264c; --navy-2:#222f56; --lime:#dce7ff; --mint:#d9f8f0; --danger:#c63f59; --success:#16836d; color:var(--ink); background:var(--canvas); } *{box-sizing:border-box} html{scroll-behavior:smooth} body{margin:0;min-height:100vh;background:var(--canvas);color:var(--ink)} button,input,select,textarea{font:inherit} button{cursor:pointer} a{color:inherit} #app{min-height:100vh} .top{ height:72px;background:rgba(255,255,255,.94);border-bottom:1px solid var(--line); display:flex;align-items:center;justify-content:space-between; padding:0 max(24px,calc((100vw - 1400px)/2)); position:sticky;top:0;z-index:20;backdrop-filter:blur(16px) } .brand{display:flex;align-items:center;min-width:185px;text-decoration:none} .brand-logo{display:block;width:164px;height:56px;object-fit:contain;object-position:left center} .top-right{display:flex;align-items:center;gap:15px} .top-right>small{color:#8994a9;font-size:9px;font-weight:800;letter-spacing:.16em} .secure-chip{ display:inline-flex;align-items:center;gap:8px;padding:7px 11px; border:1px solid #dce4ff;background:#f2f5ff;color:#4557d9; font-size:9px;font-weight:850;letter-spacing:.1em;border-radius:7px } .secure-chip i{width:7px;height:7px;background:#1bb995;display:inline-block;border-radius:50%;box-shadow:0 0 0 3px #d9f8f0} .wrap{width:min(1400px,100%);margin:0 auto;padding:28px 32px 36px} .workspace-caption{ display:flex;justify-content:space-between;align-items:center;gap:14px; margin:0 0 19px;color:#8b96ab;font-size:9px;font-weight:850;letter-spacing:.17em } .workspace-caption span:last-child{color:#9ba5b7;font-weight:700} .card{ background:var(--surface);border:1px solid var(--line);border-radius:14px; padding:28px;box-shadow:0 7px 24px rgba(21,34,70,.035) } .narrow{max-width:520px;margin:38px auto} .wide{width:100%} .title{ font-size:30px;line-height:1.25;margin:0 0 9px;font-weight:800; letter-spacing:-.05em;color:var(--ink) } .muted{color:var(--muted);line-height:1.75} .field{margin:18px 0} .field label{display:block;font-size:12px;font-weight:750;margin-bottom:8px;color:#36435e} .field input,.field select,.field textarea{ width:100%;border:1px solid #dce3ef;border-radius:9px;padding:13px 14px; background:#fff;outline:none;color:#1a2540;transition:border-color .15s,box-shadow .15s } .field input::placeholder,.field textarea::placeholder{color:#a5afc0} .field input:focus,.field select:focus,.field textarea:focus{ border-color:var(--brand);box-shadow:0 0 0 3px rgba(50,103,233,.12) } .field input[readonly]{background:#f5f7fc;color:#65718a} .row{display:flex;gap:14px} .row>.field{flex:1;min-width:0} .btn{ border:1px solid var(--brand);border-radius:9px;padding:12px 18px; background:var(--brand);color:#fff;font-weight:800; box-shadow:0 5px 12px rgba(50,103,233,.13); transition:background .14s,border-color .14s,transform .14s,box-shadow .14s } .btn:hover{background:var(--brand-dark);border-color:var(--brand-dark);box-shadow:0 7px 16px rgba(50,103,233,.2)} .btn:active{transform:translateY(1px)} .btn:disabled{opacity:.55;cursor:not-allowed;box-shadow:none} .btn.secondary{background:#fff;color:#3b4a70;border-color:#dce3ef;box-shadow:none} .btn.secondary:hover{background:#f5f7ff;border-color:#bdc9ff;color:#3448d3} .btn.danger{background:var(--danger);border-color:var(--danger);color:#fff} .btn.full{width:100%} .link{border:0;background:transparent;color:var(--brand);font-weight:800;padding:6px 2px} .link:hover{color:var(--brand-dark);text-decoration:underline;text-underline-offset:3px} .check{display:flex;align-items:center;gap:10px;color:#66748d;font-size:12px;margin:15px 0} .check input{width:16px;height:16px;accent-color:var(--brand)} .notice{ padding:14px 16px;border-radius:10px;background:#f5f7ff;border:1px solid #e1e7fb; color:#475879;font-size:12px;line-height:1.75;margin:14px 0 } .notice p{margin:4px 0} .error{background:#fff3f4;border-color:#f4d9df;color:#a52f4d} .success{background:#edfbf6;border-color:#d2f2e7;color:#14745f} .notice-unread{border-left:3px solid var(--brand)} .actions{display:flex;align-items:center;justify-content:space-between;gap:13px;flex-wrap:wrap} .actions h1,.actions h2,.actions h3{margin-top:0} .tabs{ display:flex;align-items:center;gap:5px;max-width:100%;overflow-x:auto; overscroll-behavior-x:contain;scrollbar-width:thin;scrollbar-color:#cbd4e6 transparent; border:1px solid var(--line);border-radius:10px;padding:5px;margin:18px 0;background:#f8faff } .tabs button{ flex:0 0 auto;white-space:nowrap;background:transparent;color:#697792; border:1px solid transparent;border-radius:7px;padding:10px 13px; font-size:11px;font-weight:700;transition:background .14s,color .14s,border-color .14s } .tabs button:hover{background:#fff;color:#293958} .tabs button.active{background:#fff;color:var(--brand);font-weight:850;border-color:#e1e7ff;box-shadow:0 2px 8px rgba(28,44,90,.05)} .stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:13px;margin:20px 0} .stat{ position:relative;overflow:hidden;border:1px solid var(--line);border-radius:13px; padding:18px 19px;background:#fff;box-shadow:0 5px 16px rgba(21,34,70,.025) } .stat:before{content:\"\";position:absolute;left:0;top:0;bottom:0;width:4px;background:var(--brand)} .stat:nth-child(2):before{background:#17b99b} .stat:nth-child(3):before{background:#edb844} .stat:nth-child(4):before{background:#9b83f6} .stat strong{font-size:29px;line-height:1.2;display:block;margin-top:9px;color:#172343;letter-spacing:-.055em} .table-wrap{overflow:auto;border:1px solid var(--line);border-radius:11px;background:#fff} table{width:100%;border-collapse:collapse;min-width:600px} th,td{text-align:left;padding:13px 15px;border-bottom:1px solid #edf0f6;font-size:12px} th{background:#f6f8fd;color:#65718a;font-weight:800;letter-spacing:.025em} td{color:#46536c} tr:last-child td{border-bottom:0} tr:hover td{background:#f9faff} .pill{display:inline-flex;align-items:center;gap:5px;border-radius:6px;padding:5px 8px;background:#eef1ff;color:#4a5ada;font-size:10px;font-weight:800} .brandfoot{text-align:center;color:#a0aabd;font-size:9px;font-weight:750;letter-spacing:.13em;padding:25px 18px 30px} .brandfoot span{color:var(--brand);padding:0 4px} .split{display:grid;grid-template-columns:250px minmax(0,1fr);gap:16px;align-items:start} .side{padding:12px;border:1px solid var(--line);border-radius:12px;background:#fff} .side button{width:100%;text-align:left;margin:4px 0} .panel{ min-height:420px;background:#fff;border:1px solid var(--line);border-radius:14px; padding:28px 30px;box-shadow:0 7px 24px rgba(21,34,70,.035) } .panel h2,.panel h3{color:#17213b;letter-spacing:-.035em} .panel h2{font-size:22px;margin:0 0 12px} .panel h3{font-size:16px;margin:20px 0 10px} .panel .muted{font-size:12px} .empty{padding:32px;text-align:center;color:#8793a8;background:#f8faff;border:1px dashed #dce4f1;border-radius:10px} .mono{font-family:ui-monospace,monospace;word-break:break-all;background:#f5f7fc;border:1px solid #e1e7f0;border-radius:8px;padding:11px;color:#394763} .small{font-size:11px} .hide{display:none!important} .password-wrap{display:flex;gap:7px;align-items:center} .password-wrap input{flex:1;min-width:0} .password-eye{border:1px solid #dce3ef;border-radius:8px;background:#f8faff;color:#465575;padding:10px 13px} .strength-track{height:5px;background:#e5eaf4;border-radius:20px;overflow:hidden;margin-top:9px} .strength-fill{height:100%;width:0;background:#d95870;transition:width .2s} .strength-3,.strength-4{background:#e4b447} .strength-5{background:#17ae8e} .password-rules{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding-left:18px;font-size:11px;color:#69768c} .email-row{align-items:flex-end;gap:8px} .email-row>.field:first-child{flex:1} .email-send{flex:0 0 auto} .otp-boxes{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:7px;margin:11px 0} .otp-boxes input{ width:100%;min-width:0;text-align:center;font-size:20px;font-weight:800;padding:11px 4px; border:1px solid #dce3ef;border-radius:8px;background:#fff;color:var(--brand) } .otp-boxes input:focus{border-color:var(--brand);box-shadow:0 0 0 3px rgba(50,103,233,.12);outline:0} .otp-boxes input:disabled{background:#edfbf6;color:#14745f} .spinner{width:23px;height:23px;border:2px solid #e2e8f2;border-top-color:var(--brand);border-radius:50%;animation:idcspin .8s linear infinite;margin:0 auto 12px} @keyframes idcspin{to{transform:rotate(360deg)}} .status-icon{width:13px;height:13px;vertical-align:-2px;margin-right:6px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round} .valid{color:#14745f} .invalid{color:#b6334d} .phone-row{display:flex;gap:8px} .country-field{flex:1.6} .phone-field{flex:2} .legal-modal{position:fixed;inset:0;background:rgba(17,25,48,.55);z-index:20;display:grid;place-items:center;padding:18px} .legal-dialog{ background:#fff;border:1px solid var(--line);border-radius:14px;width:min(760px,100%); height:min(82vh,760px);padding:16px;display:flex;flex-direction:column;gap:10px; box-shadow:0 24px 70px rgba(15,29,65,.2) } .legal-dialog iframe{width:100%;height:100%;border:1px solid var(--line);border-radius:8px;background:#fff} .legal-dialog .actions{flex-shrink:0} /* Workspace: one horizontal navigation band, not a left rail. */ .workspace-layout{display:block} .workspace-layout>.panel,.workspace-layout>.workspace-panel{min-width:0} .section-tabs{ display:flex;align-items:stretch;gap:4px;width:100%;max-width:100%; overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:thin; scrollbar-color:#c9d3e7 transparent;padding:6px;margin:0 0 17px; background:#fff;border:1px solid var(--line);border-radius:12px } .section-tabs::before{display:none} .section-tabs button{ display:flex;align-items:center;justify-content:center;gap:9px;flex:1 0 auto; min-height:48px;min-width:112px;padding:10px 13px;white-space:nowrap; border:1px solid transparent;border-radius:8px;background:transparent; color:#6d7990;font-size:11px;font-weight:750;line-height:1.45;text-align:center } .section-tabs button:hover{background:#f6f8ff;color:#2451c9} .section-tabs button.active{ background:var(--brand-soft);border-color:#dfe4ff;color:#2451c9; box-shadow:none;font-weight:850 } .section-tabs button.active .nav-icon{stroke:currentColor} .nav-icon{ width:17px;height:17px;flex:none;margin:0;fill:none;stroke:currentColor; stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round } .section-tabs button::after{display:none} .workspace-panel{ min-height:430px;margin:0;background:#fff;border:1px solid var(--line); border-radius:14px;padding:29px 31px;box-shadow:0 7px 24px rgba(21,34,70,.035) } .workspace-panel h2{font-size:22px;letter-spacing:-.04em;color:#17213b;margin:0 0 9px} .workspace-panel h3{font-size:16px;letter-spacing:-.025em;color:#1b2947;margin:21px 0 10px} .workspace-panel .muted{font-size:12px} .workspace-panel .field{max-width:1000px} .workspace-panel .notice{max-width:100%} .workspace-panel .table-wrap{margin-top:15px} .workspace-head{ display:flex;align-items:center;justify-content:space-between;gap:20px; padding:9px 2px 18px;margin-bottom:3px } .workspace-head .eyebrow{ display:block;margin-bottom:6px;color:#7484ad;font-size:9px; font-weight:850;letter-spacing:.15em } .workspace-head .title{font-size:29px;margin:0 0 5px} .workspace-head .muted{margin:0;font-size:12px} .workspace-head .btn{flex:0 0 auto} .eyebrow{color:#8290aa;font-size:9px;font-weight:850;letter-spacing:.15em} .stats+.workspace-layout{margin-top:6px} /* Auth experience: confident brand panel, bright workspace form. */ .auth-stage{ width:min(1120px,100%);margin:30px auto 40px;padding:0; display:grid;grid-template-columns:minmax(300px,.86fr) minmax(0,1.14fr); grid-template-rows:auto minmax(560px,auto);gap:0; background:#fff;border:1px solid #dfe5f0;border-radius:18px; box-shadow:0 22px 65px rgba(31,47,94,.08);overflow:hidden } .auth-stage>.workspace-caption{ grid-column:1/-1;margin:0;padding:13px 21px;border-bottom:1px solid #e8edf5;background:#fbfcff } .auth-story{ grid-column:1;grid-row:2;position:relative;overflow:hidden; display:flex;flex-direction:column;justify-content:space-between;gap:34px; padding:48px 39px;background:var(--navy);color:#fff } .auth-story:before{ content:\"\";position:absolute;inset:0;opacity:.18; background-image:linear-gradient(rgba(255,255,255,.17) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.17) 1px,transparent 1px); background-size:38px 38px;mask-image:linear-gradient(135deg,#000,transparent 80%) } .auth-story:after{ content:\"\";position:absolute;width:230px;height:230px;right:-95px;top:170px; border:1px solid rgba(213,243,107,.55);border-radius:50%; box-shadow:0 0 0 22px rgba(213,243,107,.035),0 0 0 54px rgba(213,243,107,.025) } .auth-story-top,.auth-story-bottom,.auth-story-copy{position:relative;z-index:1} .auth-story-kicker{display:block;color:#b6c4ff;font:850 9px \"Manrope\",sans-serif;letter-spacing:.19em} .auth-story-mark{ display:inline-grid;place-items:center;width:46px;height:46px;margin-bottom:26px; border:1px solid rgba(213,243,107,.7);border-radius:12px; color:var(--lime);font:850 14px \"Manrope\",sans-serif;background:rgba(213,243,107,.08) } .auth-story h2{ margin:13px 0 16px;font-size:clamp(29px,3.25vw,44px);line-height:1.12; letter-spacing:-.055em;font-weight:800;color:#fff } .auth-story-copy p{margin:0;max-width:300px;color:#b6c2de;font-size:12px;line-height:1.9} .auth-story-bottom{ padding-top:15px;border-top:1px solid rgba(255,255,255,.15); color:#b4c1df;font:800 8px \"Manrope\",sans-serif;letter-spacing:.16em } .auth-stage>.narrow{ grid-column:2;grid-row:2;width:100%;max-width:none;min-height:100%;margin:0; padding:52px 56px;background:#fff;border:0;border-left:1px solid #e9edf4; border-radius:0;box-shadow:none } .auth-stage .title{font-size:28px} .auth-stage .notice{margin-top:12px} .auth-stage .btn.full{min-height:46px} .auth-stage .actions{margin-top:18px} /* Centered rectangular, accessible confirmation dialog. */ .dialog-layer{ position:fixed;inset:0;z-index:1000;display:grid;place-items:center;padding:20px; background:rgba(14,22,44,.56);backdrop-filter:blur(5px) } .dialog-card{ width:min(100%,480px);background:#fff;border:1px solid #e0e6f0; border-top:4px solid var(--brand);border-radius:14px; box-shadow:0 28px 90px rgba(12,23,54,.28);padding:28px;position:relative } .dialog-head{display:flex;align-items:flex-start;gap:15px} .dialog-symbol{ width:42px;height:42px;flex:none;display:grid;place-items:center; border:1px solid #dfe5ff;background:#f0f3ff;color:var(--brand);border-radius:10px } .dialog-symbol svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round} .dialog-card[data-tone=\"danger\"] .dialog-symbol{color:#b6334d;border-color:#f1d5dc;background:#fff1f4} .dialog-card[data-tone=\"success\"] .dialog-symbol{color:#14745f;border-color:#c8eee3;background:#ecfbf5} .dialog-title{font-size:17px;line-height:1.4;font-weight:850;color:#19243e;margin:1px 0 6px} .dialog-copy{font-size:12px;line-height:1.8;color:#697791;margin:0;white-space:pre-wrap;overflow-wrap:anywhere} .dialog-input{ display:block;width:100%;height:46px;margin-top:18px;border:1px solid #dce3ef; border-radius:9px;padding:0 12px;background:#fff;color:#1a2540;outline:none } .dialog-input:focus{border-color:var(--brand);box-shadow:0 0 0 3px rgba(50,103,233,.12)} .dialog-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:25px} .dialog-actions button{min-width:96px} body.dialog-open{overflow:hidden} button:focus-visible,a:focus-visible{outline:3px solid rgba(50,103,233,.3);outline-offset:2px} @media(max-width:1050px){ .wrap{padding-inline:23px} .section-tabs button{min-width:100px;padding-inline:10px} .auth-stage{grid-template-columns:minmax(260px,.78fr) minmax(0,1.22fr)} .auth-stage>.narrow{padding:40px 36px} } @media(max-width:760px){ .wrap{padding:20px 15px 28px} .top{height:64px;padding:0 15px} .brand-logo{width:144px;height:49px} .top-right{gap:8px} .top-right>small{display:none} .secure-chip{font-size:8px;padding:6px 8px} .workspace-caption{font-size:8px;letter-spacing:.1em} .card{padding:21px;border-radius:12px} .stats{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px} .stat{padding:14px;border:1px solid var(--line);border-radius:10px} .stat strong{font-size:24px} .row{display:block} .narrow{margin:23px auto} .title{font-size:24px} .tabs{margin:14px 0;padding:4px} .tabs button{padding:9px 11px} .panel,.workspace-panel{padding:19px;min-height:330px;border-radius:12px} .password-rules{grid-template-columns:1fr} .section-tabs{gap:3px;padding:5px;margin-bottom:12px;border-radius:10px} .section-tabs button{min-width:max-content;min-height:44px;padding:9px 11px;gap:7px} .section-tabs .nav-icon{width:15px;height:15px} .workspace-head{align-items:flex-start;padding:7px 0 14px;gap:10px} .workspace-head .title{font-size:24px} .workspace-head .btn{padding:10px 12px;font-size:11px} .auth-stage{ display:flex;flex-direction:column;width:calc(100% - 30px);margin:18px auto 28px; border-radius:14px } .auth-stage>.workspace-caption{order:0} .auth-story{order:1;min-height:205px;padding:26px 24px;gap:20px} .auth-story-mark{margin-bottom:12px;width:38px;height:38px} .auth-story h2{font-size:29px;max-width:430px;margin:8px 0} .auth-story-copy p{max-width:420px} .auth-story-bottom{padding-top:10px} .auth-stage>.narrow{order:2;padding:28px 23px;min-height:0;border-left:0;border-top:1px solid #e9edf4} } @media(max-width:440px){ .top{padding:0 11px} .brand-logo{width:128px} .wrap{padding:18px 11px 24px} .workspace-caption span:last-child{display:none} .actions{align-items:stretch} .actions>.btn{width:100%} .otp-boxes{gap:5px} .otp-boxes input{font-size:18px;padding:9px 2px} .dialog-card{padding:21px} .dialog-actions button{min-width:84px} .auth-stage{width:calc(100% - 22px)} .auth-story{padding:22px 19px;min-height:190px} .auth-stage>.narrow{padding:22px 18px} } @media(prefers-reduced-motion:reduce){ *,*::before,*::after{scroll-behavior:auto!important;transition:none!important;animation:none!important} }\n:root{color-scheme:light;--canvas:#f3f2ed;--surface:#fffefa;--surface-soft:#f8f7f2;--ink:#172321;--ink-2:#465550;--muted:#77827c;--line:#e2e5dd;--brand:#b9e35b;--brand-dark:#233c31;--brand-soft:#edf5d9;--navy:#172b25;--navy-2:#203b32;--lime:#c7ed65;--mint:#e8f1df;--danger:#bd4d49;--success:#267a5c;font-family:\"DM Sans\",\"IBM Plex Sans Thai\",system-ui,sans-serif}\nbody{background:var(--canvas);background-image:linear-gradient(90deg,rgba(30,55,44,.025) 1px,transparent 1px),linear-gradient(rgba(30,55,44,.025) 1px,transparent 1px);background-size:28px 28px}\n.top{height:78px;background:#172b25;color:#f8f8f0;border:0;padding:0 max(28px,calc((100vw - 1480px)/2));box-shadow:0 8px 28px rgba(18,35,28,.12)}\n.brand-logo{filter:brightness(0) invert(1);width:156px;height:52px}\n.top-right{gap:18px}.top-right>small{color:#9eafa5;font-size:10px;letter-spacing:.18em}\n.secure-chip{border:1px solid rgba(199,237,101,.3);background:rgba(199,237,101,.09);color:#d5f28b;border-radius:4px;padding:8px 12px;font-size:9px;letter-spacing:.12em}\n.secure-chip i{background:#c7ed65;box-shadow:0 0 0 3px rgba(199,237,101,.14)}\n.wrap{width:min(1480px,100%);padding:34px 38px 52px}\n.workspace-caption{margin:0 0 25px;padding:0 0 13px;border-bottom:1px solid #d9ded5;color:#8a948b;font-size:10px;letter-spacing:.16em;font-weight:800}\n.workspace-head{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;margin:0 0 28px;padding:30px 34px;background:#e8eddf;border:1px solid #dce4d2;border-radius:5px;position:relative;overflow:hidden}\n.workspace-head:after{content:\"\";position:absolute;right:7%;top:-76px;width:240px;height:240px;border:1px solid rgba(35,60,49,.13);border-radius:50%;box-shadow:0 0 0 26px rgba(35,60,49,.025),0 0 0 52px rgba(35,60,49,.025);pointer-events:none}\n.workspace-head>div,.workspace-head>button{position:relative;z-index:1}\n.eyebrow{font-size:10px;letter-spacing:.17em;color:#62745e;font-weight:850}\n.title{font-size:clamp(27px,3.2vw,42px);letter-spacing:-.045em;line-height:1.13;margin:9px 0 8px;font-weight:760;color:#1b3028}\n.workspace-head .muted{margin:0;color:#68766c}\n.workspace-layout{display:grid;grid-template-columns:238px minmax(0,1fr);gap:22px;align-items:start}\n.section-tabs{display:flex;flex-direction:column;align-items:stretch;gap:5px;padding:12px;background:#1c332b;border:1px solid #1c332b;border-radius:5px;position:sticky;top:98px;box-shadow:0 14px 34px rgba(24,48,38,.1)}\n.section-tabs:before{content:\"WORKSPACE MENU\";display:block;padding:9px 11px 12px;color:#91a69a;font-size:9px;font-weight:850;letter-spacing:.17em}\n.section-tabs button{display:flex;align-items:center;gap:12px;text-align:left;width:100%;min-height:46px;padding:0 12px;border:1px solid transparent;border-radius:3px;background:transparent;color:#c0cec4;font-size:13px;font-weight:620;transition:background .18s,color .18s,border-color .18s}\n.section-tabs button:hover{background:rgba(255,255,255,.07);color:#fff}\n.section-tabs button.active{background:#c7ed65;color:#1b3028;border-color:#c7ed65;box-shadow:none}\n.nav-icon{width:18px;height:18px;flex:0 0 18px;stroke:currentColor;stroke-width:1.7;fill:none}\n.workspace-panel{min-width:0;min-height:490px;padding:30px 32px;background:var(--surface);border:1px solid #e2e5dd;border-radius:5px;box-shadow:0 12px 34px rgba(31,49,40,.045)}\n.workspace-panel>h2,.workspace-panel h2{font-size:21px;letter-spacing:-.025em;color:#1b3028;margin:0 0 22px;font-weight:740}\n.workspace-panel h3{font-size:15px;color:#29463a;letter-spacing:-.01em}\n.card{background:var(--surface);border:1px solid #e1e5dc;border-radius:6px;box-shadow:0 18px 50px rgba(28,47,37,.07)}\n.card.narrow{max-width:490px;padding:38px 40px;margin:30px auto}\n.auth-stage{display:grid;grid-template-columns:minmax(300px,.85fr) minmax(400px,1fr);gap:34px;align-items:stretch;max-width:1050px;margin:38px auto 0}\n.auth-stage .workspace-caption{grid-column:1/-1;margin-bottom:0}\n.auth-stage .auth-story{grid-column:1;grid-row:2;background:#1b332a;border-radius:5px;min-height:540px;padding:36px;color:#f4f5ed;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;position:relative}\n.auth-stage .auth-story:after{content:\"\";position:absolute;width:360px;height:360px;border:1px solid rgba(199,237,101,.28);border-radius:50%;right:-150px;bottom:-115px;box-shadow:0 0 0 35px rgba(199,237,101,.035),0 0 0 70px rgba(199,237,101,.035)}\n.auth-story-kicker,.auth-story-bottom{font-size:9px;letter-spacing:.17em;color:#a6b9a9;font-weight:800}\n.auth-story-mark{display:inline-grid;place-items:center;width:54px;height:54px;border:1px solid #c7ed65;color:#c7ed65;font-weight:800;letter-spacing:-.08em;font-size:22px}\n.auth-story-copy{position:relative;z-index:1}.auth-story-copy h2{font-size:clamp(38px,5vw,58px);line-height:1.02;letter-spacing:-.055em;margin:24px 0 16px;color:#f7f8ef}.auth-story-copy p{max-width:310px;color:#b8c7ba;line-height:1.8;font-size:14px}\n.auth-stage>.card{grid-column:2;grid-row:2;align-self:center;margin:0;max-width:none;box-shadow:none;border:0;background:transparent;padding:30px 22px}\n.btn{border:1px solid #1c382d;background:#1c382d;color:#f7f8ef;border-radius:3px;min-height:44px;padding:0 19px;font-weight:700;letter-spacing:.005em;box-shadow:none;transition:transform .16s,background .16s}\n.btn:hover{background:#2a5140;transform:translateY(-1px)}\n.btn.secondary{background:#fffefa;border-color:#cbd4c9;color:#29463a}\n.btn.secondary:hover{background:#f0f4e9}\n.btn.full{width:100%;min-height:50px}\ninput,select,textarea,.input,.dialog-input{border:1px solid #d8ded5;border-radius:3px;background:#fffefa;color:#1b3028;min-height:46px;box-shadow:none}\ninput:focus,select:focus,textarea:focus,.input:focus,.dialog-input:focus{outline:0;border-color:#789d58;box-shadow:0 0 0 3px rgba(185,227,91,.2)}\n.field{margin:0 0 18px}.field label{font-size:12px;font-weight:750;color:#42564a;margin-bottom:8px}\n.notice{border:1px solid #dce7d0;background:#f4f7ed;border-radius:3px;color:#35513e;padding:13px 15px}\n.notice.error{border-color:#efd2cd;background:#fff3f0;color:#a44540}\n.table-wrap{border:1px solid #e2e5dd;border-radius:4px;overflow:auto}\ntable{width:100%;border-collapse:separate;border-spacing:0;background:#fffefa}\nth{background:#f0f2eb;color:#5c6b60;font-size:10px;letter-spacing:.09em;text-transform:uppercase;font-weight:850;border-bottom:1px solid #dfe4db;padding:14px 15px}\ntd{padding:15px;border-bottom:1px solid #edf0e9;color:#35463d;font-size:13px}\ntbody tr:hover{background:#fafbf6}\n.stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:0 0 22px}\n.stat{background:#1c332b;color:#bdcbbf;border:1px solid #1c332b;border-radius:4px;padding:19px 20px;min-height:112px;font-size:11px;letter-spacing:.04em;display:flex;flex-direction:column;justify-content:space-between}\n.stat strong{font-size:32px;line-height:1;color:#d0ef7a;letter-spacing:-.05em;font-weight:760}\n.brandfoot{padding:20px 24px 28px;color:#89958b;font-size:9px;letter-spacing:.17em;text-align:center}.brandfoot span{color:#a3c85b}\n.link{color:#496c3b;font-weight:750;text-decoration:underline;text-decoration-color:#c8d7b8;text-underline-offset:3px}\n.dialog-layer{position:fixed;inset:0;z-index:1000;display:grid;place-items:center;padding:22px;background:rgba(13,27,21,.62);backdrop-filter:blur(5px)}\n.dialog-card{width:min(460px,100%);padding:27px 28px 24px;background:#fffefa;border:1px solid #e3e7dc;border-radius:5px;box-shadow:0 28px 90px rgba(0,0,0,.24);animation:dialogIn .18s ease-out}\n.dialog-head{align-items:flex-start;gap:16px}.dialog-symbol{width:42px;height:42px;flex:0 0 42px;border-radius:4px;background:#edf4dd;color:#355638;display:grid;place-items:center}\n.dialog-symbol svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}\n.dialog-title{font-size:18px;letter-spacing:-.02em;color:#1c332b;font-weight:760}.dialog-copy{font-size:13px;line-height:1.7;color:#66736a}\n.dialog-actions{display:flex;justify-content:flex-end;gap:9px;margin-top:23px}.dialog-actions button{min-width:92px;border-radius:3px}\n@keyframes dialogIn{from{opacity:0;transform:translateY(9px) scale(.985)}to{opacity:1;transform:none}}\n@media(max-width:900px){.wrap{padding:24px 20px 42px}.workspace-layout{grid-template-columns:1fr;gap:14px}.section-tabs{position:relative;top:auto;display:flex;flex-direction:row;overflow-x:auto;white-space:nowrap;scrollbar-width:thin;padding:8px;gap:5px}.section-tabs:before{display:none}.section-tabs button{width:auto;min-width:max-content;min-height:42px}.workspace-panel{padding:24px 20px}.auth-stage{grid-template-columns:1fr;gap:16px}.auth-stage .workspace-caption{grid-column:1}.auth-stage .auth-story{grid-column:1;grid-row:auto;min-height:300px}.auth-stage>.card{grid-column:1;grid-row:auto}.stats{grid-template-columns:repeat(2,minmax(0,1fr))}}\n@media(max-width:560px){.top{height:66px;padding:0 16px}.brand-logo{width:132px;height:46px}.top-right{gap:8px}.top-right>small{display:none}.secure-chip{font-size:8px;padding:7px 9px}.wrap{padding:18px 13px 32px}.workspace-caption{font-size:8px;letter-spacing:.1em}.workspace-head{padding:23px 20px;align-items:flex-start;flex-direction:column}.workspace-head:after{right:-100px}.title{font-size:30px}.workspace-panel{padding:21px 15px;min-height:380px}.stats{gap:8px}.stat{min-height:96px;padding:14px}.stat strong{font-size:27px}.card.narrow{padding:28px 21px;margin:18px auto}.auth-stage .auth-story{min-height:260px;padding:25px}.auth-stage>.card{padding:18px 3px}.dialog-card{padding:22px 20px}.dialog-actions{flex-wrap:wrap}.dialog-actions button{flex:1}}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{scroll-behavior:auto!important;animation-duration:.01ms!important;transition-duration:.01ms!important}}\n\n/* IDCHOICE design system refresh — split authentication, calm cobalt workspace. */\n:root{\n  color-scheme:light;\n  --canvas:#f5f7fc;\n  --surface:#ffffff;\n  --surface-soft:#f7f9ff;\n  --ink:#17264c;\n  --ink-2:#40506d;\n  --muted:#77839a;\n  --line:#e5eaf3;\n  --brand:#3267e9;\n  --brand-dark:#2451c9;\n  --brand-soft:#eef3ff;\n  --navy:#17264c;\n  --lime:#dce7ff;\n  --accent:#7168dc;\n  --danger:#c63f59;\n  --success:#16836d;\n  font-family:\"Manrope\",\"IBM Plex Sans Thai\",system-ui,sans-serif;\n}\nhtml{background:var(--canvas)}\nbody{\n  background:\n    radial-gradient(ellipse at 10% 0%,rgba(68,105,214,.055),transparent 34%),\n    var(--canvas);\n  color:var(--ink);\n  font-family:\"Manrope\",\"IBM Plex Sans Thai\",system-ui,sans-serif;\n}\n.top{\n  height:76px;\n  padding:0 max(26px,calc((100vw - 1440px)/2));\n  background:rgba(255,255,255,.94);\n  border-bottom:1px solid rgba(220,227,240,.88);\n  box-shadow:0 3px 18px rgba(27,48,96,.025);\n}\n.brand-logo{width:168px;height:58px}\n.secure-chip{\n  border-radius:999px;\n  padding:8px 13px;\n  background:#f0f4ff;\n  border-color:#dce6ff;\n  color:#3159bd;\n  letter-spacing:.08em;\n}\n.wrap:not(.auth-stage){width:min(1480px,100%);padding:34px 34px 46px}\n.workspace-caption{font-size:9px;letter-spacing:.14em;color:#8793a9}\n.card,.panel,.workspace-panel{\n  background:#fff;\n  border:1px solid var(--line);\n  border-radius:17px;\n  box-shadow:0 10px 32px rgba(22,43,91,.045);\n}\n.card{padding:30px}\n.title{color:var(--ink);letter-spacing:-.045em;font-weight:800}\n.field{margin:19px 0}\n.field label{font-size:12px;font-weight:750;color:#45536e}\n.field input,.field select,.field textarea,.workspace-panel input,.workspace-panel select,.workspace-panel textarea{\n  min-height:46px;\n  border:1px solid #dfe5f0;\n  border-radius:10px;\n  background:#fff;\n  color:#1b2949;\n  padding:12px 14px;\n  transition:border-color .16s,box-shadow .16s,background .16s;\n}\n.field input:focus,.field select:focus,.field textarea:focus,\n.workspace-panel input:focus,.workspace-panel select:focus,.workspace-panel textarea:focus{\n  border-color:#78a0f5;\n  box-shadow:0 0 0 4px rgba(50,103,233,.10);\n  outline:none;\n}\n.btn{\n  min-height:44px;\n  border-radius:10px;\n  border:1px solid var(--brand);\n  background:linear-gradient(105deg,#3267e9,#526fe8);\n  box-shadow:0 7px 17px rgba(50,103,233,.17);\n  font-size:12px;\n  font-weight:800;\n  letter-spacing:.005em;\n}\n.btn:hover{background:linear-gradient(105deg,#2451c9,#405cda);border-color:#2451c9}\n.btn.secondary{background:#fff;color:#435575;border-color:#dce4f1;box-shadow:none}\n.btn.secondary:hover{background:#f3f6ff;border-color:#bdcdf5;color:#2451c9}\n.btn.full{min-height:52px}\n.link{color:#3267e9}\n.notice{border-radius:10px}\n.table-wrap{border-radius:13px;border-color:#e5eaf3;box-shadow:0 4px 18px rgba(22,43,91,.025)}\nth{background:#f5f7fc;color:#586782}\ntd{color:#41506b}\ntr:hover td{background:#f8faff}\n.pill{background:#eef3ff;color:#315bc4;border-radius:999px}\n.brandfoot{padding-top:28px}\n\n/* Authentication: full-bleed blue atmosphere around a two-panel white card. */\nbody.auth-shell{\n  min-height:100vh;\n  overflow-x:hidden;\n  background:\n    radial-gradient(ellipse at 14% 16%,rgba(122,179,255,.65),transparent 34%),\n    radial-gradient(ellipse at 86% 82%,rgba(119,105,226,.58),transparent 34%),\n    linear-gradient(128deg,#173f91 0%,#2868c5 48%,#4f62c4 100%);\n}\nbody.auth-shell:before,body.auth-shell:after{\n  content:\"\";\n  position:fixed;\n  z-index:0;\n  pointer-events:none;\n  border-radius:50%;\n  filter:blur(1px);\n}\nbody.auth-shell:before{\n  width:340px;height:340px;left:-150px;bottom:-190px;\n  border:1px solid rgba(255,255,255,.23);\n  box-shadow:0 0 0 34px rgba(255,255,255,.035),0 0 0 82px rgba(255,255,255,.025);\n}\nbody.auth-shell:after{\n  width:260px;height:260px;right:-90px;top:100px;\n  border:1px solid rgba(255,255,255,.22);\n  box-shadow:0 0 0 30px rgba(255,255,255,.035),0 0 0 70px rgba(255,255,255,.022);\n}\nbody.auth-shell .top{\n  position:relative;z-index:2;\n  background:transparent;border:0;box-shadow:none;\n}\nbody.auth-shell .brand-logo{filter:brightness(0) invert(1)}\nbody.auth-shell .secure-chip{\n  color:#fff;background:rgba(255,255,255,.12);\n  border-color:rgba(255,255,255,.26);\n}\nbody.auth-shell .secure-chip i{background:#a4f0d5;box-shadow:0 0 0 3px rgba(164,240,213,.18)}\nbody.auth-shell .top-right>small{color:rgba(255,255,255,.72)}\nbody.auth-shell .wrap.auth-stage{\n  position:relative;z-index:1;\n  width:min(1120px,calc(100% - 52px));\n  max-width:1120px;\n  min-height:620px;\n  margin:22px auto 54px;\n  padding:0;\n  display:grid;\n  grid-template-columns:minmax(0,1.04fr) minmax(0,.96fr);\n  align-items:stretch;\n  gap:0;\n  border:1px solid rgba(255,255,255,.72);\n  border-radius:26px;\n  background:#fff;\n  overflow:hidden;\n  box-shadow:0 32px 100px rgba(8,27,78,.28),0 4px 16px rgba(8,27,78,.08);\n}\nbody.auth-shell .auth-form-area{\n  min-width:0;\n  display:flex;\n  align-items:center;\n  justify-content:center;\n  padding:58px clamp(30px,5vw,66px);\n  background:#fff;\n}\nbody.auth-shell .auth-form-area>.card.narrow{\n  width:100%;\n  max-width:450px;\n  margin:0;\n  padding:0;\n  border:0;\n  border-radius:0;\n  box-shadow:none;\n  background:transparent;\n}\nbody.auth-shell .auth-form-area .title{\n  margin:0 0 10px;\n  font-size:clamp(27px,3vw,36px);\n  line-height:1.18;\n  letter-spacing:-.055em;\n  color:#17264c;\n}\nbody.auth-shell .auth-form-area .muted{font-size:13px;color:#77839a}\nbody.auth-shell .auth-form-area .field{margin:21px 0}\nbody.auth-shell .auth-form-area .field label{\n  color:#52617a;\n  font-size:11px;\n  font-weight:750;\n  margin-bottom:9px;\n}\nbody.auth-shell .auth-form-area .field input{\n  height:54px;\n  border-radius:11px;\n  border-color:#e0e6f0;\n  background-color:#f8faff;\n  padding:0 15px;\n  font-size:13px;\n}\nbody.auth-shell .auth-form-area .auth-field input{\n  padding-left:47px;\n  background-repeat:no-repeat;\n  background-position:16px center;\n  background-size:17px 17px;\n}\nbody.auth-shell .auth-form-area .auth-user input{\n  background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%237887a4' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='8' r='3.5'/%3E%3Cpath d='M4.5 20c.8-4 3.3-6 7.5-6s6.7 2 7.5 6'/%3E%3C/svg%3E\");\n}\nbody.auth-shell .auth-form-area .auth-password input{\n  background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%237887a4' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='4' y='10' width='16' height='11' rx='2'/%3E%3Cpath d='M8 10V7a4 4 0 0 1 8 0v3M12 14v3'/%3E%3C/svg%3E\");\n}\nbody.auth-shell .auth-form-area .field input:focus{\n  background-color:#fff;\n  border-color:#7ca2f3;\n  box-shadow:0 0 0 4px rgba(50,103,233,.10);\n}\nbody.auth-shell .auth-form-area .check{\n  margin:17px 0 21px;\n  color:#74819a;\n  font-size:11px;\n}\nbody.auth-shell .auth-form-area .btn.full{\n  min-height:54px;\n  border-radius:11px;\n  background:linear-gradient(100deg,#2865e7 0%,#536fe8 100%);\n  box-shadow:0 10px 23px rgba(50,103,233,.22);\n  font-size:13px;\n}\nbody.auth-shell .auth-form-area .btn.full:hover{\n  background:linear-gradient(100deg,#2451c9 0%,#435bd5 100%);\n}\nbody.auth-shell .auth-form-area .actions{margin-top:18px}\nbody.auth-shell .auth-form-area .link{font-size:12px}\nbody.auth-shell .auth-form-area .notice{\n  background:#f6f8fd;border-color:#e8edf6;color:#6c7a93;\n  font-size:11px;margin-top:20px;\n}\nbody.auth-shell .auth-story{\n  position:relative;\n  min-width:0;\n  display:flex;\n  flex-direction:column;\n  justify-content:space-between;\n  gap:22px;\n  overflow:hidden;\n  padding:42px clamp(28px,4vw,50px);\n  background:\n    radial-gradient(circle at 80% 15%,rgba(255,255,255,.95),transparent 30%),\n    linear-gradient(155deg,#edf3ff 0%,#dce8ff 54%,#e6e8ff 100%);\n  color:#1b2b51;\n}\nbody.auth-shell .auth-story:before{\n  content:\"\";position:absolute;width:420px;height:420px;right:-190px;top:95px;\n  border:1px solid rgba(66,105,197,.14);border-radius:50%;\n  box-shadow:0 0 0 28px rgba(66,105,197,.035),0 0 0 72px rgba(66,105,197,.025);\n}\nbody.auth-shell .auth-story:after{\n  content:\"\";position:absolute;width:190px;height:190px;left:-105px;bottom:-96px;\n  border-radius:50%;background:rgba(255,255,255,.42);\n}\n.auth-story-top,.auth-story-copy,.auth-story-bottom,.auth-art-wrap{position:relative;z-index:1}\n.auth-story-top{display:flex;align-items:center;justify-content:space-between;gap:15px}\n.auth-story-kicker{font:800 9px \"Manrope\",sans-serif;letter-spacing:.16em;color:#6076a8}\n.auth-story-mark{\n  width:42px;height:42px;display:grid;place-items:center;\n  border-radius:12px;background:#fff;color:#3267e9;\n  border:1px solid rgba(72,112,199,.12);\n  box-shadow:0 6px 20px rgba(46,78,148,.07);\n  font:850 13px \"Manrope\",sans-serif;\n}\n.auth-art-wrap{width:100%;max-width:440px;margin:0 auto;flex:1;min-height:265px;display:grid;place-items:center}\n.auth-art-wrap svg{display:block;width:100%;max-height:365px;overflow:visible}\n.auth-story-copy{max-width:410px;margin:0 auto;width:100%}\n.auth-story-label{display:block;margin-bottom:10px;color:#5575bd;font:850 9px \"Manrope\",sans-serif;letter-spacing:.15em}\n.auth-story-copy h2{\n  margin:0 0 11px;color:#1b2d55;\n  font-size:clamp(23px,2.6vw,32px);line-height:1.25;\n  letter-spacing:-.045em;font-weight:800;\n}\n.auth-story-copy p{margin:0;color:#687b9e;font-size:12px;line-height:1.9;max-width:360px}\n.auth-story-bottom{\n  padding-top:16px;border-top:1px solid rgba(76,106,167,.15);\n  color:#6b7fa5;font:800 8px \"Manrope\",sans-serif;letter-spacing:.13em;\n}\nbody.auth-shell .brandfoot{display:none}\n\n/* Authenticated product: persistent left rail and a wide, editorial work area. */\n.workspace-layout{\n  display:grid;\n  grid-template-columns:248px minmax(0,1fr);\n  gap:22px;\n  align-items:start;\n}\n.workspace-layout>.panel,.workspace-layout>.workspace-panel{min-width:0}\n.section-tabs{\n  display:flex;\n  flex-direction:column;\n  align-items:stretch;\n  gap:4px;\n  width:100%;\n  max-width:none;\n  overflow:visible;\n  padding:11px;\n  margin:0;\n  background:#fff;\n  border:1px solid #e5eaf3;\n  border-radius:16px;\n  box-shadow:0 8px 25px rgba(22,43,91,.035);\n}\n.section-tabs::before{\n  display:block;\n  padding:8px 10px 12px;\n  color:#9aa5b8;\n  font:850 8px \"Manrope\",sans-serif;\n  letter-spacing:.15em;\n}\n.user-section-tabs::before{content:\"YOUR WORKSPACE\"}\n.admin-section-tabs::before{content:\"ADMIN CONSOLE\"}\n.section-tabs button{\n  position:relative;\n  display:flex;\n  align-items:center;\n  justify-content:flex-start;\n  gap:12px;\n  flex:0 0 auto;\n  width:100%;\n  min-width:0;\n  min-height:47px;\n  padding:11px 13px;\n  border:1px solid transparent;\n  border-radius:10px;\n  background:transparent;\n  color:#66748e;\n  font-size:11px;\n  font-weight:720;\n  line-height:1.45;\n  text-align:left;\n  white-space:normal;\n}\n.section-tabs button:hover{background:#f5f7fd;color:#2f58b5}\n.section-tabs button.active{\n  background:#eef3ff;\n  border-color:#e1eaff;\n  color:#2859c7;\n  box-shadow:none;\n}\n.section-tabs button.active:before{\n  content:\"\";\n  position:absolute;left:-1px;top:10px;bottom:10px;width:3px;\n  border-radius:0 3px 3px 0;background:#3267e9;\n}\n.section-tabs button.active .nav-icon{stroke:currentColor}\n.nav-icon{width:18px;height:18px;flex:none;margin:0}\n.workspace-panel{\n  min-height:480px;\n  margin:0;\n  padding:34px;\n  border-radius:17px;\n}\n.workspace-panel h2{font-size:23px;letter-spacing:-.045em;color:#18294f}\n.workspace-panel h3{font-size:16px;letter-spacing:-.025em;color:#26395f}\n.workspace-head{\n  padding:8px 2px 23px;\n  margin-bottom:4px;\n  border-bottom:1px solid rgba(220,228,241,.8);\n}\n.workspace-head .eyebrow{color:#6680b6;font-size:9px;letter-spacing:.16em}\n.workspace-head .title{font-size:31px;letter-spacing:-.05em}\n.workspace-head .muted{color:#7886a0}\n.stats{gap:15px;margin:22px 0 24px}\n.stat{\n  border-radius:15px;\n  padding:20px 21px;\n  box-shadow:0 7px 22px rgba(22,43,91,.035);\n}\n.stat:before{width:3px;background:#3267e9}\n.stat:nth-child(2):before{background:#5b9ddf}\n.stat:nth-child(3):before{background:#7b72df}\n.stat:nth-child(4):before{background:#36a995}\n.stat strong{font-size:31px;color:#1b2b50}\n\n/* Consistent, centered, rectangular dialogs — no browser alert or SweetAlert skin. */\n.dialog-layer{\n  background:rgba(12,26,57,.58);\n  backdrop-filter:blur(7px);\n}\n.dialog-card{\n  width:min(100%,500px);\n  padding:30px;\n  border-radius:15px;\n  border:1px solid #e0e7f3;\n  border-top:4px solid #3267e9;\n  box-shadow:0 30px 100px rgba(8,22,59,.28);\n}\n.dialog-title{color:#1b2b50;font-size:18px}\n.dialog-copy{color:#657590;font-size:12px;line-height:1.85}\n.dialog-actions button{border-radius:9px;min-height:42px}\n\n/* Responsive shell: rail becomes a compact, scrollable tab row on smaller screens. */\n@media(max-width:1050px){\n  .wrap:not(.auth-stage){padding-inline:22px}\n  .workspace-layout{grid-template-columns:220px minmax(0,1fr);gap:15px}\n  .workspace-panel{padding:25px}\n  body.auth-shell .wrap.auth-stage{grid-template-columns:minmax(0,1fr) minmax(0,.9fr)}\n  body.auth-shell .auth-form-area{padding:44px 35px}\n}\n@media(max-width:760px){\n  .top{height:66px;padding:0 16px}\n  .brand-logo{width:145px;height:50px}\n  .wrap:not(.auth-stage){padding:22px 15px 32px}\n  .workspace-layout{grid-template-columns:minmax(0,1fr);gap:13px}\n  .section-tabs{\n    flex-direction:row;\n    overflow-x:auto;\n    overscroll-behavior-x:contain;\n    scrollbar-width:thin;\n    padding:7px;\n    border-radius:12px;\n  }\n  .section-tabs::before{display:none}\n  .section-tabs button{\n    flex:0 0 auto;width:auto;min-width:max-content;\n    min-height:43px;padding:9px 12px;\n    white-space:nowrap;justify-content:center;\n  }\n  .section-tabs button.active:before{display:none}\n  .workspace-panel{min-height:340px;padding:21px}\n  .workspace-head{align-items:flex-start;gap:10px}\n  .workspace-head .title{font-size:25px}\n  .stats{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n  .stat{padding:15px}\n  .stat strong{font-size:26px}\n  body.auth-shell .top{padding:0 16px}\n  body.auth-shell .top-right>small{display:none}\n  body.auth-shell .wrap.auth-stage{\n    width:calc(100% - 28px);\n    min-height:0;\n    margin:16px auto 28px;\n    display:flex;\n    flex-direction:column;\n    border-radius:19px;\n  }\n  body.auth-shell .auth-form-area{order:1;padding:34px 25px}\n  body.auth-shell .auth-story{order:2;min-height:0;padding:26px 25px 22px;gap:13px}\n  .auth-story-top{margin-bottom:0}\n  .auth-art-wrap{min-height:130px;max-height:150px}\n  .auth-art-wrap svg{max-height:150px}\n  .auth-story-copy h2{font-size:24px}\n  .auth-story-copy p{font-size:11px}\n  .auth-story-bottom{padding-top:10px}\n}\n@media(max-width:440px){\n  .workspace-head .btn{padding:9px 11px;font-size:10px}\n  .row{gap:8px}\n  body.auth-shell .auth-form-area{padding:29px 20px}\n  body.auth-shell .auth-form-area .title{font-size:27px}\n  body.auth-shell .auth-story{padding:22px 20px}\n  .dialog-card{padding:23px}\n}\n@media(prefers-reduced-motion:reduce){\n  *,*::before,*::after{scroll-behavior:auto!important;transition-duration:.01ms!important;animation-duration:.01ms!important}\n}\n\n/* Explicit grid placement: the illustration occupies the right half of the auth card. */\nbody.auth-shell .wrap.auth-stage{grid-template-rows:minmax(620px,auto)}\nbody.auth-shell .auth-form-area{grid-column:1;grid-row:1}\nbody.auth-shell .auth-story{grid-column:2;grid-row:1}\n\n/* Single-card authentication inspired by the supplied reference. */\nbody.auth-shell{\n  min-height:100vh;\n  overflow-x:hidden;\n  background:\n    radial-gradient(ellipse at 10% 8%,rgba(153,207,255,.66),transparent 33%),\n    radial-gradient(ellipse at 86% 84%,rgba(33,104,232,.82),transparent 38%),\n    linear-gradient(126deg,#76a9d4 0%,#4c91d1 34%,#1b68cb 72%,#1746ae 100%);\n}\nbody.auth-shell:before,\nbody.auth-shell:after{display:none}\n#app:has(.auth-page){min-height:100vh}\n.auth-page{\n  position:relative;\n  z-index:1;\n  min-height:100vh;\n  width:100%;\n  display:flex;\n  align-items:center;\n  justify-content:center;\n  padding:42px 24px;\n}\n.auth-card{\n  width:min(890px,100%);\n  min-height:min(860px,calc(100vh - 84px));\n  display:flex;\n  flex-direction:column;\n  justify-content:center;\n  padding:66px clamp(42px,7.8vw,120px);\n  border:1px solid rgba(255,255,255,.82);\n  border-radius:28px;\n  background:#fff;\n  box-shadow:0 28px 85px rgba(8,36,91,.28),0 5px 16px rgba(8,36,91,.12);\n}\n.auth-logo{\n  width:min(100%,640px);\n  margin:0 auto 32px;\n  display:flex;\n  align-items:center;\n  justify-content:flex-start;\n}\n.auth-logo img{\n  display:block;\n  width:178px;\n  height:58px;\n  object-fit:contain;\n  object-position:left center;\n}\n.auth-card-content{width:100%;display:flex;justify-content:center}\n.auth-card-content>.card.narrow{\n  width:100%;\n  max-width:645px;\n  margin:0;\n  padding:0;\n  border:0;\n  border-radius:0;\n  background:transparent;\n  box-shadow:none;\n}\n.auth-card-content .title{\n  color:#367fd0;\n  font-size:clamp(32px,4vw,43px);\n  font-weight:650;\n  line-height:1.2;\n  letter-spacing:-.045em;\n  margin:0 0 8px;\n}\n.auth-card-content .muted{color:#8993a3;font-size:13px}\n.auth-card-content .auth-login-subtitle{margin:0 0 28px}\n.auth-card-content .auth-login-subtitle .inline{\n  display:inline;\n  padding:0;\n  margin:0;\n  font-size:inherit;\n  font-weight:750;\n  vertical-align:baseline;\n}\n.auth-card-content .field{\n  position:relative;\n  margin:19px 0;\n}\n.auth-card-content .field label{\n  position:absolute;\n  width:1px;height:1px;\n  padding:0;margin:-1px;\n  overflow:hidden;clip:rect(0,0,0,0);\n  white-space:nowrap;border:0;\n}\n.auth-card-content .field input,\n.auth-card-content .field select,\n.auth-card-content .field textarea{\n  width:100%;\n  min-height:62px;\n  padding:0 24px;\n  border:2px solid #e1e3e8;\n  border-radius:999px;\n  background:#fff;\n  color:#33435d;\n  font-size:14px;\n  box-shadow:0 1px 3px rgba(19,35,65,.035);\n}\n.auth-card-content .field input::placeholder{color:#adb5c1;opacity:1}\n.auth-card-content .field input:focus,\n.auth-card-content .field select:focus,\n.auth-card-content .field textarea:focus{\n  border-color:#6aa8ed;\n  box-shadow:0 0 0 4px rgba(50,127,208,.11);\n}\n.auth-card-content .field.auth-field input{\n  padding-left:64px;\n  background-repeat:no-repeat;\n  background-position:23px center;\n  background-size:21px 21px;\n}\n.auth-card-content .field.auth-user input{\n  background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%238a98a8' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='8' r='3.5'/%3E%3Cpath d='M4.5 20c.8-4 3.3-6 7.5-6s6.7 2 7.5 6'/%3E%3C/svg%3E\");\n}\n.auth-card-content .field.auth-password input{\n  background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%238a98a8' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='8' cy='12' r='4'/%3E%3Cpath d='M12 12h8m-3 0v3m-3-3v2'/%3E%3C/svg%3E\");\n}\n.auth-card-content .check{\n  display:flex;\n  align-items:center;\n  gap:9px;\n  margin:22px 0 25px;\n  color:#8a95a5;\n  font-size:12px;\n}\n.auth-card-content .check input{width:17px;height:17px;accent-color:#3185dc}\n.auth-card-content .btn.full{\n  width:100%;\n  min-height:63px;\n  border:0;\n  border-radius:999px;\n  background:linear-gradient(100deg,#348fe8 0%,#1474e2 100%);\n  box-shadow:0 9px 22px rgba(27,117,222,.23);\n  color:#fff;\n  font-size:16px;\n  font-weight:750;\n}\n.auth-card-content .btn.full:hover{\n  background:linear-gradient(100deg,#287ed5 0%,#0f65ca 100%);\n}\n.auth-card-content .btn.secondary.full{\n  min-height:48px;\n  margin-top:13px;\n  border:1px solid #dce5f1;\n  background:#fff;\n  color:#3e6fae;\n  box-shadow:none;\n  font-size:12px;\n}\n.auth-card-content .actions{\n  margin:0 0 8px;\n  align-items:center;\n}\n.auth-card-content .actions.auth-login-links{margin-top:0}\n.auth-card-content .link{color:#3484d4;font-size:12px}\n.auth-card-content .notice{\n  margin-top:20px;\n  border:0;\n  border-radius:10px;\n  padding:0;\n  background:transparent;\n  color:#9aa4b2;\n  font-size:11px;\n}\n.auth-card-content .notice.hide{display:none}\n.auth-card-content .password-rules{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n.auth-card-content .field .row{gap:12px}\n.auth-card-content .otp-boxes input{min-height:48px;border-radius:10px;padding:0 10px}\n.auth-card-content .row .field{min-width:0}\nbody.auth-shell .brandfoot{display:none}\n@media(max-width:680px){\n  .auth-page{padding:18px 13px}\n  .auth-card{\n    width:100%;\n    min-height:0;\n    padding:34px 23px 38px;\n    border-radius:23px;\n  }\n  .auth-logo{margin-bottom:23px}\n  .auth-logo img{width:150px;height:49px}\n  .auth-card-content .title{font-size:32px}\n  .auth-card-content .field{margin:15px 0}\n  .auth-card-content .field input,\n  .auth-card-content .field select,\n  .auth-card-content .field textarea{min-height:56px;font-size:13px}\n  .auth-card-content .field.auth-field input{padding-left:57px;background-position:19px center}\n  .auth-card-content .btn.full{min-height:57px}\n}\n@media(max-width:420px){\n  .auth-page{padding:12px 9px}\n  .auth-card{padding:29px 18px 32px;border-radius:19px}\n  .auth-card-content .row{display:block}\n  .auth-card-content .password-rules{grid-template-columns:1fr}\n}\n\n/* Vertical, illustration-led authentication page based on the provided reference. */\nbody.auth-shell{\n  min-height:100vh;\n  overflow-x:hidden;\n  background:#fff;\n  color:#26364d;\n}\nbody.auth-shell:before,body.auth-shell:after{display:none!important}\n#app:has(.auth-page){min-height:100vh}\n.auth-page{\n  min-height:100vh;\n  width:100%;\n  display:flex;\n  justify-content:center;\n  align-items:flex-start;\n  padding:30px 22px 24px;\n  background:#fff;\n}\n.auth-flow{\n  width:min(100%,520px);\n  display:flex;\n  flex-direction:column;\n  align-items:stretch;\n  margin:0 auto;\n}\n.auth-illustration{\n  width:min(100%,490px);\n  height:350px;\n  margin:0 auto 8px;\n  display:grid;\n  place-items:center;\n}\n.auth-illustration svg{\n  display:block;\n  width:100%;\n  height:100%;\n  overflow:visible;\n}\n.auth-brand{\n  display:flex;\n  flex-direction:column;\n  align-items:center;\n  justify-content:center;\n  gap:5px;\n  margin:0 auto 17px;\n  text-align:center;\n}\n.auth-brand img{\n  display:block;\n  width:175px;\n  height:48px;\n  object-fit:contain;\n}\n.auth-brand-caption{\n  color:#8c97a8;\n  font:800 9px \"Manrope\",sans-serif;\n  letter-spacing:.17em;\n}\n.auth-form-area{width:100%}\n.auth-form-area>.card.narrow{\n  width:100%;\n  max-width:490px;\n  margin:0 auto;\n  padding:0;\n  border:0;\n  border-radius:0;\n  box-shadow:none;\n  background:transparent;\n}\n.auth-form-area .title{\n  margin:0 0 4px;\n  color:#1f2e49;\n  font-size:27px;\n  font-weight:750;\n  line-height:1.25;\n  text-align:center;\n  letter-spacing:-.035em;\n}\n.auth-form-area .muted{\n  color:#8a95a4;\n  font-size:12px;\n  line-height:1.6;\n  text-align:center;\n}\n.auth-form-area .auth-login-subtitle{margin:0 0 24px}\n.auth-form-area .auth-login-subtitle .inline{display:inline;padding:0;margin:0;vertical-align:baseline}\n.auth-login-form{margin:0}\n.auth-form-area .field{\n  position:relative;\n  margin:0;\n}\n.auth-form-area .field label{\n  position:absolute;\n  width:1px;height:1px;\n  padding:0;margin:-1px;\n  overflow:hidden;clip:rect(0,0,0,0);\n  white-space:nowrap;border:0;\n}\n.auth-form-area .field input,\n.auth-form-area .field select,\n.auth-form-area .field textarea{\n  width:100%;\n  min-height:57px;\n  padding:0 15px;\n  border:1px solid #d7dde6;\n  border-radius:3px;\n  background:#fff;\n  color:#33435d;\n  font-size:14px;\n  box-shadow:none;\n}\n.auth-form-area .field+.field input{border-top:0}\n.auth-form-area .field input::placeholder{color:#818b99;opacity:1}\n.auth-form-area .field input:focus,\n.auth-form-area .field select:focus,\n.auth-form-area .field textarea:focus{\n  position:relative;\n  z-index:1;\n  border-color:#2383ed;\n  box-shadow:0 0 0 2px rgba(35,131,237,.11);\n  outline:0;\n}\n.auth-form-area .check{\n  display:flex;\n  align-items:center;\n  gap:9px;\n  margin:18px 0 21px;\n  color:#8994a2;\n  font-size:12px;\n}\n.auth-form-area .check input{width:16px;height:16px;accent-color:#1678e8}\n.auth-form-area .btn.full{\n  width:100%;\n  min-height:58px;\n  border:1px solid #1476ed;\n  border-radius:4px;\n  background:#1678f2;\n  box-shadow:0 3px 7px rgba(22,120,242,.12);\n  color:#fff;\n  font-size:15px;\n  font-weight:750;\n}\n.auth-form-area .btn.full:hover{background:#0969dd;border-color:#0969dd}\n.auth-form-area .btn.secondary.full{\n  min-height:46px;\n  margin-top:12px;\n  background:#fff;\n  color:#2876c8;\n  border:1px solid #d9e2ed;\n  box-shadow:none;\n  font-size:12px;\n}\n.auth-form-area .actions{\n  margin:12px 0 0;\n  align-items:center;\n}\n.auth-form-area .actions.auth-login-links{margin-top:10px}\n.auth-form-area .link{font-size:12px;color:#287fd6}\n.auth-form-area .notice{\n  margin:16px 0 0;\n  padding:0;\n  border:0;\n  background:transparent;\n  color:#9aa4b1;\n  font-size:10px;\n  text-align:center;\n}\n.auth-form-area .notice.hide{display:none}\n.auth-form-area .password-rules{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}\n.auth-form-area .field .row{gap:10px}\n.auth-form-area .otp-boxes input{min-height:49px;border-radius:5px;border:1px solid #d7dde6}\n.auth-footer{\n  margin:26px auto 0;\n  text-align:center;\n  color:#a1aab7;\n  font:800 8px \"Manrope\",sans-serif;\n  letter-spacing:.15em;\n}\nbody.auth-shell .brandfoot{display:none}\n@media(max-width:680px){\n  .auth-page{padding:18px 16px 24px}\n  .auth-flow{width:min(100%,500px)}\n  .auth-illustration{height:clamp(205px,58vw,310px);margin-bottom:0}\n  .auth-brand{margin-bottom:14px}\n  .auth-brand img{width:155px;height:42px}\n  .auth-form-area .title{font-size:24px}\n  .auth-form-area .field input,\n  .auth-form-area .field select,\n  .auth-form-area .field textarea{min-height:53px;font-size:13px}\n  .auth-form-area .btn.full{min-height:54px}\n}\n@media(max-width:420px){\n  .auth-page{padding-inline:12px}\n  .auth-form-area .row{display:block}\n  .auth-form-area .password-rules{grid-template-columns:1fr}\n}\n\n/* Final overrides for legacy authentication selectors: match the square controls in the reference. */\nbody.auth-shell .auth-form-area .title{\n  color:#1f2e49;\n  font-size:27px;\n  font-weight:750;\n  line-height:1.25;\n  text-align:center;\n  letter-spacing:-.035em;\n}\nbody.auth-shell .auth-form-area .field{margin:0}\nbody.auth-shell .auth-form-area .field input,\nbody.auth-shell .auth-form-area .field select,\nbody.auth-shell .auth-form-area .field textarea{\n  height:auto;\n  min-height:57px;\n  border-radius:3px;\n  border:1px solid #d7dde6;\n  background-color:#fff;\n  padding:0 15px;\n  font-size:14px;\n  box-shadow:none;\n}\nbody.auth-shell .auth-form-area .auth-field input{\n  padding-left:15px;\n  background-image:none;\n  background-repeat:no-repeat;\n  background-position:initial;\n  background-size:initial;\n}\nbody.auth-shell .auth-login-form .field+.field input{border-top:0}\nbody.auth-shell .auth-form-area .btn.full{\n  min-height:58px;\n  border:1px solid #1476ed;\n  border-radius:4px;\n  background:#1678f2;\n  box-shadow:0 3px 7px rgba(22,120,242,.12);\n  font-size:15px;\n}\nbody.auth-shell .auth-form-area .btn.full:hover{background:#0969dd;border-color:#0969dd}\nbody.auth-shell .auth-form-area .actions{margin-top:12px}\nbody.auth-shell .auth-form-area .notice{\n  padding:0;\n  border:0;\n  background:transparent;\n  color:#9aa4b1;\n  font-size:10px;\n  text-align:center;\n}\n@media(max-width:680px){\n  body.auth-shell .auth-form-area .field input,\n  body.auth-shell .auth-form-area .field select,\n  body.auth-shell .auth-form-area .field textarea{min-height:53px;font-size:13px}\n  body.auth-shell .auth-form-area .btn.full{min-height:54px}\n}\n\n/* IDCHOICE unified visual system v2 */\n:root{--canvas:#f3f6fb;--surface:#fff;--surface-soft:#f7f9fd;--ink:#17243b;--ink-2:#35445d;--muted:#7b8799;--line:#e3e9f2;--brand:#2868d7;--brand-dark:#174da9;--brand-soft:#eaf1ff;--navy:#142b50;--navy-2:#1b3b68}\nbody{background:#f3f6fb;color:#17243b;font-family:\"Manrope\",\"IBM Plex Sans Thai\",system-ui,sans-serif}\n.top{height:76px;padding-inline:max(28px,calc((100vw - 1360px)/2));background:#fff;border-bottom:1px solid #e5ebf3;box-shadow:0 3px 16px rgba(25,49,86,.025)}\n.brand-logo{width:170px;height:58px}.secure-chip{background:#eef4ff;border-color:#dce7fa;color:#315d9e;border-radius:5px}\n.wrap{width:min(1360px,100%);padding:34px 34px 48px}\n.workspace-intro{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;margin:2px 0 28px;padding:5px 0 24px;border-bottom:1px solid #e2e8f1}\n.workspace-eyebrow{display:block;margin-bottom:12px;color:#6280a9;font-size:9px;font-weight:850;letter-spacing:.19em}\n.workspace-intro h1{margin:0;color:#17243b;font-size:clamp(27px,3vw,38px);font-weight:780;letter-spacing:-.055em;line-height:1.18}\n.workspace-intro p{margin:9px 0 0;color:#7c899d;font-size:13px}\n.workspace-intro-mark{display:flex;align-items:center;gap:10px;padding:10px 13px;border:1px solid #e1e8f2;background:#fff;color:#557096;font-size:10px;font-weight:850;letter-spacing:.14em}\n.workspace-intro-mark span{display:grid;place-items:center;width:32px;height:32px;background:#eaf1ff;color:#2868d7;font-size:11px}\n.workspace-intro-mark i{width:6px;height:6px;border-radius:50%;background:#28b58f;box-shadow:0 0 0 4px #e5f7f1}\n.workspace-caption{margin:0 0 13px;font-size:9px;letter-spacing:.16em;color:#94a0b1}\n.workspace-layout{display:grid;grid-template-columns:248px minmax(0,1fr);gap:20px;align-items:start}\n.section-tabs{display:flex;flex-direction:column;gap:4px;margin:0;padding:12px;border:1px solid #e1e8f1;border-radius:7px;background:#fff;box-shadow:0 8px 28px rgba(23,43,77,.035)}\n.section-tabs:before{padding:8px 10px 13px;color:#98a4b5;font-size:9px;letter-spacing:.17em}\n.section-tabs button{display:flex;align-items:center;gap:12px;min-height:46px;padding:10px 12px;border:1px solid transparent;border-radius:4px;color:#68768b;font-size:12px;font-weight:680;text-align:left}\n.section-tabs button:hover{background:#f5f8fd;color:#244b82}\n.section-tabs button.active{background:#edf3ff;border-color:#e3ecff;color:#245ebc;box-shadow:none}\n.section-tabs button.active:before{width:3px;height:22px;left:-1px;border-radius:0;background:#2c6cdb}\n.nav-icon{width:19px;height:19px;display:inline-grid;place-items:center;flex:0 0 19px;color:currentColor}\n.nav-icon svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round}\n.workspace-panel{min-width:0;min-height:480px;padding:31px 34px;border:1px solid #e1e8f1;border-radius:7px;background:#fff;box-shadow:0 8px 28px rgba(23,43,77,.035)}\n.workspace-head{padding-bottom:18px;border-bottom:1px solid #edf0f5;margin-bottom:22px}\n.workspace-head .title{font-size:25px;letter-spacing:-.045em}\n.card,.panel,.stat{border-radius:7px;box-shadow:0 7px 24px rgba(23,43,77,.035)}\n.field input,.field select,.field textarea,.btn,.tabs,.tabs button,.table-wrap{border-radius:5px}\n.btn{background:#2868d7;border-color:#2868d7;box-shadow:0 4px 10px rgba(40,104,215,.12)}\n.btn:hover{background:#174da9;border-color:#174da9}\nth{background:#f3f6fb}.brandfoot{padding-top:32px;letter-spacing:.16em}\n.dialog-layer{z-index:1000;background:rgba(14,29,52,.48);backdrop-filter:blur(7px)}\n.dialog-card{width:min(440px,calc(100vw - 32px));border:1px solid #e2e8f1;border-radius:9px;padding:29px;box-shadow:0 24px 80px rgba(8,23,48,.22)}\nbody.auth-shell{min-height:100vh;background:radial-gradient(ellipse at 12% 12%,rgba(118,169,226,.35),transparent 32%),linear-gradient(135deg,#eaf1fb 0%,#d9e7f8 48%,#c7dcf5 100%);color:#17243b}\nbody.auth-shell:before,body.auth-shell:after{display:none!important}\n#app:has(.auth-page){min-height:100vh}\n.auth-page{min-height:100vh;width:100%;display:grid;place-items:center;padding:38px 24px}\n.auth-card{width:min(1120px,100%);min-height:min(720px,calc(100vh - 76px));display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.92fr);overflow:hidden;border:1px solid rgba(255,255,255,.8);border-radius:10px;background:#fff;box-shadow:0 28px 85px rgba(25,61,111,.18),0 4px 18px rgba(25,61,111,.07)}\n.auth-form-area{display:flex;flex-direction:column;justify-content:center;width:100%;max-width:590px;margin:0 auto;padding:64px clamp(34px,5.5vw,76px)}\n.auth-brand{display:flex;flex-direction:column;align-items:flex-start;gap:4px;margin:0 0 58px;text-align:left}\n.auth-brand img{width:180px;height:54px;object-fit:contain;object-position:left center}\n.auth-brand-caption{font-size:8px;color:#8c9bb0;letter-spacing:.2em}\n.auth-form-area>.card.narrow{width:100%;max-width:430px;margin:0;padding:0;border:0;border-radius:0;background:transparent;box-shadow:none}\n.auth-form-area .title{margin:0 0 8px;color:#172b4b;font-size:clamp(30px,3.5vw,40px);font-weight:760;line-height:1.18;text-align:left;letter-spacing:-.055em}\n.auth-form-area .muted{color:#8491a4;font-size:12px;line-height:1.7;text-align:left}\n.auth-form-area .auth-login-subtitle{margin:0 0 35px}\n.auth-form-area .auth-login-subtitle .inline{color:#2868d7;font-weight:750}\n.auth-form-area .field{position:relative;margin:0 0 15px}\n.auth-form-area .field label{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}\n.auth-form-area .field input,.auth-form-area .field select,.auth-form-area .field textarea{width:100%;min-height:58px;padding:0 18px;border:1px solid #dce4ef;border-radius:5px;background:#f9fbfe;color:#253954;font-size:13px;box-shadow:none}\n.auth-form-area .field input::placeholder{color:#9aa7b8;opacity:1}\n.auth-form-area .field input:focus,.auth-form-area .field select:focus,.auth-form-area .field textarea:focus{border-color:#4e87dc;box-shadow:0 0 0 3px rgba(40,104,215,.11);outline:0}\n.auth-form-area .check{display:flex;align-items:center;gap:9px;margin:13px 0 23px;color:#7f8da1;font-size:11px}\n.auth-form-area .check input{width:16px;height:16px;accent-color:#2868d7}\n.auth-form-area .btn.full{width:100%;min-height:58px;border:1px solid #2868d7;border-radius:5px;background:#2868d7;box-shadow:0 8px 18px rgba(40,104,215,.2);color:#fff;font-size:14px;font-weight:760}\n.auth-form-area .btn.full:hover{background:#174da9;border-color:#174da9}\n.auth-form-area .btn.secondary.full{min-height:48px;margin-top:12px;border:1px solid #dce5f0;background:#fff;color:#315e9c;box-shadow:none;font-size:12px}\n.auth-form-area .actions{margin:13px 0 0;align-items:center}\n.auth-form-area .actions.auth-login-links{margin-top:13px}\n.auth-form-area .link{font-size:11px;color:#2868d7}\n.auth-form-area .notice{margin:17px 0 0;padding:12px 13px;border:1px solid #e4ebf4;border-radius:5px;background:#f7f9fc;color:#7b899d;font-size:10px;text-align:left}\n.auth-form-area .notice.hide{display:none}\n.auth-form-area .password-rules{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}\n.auth-form-area .field .row{gap:10px}\n.auth-form-area .otp-boxes input{min-height:49px;border-radius:5px;border:1px solid #d7dde6}\n.auth-footer{margin:35px 0 0;color:#a0aabd;text-align:left;font:750 8px \"Manrope\",sans-serif;letter-spacing:.16em}\n.auth-visual{position:relative;display:flex;align-items:center;justify-content:center;overflow:hidden;min-width:0;padding:42px;background:linear-gradient(145deg,#153c78 0%,#1d5cae 52%,#2879d8 100%);color:#fff}\n.auth-visual:before{content:\"\";position:absolute;width:560px;height:560px;right:-220px;top:-230px;border:1px solid rgba(255,255,255,.13);border-radius:50%;box-shadow:0 0 0 52px rgba(255,255,255,.035),0 0 0 105px rgba(255,255,255,.025)}\n.auth-visual:after{content:\"\";position:absolute;width:360px;height:360px;left:-190px;bottom:-190px;border:1px solid rgba(255,255,255,.12);border-radius:50%;box-shadow:0 0 0 42px rgba(255,255,255,.035)}\n.auth-visual-grid{position:absolute;inset:0;opacity:.11;background-image:linear-gradient(rgba(255,255,255,.28) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.28) 1px,transparent 1px);background-size:42px 42px;mask-image:linear-gradient(140deg,#000,transparent 75%)}\n.auth-visual-inner{position:relative;z-index:1;width:min(100%,500px);display:flex;flex-direction:column;align-items:stretch}\n.auth-visual-kicker{display:flex;align-items:center;gap:10px;color:#c6ddfa;font-size:9px;font-weight:800;letter-spacing:.19em}\n.auth-visual-kicker span{width:7px;height:7px;border-radius:50%;background:#72e1c2;box-shadow:0 0 0 5px rgba(114,225,194,.12)}\n.auth-illustration{width:100%;height:clamp(220px,28vw,340px);margin:22px auto 5px;display:grid;place-items:center}\n.auth-illustration svg{display:block;width:100%;height:100%;overflow:visible}\n.auth-visual-copy{max-width:410px;margin:5px 0 0 auto}\n.auth-visual-copy p{margin:0 0 12px;color:#b8d5fa;font-size:9px;font-weight:800;letter-spacing:.19em}\n.auth-visual-copy h2{margin:0 0 13px;color:#fff;font-size:clamp(25px,2.6vw,35px);font-weight:740;line-height:1.35;letter-spacing:-.045em}\n.auth-visual-copy span{display:block;color:#c7d9f0;font-size:12px;line-height:1.9}\n.auth-visual-foot{display:flex;justify-content:space-between;gap:12px;margin-top:40px;padding-top:16px;border-top:1px solid rgba(255,255,255,.2);color:#b7d0ef;font-size:8px;font-weight:800;letter-spacing:.17em}\nbody.auth-shell .brandfoot{display:none}\n@media(max-width:900px){.auth-card{grid-template-columns:minmax(0,1fr) minmax(0,.82fr)}.auth-form-area{padding:48px 34px}.auth-brand{margin-bottom:42px}.auth-visual{padding:28px}.auth-illustration{height:240px}}\n@media(max-width:760px){.top{height:66px;padding:0 16px}.wrap{padding:24px 16px 36px}.workspace-layout{grid-template-columns:1fr;gap:13px}.section-tabs{flex-direction:row;overflow-x:auto;scrollbar-width:thin;padding:7px}.section-tabs:before{display:none}.section-tabs button{flex:0 0 auto;min-height:43px}.workspace-panel{min-height:360px;padding:22px 19px}.stats{grid-template-columns:repeat(2,minmax(0,1fr))}.auth-page{padding:16px 12px}.auth-card{width:min(100%,540px);min-height:0;grid-template-columns:1fr;border-radius:8px}.auth-form-area{order:1;padding:35px 25px 30px}.auth-brand{margin-bottom:34px}.auth-brand img{width:155px;height:47px}.auth-form-area .title{font-size:29px}.auth-form-area .auth-login-subtitle{margin-bottom:26px}.auth-visual{order:2;min-height:330px;padding:25px 24px 22px}.auth-illustration{height:190px;margin:8px auto 0}.auth-visual-copy{margin:0 auto;text-align:center}.auth-visual-copy h2{font-size:23px}.auth-visual-foot{margin-top:22px}.auth-footer{margin-top:27px}}\n@media(max-width:420px){.workspace-intro{align-items:flex-start}.workspace-intro-mark{display:none}.workspace-panel{padding:20px 17px}.auth-form-area{padding:30px 19px 25px}.auth-visual{min-height:300px}.auth-illustration{height:160px}.auth-form-area .row{display:block}.auth-form-area .password-rules{grid-template-columns:1fr}.dialog-card{padding:23px}}\n@media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;transition-duration:.01ms!important;animation-duration:.01ms!important}}\n\n\n/* IDCHOICE unified visual system — 2026 */\n:root{\n  --brand:#256fe5;\n  --brand-dark:#174fb8;\n  --brand-soft:#edf4ff;\n  --canvas:#f4f7fc;\n  --ink:#162744;\n  --ink-2:#33445f;\n  --line:#e2eaf4;\n}\nhtml{scroll-padding-top:86px}\nbody{background:radial-gradient(ellipse at 12% 0%,rgba(220,235,255,.38),transparent 36%),var(--canvas)}\n.top{\n  height:70px;padding:0 max(20px,calc((100vw - 1440px)/2));\n  background:rgba(255,255,255,.94);border-bottom:1px solid #e4ebf5;\n  box-shadow:0 4px 22px rgba(17,47,91,.035);backdrop-filter:blur(18px)\n}\n.brand-logo{width:164px;height:54px}\n.secure-chip{border-radius:999px;background:#eef5ff;border-color:#dbe8fb;color:#285da9}\n.secure-chip i{background:#20b58b;box-shadow:0 0 0 3px #dff8ef}\n.wrap{width:min(1460px,100%);padding:26px 30px 44px}\n.workspace-hero{\n  position:relative;isolation:isolate;overflow:hidden;display:grid;\n  grid-template-columns:minmax(0,1.08fr) minmax(340px,.92fr);\n  align-items:center;min-height:228px;margin:0 0 23px;padding:26px 34px;\n  border:1px solid #dce8f7;border-radius:18px;\n  background:linear-gradient(112deg,#eaf3ff 0%,#dceaff 48%,#eaf4ff 100%);\n  box-shadow:0 12px 34px rgba(37,84,149,.065)\n}\n.workspace-hero:before{\n  content:\"\";position:absolute;z-index:-1;width:420px;height:420px;right:18%;top:-310px;\n  border:1px solid rgba(48,112,196,.16);border-radius:50%;\n  box-shadow:0 0 0 34px rgba(48,112,196,.035),0 0 0 72px rgba(48,112,196,.025)\n}\n.workspace-hero:after{\n  content:\"\";position:absolute;z-index:-1;width:280px;height:280px;left:-180px;bottom:-220px;\n  border:1px solid rgba(48,112,196,.16);border-radius:50%;\n  box-shadow:0 0 0 30px rgba(48,112,196,.04)\n}\n.workspace-hero-copy{position:relative;z-index:2;max-width:620px}\n.workspace-hero-eyebrow{display:block;margin-bottom:13px;color:#4777b6;font-size:9px;font-weight:850;letter-spacing:.19em}\n.workspace-hero h1{margin:0;color:#142d52;font-size:clamp(26px,3vw,37px);font-weight:800;line-height:1.17;letter-spacing:-.05em}\n.workspace-hero p{max-width:540px;margin:11px 0 0;color:#607792;font-size:13px;line-height:1.8}\n.workspace-hero-meta{display:flex;align-items:center;gap:20px;margin-top:23px;color:#6c83a0;font-size:8px;font-weight:850;letter-spacing:.14em}\n.workspace-hero-meta span{display:flex;align-items:center;gap:8px}\n.workspace-hero-meta i{width:7px;height:7px;border-radius:50%;background:#20b58b;box-shadow:0 0 0 4px rgba(32,181,139,.13)}\n.workspace-hero-art{position:relative;z-index:1;display:flex;justify-content:center;align-items:center;min-width:0;height:196px}\n.workspace-hero-art img{display:block;width:100%;height:100%;object-fit:contain;object-position:center;filter:drop-shadow(0 12px 16px rgba(34,92,160,.12))}\n.workspace-caption{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:0 0 14px;color:#91a0b5;font-size:8px;font-weight:850;letter-spacing:.16em}\n.workspace-caption span:last-child{color:#9aa8ba}\n.workspace-layout{\n  display:grid;grid-template-columns:246px minmax(0,1fr);\n  align-items:start;gap:20px\n}\n.section-tabs{\n  position:sticky;top:88px;display:flex;flex-direction:column;align-items:stretch;\n  width:100%;gap:5px;margin:0;padding:12px;overflow:visible;\n  border:1px solid #e0e8f3;border-radius:14px;background:#fff;\n  box-shadow:0 8px 28px rgba(22,47,84,.045)\n}\n.section-tabs::before{display:block;padding:8px 10px 14px;color:#9aa8ba;font-size:8px;font-weight:850;letter-spacing:.17em}\n.user-section-tabs::before{content:\"YOUR WORKSPACE\"}\n.admin-section-tabs::before{content:\"ADMIN CONSOLE\"}\n.section-tabs button{\n  display:flex;align-items:center;justify-content:flex-start;gap:11px;\n  flex:0 0 auto;width:100%;min-width:0;min-height:45px;padding:10px 12px;\n  border:1px solid transparent;border-radius:9px;background:transparent;\n  color:#657790;font-size:11px;font-weight:700;line-height:1.4;text-align:left\n}\n.section-tabs button:hover{background:#f4f8ff;color:#245fae}\n.section-tabs button.active{\n  border-color:#dbe9fb;background:#edf4ff;color:#205eb5;\n  box-shadow:inset 3px 0 0 #347fe7;font-weight:850\n}\n.section-tabs .nav-icon{width:17px;height:17px;flex:none;stroke:currentColor;stroke-width:1.8}\n.workspace-panel{\n  min-width:0;min-height:490px;margin:0;padding:30px 32px;\n  border:1px solid #e2eaf4;border-radius:16px;background:#fff;\n  box-shadow:0 9px 30px rgba(20,44,81,.04)\n}\n.workspace-panel h2{color:#172c4d;font-size:23px;letter-spacing:-.045em}\n.workspace-panel h3{color:#243d60}\n.card,.panel,.stat{border-color:#e2eaf4;border-radius:14px;box-shadow:0 8px 26px rgba(20,44,81,.04)}\n.field input,.field select,.field textarea{\n  border-radius:10px;border-color:#dce6f2;background:#fbfcff\n}\n.field input:focus,.field select:focus,.field textarea:focus{\n  border-color:#3a82e8;box-shadow:0 0 0 3px rgba(58,130,232,.13)\n}\n.btn{min-height:43px;border-radius:10px;background:linear-gradient(135deg,#347ee9,#235fc9);border-color:#2c6ed7}\n.btn:hover{background:linear-gradient(135deg,#286ed6,#174fae);border-color:#174fae}\n.btn.secondary{background:#fff;border-color:#d8e3f1;color:#365678}\n.btn.secondary:hover{background:#f2f7ff;border-color:#c7d9ef}\n.table-wrap{border-radius:12px;border-color:#e0e8f3}\nth{background:#f4f7fc;color:#617590}\ntr:hover td{background:#f7faff}\n.dialog-card{\n  border:1px solid #dce6f3;border-top:4px solid #2d73df;\n  border-radius:16px;box-shadow:0 30px 90px rgba(12,35,75,.25)\n}\n.dialog-symbol{border-radius:12px;background:#eef5ff;border-color:#d7e6fb}\n.auth-page{\n  min-height:100vh;min-height:100dvh;padding:34px 22px;\n  background:\n    radial-gradient(ellipse at 14% 20%,rgba(80,146,233,.42),transparent 32%),\n    radial-gradient(ellipse at 88% 78%,rgba(23,88,186,.48),transparent 36%),\n    linear-gradient(135deg,#0d2857 0%,#16488c 52%,#0b2d68 100%)\n}\n.auth-card{\n  display:grid;grid-template-columns:minmax(0,.96fr) minmax(0,1.04fr);\n  width:min(1160px,100%);min-height:min(740px,calc(100vh - 68px));\n  min-height:min(740px,calc(100dvh - 68px));margin:0;\n  padding:0;border:1px solid rgba(255,255,255,.85);border-radius:20px;\n  overflow:hidden;background:#fff;box-shadow:0 32px 100px rgba(3,20,52,.35)\n}\n.auth-form-area{\n  min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;\n  padding:clamp(30px,4.7vw,58px) clamp(24px,4vw,52px);background:#fff\n}\nbody.auth-shell .auth-form-area>.card.narrow{width:100%;max-width:440px;margin:0;padding:0;border:0;border-radius:0;box-shadow:none;background:transparent}\n.auth-brand{width:100%;max-width:440px;margin:0 auto 36px;display:flex;flex-direction:column;align-items:flex-start;gap:7px}\n.auth-brand img{display:block;width:166px;height:49px;object-fit:contain;object-position:left center}\n.auth-brand-caption{color:#9ba8ba;font-size:8px;font-weight:850;letter-spacing:.18em}\nbody.auth-shell .auth-form-area .title{margin:0 0 10px;color:#172b4a;font-size:clamp(28px,3vw,35px);font-weight:800;line-height:1.2;letter-spacing:-.05em}\nbody.auth-shell .auth-form-area .muted{color:#788ba4;font-size:12px;line-height:1.8}\nbody.auth-shell .auth-form-area .auth-login-subtitle{margin:0 0 24px}\nbody.auth-shell .auth-form-area .field{margin:18px 0}\nbody.auth-shell .auth-form-area .field label{display:block;margin-bottom:8px;color:#49617e;font-size:11px;font-weight:750}\nbody.auth-shell .auth-form-area .field input,\nbody.auth-shell .auth-form-area .field select,\nbody.auth-shell .auth-form-area .field textarea{\n  height:51px;border:1px solid #dce6f2;border-radius:10px;background:#f8fbff;\n  color:#1b3151;padding:0 14px;font-size:13px\n}\nbody.auth-shell .auth-form-area .field input:focus{border-color:#3a82e8;box-shadow:0 0 0 3px rgba(58,130,232,.13)}\nbody.auth-shell .auth-form-area .auth-field input{padding-left:46px}\nbody.auth-shell .auth-form-area .check{margin:15px 0 18px;color:#6f829a;font-size:11px}\nbody.auth-shell .auth-form-area .btn.full{width:100%;min-height:49px;margin-top:4px;font-size:12px}\nbody.auth-shell .auth-form-area #passkeyLogin{margin-top:12px}\nbody.auth-shell .auth-form-area .auth-login-links{margin-top:13px}\nbody.auth-shell .auth-form-area .notice{font-size:11px;line-height:1.7}\n.auth-footer{width:100%;max-width:440px;margin:28px auto 0;color:#a2afbf;font-size:8px;font-weight:850;letter-spacing:.15em}\n.auth-visual{\n  position:relative;isolation:isolate;display:flex;align-items:center;justify-content:center;\n  overflow:hidden;min-width:0;padding:clamp(24px,4vw,48px);\n  background:\n    radial-gradient(ellipse at 52% 35%,rgba(85,166,255,.48),transparent 45%),\n    linear-gradient(145deg,#0f3a80 0%,#1760b8 54%,#0c3a86 100%);color:#fff\n}\n.auth-visual:before{\n  content:\"\";position:absolute;z-index:-1;width:540px;height:540px;right:-230px;top:-245px;\n  border:1px solid rgba(255,255,255,.16);border-radius:50%;\n  box-shadow:0 0 0 50px rgba(255,255,255,.045),0 0 0 100px rgba(255,255,255,.025)\n}\n.auth-visual:after{\n  content:\"\";position:absolute;z-index:-1;width:390px;height:390px;left:-210px;bottom:-235px;\n  border:1px solid rgba(255,255,255,.15);border-radius:50%;\n  box-shadow:0 0 0 42px rgba(255,255,255,.035)\n}\n.auth-visual-inner{position:relative;z-index:1;width:min(100%,510px);display:flex;flex-direction:column;align-items:stretch}\n.auth-visual-kicker{display:flex;align-items:center;gap:10px;color:#c7defb;font-size:8px;font-weight:850;letter-spacing:.19em}\n.auth-visual-kicker span{width:7px;height:7px;border-radius:50%;background:#62e0bd;box-shadow:0 0 0 5px rgba(98,224,189,.13)}\n.auth-hero-image{\n  display:block;width:100%;height:clamp(235px,30vw,385px);margin:9px auto 2px;\n  object-fit:contain;object-position:center;filter:drop-shadow(0 14px 22px rgba(0,14,49,.15))\n}\n.auth-visual-copy{max-width:430px;margin:4px 0 0 auto}\n.auth-visual-copy p{margin:0 0 8px;color:#b9d8ff;font-size:8px;font-weight:850;letter-spacing:.19em}\n.auth-visual-copy h2{margin:0 0 9px;color:#fff;font-size:clamp(24px,2.6vw,34px);font-weight:800;line-height:1.3;letter-spacing:-.045em}\n.auth-visual-copy span{display:block;color:#c9dcf4;font-size:11px;line-height:1.9}\n.auth-visual-foot{display:flex;justify-content:space-between;gap:12px;margin-top:23px;padding-top:13px;border-top:1px solid rgba(255,255,255,.19);color:#bdd4f0;font-size:8px;font-weight:850;letter-spacing:.16em}\n.auth-illustration{display:none!important}\nbutton:focus-visible,a:focus-visible{outline:3px solid rgba(58,130,232,.3);outline-offset:2px}\n@media(max-width:1050px){\n  .workspace-hero{grid-template-columns:minmax(0,1.1fr) minmax(260px,.9fr);padding:23px 26px}\n  .workspace-layout{grid-template-columns:220px minmax(0,1fr);gap:15px}\n  .workspace-panel{padding:25px}\n  .auth-form-area{padding:34px 28px}\n  .auth-visual{padding:28px}\n}\n@media(max-width:780px){\n  .top{height:64px;padding:0 16px}\n  .wrap{padding:20px 15px 32px}\n  .workspace-hero{grid-template-columns:minmax(0,1fr) 230px;min-height:192px;padding:20px}\n  .workspace-hero-art{height:165px}\n  .workspace-hero-meta{margin-top:15px}\n  .workspace-layout{grid-template-columns:minmax(0,1fr);gap:13px}\n  .section-tabs{position:static;flex-direction:row;overflow-x:auto;scrollbar-width:thin;padding:7px;gap:4px}\n  .section-tabs::before{display:none}\n  .section-tabs button{flex:0 0 auto;width:auto;min-width:120px;min-height:43px;justify-content:center;padding:9px 11px}\n  .workspace-panel{min-height:380px;padding:22px 19px}\n  .stats{grid-template-columns:repeat(2,minmax(0,1fr))}\n  .auth-page{padding:18px 12px}\n  .auth-card{width:min(100%,620px);min-height:0;grid-template-columns:minmax(0,1fr);border-radius:16px}\n  .auth-form-area{order:1;padding:32px 27px 28px}\n  .auth-brand{margin-bottom:27px}\n  .auth-visual{order:2;min-height:385px;padding:24px}\n  .auth-hero-image{height:225px}\n  .auth-visual-copy{margin:0 auto;text-align:center}\n  .auth-visual-copy h2{font-size:24px}\n  .auth-visual-foot{margin-top:18px}\n  .auth-footer{margin-top:23px}\n}\n@media(max-width:540px){\n  .top-right{gap:6px}\n  .top-right>small{display:none}\n  .brand-logo{width:145px;height:48px}\n  .workspace-hero{grid-template-columns:minmax(0,1fr);padding:22px 20px 13px}\n  .workspace-hero-art{grid-row:1;height:160px;margin:-12px 0 0}\n  .workspace-hero-copy{grid-row:2}\n  .workspace-hero h1{font-size:27px}\n  .workspace-hero-meta{flex-wrap:wrap;gap:10px}\n  .workspace-caption span:last-child{display:none}\n  .workspace-panel{padding:20px 16px}\n  .auth-form-area{padding:28px 19px 25px}\n  .auth-brand{margin-bottom:23px}\n  .auth-form-area .row{display:block}\n  .auth-form-area .password-rules{grid-template-columns:1fr}\n  .auth-visual{min-height:340px;padding:19px}\n  .auth-hero-image{height:185px}\n  .auth-visual-foot{font-size:7px}\n  .dialog-card{padding:23px}\n}\n@media(prefers-reduced-motion:reduce){\n  *,*::before,*::after{scroll-behavior:auto!important;transition-duration:.01ms!important;animation-duration:.01ms!important}\n}\n";
const CLIENT = "(function () {\n  var app = document.getElementById(\"app\");\n  var modalQueue=Promise.resolve();\n  function runModal(options){\n    return new Promise(function(resolve){\n      var layer=document.createElement(\"div\");layer.className=\"dialog-layer\";\n      var card=document.createElement(\"section\");card.className=\"dialog-card\";card.dataset.tone=options.tone||\"info\";card.setAttribute(\"role\",options.kind===\"confirm\"?\"alertdialog\":\"dialog\");card.setAttribute(\"aria-modal\",\"true\");\n      var head=document.createElement(\"div\");head.className=\"dialog-head\";\n      var symbol=document.createElement(\"div\");symbol.className=\"dialog-symbol\";\n      symbol.innerHTML=options.tone===\"danger\"?\"<svg viewBox='0 0 24 24'><path d='M12 3 22 21H2L12 3Z'/><path d='M12 9v5m0 3h.01'/></svg>\":\"<svg viewBox='0 0 24 24'><path d='M4 12h16M12 4l8 8-8 8'/></svg>\";\n      var copyWrap=document.createElement(\"div\");copyWrap.className=\"dialog-content\";\n      var title=document.createElement(\"div\");title.className=\"dialog-title\";title.textContent=options.title||\"IDCHOICE\";\n      var copy=document.createElement(\"p\");copy.className=\"dialog-copy\";copy.textContent=String(options.message||\"\");\n      copyWrap.append(title,copy);head.append(symbol,copyWrap);card.append(head);\n      var input=null;\n      if(options.kind===\"input\"){\n        input=document.createElement(\"input\");input.className=\"dialog-input\";input.type=options.inputType||\"text\";input.autocomplete=options.autocomplete||\"off\";input.placeholder=options.placeholder||\"\";input.value=options.value||\"\";\n        if(options.inputMode)input.inputMode=options.inputMode;if(options.maxLength)input.maxLength=options.maxLength;if(options.pattern)input.pattern=options.pattern;\n        card.append(input);\n      }\n      var actions=document.createElement(\"div\");actions.className=\"dialog-actions\";\n      function finish(value){layer.remove();document.body.classList.remove(\"dialog-open\");resolve(value);}\n      if(options.kind===\"confirm\"||options.kind===\"input\"){\n        var cancel=document.createElement(\"button\");cancel.type=\"button\";cancel.className=\"btn secondary\";cancel.textContent=options.cancelLabel||\"ยกเลิก\";cancel.onclick=function(){finish(options.kind===\"confirm\"?false:null);};actions.append(cancel);\n      }\n      var submit=document.createElement(\"button\");submit.type=\"button\";submit.className=\"btn\"+(options.tone===\"danger\"?\" danger\":\"\");submit.textContent=options.submitLabel||(options.kind===\"confirm\"?\"ยืนยัน\":options.kind===\"input\"?\"ดำเนินการ\":\"ตกลง\");\n      submit.onclick=function(){finish(options.kind===\"confirm\"?true:options.kind===\"input\"?input.value:true);};actions.append(submit);card.append(actions);layer.append(card);\n      layer.addEventListener(\"click\",function(e){if(e.target===layer&&options.kind!==\"confirm\"&&options.kind!==\"input\")finish(true);});\n      layer.addEventListener(\"keydown\",function(e){if(e.key===\"Escape\"){e.preventDefault();finish(options.kind===\"confirm\"?false:null);}else if(e.key===\"Enter\"&&input){e.preventDefault();submit.click();}});\n      document.body.append(layer);document.body.classList.add(\"dialog-open\");(input||submit).focus();\n    });\n  }\n  function queueModal(options){var task=function(){return runModal(options);};var next=modalQueue.then(task,task);modalQueue=next.then(function(){},function(){});return next;}\n  function showMessage(message,options){return queueModal({kind:\"message\",title:options&&options.title||\"แจ้งให้ทราบ\",message:String(message==null?\"\":message),tone:options&&options.tone||\"info\",submitLabel:\"ปิด\"});}\n  function askConfirm(message,options){return queueModal({kind:\"confirm\",title:options&&options.title||\"ยืนยันการทำรายการ\",message:String(message||\"\"),tone:options&&options.tone||\"info\",submitLabel:options&&options.submitLabel||\"ยืนยัน\",cancelLabel:\"ยกเลิก\"});}\n  function askInput(message,options){options=options||{};return queueModal({kind:\"input\",title:options.title||\"ยืนยันตัวตน\",message:String(message||\"\"),tone:options.tone||\"info\",inputType:options.type||\"text\",inputMode:options.inputMode||\"\",maxLength:options.maxLength||0,pattern:options.pattern||\"\",autocomplete:options.autocomplete||\"off\",placeholder:options.placeholder||\"\",submitLabel:options.submitLabel||\"ยืนยัน\",cancelLabel:\"ยกเลิก\"});}\n  window.alert=function(message){showMessage(message);};\n\n  var requestedNext = new URLSearchParams(location.search).get(\"next\") || \"\";\n  var postAuthPath = requestedNext === \"/demo/dashboard\" || (requestedNext.indexOf(\"/oauth/authorize?\") === 0 && requestedNext.indexOf(\"\\\\\") < 0 && requestedNext.indexOf(\"//\") !== 0) ? requestedNext : \"\"; \n  function completeUserLogin(){ if(postAuthPath){ location.href=postAuthPath; } else { userHome(); } }\n  var phoneCountries = __PHONE_COUNTRIES_JSON__;\n  var adminMode = location.pathname === \"/dashboard\" || location.pathname.indexOf(\"/admin/setup/\") === 0;\n  var setupToken = location.pathname.indexOf(\"/admin/setup/\") === 0 ? location.pathname.split(\"/\").pop() : \"\";\n  var resetToken = location.pathname.indexOf(\"/reset-password/\") === 0 ? decodeURIComponent(location.pathname.slice(\"/reset-password/\".length)) : \"\";\n  function statusIcon(ok) {\n    return '<svg class=\"status-icon\" viewBox=\"0 0 16 16\" aria-hidden=\"true\">' +\n      (ok ? '<path d=\"m3 8.5 3.2 3.1L13 4.8\"/>' : '<path d=\"m4 4 8 8m0-8-8 8\"/>') +\n      '</svg>';\n  }\n  function esc(v) { return String(v == null ? \"\" : v).replace(/[&<>\"\\x27]/g, function (c) { if (c === \"&\") return \"&amp;\"; if (c === \"<\") return \"&lt;\"; if (c === \">\") return \"&gt;\"; if (c.charCodeAt(0) === 34) return \"&quot;\"; return \"&#39;\"; }); }\n  function b64urlToBuffer(v){var s=String(v||\"\").replace(/-/g,\"+\").replace(/_/g,\"/\");while(s.length%4)s+=\"=\";var r=atob(s),o=new Uint8Array(r.length);for(var i=0;i<r.length;i++)o[i]=r.charCodeAt(i);return o.buffer;}\n  function bufferToB64url(v){var b=new Uint8Array(v),r=\"\";for(var i=0;i<b.length;i++)r+=String.fromCharCode(b[i]);return btoa(r).replace(/\\\\+/g,\"-\").replace(/\\\\//g,\"_\").replace(/=+$/g,\"\");}\n  function publicKeyOptions(o){var x=Object.assign({},o);if(x.challenge)x.challenge=b64urlToBuffer(x.challenge);if(x.user&&x.user.id)x.user=Object.assign({},x.user,{id:b64urlToBuffer(x.user.id)});[\"allowCredentials\",\"excludeCredentials\"].forEach(function(k){if(Array.isArray(x[k]))x[k]=x[k].map(function(v){return Object.assign({},v,{id:b64urlToBuffer(v.id)});});});return x;}\n  function credentialPayload(c){var r={clientDataJSON:bufferToB64url(c.response.clientDataJSON)};if(c.response.attestationObject){r.attestationObject=bufferToB64url(c.response.attestationObject);r.transports=c.response.getTransports?c.response.getTransports():[];}else{r.authenticatorData=bufferToB64url(c.response.authenticatorData);r.signature=bufferToB64url(c.response.signature);r.userHandle=c.response.userHandle?bufferToB64url(c.response.userHandle):null;}return {id:c.id,rawId:bufferToB64url(c.rawId),response:r};}\n  function createPasskeyForCurrentUser(){if(!window.PublicKeyCredential||!navigator.credentials||!navigator.credentials.create)return Promise.reject(new Error(\"อุปกรณ์นี้ไม่รองรับ Passkey\"));return api(\"/api/user/passkeys/register/options\",\"POST\",{}).then(function(d){return navigator.credentials.create({publicKey:publicKeyOptions(d.publicKey)}).then(function(c){if(!c)throw new Error(\"ยกเลิกการเพิ่ม Passkey\");var p=credentialPayload(c);return api(\"/api/user/passkeys/register/verify\",\"POST\",{challenge:d.publicKey.challenge,deviceName:(navigator.userAgentData&&navigator.userAgentData.platform)||\"อุปกรณ์นี้\",id:p.id,rawId:p.rawId,response:p.response});});});}\n  function passkeyLogin(){if(!window.PublicKeyCredential||!navigator.credentials||!navigator.credentials.get){notice(\"อุปกรณ์นี้ไม่รองรับ Passkey\");return;}var b=document.getElementById(\"passkeyLogin\");if(b){b.disabled=true;b.textContent=\"กำลังตรวจสอบ...\";}api(\"/api/auth/passkey/options\",\"POST\",{}).then(function(d){return navigator.credentials.get({publicKey:publicKeyOptions(d.publicKey)}).then(function(c){if(!c)throw new Error(\"ยกเลิกการเข้าสู่ระบบ\");var p=credentialPayload(c);return api(\"/api/auth/passkey/verify\",\"POST\",{challenge:d.publicKey.challenge,remember:!!(document.querySelector('[name=\\\"remember\\\"]')&&document.querySelector('[name=\\\"remember\\\"]').checked),id:p.id,rawId:p.rawId,response:p.response});});}).then(function(r){if(r.mfaRequired)mfaChallenge();else completeUserLogin();}).catch(function(e){notice(e.message||\"ไม่สามารถเข้าสู่ระบบด้วย Passkey ได้\");}).finally(function(){if(b){b.disabled=false;b.textContent=\"เข้าสู่ระบบด้วยพาสคีย์\";}});}\n  function api(path, method, data) {\n    return fetch(path, { method: method || \"GET\", credentials: \"same-origin\", headers: data ? { \"Content-Type\": \"application/json\" } : {}, body: data ? JSON.stringify(data) : undefined })\n      .then(function (r) { return r.json().then(function (j) { if (!r.ok || j.ok === false) throw new Error(j.message || \"ไม่สามารถทำรายการได้\"); return j; }); });\n  }\n  function header() {\n    return '<header class=\"top\"><a class=\"brand\" href=\"/\" aria-label=\"IDCHOICE หน้าหลัก\"><img class=\"brand-logo\" src=\"__IDCHOICE_LOGO__\" alt=\"IDCHOICE\"></a><div class=\"top-right\"><span class=\"secure-chip\"><i></i> SECURE IDENTITY</span><small>' + (adminMode ? \"ADMIN WORKSPACE\" : \"PERSONAL WORKSPACE\") + '</small></div></header>';\n  }\n  function shell(content) {\n    var authPage = content.indexOf('class=\"card narrow') !== -1;\n    var heroImage = \"https://i.ibb.co/WW3JcXhs/file-000000002b38921188b7093cc8c1be6e.png\";\n    document.body.classList.toggle(\"auth-shell\", authPage);\n    if (authPage) {\n      var logo = '<div class=\"auth-brand\"><img src=\"__IDCHOICE_LOGO__\" alt=\"IDCHOICE\"><span class=\"auth-brand-caption\">IDENTITY PLATFORM</span></div>';\n      app.innerHTML = '<main class=\"auth-page\"><section class=\"auth-card\"><div class=\"auth-form-area\">' + logo + content + '<div class=\"auth-footer\">YOUR IDENTITY · YOUR CHOICE</div></div><aside class=\"auth-visual\"><div class=\"auth-visual-grid\"></div><div class=\"auth-visual-inner\"><div class=\"auth-visual-kicker\"><span></span> PRIVATE BY DESIGN</div><img class=\"auth-hero-image\" src=\"' + heroImage + '\" alt=\"ภาพประกอบระบบยืนยันตัวตนและความปลอดภัยของ IDCHOICE\"><div class=\"auth-visual-copy\"><p>IDENTITY, REIMAGINED</p><h2>ตัวตนดิจิทัล<br>ที่คุณควบคุมได้</h2><span>จัดการข้อมูลและสิทธิ์การเชื่อมต่ออย่างมั่นใจ ปลอดภัย และเป็นส่วนตัวในทุกขั้นตอน</span></div><div class=\"auth-visual-foot\"><span>SECURE ACCESS</span><span>01 / IDCHOICE</span></div></div></aside></section></main>';\n      return;\n    }\n    var hero = '<section class=\"workspace-hero\" aria-label=\"IDCHOICE identity platform\"><div class=\"workspace-hero-copy\"><span class=\"workspace-hero-eyebrow\">IDENTITY PLATFORM / PRIVATE BY DESIGN</span><h1>พื้นที่จัดการตัวตน</h1><p>จัดการข้อมูลส่วนตัวและสิทธิ์การเชื่อมต่อของคุณได้ในพื้นที่เดียว</p><div class=\"workspace-hero-meta\"><span><i></i> SECURE WORKSPACE</span><span>YOUR DATA. YOUR RULES.</span></div></div><div class=\"workspace-hero-art\"><img src=\"' + heroImage + '\" alt=\"\" fetchpriority=\"high\"></div></section>';\n    var caption = '<div class=\"workspace-caption\"><span>IDCHOICE / IDENTITY PLATFORM</span><span>YOUR DATA. YOUR RULES.</span></div>';\n    app.innerHTML = header() + '<main class=\"wrap\">' + hero + caption + content + '</main><div class=\"brandfoot\">IDCHOICE <span>·</span> YOUR IDENTITY. YOUR CHOICE.</div>';\n  }\n  function notice(text, kind) { var el = document.getElementById(\"message\"); if (el) { el.className = \"notice \" + (kind || \"error\"); el.textContent = text; } }\n  function loginView() {\n    if (adminMode) {\n      shell('<section class=\"card narrow auth-login-card\"><h1 class=\"title\">เข้าสู่ระบบผู้ดูแลระบบ</h1><p class=\"muted\">ยืนยันตัวตนเพื่อเข้าสู่ระบบจัดการ IDCHOICE</p><div id=\"message\" class=\"notice hide\"></div><form id=\"loginForm\" class=\"auth-login-form\"><div class=\"field auth-field auth-user\"><label>รหัสยืนยันตัวตน</label><input name=\"identityCode\" type=\"password\" autocomplete=\"off\" placeholder=\"รหัสยืนยันตัวตน\" required></div><div class=\"field auth-field auth-password\"><label>PIN ยืนยันตัวตน (8 หลัก)</label><input name=\"pin\" type=\"password\" inputmode=\"numeric\" pattern=\"[0-9]{8}\" maxlength=\"8\" placeholder=\"PIN 8 หลัก\" required></div><label class=\"check\"><input type=\"checkbox\" name=\"remember\"> จดจำการเข้าสู่ระบบ</label><button class=\"btn full\">เข้าสู่ระบบ</button></form></section>');\n      document.getElementById(\"loginForm\").onsubmit = function (e) { e.preventDefault(); var f = new FormData(e.target); api(\"/api/auth/admin/login\", \"POST\", { identityCode: f.get(\"identityCode\"), pin: f.get(\"pin\"), remember: f.get(\"remember\") === \"on\" }).then(adminHome).catch(function (x) { notice(x.message); }); };\n    } else {\n      shell('<section class=\"card narrow auth-login-card\"><h1 class=\"title auth-login-title\">เข้าสู่ระบบ</h1><p class=\"muted auth-login-subtitle\">ยังไม่มีบัญชี? <button class=\"link inline\" id=\"registerLink\">สมัครสมาชิก</button></p><div id=\"message\" class=\"notice hide\"></div><form id=\"loginForm\" class=\"auth-login-form\"><div class=\"field auth-field auth-user\"><label>อีเมลหรือชื่อผู้ใช้</label><input name=\"identifier\" autocomplete=\"username\" placeholder=\"อีเมลหรือชื่อผู้ใช้\" required></div><div class=\"field auth-field auth-password\"><label>รหัสผ่าน</label><input name=\"password\" type=\"password\" autocomplete=\"current-password\" placeholder=\"รหัสผ่าน\" required></div><label class=\"check\"><input type=\"checkbox\" name=\"remember\"> จดจำการเข้าสู่ระบบ</label><button class=\"btn full\">เข้าสู่ระบบ</button></form><button class=\"btn secondary full\" type=\"button\" id=\"passkeyLogin\">เข้าสู่ระบบด้วยพาสคีย์</button><div class=\"actions auth-login-links\"><span></span><button class=\"link\" id=\"forgotLink\">ลืมรหัสผ่าน?</button></div><div class=\"notice\">สามารถเปิดใช้การยืนยันตัวตนสองชั้นได้จากการตั้งค่าความปลอดภัย</div></section>');\n      document.getElementById(\"loginForm\").onsubmit = function (e) { e.preventDefault(); var f = new FormData(e.target); api(\"/api/auth/login\", \"POST\", { identifier: f.get(\"identifier\"), password: f.get(\"password\"), remember: f.get(\"remember\") === \"on\" }).then(function (x) { if (x.mfaRequired) mfaChallenge(); else completeUserLogin(); }).catch(function (x) { notice(x.message); }); };\n      document.getElementById(\"passkeyLogin\").onclick = passkeyLogin;\n      document.getElementById(\"registerLink\").onclick = registerView;\n      document.getElementById(\"forgotLink\").onclick = forgotView;\n    }\n  }\n  function registerView() {\n    var countryOptions = phoneCountries.map(function(c) {\n      var flag = c.iso;\n      var name = c.name;\n      try { name = new Intl.DisplayNames([\"th\"], {type:\"region\"}).of(c.iso) || c.name; } catch (_) {}\n      return '<option value=\"'+esc(c.dial)+'\" data-iso=\"'+c.iso+'\" '+(c.iso===\"TH\"?'selected':'')+'>'+esc(flag)+' · '+esc(name)+' (+'+esc(c.dial)+')</option>';\n    }).join(\"\");\n    shell('<section class=\"card narrow\"><h1 class=\"title\">สร้างบัญชี IDCHOICE</h1><p class=\"muted\">กรอกข้อมูลพื้นฐานเพื่อเริ่มต้นใช้งาน</p><div id=\"message\" class=\"notice hide\"></div><form id=\"regForm\" novalidate>'+\n      '<div class=\"field\"><label>คำนำหน้า</label><select name=\"prefix\" id=\"regPrefix\" required><option value=\"\">เลือกคำนำหน้า</option><option>เด็กหญิง</option><option>เด็กชาย</option><option>นาย</option><option>นาง</option><option>นางสาว</option><option value=\"อื่น ๆ\">อื่น ๆ</option></select></div>'+\n      '<div class=\"field hide\" id=\"customPrefixWrap\"><label>คำนำหน้าพิเศษ</label><input name=\"customPrefix\" id=\"customPrefix\" maxlength=\"40\" placeholder=\"กรอกคำนำหน้าที่ต้องการ\"></div>'+\n      '<div class=\"row\"><div class=\"field\"><label>ชื่อ</label><input name=\"firstName\" id=\"regFirstName\" maxlength=\"100\" autocomplete=\"given-name\" required></div><div class=\"field\"><label>นามสกุล</label><input name=\"lastName\" id=\"regLastName\" maxlength=\"100\" autocomplete=\"family-name\" required></div></div>'+\n      '<div class=\"field\"><label>อีเมล</label><div class=\"row email-row\"><div class=\"field\"><input name=\"email\" id=\"regEmail\" type=\"email\" autocomplete=\"email\" maxlength=\"254\" required></div><div class=\"field email-send\"><button type=\"button\" class=\"btn secondary\" id=\"sendEmailCode\">รับรหัสยืนยัน</button></div></div><div id=\"emailOtpStatus\" class=\"muted small\" aria-live=\"polite\">กรุณากดยืนยันอีเมลก่อนสร้างบัญชี</div><div id=\"emailOtpArea\" class=\"hide\"><p class=\"muted small\">กรอกรหัส 6 หลักที่ส่งไปยังอีเมล รหัสมีอายุ 5 นาที</p><div class=\"otp-boxes\">'+Array.from({length:6},(_,i)=>'<input data-email-otp type=\"text\" inputmode=\"numeric\" maxlength=\"1\" pattern=\"[0-9]\" aria-label=\"รหัสยืนยันหลักที่ '+(i+1)+'\" autocomplete=\"one-time-code\">').join(\"\")+'</div><div class=\"actions\"><small id=\"emailOtpCountdown\" class=\"muted\">05:00</small><button type=\"button\" class=\"link\" id=\"resendEmailCode\">ส่งรหัสอีกครั้ง</button></div></div></div>'+\n      '<div class=\"field\"><label>เบอร์โทรศัพท์</label><div class=\"row phone-row\"><div class=\"field country-field\"><select name=\"phoneCountry\" id=\"phoneCountry\" aria-label=\"รหัสประเทศ\">'+countryOptions+'</select></div><div class=\"field phone-field\"><input name=\"phone\" id=\"regPhone\" type=\"tel\" inputmode=\"tel\" autocomplete=\"tel-national\" placeholder=\"หมายเลขโทรศัพท์\" maxlength=\"24\"></div></div><small class=\"muted\" id=\"phonePreview\">ระบบจะบันทึกหมายเลขในรูปแบบสากล (+E.164)</small></div>'+\n      '<div class=\"field\"><label>ชื่อผู้ใช้ (5–20 ตัวอักษร)</label><input name=\"username\" id=\"regUsername\" minlength=\"5\" maxlength=\"20\" pattern=\"[A-Za-z0-9._]{5,20}\" autocomplete=\"username\" required><div class=\"actions\"><small class=\"muted\">ใช้ a-z, 0-9, จุด และขีดล่าง</small><button type=\"button\" class=\"link\" id=\"suggestUsername\">แนะนำชื่อผู้ใช้</button></div><small id=\"usernameHint\" class=\"muted\"></small></div>'+\n      '<div class=\"field\"><label>กำหนดรหัสผ่าน</label><div class=\"password-wrap\"><input name=\"password\" id=\"regPassword\" type=\"password\" autocomplete=\"new-password\" required><button class=\"password-eye\" type=\"button\" data-eye=\"regPassword\" aria-label=\"แสดงรหัสผ่าน\">ดู</button></div>'+\n      '<div class=\"strength-track\"><div id=\"passwordStrength\" class=\"strength-fill\"></div></div><small id=\"passwordStrengthLabel\" class=\"muted\">ระดับความปลอดภัย: ยังไม่ได้ตั้งรหัสผ่าน</small>'+\n      '<ul class=\"password-rules\" id=\"passwordRules\"><li data-rule=\"length\">อย่างน้อย 12 ตัวอักษร</li><li data-rule=\"lower\">มีตัวพิมพ์เล็ก</li><li data-rule=\"upper\">มีตัวพิมพ์ใหญ่</li><li data-rule=\"number\">มีตัวเลข</li><li data-rule=\"special\">มีอักขระพิเศษ</li></ul></div>'+\n      '<div class=\"field\"><label>ยืนยันรหัสผ่าน</label><div class=\"password-wrap\"><input name=\"confirmPassword\" id=\"regConfirmPassword\" type=\"password\" autocomplete=\"new-password\" required><button class=\"password-eye\" type=\"button\" data-eye=\"regConfirmPassword\" aria-label=\"แสดงรหัสผ่าน\">ดู</button></div><small id=\"passwordMatch\" class=\"muted\"></small></div>'+\n      '<div class=\"field\"><label>เพิ่มพาสคีย์ (ไม่บังคับ)</label><label class=\"check\"><input type=\"checkbox\" name=\"addPasskey\" id=\"addPasskey\"> เพิ่มพาสคีย์ให้บัญชีนี้</label><small class=\"muted\">ใช้นิ้วมือ ใบหน้า หรือ PIN ของอุปกรณ์เพื่อเข้าสู่ระบบครั้งต่อไป</small></div>'+\n      '<label class=\"check\"><input type=\"checkbox\" name=\"acceptedTerms\" value=\"yes\" required> ฉันยอมรับ <button type=\"button\" class=\"link\" id=\"showPrivacy\">นโยบายความเป็นส่วนตัว</button> &amp; <button type=\"button\" class=\"link\" id=\"showTerms\">เงื่อนไขการให้บริการ</button></label>'+\n      '<div id=\"legalModal\" class=\"legal-modal hide\"><div class=\"legal-dialog\"><div class=\"actions\"><b id=\"legalTitle\">เอกสาร</b><button type=\"button\" class=\"link\" id=\"closeLegal\">ปิด</button></div><iframe id=\"legalFrame\" sandbox=\"\" title=\"เอกสารทางกฎหมาย\"></iframe></div></div>'+\n      '<button class=\"btn full\" type=\"submit\">สร้างบัญชี</button></form><button class=\"link\" id=\"backLogin\">กลับสู่หน้าเข้าสู่ระบบ</button></section>');\n    var form=document.getElementById(\"regForm\");\n    var prefix=document.getElementById(\"regPrefix\");\n    var customWrap=document.getElementById(\"customPrefixWrap\");\n    var customPrefix=document.getElementById(\"customPrefix\");\n    prefix.onchange=function(){var on=prefix.value===\"อื่น ๆ\";customWrap.classList.toggle(\"hide\",!on);customPrefix.required=on;if(!on)customPrefix.value=\"\";};\n    document.getElementById(\"backLogin\").onclick=loginView;\n    var emailInput=document.getElementById(\"regEmail\");\n    var sendCodeButton=document.getElementById(\"sendEmailCode\");\n    var resendCodeButton=document.getElementById(\"resendEmailCode\");\n    var otpArea=document.getElementById(\"emailOtpArea\");\n    var otpStatus=document.getElementById(\"emailOtpStatus\");\n    var otpBoxes=Array.from(document.querySelectorAll(\"[data-email-otp]\"));\n    var emailVerified=false,verifiedEmail=\"\",otpExpiresAt=0,otpTimer=null,otpVerifying=false;\n    function otpMessage(message,success){\n      otpStatus.textContent=message;\n      otpStatus.className=success?\"valid small\":\"invalid small\";\n    }\n    function stopOtpTimer(){if(otpTimer){clearInterval(otpTimer);otpTimer=null;}}\n    function updateOtpTimer(){\n      var remaining=Math.max(0,Math.ceil((otpExpiresAt-Date.now())/1000));\n      var mm=String(Math.floor(remaining/60)).padStart(2,\"0\");\n      var ss=String(remaining%60).padStart(2,\"0\");\n      document.getElementById(\"emailOtpCountdown\").textContent=mm+\":\"+ss;\n      if(remaining<=0){\n        stopOtpTimer();\n        otpBoxes.forEach(function(box){box.disabled=true;});\n        otpMessage(\"รหัสยืนยันตัวตนหมดอายุ กรุณาขอรหัสใหม่\",false);\n      }\n    }\n    function requestEmailCode(){\n      var email=emailInput.value.trim().toLowerCase();\n      if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)){otpMessage(\"กรุณากรอกอีเมลให้ถูกต้อง\",false);emailInput.focus();return;}\n      emailVerified=false;verifiedEmail=\"\";otpVerifying=false;\n      sendCodeButton.disabled=true;resendCodeButton.disabled=true;\n      sendCodeButton.textContent=\"กำลังส่ง...\";\n      api(\"/api/auth/email-verification/send\",\"POST\",{email:email}).then(function(result){\n        otpArea.classList.remove(\"hide\");\n        otpBoxes.forEach(function(box){box.value=\"\";box.disabled=false;});\n        otpExpiresAt=Date.now()+Number(result.expires_in||300)*1000;\n        otpMessage(\"ส่งรหัสยืนยันแล้ว กรุณาตรวจสอบอีเมล\",true);\n        stopOtpTimer();updateOtpTimer();otpTimer=setInterval(updateOtpTimer,1000);\n        otpBoxes[0].focus();\n      }).catch(function(error){\n        otpMessage(error.message||\"ไม่สามารถส่งรหัสยืนยันได้\",false);\n      }).finally(function(){\n        sendCodeButton.disabled=false;resendCodeButton.disabled=false;\n        sendCodeButton.textContent=\"รับรหัสยืนยัน\";\n      });\n    }\n    sendCodeButton.onclick=requestEmailCode;\n    resendCodeButton.onclick=requestEmailCode;\n    emailInput.addEventListener(\"input\",function(){\n      var current=emailInput.value.trim().toLowerCase();\n      if(verifiedEmail&&current!==verifiedEmail){\n        emailVerified=false;verifiedEmail=\"\";stopOtpTimer();\n        otpArea.classList.add(\"hide\");otpMessage(\"อีเมลเปลี่ยนแล้ว กรุณายืนยันใหม่\",false);\n      }\n    });\n    function verifyOtpAutomatically(){\n      if(otpVerifying||emailVerified)return;\n      var code=otpBoxes.map(function(box){return box.value;}).join(\"\");\n      if(code.length!==6||!/^\\d{6}$/.test(code))return;\n      otpVerifying=true;\n      api(\"/api/auth/email-verification/verify\",\"POST\",{email:emailInput.value.trim().toLowerCase(),code:code}).then(function(){\n        emailVerified=true;verifiedEmail=emailInput.value.trim().toLowerCase();\n        stopOtpTimer();otpBoxes.forEach(function(box){box.disabled=true;});\n        otpMessage(\"ยืนยันตัวตนสำเร็จ\",true);\n      }).catch(function(error){\n        otpMessage(error.message||\"รหัสยืนยันไม่ถูกต้อง\",false);\n        if(error.message&&error.message.indexOf(\"หมดอายุ\")>=0)stopOtpTimer();\n        else otpBoxes.forEach(function(box){box.value=\"\";});\n        otpBoxes[0].focus();\n      }).finally(function(){otpVerifying=false;});\n    }\n    otpBoxes.forEach(function(box,index){\n      box.addEventListener(\"input\",function(){\n        box.value=box.value.replace(/\\D/g,\"\").slice(-1);\n        if(box.value&&index<otpBoxes.length-1)otpBoxes[index+1].focus();\n        verifyOtpAutomatically();\n      });\n      box.addEventListener(\"keydown\",function(event){\n        if(event.key===\"Backspace\"&&!box.value&&index>0)otpBoxes[index-1].focus();\n      });\n      box.addEventListener(\"paste\",function(event){\n        event.preventDefault();\n        var pasted=(event.clipboardData||window.clipboardData).getData(\"text\").replace(/\\D/g,\"\").slice(0,6);\n        pasted.split(\"\").forEach(function(digit,i){otpBoxes[i].value=digit;});\n        if(pasted.length===6)verifyOtpAutomatically();else otpBoxes[Math.min(pasted.length,5)].focus();\n      });\n    });\n    var first=document.getElementById(\"regFirstName\"),last=document.getElementById(\"regLastName\"),username=document.getElementById(\"regUsername\");\n    document.getElementById(\"suggestUsername\").onclick=function(){\n      var base=(first.value+\".\"+last.value).normalize(\"NFKD\").replace(/[\\u0300-\\u036f]/g,\"\").toLowerCase().replace(/[^a-z0-9._]/g,\"\");\n      if(base.length<5)base=\"idc\"+Math.floor(100000+Math.random()*900000);\n      base=base.slice(0,16);\n      username.value=base;\n      username.dispatchEvent(new Event(\"input\",{bubbles:true}));\n    };\n    username.oninput=function(){var ok=/^[a-z0-9._]{5,20}$/i.test(username.value);document.getElementById(\"usernameHint\").textContent=ok?\"รูปแบบชื่อผู้ใช้ถูกต้อง\":\"ชื่อผู้ใช้ต้องมี 5–20 ตัวอักษร\";document.getElementById(\"usernameHint\").style.color=ok?\"#21643b\":\"#9b2720\";};\n    var phone=document.getElementById(\"regPhone\"),country=document.getElementById(\"phoneCountry\");\n    function normalizedPhone(){\n      var digits=phone.value.replace(/\\D/g,\"\");\n      var dial=country.value;\n      if(!digits)return \"\";\n      if(digits.indexOf(dial)===0 && phone.value.trim().startsWith(\"+\"))return \"+\"+digits;\n      if(digits.charAt(0)===\"0\")digits=digits.slice(1);\n      return \"+\"+dial+digits;\n    }\n    function updatePhone(){document.getElementById(\"phonePreview\").textContent=normalizedPhone()||\"ระบบจะบันทึกหมายเลขในรูปแบบสากล (+E.164)\";}\n    phone.addEventListener(\"input\",updatePhone);country.addEventListener(\"change\",updatePhone);\n    function passwordRules(){\n      var p=document.getElementById(\"regPassword\").value;\n      var rules={length:p.length>=12,lower:/[a-z]/.test(p),upper:/[A-Z]/.test(p),number:/\\d/.test(p),special:/[^A-Za-z0-9]/.test(p)};\n      var passed=Object.keys(rules).filter(function(k){return rules[k];}).length;\n      Object.keys(rules).forEach(function(k){var el=document.querySelector('[data-rule=\"'+k+'\"]');if(el){el.innerHTML=statusIcon(rules[k])+({length:\"อย่างน้อย 12 ตัวอักษร\",lower:\"มีตัวพิมพ์เล็ก\",upper:\"มีตัวพิมพ์ใหญ่\",number:\"มีตัวเลข\",special:\"มีอักขระพิเศษ\"}[k]);el.className=rules[k]?\"valid\":\"invalid\";}});\n      var fill=document.getElementById(\"passwordStrength\");fill.style.width=(passed*20)+\"%\";fill.className=\"strength-fill strength-\"+passed;\n      document.getElementById(\"passwordStrengthLabel\").textContent=\"ระดับความปลอดภัย: \"+(passed<=2?\"ต่ำ\":passed<=4?\"ปานกลาง\":\"สูง\");\n      matchPasswords();\n      return passed===5;\n    }\n    function matchPasswords(){\n      var a=document.getElementById(\"regPassword\").value,b=document.getElementById(\"regConfirmPassword\").value,el=document.getElementById(\"passwordMatch\");\n      if(!b){el.textContent=\"\";el.className=\"muted small\";return false;}\n      var same=a===b;el.innerHTML=statusIcon(same)+(same?\"รหัสผ่านตรงกัน\":\"รหัสผ่านไม่ตรงกัน\");el.className=same?\"valid small\":\"invalid small\";return same;\n    }\n    document.getElementById(\"regPassword\").addEventListener(\"input\",passwordRules);\n    document.getElementById(\"regConfirmPassword\").addEventListener(\"input\",matchPasswords);\n    document.getElementById(\"regConfirmPassword\").addEventListener(\"paste\",function(e){e.preventDefault();});\n    Array.from(document.querySelectorAll(\"[data-eye]\")).forEach(function(button){button.onclick=function(){var input=document.getElementById(button.dataset.eye);input.type=input.type===\"password\"?\"text\":\"password\";button.textContent=input.type===\"password\"?\"ดู\":\"ซ่อน\";};});\n    function showLegal(kind){\n      var modal=document.getElementById(\"legalModal\"),frame=document.getElementById(\"legalFrame\");\n      document.getElementById(\"legalTitle\").textContent=kind===\"privacy\"?\"นโยบายความเป็นส่วนตัว\":\"เงื่อนไขการให้บริการ\";\n      api(\"/api/public/legal\").then(function(d){\n        var html=kind===\"privacy\"?d.privacy_html:d.terms_html;\n        var policy=\"<meta http-equiv=\\\"Content-Security-Policy\\\" content=\\\"default-src 'none'; img-src https: data:; style-src 'unsafe-inline'; script-src 'none'; form-action 'none'; base-uri 'none'\\\"><style>body{font:16px system-ui;line-height:1.7;padding:16px;color:#182235}</style>\"+String(html||\"ยังไม่มีเนื้อหาเอกสาร\").replace(/<\\/?script[^>]*>/gi,\"\");\n        frame.srcdoc=policy;modal.classList.remove(\"hide\");\n      }).catch(function(){frame.srcdoc=\"ไม่สามารถโหลดเอกสารได้\";modal.classList.remove(\"hide\");});\n    }\n    document.getElementById(\"showPrivacy\").onclick=function(){showLegal(\"privacy\");};\n    document.getElementById(\"showTerms\").onclick=function(){showLegal(\"terms\");};\n    document.getElementById(\"closeLegal\").onclick=function(){document.getElementById(\"legalModal\").classList.add(\"hide\");};\n    document.getElementById(\"regEmail\").addEventListener(\"change\",function(){if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(this.value.trim()))notice(\"กรุณาตรวจสอบรูปแบบอีเมล\");});\n    form.onsubmit=function(e){\n      e.preventDefault();\n      if(!emailVerified||verifiedEmail!==emailInput.value.trim().toLowerCase()){notice(\"กรุณายืนยันอีเมลก่อนสร้างบัญชี\");return;}\n      if(prefix.value===\"อื่น ๆ\"&&!customPrefix.value.trim()){notice(\"กรุณากรอกคำนำหน้าพิเศษ\");return;}\n      if(!passwordRules()){notice(\"กรุณาตั้งรหัสผ่านให้ครบทุกเงื่อนไข\");return;}\n      if(!matchPasswords()){notice(\"รหัสผ่านไม่ตรงกัน\");return;}\n      if(form.querySelector('[name=\"acceptedTerms\"]').checked!==true){notice(\"กรุณายอมรับนโยบายความเป็นส่วนตัวและเงื่อนไขการให้บริการ\");return;}\n      var f=new FormData(form);\n      api(\"/api/auth/register\",\"POST\",{\n        prefix:f.get(\"prefix\"),customPrefix:f.get(\"customPrefix\"),firstName:f.get(\"firstName\"),lastName:f.get(\"lastName\"),\n        email:f.get(\"email\"),username:f.get(\"username\"),phone:normalizedPhone(),password:f.get(\"password\"),\n        confirmPassword:f.get(\"confirmPassword\"),acceptedTerms:f.get(\"acceptedTerms\")===\"yes\"\n      }).then(function(){\n        if(!form.querySelector('[name=\"addPasskey\"]').checked){loginView();notice(\"สร้างบัญชีสำเร็จ กรุณาเข้าสู่ระบบ\",\"success\");return;}\n        return api(\"/api/auth/login\",\"POST\",{identifier:f.get(\"username\"),password:f.get(\"password\"),remember:false}).then(function(){return createPasskeyForCurrentUser();}).then(function(){userHome();showMessage(\"เพิ่มพาสคีย์สำเร็จ\");}).catch(function(e){loginView();notice(\"สร้างบัญชีสำเร็จ แต่เพิ่ม Passkey ไม่สำเร็จ: \"+(e.message||\"กรุณาเพิ่มจากเมนูความปลอดภัย\"));});\n      }).catch(function(x){notice(x.message);});\n    };\n  }\n  function forgotView() {\n    shell('<section class=\"card narrow\"><h1 class=\"title\">ลืมรหัสผ่าน?</h1><p class=\"muted\">กรอกอีเมลที่ใช้สมัครบัญชี ระบบจะส่งลิงก์ยืนยันตัวตนสำหรับตั้งรหัสผ่านใหม่</p><div id=\"message\" class=\"notice hide\"></div><form id=\"forgotForm\"><div class=\"field\"><label>อีเมล</label><input type=\"email\" name=\"email\" id=\"forgotEmail\" autocomplete=\"email\" required></div><button class=\"btn full\" id=\"sendResetLink\">ส่งลิงก์ยืนยันตัวตน</button></form><div id=\"resetWait\" class=\"notice hide\"><div class=\"spinner\" aria-label=\"กำลังรอการยืนยัน\"></div><b>กำลังรอการยืนยันตัวตน</b><p id=\"resetWaitText\" class=\"muted\">กรุณาเปิดอีเมลและกดปุ่มยืนยันตัวตนในข้อความที่ส่งไป</p></div><button class=\"link\" id=\"back\">กลับสู่หน้าเข้าสู่ระบบ</button></section>');\n    var timer=null,requestId=\"\";\n    document.getElementById(\"back\").onclick=function(){if(timer)clearInterval(timer);loginView();};\n    document.getElementById(\"forgotForm\").onsubmit=function(event){\n      event.preventDefault();\n      var button=document.getElementById(\"sendResetLink\");\n      var email=document.getElementById(\"forgotEmail\").value.trim().toLowerCase();\n      button.disabled=true;button.textContent=\"กำลังส่งลิงก์...\";\n      api(\"/api/auth/password-reset/request\",\"POST\",{email:email}).then(function(result){\n        requestId=result.request_id;\n        document.getElementById(\"resetWait\").classList.remove(\"hide\");\n        document.getElementById(\"resetWaitText\").textContent=\"ส่งลิงก์แล้ว กรุณาเปิดอีเมลและกดปุ่มยืนยันตัวตน ลิงก์มีอายุ 15 นาที\";\n        if(timer)clearInterval(timer);\n        timer=setInterval(function(){\n          api(\"/api/auth/password-reset/status/\"+encodeURIComponent(requestId)).then(function(state){\n            if(state.completed){\n              clearInterval(timer);timer=null;\n              document.getElementById(\"resetWaitText\").textContent=\"ตั้งรหัสผ่านใหม่แล้ว กรุณาเข้าสู่ระบบด้วยรหัสผ่านใหม่\";\n            }else if(state.opened){\n              document.getElementById(\"resetWaitText\").textContent=\"ตรวจพบการเปิดลิงก์ยืนยันแล้ว กรุณาตั้งรหัสผ่านใหม่ในหน้าที่เปิดจากอีเมล\";\n            }else if(state.expired){\n              clearInterval(timer);timer=null;\n              document.getElementById(\"resetWaitText\").textContent=\"ลิงก์ยืนยันหมดอายุ กรุณาส่งคำขอใหม่\";\n            }\n          }).catch(function(){});\n        },2000);\n      }).catch(function(error){notice(error.message||\"ไม่สามารถส่งลิงก์ได้\");})\n        .finally(function(){button.disabled=false;button.textContent=\"ส่งลิงก์ยืนยันตัวตน\";});\n    };\n  }\n  function resetPasswordView(token) {\n    api(\"/api/auth/password-reset/open\",\"POST\",{token:token}).then(function(){\n      shell('<section class=\"card narrow\"><h1 class=\"title\">ตั้งรหัสผ่านใหม่</h1><p class=\"muted\">สร้างรหัสผ่านใหม่สำหรับบัญชี IDCHOICE ของคุณ</p><div id=\"message\" class=\"notice hide\"></div><form id=\"resetPasswordForm\"><div class=\"field\"><label>กำหนดรหัสผ่านใหม่</label><div class=\"password-wrap\"><input id=\"resetNewPassword\" name=\"password\" type=\"password\" autocomplete=\"new-password\" required><button type=\"button\" class=\"password-eye\" data-eye=\"resetNewPassword\">ดู</button></div><div class=\"strength-track\"><div id=\"resetStrength\" class=\"strength-fill\"></div></div><small id=\"resetStrengthLabel\" class=\"muted\">ระดับความปลอดภัย: ยังไม่ได้ตั้งรหัสผ่าน</small><ul class=\"password-rules\"><li data-reset-rule=\"length\">อย่างน้อย 12 ตัวอักษร</li><li data-reset-rule=\"lower\">มีตัวพิมพ์เล็ก</li><li data-reset-rule=\"upper\">มีตัวพิมพ์ใหญ่</li><li data-reset-rule=\"number\">มีตัวเลข</li><li data-reset-rule=\"special\">มีอักขระพิเศษ</li></ul></div><div class=\"field\"><label>ยืนยันรหัสผ่าน</label><div class=\"password-wrap\"><input id=\"resetConfirmPassword\" name=\"confirmPassword\" type=\"password\" autocomplete=\"new-password\" required><button type=\"button\" class=\"password-eye\" data-eye=\"resetConfirmPassword\">ดู</button></div><small id=\"resetMatch\" class=\"muted\"></small></div><button class=\"btn full\">บันทึกรหัสผ่านใหม่</button></form></section>');\n      Array.from(document.querySelectorAll(\"[data-eye]\")).forEach(function(button){button.onclick=function(){var input=document.getElementById(button.dataset.eye);input.type=input.type===\"password\"?\"text\":\"password\";button.textContent=input.type===\"password\"?\"ดู\":\"ซ่อน\";};});\n      function validatePassword(){\n        var p=document.getElementById(\"resetNewPassword\").value;\n        var rules={length:p.length>=12,lower:/[a-z]/.test(p),upper:/[A-Z]/.test(p),number:/\\d/.test(p),special:/[^A-Za-z0-9]/.test(p)};\n        var count=Object.keys(rules).filter(function(k){return rules[k];}).length;\n        Object.keys(rules).forEach(function(k){var item=document.querySelector('[data-reset-rule=\"'+k+'\"]');item.innerHTML=statusIcon(rules[k])+({length:\"อย่างน้อย 12 ตัวอักษร\",lower:\"มีตัวพิมพ์เล็ก\",upper:\"มีตัวพิมพ์ใหญ่\",number:\"มีตัวเลข\",special:\"มีอักขระพิเศษ\"}[k]);item.className=rules[k]?\"valid\":\"invalid\";});\n        document.getElementById(\"resetStrength\").style.width=(count*20)+\"%\";\n        document.getElementById(\"resetStrength\").className=\"strength-fill strength-\"+count;\n        document.getElementById(\"resetStrengthLabel\").textContent=\"ระดับความปลอดภัย: \"+(count<=2?\"ต่ำ\":count<=4?\"ปานกลาง\":\"สูง\");\n        matchPassword();return count===5;\n      }\n      function matchPassword(){\n        var a=document.getElementById(\"resetNewPassword\").value,b=document.getElementById(\"resetConfirmPassword\").value,el=document.getElementById(\"resetMatch\");\n        if(!b){el.textContent=\"\";return false;}\n        var same=a===b;el.innerHTML=statusIcon(same)+(same?\"รหัสผ่านตรงกัน\":\"รหัสผ่านไม่ตรงกัน\");el.className=same?\"valid small\":\"invalid small\";return same;\n      }\n      document.getElementById(\"resetNewPassword\").oninput=validatePassword;\n      document.getElementById(\"resetConfirmPassword\").oninput=matchPassword;\n      document.getElementById(\"resetConfirmPassword\").addEventListener(\"paste\",function(event){event.preventDefault();});\n      document.getElementById(\"resetPasswordForm\").onsubmit=function(event){\n        event.preventDefault();\n        if(!validatePassword()){notice(\"กรุณาตั้งรหัสผ่านให้ครบทุกเงื่อนไข\");return;}\n        if(!matchPassword()){notice(\"รหัสผ่านไม่ตรงกัน\");return;}\n        var button=event.target.querySelector(\"button[type=submit]\");if(button){button.disabled=true;button.textContent=\"กำลังบันทึก...\";}\n        api(\"/api/auth/password-reset/complete\",\"POST\",{token:token,password:document.getElementById(\"resetNewPassword\").value,confirmPassword:document.getElementById(\"resetConfirmPassword\").value})\n          .then(function(){shell('<section class=\"card narrow\"><h1 class=\"title\">ตั้งรหัสผ่านใหม่สำเร็จ</h1><div class=\"notice success\">รหัสผ่านใหม่ถูกบันทึกแล้ว กรุณาเข้าสู่ระบบอีกครั้ง</div><button class=\"btn full\" id=\"goLogin\">เข้าสู่ระบบ</button></section>');document.getElementById(\"goLogin\").onclick=function(){history.replaceState({},\"\",\"/\");loginView();};})\n          .catch(function(error){notice(error.message||\"ไม่สามารถบันทึกรหัสผ่านได้\");if(button){button.disabled=false;button.textContent=\"บันทึกรหัสผ่านใหม่\";}});\n      };\n    }).catch(function(error){\n      shell('<section class=\"card narrow\"><h1 class=\"title\">ลิงก์ยืนยันไม่ถูกต้อง</h1><div class=\"notice error\">'+esc(error.message||\"ลิงก์นี้หมดอายุหรือถูกใช้ไปแล้ว\")+'</div><button class=\"btn full\" id=\"goLogin\">กลับสู่หน้าเข้าสู่ระบบ</button></section>');\n      document.getElementById(\"goLogin\").onclick=function(){history.replaceState({},\"\",\"/\");loginView();};\n    });\n  }\n  function mfaChallenge() {\n    shell('<section class=\"card narrow\"><h1 class=\"title\">ยืนยันตัวตนสองชั้น</h1><p class=\"muted\">กรอกรหัส 6 หลักจาก Google Authenticator หรือ Duo Mobile หรือใช้ Recovery Code สำรอง</p><div id=\"message\" class=\"notice hide\"></div><form id=\"mfaForm\"><div class=\"field\"><label>รหัส MFA หรือ Recovery Code</label><input name=\"code\" inputmode=\"numeric\" autocomplete=\"one-time-code\" maxlength=\"16\" required></div><button class=\"btn full\">ยืนยัน</button></form></section>');\n    document.getElementById(\"mfaForm\").onsubmit = function (e) { e.preventDefault(); api(\"/api/auth/mfa/challenge\", \"POST\", { code:new FormData(e.target).get(\"code\") }).then(completeUserLogin).catch(function (x) { notice(x.message); }); };\n  }\n  function adminHome() {\n    api(\"/api/admin/overview\").then(function (d) {\n      var s = d.stats || {};\n      shell('<div class=\"workspace-head\"><div><span class=\"eyebrow\">IDCHOICE / CONTROL CENTER</span><h1 class=\"title\">Admin Dashboard</h1><p class=\"muted\">จัดการแพลตฟอร์ม IDCHOICE</p></div><button class=\"btn secondary\" id=\"logout\">ออกจากระบบ</button></div><div class=\"stats\"><div class=\"stat\">ผู้ใช้ทั้งหมด<strong>' + Number(s.users || 0) + '</strong></div><div class=\"stat\">Partner<strong>' + Number(s.partners || 0) + '</strong></div><div class=\"stat\">คำขอรอตรวจ<strong>' + Number(s.pending || 0) + '</strong></div><div class=\"stat\">Consent ที่ใช้งาน<strong>' + Number(s.consents || 0) + '</strong></div></div><div class=\"workspace-layout\"><nav class=\"section-tabs admin-section-tabs\" aria-label=\"เมนูผู้ดูแลระบบ\"><button class=\"active\" data-tab=\"users\"><svg class=\"nav-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"9\" cy=\"8\" r=\"3\"/><path d=\"M3 20v-1a6 6 0 0 1 12 0v1\"/><path d=\"M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 5v1\"/></svg><span>ผู้ใช้</span></button><button data-tab=\"applications\"><svg class=\"nav-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M6 3h9l4 4v14H6z\"/><path d=\"M14 3v5h5M9 14l2 2 4-4\"/></svg><span>คำขอ Partner</span></button><button data-tab=\"audit\"><svg class=\"nav-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/></svg><span>Audit Log</span></button><button data-tab=\"scopes\"><svg class=\"nav-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m12 3 9 5-9 5-9-5 9-5Z\"/><path d=\"m3 12 9 5 9-5M3 16l9 5 9-5\"/></svg><span>Scope Catalog</span></button><button data-tab=\"scopeRequests\"><svg class=\"nav-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 5h14M5 12h14M5 19h9\"/><path d=\"m16 17 2 2 3-4\"/></svg><span>คำขอ Scope</span></button><button data-tab=\"apps\"><svg class=\"nav-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"13\" rx=\"2\"/><path d=\"M8 21h8M12 17v4\"/></svg><span>แอปเว็บไซต์ OAuth</span></button><button data-tab=\"oidc\"><svg class=\"nav-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"8\" cy=\"15\" r=\"4\"/><path d=\"m11 12 8-8 2 2-2 2 2 2-3 3-2-2-3 3\"/></svg><span>ตั้งค่า OpenID</span></button><button data-tab=\"settings\"><svg class=\"nav-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 7h16M4 17h16\"/><circle cx=\"9\" cy=\"7\" r=\"2\"/><circle cx=\"15\" cy=\"17\" r=\"2\"/></svg><span>ตั้งค่าเอกสาร</span></button></nav><section class=\"workspace-panel\" id=\"adminPanel\">กำลังโหลดข้อมูล...</section></div>');\n      document.getElementById(\"logout\").onclick = logout;\n      Array.from(document.querySelectorAll(\"[data-tab]\")).forEach(function (b) { b.onclick = function () { Array.from(document.querySelectorAll(\"[data-tab]\")).forEach(function (x) { x.classList.remove(\"active\"); }); b.classList.add(\"active\"); adminTab(b.dataset.tab); }; });\n      adminTab(\"users\");\n    }).catch(loginView);\n  }\n  function adminTab(tab) {\n    var panel = document.getElementById(\"adminPanel\"); if (!panel) return; panel.textContent = \"กำลังโหลดข้อมูล...\";\n    if (tab === \"users\") api(\"/api/admin/users\").then(function (d) {\n      panel.innerHTML = '<h2>บัญชีผู้ใช้</h2><div class=\"table-wrap\"><table><thead><tr><th>อีเมล</th><th>ชื่อผู้ใช้</th><th>สถานะ</th><th>สมัครเมื่อ</th><th></th></tr></thead><tbody>' + (d.users || []).map(function (u) { return '<tr><td>' + esc(u.email) + '</td><td>' + esc(u.username) + '</td><td>' + esc(u.status) + '</td><td>' + esc((u.created_at || \"\").slice(0,10)) + '</td><td><button class=\"link\" data-user=\"' + esc(u.id) + '\">ดูข้อมูล</button></td></tr>'; }).join(\"\") + '</tbody></table></div>';\n      Array.from(panel.querySelectorAll(\"[data-user]\")).forEach(function (b) { b.onclick = function () { adminUser(b.dataset.user); }; });\n    }).catch(function () { panel.textContent = \"ไม่สามารถโหลดข้อมูลได้\"; });\n    else if (tab === \"applications\") api(\"/api/admin/applications\").then(function (d) {\n      panel.innerHTML = '<h2>คำขอ Partner</h2><div class=\"table-wrap\"><table><thead><tr><th>ผู้สมัคร / ช่องทางติดต่อ</th><th>ข้อมูลธุรกิจ</th><th>วัตถุประสงค์ / ช่องทางออนไลน์</th><th>เอกสารยืนยันตัวตน</th><th>สถานะ</th><th>บันทึกผู้ดูแล</th></tr></thead><tbody>' + (d.applications || []).map(function (a) {\n        var social=[];try{social=JSON.parse(a.social_links_json||\"[]\");}catch(_){}\n        var socialHtml=social.map(function(s){return typeof s===\"string\"?esc(s):esc(s.name)+': <a href=\"'+esc(s.url)+'\" target=\"_blank\" rel=\"noopener\">'+esc(s.url)+'</a>';}).join(\"<br>\");\n        var documents=(a.documents||[]).map(function(doc){return '<div><a href=\"/api/admin/documents/'+encodeURIComponent(doc.id)+'\" target=\"_blank\" rel=\"noopener\">ดาวน์โหลด '+esc(doc.kind===\"national_id\"?\"สำเนาบัตรประชาชน\":doc.kind===\"company_certificate\"?\"หนังสือรับรองบริษัท\":doc.filename)+'</a><br><small>'+esc(doc.filename)+' · '+esc(doc.content_type)+'</small></div>';}).join(\"\");\n        return '<tr><td><b>' + esc(a.legal_name) + '</b><br><small>' + esc(a.applicant_email) + '</small><br><small>' + esc(a.contact_name||\"—\") + ' · ' + esc(a.contact_email||\"—\") + '</small><br><small>' + esc(a.phone||\"—\") + '</small></td><td>' + esc(a.business_name||\"—\") + '<br><small>ประเภท: '+esc(a.applicant_type)+'</small><br><small>เลขทะเบียน: '+esc(a.registration_number||\"—\")+'</small><br><small>ตำแหน่ง: '+esc(a.position||\"—\")+'</small><br><small>ผู้มีอำนาจลงนาม: '+esc(a.authorized_signatory||\"—\")+'</small><br><small>ที่อยู่: '+esc(a.address||\"—\")+'</small></td><td>' + esc(a.purpose) + (a.purpose_other?'<br><small>รายละเอียดอื่น ๆ: '+esc(a.purpose_other)+'</small>':\"\") + '<br><small>'+socialHtml+'</small></td><td>'+(documents||'<span class=\"muted\">ไม่มีเอกสาร</span>')+'</td><td>' + esc(a.status) + '<br><select data-status=\"' + esc(a.id) + '\"><option value=\"under_review\" '+(a.status===\"under_review\"||a.status===\"submitted\"?'selected':'')+'>ตรวจสอบ</option><option value=\"more_info\" '+(a.status===\"more_info\"?'selected':'')+'>ขอข้อมูลเพิ่ม</option><option value=\"approved\" '+(a.status===\"approved\"||a.status===\"api_enabled\"?'selected':'')+'>อนุมัติ</option><option value=\"rejected\" '+(a.status===\"rejected\"?'selected':'')+'>ปฏิเสธ</option></select></td><td><textarea data-note=\"' + esc(a.id) + '\" rows=\"3\" placeholder=\"ข้อความถึงผู้สมัคร\">' + esc(a.admin_note||\"\") + '</textarea><br><button class=\"link\" data-save=\"' + esc(a.id) + '\">บันทึกผล</button></td></tr>';\n      }).join(\"\") + '</tbody></table></div>';\n      Array.from(panel.querySelectorAll(\"[data-save]\")).forEach(function (b) { b.onclick = function () { var id = b.dataset.save; var select = panel.querySelector('[data-status=\"' + id + '\"]'); var note = panel.querySelector('[data-note=\"' + id + '\"]'); api(\"/api/admin/applications/\" + encodeURIComponent(id), \"PATCH\", { status:select.value, note:note ? note.value : \"\" }).then(function () { adminTab(\"applications\"); }).catch(function () { showMessage(\"ไม่สามารถทำรายการได้\"); }); }; });\n    }).catch(function () { panel.textContent = \"ไม่สามารถโหลดข้อมูลได้\"; });\n    else if (tab === \"audit\") api(\"/api/admin/audit\").then(function (d) {\n      panel.innerHTML = '<h2>ประวัติการใช้งานระบบ</h2><div class=\"table-wrap\"><table><thead><tr><th>เวลา</th><th>ผู้ดำเนินการ</th><th>กิจกรรม</th><th>เป้าหมาย</th></tr></thead><tbody>' + (d.logs || []).map(function (a) { return '<tr><td>' + esc(a.created_at) + '</td><td>' + esc(a.actor_type) + '</td><td>' + esc(a.action) + '</td><td>' + esc(a.target_type) + ' ' + esc(a.target_id) + '</td></tr>'; }).join(\"\") + '</tbody></table></div>';\n    }).catch(function () { panel.textContent = \"ไม่สามารถโหลดข้อมูลได้\"; });\n    else if(tab===\"settings\") api(\"/api/admin/settings/legal\").then(function(d){\n      panel.innerHTML='<h2>นโยบายและเงื่อนไข</h2><p class=\"muted\">แก้ไขเอกสารในรูปแบบ HTML ได้ ระบบจะแสดงในหน้าสมัครบัญชีภายในกรอบแสดงผลที่ปิดการทำงานของสคริปต์</p><div class=\"field\"><label>นโยบายความเป็นส่วนตัว (HTML)</label><textarea id=\"privacyHtml\" rows=\"12\" spellcheck=\"false\"></textarea></div><div class=\"field\"><label>เงื่อนไขการให้บริการ (HTML)</label><textarea id=\"termsHtml\" rows=\"12\" spellcheck=\"false\"></textarea></div><div class=\"actions\"><button class=\"btn\" id=\"saveLegal\">บันทึกเอกสาร</button><span id=\"legalSaveState\" class=\"muted\"></span></div>';\n      document.getElementById(\"privacyHtml\").value=d.privacy_html||\"\";\n      document.getElementById(\"termsHtml\").value=d.terms_html||\"\";\n      document.getElementById(\"saveLegal\").onclick=function(){\n        var button=this;button.disabled=true;\n        api(\"/api/admin/settings/legal\",\"PATCH\",{privacy_html:document.getElementById(\"privacyHtml\").value,terms_html:document.getElementById(\"termsHtml\").value})\n          .then(function(){document.getElementById(\"legalSaveState\").textContent=\"บันทึกแล้ว\";})\n          .catch(function(x){document.getElementById(\"legalSaveState\").textContent=x.message||\"บันทึกไม่สำเร็จ\";})\n          .finally(function(){button.disabled=false;});\n      };\n    }).catch(function(){panel.textContent=\"ไม่สามารถโหลดการตั้งค่าเอกสารได้\";});\n    else if (tab === \"oidc\") api(\"/api/admin/oidc/signing-key\").then(function(d){\n      panel.innerHTML='<h2>OpenID Connect Provider</h2><p class=\"muted\">ระบบลงนาม ID Token ด้วย RSA-256 และจัดเก็บ Private Key แบบเข้ารหัสด้วย MFA_ENCRYPTION_KEY ใน D1</p><div class=\"notice\">'+(d.configured?'สถานะ: พร้อมลงนาม ID Token':'สถานะ: ยังไม่ได้สร้าง Signing Key')+'<br>Issuer: '+esc(d.issuer)+'<br>JWKS: '+esc(d.jwks_uri||d.issuer+\"/oauth/jwks.json\")+(d.kid?'<br>Key ID: '+esc(d.kid):\"\")+'</div>'+(d.configured?'<p class=\"muted\">Signing Key ถูกสร้างแล้ว ไม่ควรสร้างใหม่โดยไม่วางแผนหมุนกุญแจ</p>':'<button class=\"btn\" id=\"initializeOidcKey\">สร้าง OIDC Signing Key</button><p class=\"muted small\">สร้างครั้งเดียวและเข้ารหัสก่อนจัดเก็บ ไม่แสดง Private Key บนหน้าจอ</p>');\n      var button=document.getElementById(\"initializeOidcKey\");if(button)button.onclick=async function(){if(!(await askConfirm(\"ยืนยันสร้างกุญแจ RSA สำหรับลงนาม ID Token หรือไม่\")))return;button.disabled=true;api(\"/api/admin/oidc/signing-key/initialize\",\"POST\",{}).then(function(){adminTab(\"oidc\");}).catch(function(e){showMessage(e.message||\"ไม่สามารถสร้าง Signing Key ได้\");button.disabled=false;});};\n    }).catch(function(){panel.textContent=\"ไม่สามารถโหลดสถานะ OpenID Connect ได้\";});\n    else if (tab === \"apps\") api(\"/api/admin/partner/apps\").then(function(d){\n      panel.innerHTML='<h2>แอปเว็บไซต์ที่ขอใช้ Sign in with IDCHOICE</h2><p class=\"muted\">ตรวจสอบเจ้าของแอปและ Redirect URI ก่อนอนุมัติการใช้งาน OAuth / OpenID Connect</p><div class=\"table-wrap\"><table><thead><tr><th>แอป / เจ้าของ</th><th>Redirect URI</th><th>สถานะ</th><th>จัดการ</th></tr></thead><tbody>'+(d.apps||[]).map(function(a){var uris=[];try{uris=JSON.parse(a.redirect_uris_json||\"[]\");}catch(_){}return '<tr><td><b>'+esc(a.name)+'</b><br><small>'+esc(a.owner_email)+'</small><br><small>'+esc(a.client_id)+'</small></td><td>'+uris.map(function(x){return esc(x);}).join(\"<br>\")+'</td><td>'+esc(a.status)+' / '+esc(a.application_status)+'</td><td><select data-app-status=\"'+esc(a.id)+'\"><option value=\"pending\" '+(a.status===\"pending\"?'selected':'')+'>รอตรวจ</option><option value=\"approved\" '+(a.status===\"approved\"?'selected':'')+'>อนุมัติ</option><option value=\"rejected\" '+(a.status===\"rejected\"?'selected':'')+'>ไม่อนุมัติ</option><option value=\"suspended\" '+(a.status===\"suspended\"?'selected':'')+'>ระงับ</option></select><button class=\"link\" data-app-save=\"'+esc(a.id)+'\">บันทึก</button></td></tr>';}).join(\"\")+'</tbody></table></div>';\n      Array.from(panel.querySelectorAll(\"[data-app-save]\")).forEach(function(button){button.onclick=async function(){var id=button.dataset.appSave,status=panel.querySelector('[data-app-status=\"'+id+'\"]').value;if(!(await askConfirm(\"ยืนยันเปลี่ยนสถานะแอปนี้หรือไม่\")))return;api(\"/api/admin/partner/apps/\"+encodeURIComponent(id),\"PATCH\",{status:status}).then(function(){adminTab(\"apps\");}).catch(function(e){showMessage(e.message||\"ไม่สามารถบันทึกสถานะได้\");});};});\n    }).catch(function(){panel.textContent=\"ไม่สามารถโหลดแอปเว็บไซต์ได้\";});\n    else if (tab === \"scopeRequests\") api(\"/api/admin/scope-requests\").then(function (d) {\n      panel.innerHTML = '<h2>คำขอ Scope จาก Partner</h2><div class=\"table-wrap\"><table><thead><tr><th>แอป</th><th>Partner</th><th>Scope</th><th>ความเสี่ยง</th><th>สถานะ</th><th>การตรวจสอบ</th></tr></thead><tbody>' + (d.requests || []).map(function (r) { return '<tr><td>' + esc(r.app_name) + '</td><td>' + esc(r.partner_email) + '</td><td>' + esc(r.scope) + '<br><small>' + esc(r.purpose) + '</small></td><td>' + esc(r.risk_level) + '</td><td>' + esc(r.status) + '</td><td><button class=\"link\" data-review=\"' + esc(r.id) + '\" data-value=\"approved\">อนุมัติ</button><button class=\"link\" data-review=\"' + esc(r.id) + '\" data-value=\"rejected\">ปฏิเสธ</button></td></tr>'; }).join(\"\") + '</tbody></table></div>';\n      Array.from(panel.querySelectorAll(\"[data-review]\")).forEach(function (b) { b.onclick = function () { api(\"/api/admin/scope-requests/\" + encodeURIComponent(b.dataset.review), \"PATCH\", { status:b.dataset.value }).then(function () { adminTab(\"scopeRequests\"); }).catch(function () { showMessage(\"ไม่สามารถทำรายการได้\"); }); }; });\n    }).catch(function () { panel.textContent = \"ไม่สามารถโหลดข้อมูลได้\"; });\n    else api(\"/api/admin/scopes\").then(function (d) {\n      panel.innerHTML = '<h2>Scope Catalog</h2><p class=\"muted\">เปิดหรือปิด Scope ที่สามารถให้ Partner ยื่นคำขออนุมัติได้</p><div class=\"table-wrap\"><table><thead><tr><th>Scope</th><th>หมวดหมู่</th><th>ระดับความเสี่ยง</th><th>สถานะ</th><th>จัดการ</th></tr></thead><tbody>' + (d.scopes || []).map(function (x) { return '<tr><td>' + esc(x.scope) + '<br><small>'+esc(x.title_th)+'</small></td><td>' + esc(x.category_key) + '</td><td>' + esc(x.risk_level) + '</td><td>' + (x.active ? \"ใช้งาน\" : \"ปิด\") + '</td><td><button class=\"link\" data-scope-id=\"'+esc(x.id)+'\" data-scope-active=\"'+(x.active?\"1\":\"0\")+'\">'+(x.active?\"ปิด Scope\":\"เปิด Scope\")+'</button></td></tr>'; }).join(\"\") + '</tbody></table></div>';\n      Array.from(panel.querySelectorAll(\"[data-scope-id]\")).forEach(function(button){button.onclick=async function(){\n        var next=button.dataset.scopeActive!==\"1\";\n        if(!(await askConfirm(next?\"ยืนยันเปิด Scope นี้หรือไม่\":\"ยืนยันปิด Scope นี้หรือไม่\")))return;\n        api(\"/api/admin/scopes/\"+encodeURIComponent(button.dataset.scopeId),\"PATCH\",{active:next}).then(function(){adminTab(\"scopes\");}).catch(function(){showMessage(\"ไม่สามารถทำรายการได้\");});\n      };});\n    }).catch(function () { panel.textContent = \"ไม่สามารถโหลดข้อมูลได้\"; });\n  }\n  function adminUser(id) {\n    var panel=document.getElementById(\"adminPanel\");\n    if(!panel)return;\n    panel.textContent=\"กำลังโหลดข้อมูล...\";\n    api(\"/api/admin/users/\"+encodeURIComponent(id)).then(function(d){\n      var currentStatus=d.user.status;\n      function prettyValue(row){\n        var value=row.value_json;\n        try{value=JSON.parse(value);}catch(_){}\n        if(value && typeof value===\"object\"){\n          if(value.document && value.document.filename)return value.document.filename+(value.value!==undefined?\" · \"+String(value.value):\"\");\n          if(value.filename)return value.filename;\n          if(value.value!==undefined && Object.keys(value).length<=2)return String(value.value);\n        }\n        if(Array.isArray(value))return value.join(\", \");\n        if(value && typeof value===\"object\")return JSON.stringify(value);\n        return value==null?\"—\":String(value);\n      }\n      var categories=d.categories||[];\n      var grouped=categories.map(function(category,index){\n        var rows=(d.data||[]).filter(function(row){return row.category_key===category.key;});\n        return '<details class=\"field-category\"><summary><b>'+esc((index+1)+\". \"+category.title)+'</b><span class=\"muted\"> · '+rows.length+' รายการ</span></summary>'+(rows.length?'<div class=\"table-wrap\"><table><thead><tr><th>ข้อมูล</th><th>ค่า</th><th>ระดับ</th><th>อัปเดต</th></tr></thead><tbody>'+rows.map(function(row){\n          var field=category.fields.find(function(item){return item.key===row.field_key;});\n          return '<tr><td>'+esc(field?field.label:row.field_key)+'<br><small class=\"muted\">'+esc(row.field_key)+'</small></td><td>'+esc(prettyValue(row))+'</td><td>'+esc(row.risk_level||\"\")+'</td><td>'+esc(row.updated_at||\"\")+'</td></tr>';\n        }).join(\"\")+'</tbody></table></div>':'<div class=\"notice\">ยังไม่มีข้อมูลในหมวดนี้</div>')+'</details>';\n      }).join(\"\");\n      panel.innerHTML='<button class=\"link\" id=\"backUsers\">กลับไปหน้าผู้ใช้</button><h2>รายละเอียดบัญชีผู้ใช้</h2><div class=\"notice\"><b>'+esc(d.user.email)+'</b> · '+esc(d.user.username)+'<br>ชื่อ: '+esc([d.profile&&d.profile.prefix,d.profile&&d.profile.first_name,d.profile&&d.profile.last_name].filter(Boolean).join(\" \"))+'<br>เบอร์โทรศัพท์: '+esc(d.profile&&d.profile.phone_e164)+'<br>สถานะ: <b>'+esc(currentStatus)+'</b> · ยืนยันอีเมล: '+(d.user.email_verified?\"ยืนยันแล้ว\":\"ยังไม่ยืนยัน\")+'<br>สมัครเมื่อ: '+esc(d.user.created_at)+' · เข้าใช้ล่าสุด: '+esc(d.user.last_login_at||\"—\")+'</div><div class=\"actions\"><button class=\"btn '+(currentStatus===\"suspended\"?\"\":\"danger\")+'\" id=\"toggleUserStatus\">'+(currentStatus===\"suspended\"?\"เปิดใช้งานบัญชี\":\"ระงับบัญชี\")+'</button><button class=\"btn secondary\" id=\"revokeUserAccess\">ออกจากระบบทุกอุปกรณ์</button></div><h3>การยืนยันตัวตนและอุปกรณ์</h3><div class=\"notice\">MFA: '+(d.mfa&&d.mfa.enabled?\"เปิดใช้งาน\":\"ยังไม่เปิดใช้งาน\")+(d.mfa&&d.mfa.label?\" · \"+esc(d.mfa.label):\"\")+'<br>อุปกรณ์ที่เชื่อถือ: '+(d.devices||[]).length+' เครื่อง · Session ที่บันทึก: '+(d.sessions||[]).length+' รายการ</div>'+(d.devices||[]).map(function(device){return '<div class=\"notice\">'+esc(device.device_label)+' · ใช้ล่าสุด '+esc(device.last_used_at||\"—\")+' · หมดอายุ '+esc(device.expires_at)+'</div>';}).join(\"\")+'<h3>ข้อมูลที่ผู้ใช้กรอก (ครบทุกหมวด)</h3>'+grouped+'<h3>เอกสารส่วนตัว</h3>'+((d.documents||[]).map(function(doc){return '<div class=\"notice\">'+esc(doc.filename)+' · '+Math.ceil(doc.size_bytes/1024)+' KB · <a href=\"/api/admin/documents/'+encodeURIComponent(doc.id)+'\">ดาวน์โหลด</a></div>';}).join(\"\")||'<div class=\"notice\">ไม่มีเอกสาร</div>')+'<h3>ประวัติการอนุญาตให้ Partner ใช้ข้อมูล</h3>'+((d.consents||[]).map(function(consent){return '<div class=\"notice\">'+esc(consent.partner_name)+' · '+esc(consent.status)+'<br>วัตถุประสงค์: '+esc(consent.purpose)+'<br>อนุญาตเมื่อ: '+esc(consent.granted_at)+' · หมดอายุ: '+esc(consent.expires_at||\"ไม่ระบุ\")+'</div>';}).join(\"\")||'<div class=\"notice\">ไม่มีรายการ Consent</div>');\n      document.getElementById(\"backUsers\").onclick=function(){adminTab(\"users\");};\n      document.getElementById(\"toggleUserStatus\").onclick=async function(){\n        var next=currentStatus===\"suspended\"?\"active\":\"suspended\";\n        if(!(await askConfirm(next===\"suspended\"?\"ยืนยันระงับบัญชีและออกจากระบบทุกอุปกรณ์หรือไม่\":\"ยืนยันเปิดใช้งานบัญชีนี้หรือไม่\")))return;\n        api(\"/api/admin/users/\"+encodeURIComponent(id),\"PATCH\",{status:next}).then(function(){adminUser(id);}).catch(function(){showMessage(\"ไม่สามารถทำรายการได้\");});\n      };\n      document.getElementById(\"revokeUserAccess\").onclick=async function(){\n        if(!(await askConfirm(\"ยืนยันให้ออกจากระบบทุกอุปกรณ์และยกเลิกอุปกรณ์ที่จดจำทั้งหมดหรือไม่\")))return;\n        api(\"/api/admin/users/\"+encodeURIComponent(id)+\"/revoke-access\",\"POST\",{}).then(function(){adminUser(id);}).catch(function(){showMessage(\"ไม่สามารถทำรายการได้\");});\n      };\n    }).catch(function(){panel.textContent=\"ไม่สามารถโหลดข้อมูลได้\";});\n  }\n    var THAI_PROVINCE_CODES = {\"กรุงเทพมหานคร\":\"10\",\"สมุทรปราการ\":\"11\",\"นนทบุรี\":\"12\",\"ปทุมธานี\":\"13\",\"พระนครศรีอยุธยา\":\"14\",\"อ่างทอง\":\"15\",\"ลพบุรี\":\"16\",\"สิงห์บุรี\":\"17\",\"ชัยนาท\":\"18\",\"สระบุรี\":\"19\",\"ชลบุรี\":\"20\",\"ระยอง\":\"21\",\"จันทบุรี\":\"22\",\"ตราด\":\"23\",\"ฉะเชิงเทรา\":\"24\",\"ปราจีนบุรี\":\"25\",\"นครนายก\":\"26\",\"สระแก้ว\":\"27\",\"นครราชสีมา\":\"30\",\"บุรีรัมย์\":\"31\",\"สุรินทร์\":\"32\",\"ศรีสะเกษ\":\"33\",\"อุบลราชธานี\":\"34\",\"ยโสธร\":\"35\",\"ชัยภูมิ\":\"36\",\"อำนาจเจริญ\":\"37\",\"บึงกาฬ\":\"38\",\"หนองบัวลำภู\":\"39\",\"ขอนแก่น\":\"40\",\"อุดรธานี\":\"41\",\"เลย\":\"42\",\"หนองคาย\":\"43\",\"มหาสารคาม\":\"44\",\"ร้อยเอ็ด\":\"45\",\"กาฬสินธุ์\":\"46\",\"สกลนคร\":\"47\",\"นครพนม\":\"48\",\"มุกดาหาร\":\"49\",\"เชียงใหม่\":\"50\",\"ลำพูน\":\"51\",\"ลำปาง\":\"52\",\"อุตรดิตถ์\":\"53\",\"แพร่\":\"54\",\"น่าน\":\"55\",\"พะเยา\":\"56\",\"เชียงราย\":\"57\",\"แม่ฮ่องสอน\":\"58\",\"นครสวรรค์\":\"60\",\"อุทัยธานี\":\"61\",\"กำแพงเพชร\":\"62\",\"ตาก\":\"63\",\"สุโขทัย\":\"64\",\"พิษณุโลก\":\"65\",\"พิจิตร\":\"66\",\"เพชรบูรณ์\":\"67\",\"ราชบุรี\":\"70\",\"กาญจนบุรี\":\"71\",\"สุพรรณบุรี\":\"72\",\"นครปฐม\":\"73\",\"สมุทรสาคร\":\"74\",\"สมุทรสงคราม\":\"75\",\"เพชรบุรี\":\"76\",\"ประจวบคีรีขันธ์\":\"77\",\"นครศรีธรรมราช\":\"80\",\"กระบี่\":\"81\",\"พังงา\":\"82\",\"ภูเก็ต\":\"83\",\"สุราษฎร์ธานี\":\"84\",\"ระนอง\":\"85\",\"ชุมพร\":\"86\",\"สงขลา\":\"90\",\"สตูล\":\"91\",\"ตรัง\":\"92\",\"พัทลุง\":\"93\",\"ปัตตานี\":\"94\",\"ยะลา\":\"95\",\"นราธิวาส\":\"96\"};\n  function userHome() {\n    api(\"/api/auth/me\").then(function(d) {\n      shell('<div class=\"workspace-head\"><div><span class=\"eyebrow\">YOUR IDENTITY / PERSONAL SPACE</span><h1 class=\"title\">บัญชี IDCHOICE</h1><p class=\"muted\">สวัสดี ' + esc(d.user && d.user.username) + '</p></div><button class=\"btn secondary\" id=\"logout\">ออกจากระบบ</button></div><div class=\"workspace-layout\"><nav class=\"section-tabs user-section-tabs\" aria-label=\"เมนูบัญชีผู้ใช้\"><button data-ut=\"home\" class=\"active\"><svg class=\"nav-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m3 10 9-7 9 7\"/><path d=\"M5 9v12h14V9\"/><path d=\"M9 21v-7h6v7\"/></svg><span>หน้าหลัก</span></button><button data-ut=\"addData\"><svg class=\"nav-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3.5\" y=\"3.5\" width=\"17\" height=\"17\" rx=\"2\"/><path d=\"M12 7v10M7 12h10\"/></svg><span>เพิ่มข้อมูล</span></button><button data-ut=\"notifications\"><svg class=\"nav-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9\"/><path d=\"M10 21h4\"/></svg><span>การแจ้งเตือน</span></button><button data-ut=\"security\"><svg class=\"nav-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 3 20 6v5c0 5-3.4 8.2-8 10-4.6-1.8-8-5-8-10V6l8-3Z\"/><path d=\"m9 12 2 2 4-4\"/></svg><span>ความปลอดภัย</span></button><button data-ut=\"partner\"><svg class=\"nav-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"9\" cy=\"8\" r=\"3\"/><path d=\"M3 20v-1a6 6 0 0 1 12 0v1\"/><path d=\"M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 5v1\"/></svg><span>สมัคร Partner</span></button><button data-ut=\"connectedApps\"><svg class=\"nav-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M9.5 14.5 14.5 9.5\"/><path d=\"M7 17l-1 1a4 4 0 0 1-5.7-5.7l4-4A4 4 0 0 1 10 8\"/><path d=\"m14 16 1 1a4 4 0 0 0 5.7-5.7l-4-4A4 4 0 0 0 14 8\"/></svg><span>เว็บไซต์ที่เชื่อมต่อ</span></button></nav><div class=\"workspace-panel\" id=\"userPanel\"></div></div>');\n      document.getElementById(\"logout\").onclick=logout;\n      Array.from(document.querySelectorAll(\"[data-ut]\")).forEach(function(b){\n        b.onclick=function(){\n          Array.from(document.querySelectorAll(\"[data-ut]\")).forEach(function(x){x.classList.remove(\"active\");});\n          b.classList.add(\"active\");\n          userTab(b.dataset.ut);\n        };\n      });\n      userTab(\"home\");\n    }).catch(loginView);\n  }\n  function valueIsFilledClient(value) {\n    if(value===null || value===undefined) return false;\n    if(typeof value===\"string\") return value.trim().length>0;\n    if(Array.isArray(value)) return value.length>0;\n    if(typeof value===\"object\") return Object.keys(value).length>0;\n    return true;\n  }\n  function fieldValueText(value) {\n    if(value===null || value===undefined) return \"\";\n    if(typeof value===\"object\" && !Array.isArray(value)) {\n      if(value.filename) return value.filename;\n      if(value.document && value.document.filename) return value.document.filename;\n      if(value.value!==undefined) return fieldValueText(value.value);\n      return \"\";\n    }\n    if(Array.isArray(value)) return value.join(\", \");\n    return String(value);\n  }\n  function makeFieldControl(category,field,value) {\n    var id=\"field-\"+category+\"-\"+field.key;\n    var type=field.type;\n    var options=field.options||[];\n    var current=value;\n    var display=fieldValueText(current);\n    if(type===\"auto\") return '<input class=\"input\" id=\"'+id+'\" value=\"'+esc(display)+'\" readonly><small class=\"muted\">คำนวณจากวันเดือนปีเกิดอัตโนมัติ</small>';\n    if(type===\"readonly\" || type===\"device\" || type===\"auth\" || type===\"password\" || type===\"action\") {\n      var shown=display || (type===\"password\"?\"ตั้งค่ารหัสผ่านแล้ว\":type===\"auth\"?\"จัดการในเมนูความปลอดภัย\":type===\"device\"?\"จัดการอุปกรณ์\":type===\"action\"?\"เลือกคำสั่งที่ต้องการ\":\"\");\n      return '<div class=\"notice\">'+esc(shown)+'</div>' + (type===\"auth\"?'<button type=\"button\" class=\"btn secondary\" data-security-link=\"1\">จัดการการยืนยันตัวตน</button>':type===\"device\"?'<button type=\"button\" class=\"btn secondary\" data-security-link=\"1\">จัดการอุปกรณ์ที่เชื่อถือ</button>':type===\"password\"?'<button type=\"button\" class=\"btn secondary\" data-password-link=\"1\">เปลี่ยนรหัสผ่าน</button>':type===\"action\" && field.key===\"download_data\"?'<button type=\"button\" class=\"btn secondary\" data-download-data=\"1\">ดาวน์โหลดข้อมูลของฉัน</button>':type===\"action\" && field.key===\"delete_account\"?'<button type=\"button\" class=\"btn danger\" data-delete-account=\"1\">ลบบัญชีและข้อมูลส่วนตัว</button>':\"\");\n    }\n    if(type===\"image\" || type===\"file\") {\n      return (display?'<div class=\"notice\">ไฟล์ปัจจุบัน: '+esc(display)+'</div>':'')+'<input class=\"input\" id=\"'+id+'\" type=\"file\" accept=\"'+(type===\"image\"?'image/png,image/jpeg':'.pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png')+'\"><small class=\"muted\">รองรับ PDF, JPG, PNG ขนาดไม่เกิน 10 MB'+(type===\"image\"?' (รูปภาพเท่านั้น)':'')+'</small>';\n    }\n    if(type===\"number_file\") return '<input class=\"input\" id=\"'+id+'\" type=\"number\" step=\"any\" value=\"'+esc(display)+'\" placeholder=\"ระบุคะแนน\"><input class=\"input\" id=\"'+id+'-file\" type=\"file\" accept=\".pdf,.jpg,.jpeg,.png\">';\n    if(type===\"url_file\") return '<input class=\"input\" id=\"'+id+'\" type=\"url\" value=\"'+esc(display)+'\" placeholder=\"https://...\"><input class=\"input\" id=\"'+id+'-file\" type=\"file\" accept=\".pdf,.jpg,.jpeg,.png\">';\n    if(type===\"textarea\" || type===\"textarea_decline\") return '<textarea class=\"input\" id=\"'+id+'\" rows=\"3\">'+esc(display)+'</textarea>'+(type===\"textarea_decline\"?'<label class=\"choice\"><input id=\"'+id+'-decline\" type=\"checkbox\" '+(String(current||\"\")===\"ไม่ประสงค์ระบุ\"?'checked':'')+'> ไม่ประสงค์ระบุ</label>':\"\");\n    if(type===\"tags\") return '<div class=\"tag-control\" data-tag-control=\"'+id+'\"><div id=\"'+id+'-chips\" class=\"tag-chips\"></div><div class=\"actions\"><input class=\"input\" id=\"'+id+'-input\" type=\"text\" placeholder=\"พิมพ์แล้วกด Enter หรือกดเพิ่ม\"><button type=\"button\" class=\"btn secondary\" data-tag-add=\"'+id+'\">เพิ่ม</button></div><textarea class=\"input\" id=\"'+id+'\" rows=\"1\" hidden>'+esc(display.replace(/,\\\\s*/g,\"\\\\n\"))+'</textarea></div>';\n    if(type===\"repeater\") return '<div class=\"repeater-control\" data-repeater-control=\"'+id+'\"><div class=\"repeater-rows\" id=\"'+id+'-rows\">'+(Array.isArray(current)?current:display.split(/[,\\\\n]+/).filter(Boolean)).map(function(item){return '<div class=\"actions\" data-repeater-row=\"'+id+'\"><input class=\"input\" type=\"text\" value=\"'+esc(item)+'\"><button type=\"button\" class=\"btn secondary\" data-repeater-remove=\"1\">ลบ</button></div>';}).join(\"\")+'</div><button type=\"button\" class=\"btn secondary\" data-repeater-add=\"'+id+'\">เพิ่มรายการ</button><textarea class=\"input\" id=\"'+id+'\" rows=\"1\" hidden>'+esc(display.replace(/,\\\\s*/g,\"\\\\n\"))+'</textarea></div>';\n    if(type===\"multi\") return '<select class=\"input\" id=\"'+id+'\" multiple size=\"5\">'+options.map(function(option){var selected=Array.isArray(current)&&current.indexOf(option)>=0;return '<option value=\"'+esc(option)+'\" '+(selected?'selected':'')+'>'+esc(option)+'</option>';}).join(\"\")+'</select><small class=\"muted\">เลือกได้มากกว่าหนึ่งรายการ (กด Ctrl หรือ Command ค้างไว้)</small>';\n    if(type===\"checkbox\" && !options.length) return '<textarea class=\"input\" id=\"'+id+'\" rows=\"2\" placeholder=\"ระบุรายการ\">'+esc(display)+'</textarea>';\n    if(type===\"checkbox\") {\n      return '<div class=\"choice-list\">'+options.map(function(option){var checked=Array.isArray(current)&&current.indexOf(option)>=0;return '<label class=\"choice\"><input type=\"checkbox\" data-choice-category=\"'+category+'\" data-choice-field=\"'+field.key+'\" value=\"'+esc(option)+'\" '+(checked?'checked':'')+'> '+esc(option)+'</label>';}).join(\"\")+'</div>';\n    }\n    if(type===\"radio\" || type===\"radio_decline\") {\n      var radioOptions=options.length?options:[\"ใช่\",\"ไม่ใช่\"];\n      if(type===\"radio_decline\" && radioOptions.indexOf(\"ไม่ประสงค์ระบุ\")<0) radioOptions.push(\"ไม่ประสงค์ระบุ\");\n      return '<div class=\"choice-list\">'+radioOptions.map(function(option){return '<label class=\"choice\"><input type=\"radio\" name=\"'+id+'\" data-input-id=\"'+id+'\" value=\"'+esc(option)+'\" '+(String(current||\"\")===option?'checked':'')+'> '+esc(option)+'</label>';}).join(\"\")+'</div>';\n    }\n    if(type===\"dropdown\" || type===\"select_text\" || type===\"rating\") {\n      var selectOptions=options.length?options:(type===\"rating\"?[\"1\",\"2\",\"3\",\"4\",\"5\"]:type===\"select_text\"?[\"อื่น ๆ\",\"ไม่ประสงค์ระบุ\"]:[\"อื่น ๆ\",\"ไม่ประสงค์ระบุ\"]);\n      var allowOther=type===\"select_text\" || (type===\"dropdown\" && selectOptions.indexOf(\"อื่น ๆ\")>=0);\n      var customValue=selectOptions.indexOf(String(current||\"\"))<0 && display ? display : \"\";\n      var selectValue=customValue && selectOptions.indexOf(\"อื่น ๆ\")>=0 ? \"อื่น ๆ\" : String(current||\"\");\n      var addressLevel=category===\"contact\" && [\"province\",\"district\",\"subdistrict\"].indexOf(field.key)>=0 ? field.key : \"\";\n      var addressAttr=addressLevel?' data-address-level=\"'+addressLevel+'\"':\"\";\n      var addressPlaceholder=addressLevel===\"district\"?\"เลือกจังหวัดก่อน\":addressLevel===\"subdistrict\"?\"เลือกอำเภอก่อน\":\"เลือกจังหวัด\";\n      return '<select class=\"input\" id=\"'+id+'\"'+addressAttr+'><option value=\"\">'+(addressLevel?addressPlaceholder:\"เลือกข้อมูล\")+'</option>'+selectOptions.map(function(option){return '<option value=\"'+esc(option)+'\" '+(selectValue===String(option)?'selected':'')+'>'+esc(option)+'</option>';}).join(\"\")+'</select>'+(allowOther?'<input class=\"input\" id=\"'+id+'-other\" placeholder=\"ระบุเพิ่มเติม\" value=\"'+esc(customValue)+'\">':\"\");\n    }\n    if(type===\"toggle\") return '<label class=\"choice\"><input id=\"'+id+'\" type=\"checkbox\" '+(current===true||current===\"true\"||current===\"เปิด\"?'checked':'')+'> เปิดใช้งาน</label>';\n    var inputType=type===\"email\"?\"email\":type===\"phone\"?\"tel\":type===\"url\"?\"url\":type===\"date\"?\"date\":type===\"time\"?\"time\":type===\"number\"||type===\"year\"?\"number\":type===\"color\"?\"color\":\"text\";\n    var extra=type===\"year\"?' min=\"1900\" max=\"2100\"':type===\"number\"?' step=\"any\"':'';\n    return '<input class=\"input\" id=\"'+id+'\" type=\"'+inputType+'\" value=\"'+esc(display)+'\"'+extra+'>';\n  }\n  function openMissingFields(fields) {\n    userTab(\"addData\");\n    window.setTimeout(function(){\n      (fields||[]).forEach(function(field){\n        var section=document.querySelector('[data-category=\"'+field.category_key+'\"]');\n        if(section) section.open=true;\n        var item=document.getElementById(\"field-\"+field.category_key+\"-\"+field.field_key);\n        if(item && item.scrollIntoView) item.scrollIntoView({behavior:\"smooth\",block:\"center\"});\n      });\n    },80);\n  }\n  function saveField(category,field) {\n    var id=\"field-\"+category+\"-\"+field.key;\n    var element=document.getElementById(id);\n    var fileElement=field.type===\"number_file\"||field.type===\"url_file\"?document.getElementById(id+\"-file\"):element;\n    var file=(field.type===\"image\"||field.type===\"file\"||field.type===\"number_file\"||field.type===\"url_file\") && fileElement && fileElement.files ? fileElement.files[0] : null;\n    function uploadFieldFile() {\n      if(!file) return Promise.resolve();\n      var form=new FormData();\n      form.append(\"file\",file);\n      form.append(\"category_key\",category);\n      form.append(\"field_key\",field.key);\n      return fetch(\"/api/user/documents\",{method:\"POST\",credentials:\"same-origin\",body:form}).then(function(r){return r.json().then(function(j){if(!r.ok||j.ok===false)throw new Error(\"ไม่สามารถทำรายการได้\");return j;});});\n    }\n    if(field.type===\"image\" || field.type===\"file\") {\n      if(!file){showMessage(\"กรุณาเลือกไฟล์\");return;}\n      uploadFieldFile().then(function(){userTab(\"addData\");}).catch(function(){showMessage(\"ไม่สามารถทำรายการได้\");});\n      return;\n    }\n    var value=\"\";\n    if(field.type===\"checkbox\" && field.options && field.options.length) {\n      value=Array.from(document.querySelectorAll('[data-choice-category=\"'+category+'\"][data-choice-field=\"'+field.key+'\"]:checked')).map(function(x){return x.value;});\n    } else if(field.type===\"radio\" || field.type===\"radio_decline\") {\n      var selected=document.querySelector('input[name=\"'+id+'\"]:checked');\n      value=selected?selected.value:\"\";\n    } else if(field.type===\"multi\") {\n      value=element?Array.from(element.selectedOptions).map(function(x){return x.value;}):[];\n    } else if(field.type===\"tags\" || field.type===\"repeater\" || (field.type===\"checkbox\" && !(field.options||[]).length) || field.type===\"language_skills\") {\n      value=String(element && element.value || \"\").split(/[,\\\\n]+/).map(function(x){return x.trim();}).filter(Boolean);\n    } else if(field.type===\"textarea_decline\") {\n      var decline=document.getElementById(id+\"-decline\");\n      value=decline && decline.checked?\"ไม่ประสงค์ระบุ\":String(element && element.value||\"\");\n    } else if(field.type===\"toggle\") {\n      value=!!(element && element.checked);\n    } else if(field.type===\"number\" || field.type===\"year\" || field.type===\"rating\" || field.type===\"number_file\") {\n      value=element && element.value!==\"\"?Number(element.value):\"\";\n    } else if(field.type===\"select_text\" || field.type===\"dropdown\") {\n      value=element && element.value===\"อื่น ๆ\" ? String((document.getElementById(id+\"-other\")||{}).value||\"\").trim() : String(element && element.value||\"\");\n    } else {\n      value=String(element && element.value || \"\");\n    }\n    api(\"/api/user/data\",\"PUT\",{category_key:category,field_key:field.key,value:value}).then(function(){\n      return uploadFieldFile();\n    }).then(function(){userTab(\"addData\");}).catch(function(){showMessage(\"ไม่สามารถบันทึกข้อมูลได้\");});\n  }\n  function renderPartnerApplication(panel, existing) {\n    var status=existing&&existing.status||\"\";\n    var labels={submitted:\"ส่งคำขอแล้ว\",under_review:\"อยู่ระหว่างตรวจสอบ\",more_info:\"ต้องการข้อมูลเพิ่มเติม\",approved:\"อนุมัติแล้ว\",api_enabled:\"เปิดใช้งาน API แล้ว\",rejected:\"ไม่อนุมัติ\"};\n    if(existing&&[\"submitted\",\"under_review\",\"approved\",\"api_enabled\"].indexOf(status)>=0){\n      var submittedDocs=[];try{submittedDocs=JSON.parse(existing.document_keys_json||\"[]\");}catch(_){}\n      panel.innerHTML='<h2>สถานะการยืนยันตัวตน Partner</h2><div class=\"notice\"><b>'+esc(labels[status]||status)+'</b><p>ชื่อผู้สมัคร: '+esc(existing.legal_name)+'</p><p>ชื่อร้านค้า/บริษัท: '+esc(existing.business_name||\"—\")+'</p><p>ส่งคำขอเมื่อ: '+esc(existing.submitted_at||\"—\")+'</p>'+(existing.admin_note?'<p>ข้อความจากทีม IDCHOICE: '+esc(existing.admin_note)+'</p>':\"\")+(submittedDocs.length?'<p>เอกสารที่ส่ง: '+esc(submittedDocs.map(function(x){return x.filename||x.kind;}).join(\", \"))+'</p>':\"\")+'</div><p class=\"muted\">ระบบจะแจ้งเตือนในบัญชี IDCHOICE เมื่อมีการเปลี่ยนแปลงสถานะ และจะแจ้งผลทางอีเมลเมื่อระบบอีเมลพร้อมใช้งาน</p>';\n      return;\n    }\n    if(existing&&status===\"rejected\"){\n      panel.innerHTML='<h2>ผลการสมัคร Partner</h2><div class=\"notice error\">คำขอล่าสุดไม่ได้รับการอนุมัติ'+(existing.admin_note?'<p>'+esc(existing.admin_note)+'</p>':\"\")+'</div><button class=\"btn\" id=\"newPartnerApplication\">ยื่นคำขอใหม่</button>';\n      document.getElementById(\"newPartnerApplication\").onclick=function(){renderPartnerApplication(panel,null);};\n      return;\n    }\n    var updating=!!(existing&&status===\"more_info\");\n    function val(key){return esc(existing&&existing[key]||\"\");}\n    var purposeOptions=[\"ใช้บริการ IDCHOICE\",\"ยืนยันตัวตนและตรวจสอบข้อมูล (KYC)\",\"ตรวจสอบข้อมูลลูกค้า\",\"ป้องกันการฉ้อโกงและทุจริต\",\"พิจารณาสินเชื่อและบริการทางการเงิน\",\"สมัคร/เปิดบัญชีหรือบริการ\",\"จัดส่งสินค้าและบริการ\",\"ให้บริการหลังการขายและดูแลลูกค้า\",\"วิเคราะห์และปรับปรุงบริการ\",\"ตรวจสอบคุณสมบัติหรือสิทธิประโยชน์\",\"อื่น ๆ\"];\n    var currentPurpose=existing&&existing.purpose||\"\";\n    var isOther=purposeOptions.indexOf(currentPurpose)<0||currentPurpose===\"อื่น ๆ\";\n    var purposeValue=isOther?\"อื่น ๆ\":currentPurpose;\n    var social=[];try{social=JSON.parse(existing&&existing.social_links_json||\"[]\");}catch(_){}\n    if(!Array.isArray(social))social=[];\n    social=social.map(function(x){return typeof x===\"string\"?{name:\"\",url:x}:x;});\n    var docs=[];try{docs=JSON.parse(existing&&existing.document_keys_json||\"[]\");}catch(_){}\n    if(!Array.isArray(docs))docs=[];\n    var docSummary=docs.map(function(x){return '<div class=\"notice small\">'+esc(x.filename||x.kind)+' · แนบแล้ว</div>';}).join(\"\");\n    panel.innerHTML='<h2>'+(updating?'ส่งข้อมูล Partner เพิ่มเติม':'ยืนยันตัวตนเพื่อขอใช้/เข้าถึง API')+'</h2><p class=\"muted\">กรอกข้อมูลเพื่อขออนุมัติการใช้ API ของ IDCHOICE</p><div class=\"notice\">การขอใช้/เข้าถึงข้อมูล จำเป็นต้องส่งเอกสารพร้อมลายเซ็น หรือตราประทับบริษัท (ถ้ามี) เพื่อยืนยันตัวตน</div>'+(updating?'<div class=\"notice\">ทีมงานขอข้อมูลเพิ่มเติม: '+esc(existing.admin_note||\"กรุณาตรวจสอบข้อมูลและส่งอีกครั้ง\")+'</div>':\"\")+\n      '<form id=\"partnerForm\"><div class=\"field\"><label>ประเภทผู้สมัคร</label><select name=\"applicantType\" id=\"partnerApplicantType\"><option value=\"individual\" '+(!existing||existing.applicant_type===\"individual\"?'selected':'')+'>บุคคลธรรมดา / ร้านค้า</option><option value=\"company\" '+(existing&&existing.applicant_type===\"company\"?'selected':'')+'>บริษัท / นิติบุคคล</option></select></div>'+\n      '<div class=\"field\"><label id=\"partnerLegalNameLabel\">ชื่อ-นามสกุลผู้ยื่น</label><input name=\"legalName\" value=\"'+val(\"legal_name\")+'\" required maxlength=\"200\"></div>'+\n      '<div class=\"field\"><label id=\"partnerBusinessLabel\">ชื่อร้านค้า</label><input name=\"businessName\" value=\"'+val(\"business_name\")+'\" maxlength=\"200\"></div>'+\n      '<div class=\"field\"><label>วัตถุประสงค์</label><select name=\"purpose\" id=\"partnerPurpose\" required>'+purposeOptions.map(function(x){return '<option value=\"'+esc(x)+'\" '+(purposeValue===x?'selected':'')+'>'+esc(x)+'</option>';}).join(\"\")+'</select></div>'+\n      '<div class=\"field '+(isOther?'':'hide')+'\" id=\"partnerPurposeOtherWrap\"><label>วัตถุประสงค์อื่น ๆ</label><textarea name=\"purposeOther\" id=\"partnerPurposeOther\" rows=\"2\" maxlength=\"2000\">'+(isOther?val(\"purpose_other\")+(currentPurpose&&currentPurpose!==\"อื่น ๆ\"&&!existing.purpose_other?val(\"purpose\"):\"\"):\"\")+'</textarea></div>'+\n      '<div class=\"field '+(existing&&existing.applicant_type===\"company\"?'':'hide')+'\" id=\"partnerCompanyNumberWrap\"><label>เลขทะเบียนบริษัท/นิติบุคคล</label><input name=\"registrationNumber\" value=\"'+val(\"registration_number\")+'\" maxlength=\"50\"></div>'+\n      '<div class=\"field '+(existing&&existing.applicant_type===\"company\"?'':'hide')+'\" id=\"partnerPositionWrap\"><label>ตำแหน่ง</label><input name=\"position\" value=\"'+val(\"position\")+'\" maxlength=\"120\"></div>'+\n      '<h3>ช่องทางโซเชียลมีเดีย</h3><p class=\"muted small\">เพิ่มชื่อช่องทางและลิงก์ URL ได้ไม่จำกัด</p><div id=\"partnerSocialRows\"></div><button type=\"button\" class=\"btn secondary\" id=\"addPartnerSocial\">+ เพิ่มช่องทาง</button>'+\n      '<div class=\"field\"><label>ชื่อผู้ประสานงาน</label><input name=\"contactName\" value=\"'+val(\"contact_name\")+'\" maxlength=\"150\"></div>'+\n      '<div class=\"field\"><label>อีเมลติดต่อ</label><input name=\"contactEmail\" type=\"email\" value=\"'+val(\"contact_email\")+'\" maxlength=\"254\"></div>'+\n      '<div class=\"field\"><label>เบอร์โทรศัพท์</label><input name=\"phone\" id=\"partnerPhone\" type=\"tel\" value=\"'+val(\"phone\")+'\" maxlength=\"30\"></div>'+\n      '<div class=\"field '+(existing&&existing.applicant_type===\"company\"?'':'hide')+'\" id=\"partnerAddressWrap\"><label>ที่อยู่บริษัท/นิติบุคคล</label><textarea name=\"address\" rows=\"3\" maxlength=\"1000\">'+val(\"address\")+'</textarea></div>'+\n      '<div class=\"field '+(existing&&existing.applicant_type===\"company\"?'':'hide')+'\" id=\"partnerSigningWrap\"><label>ประเภทการลงนาม / การยืนยัน</label><input name=\"signingType\" value=\"'+val(\"signing_type\")+'\" maxlength=\"120\"><label>ผู้มีอำนาจลงนาม</label><input name=\"authorizedSignatory\" value=\"'+val(\"authorized_signatory\")+'\" maxlength=\"150\"></div>'+\n      '<h3>เอกสารประกอบการขออนุมัติ</h3><p class=\"muted small\">รองรับ PDF, JPG และ PNG ขนาดไม่เกิน 10 MB ต่อไฟล์</p>'+docSummary+\n      '<div class=\"field\"><label>สำเนาบัตรประจำตัวประชาชน</label><input type=\"file\" id=\"partnerNationalIdFile\" accept=\".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png\"><small class=\"muted\">จำเป็นต้องแนบเพื่อยืนยันตัวตน</small></div>'+\n      '<div class=\"field '+(existing&&existing.applicant_type===\"company\"?'':'hide')+'\" id=\"partnerCompanyDocWrap\"><label>หนังสือรับรองบริษัท / นิติบุคคล</label><input type=\"file\" id=\"partnerCompanyFile\" accept=\".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png\"><small class=\"muted\">จำเป็นสำหรับการขอในนามบริษัท/นิติบุคคล</small></div>'+\n      '<button class=\"btn\" id=\"submitPartnerApplication\">'+(updating?'ส่งข้อมูลเพิ่มเติม':'ยืนยันตัวตนและส่งคำขอ')+'</button></form>';\n    var socialPanel=document.getElementById(\"partnerSocialRows\");\n    function addSocialRow(item){\n      item=item||{};\n      var row=document.createElement(\"div\");row.className=\"row partner-social-row\";\n      row.innerHTML='<div class=\"field\"><label>ชื่อช่องทาง</label><input data-social-name maxlength=\"80\" value=\"'+esc(item.name||\"\")+'\" placeholder=\"เช่น Facebook\"></div><div class=\"field\"><label>ลิงก์ URL</label><input data-social-url type=\"url\" maxlength=\"500\" value=\"'+esc(item.url||\"\")+'\" placeholder=\"https://\"></div><div class=\"field\"><label>&nbsp;</label><button type=\"button\" class=\"btn secondary\" data-remove-social>ลบ</button></div>';\n      row.querySelector(\"[data-remove-social]\").onclick=function(){row.remove();};\n      socialPanel.appendChild(row);\n    }\n    if(social.length)social.forEach(addSocialRow);else addSocialRow({});\n    document.getElementById(\"addPartnerSocial\").onclick=function(){addSocialRow({});};\n    var typeSelect=document.getElementById(\"partnerApplicantType\");\n    function updateTypeFields(){\n      var company=typeSelect.value===\"company\";\n      document.getElementById(\"partnerLegalNameLabel\").textContent=company?\"ชื่อผู้มีอำนาจยื่นคำขอ\":\"ชื่อ-นามสกุลผู้ยื่น\";\n      document.getElementById(\"partnerBusinessLabel\").textContent=company?\"ชื่อบริษัท / นิติบุคคล\":\"ชื่อร้านค้า\";\n      [\"partnerCompanyNumberWrap\",\"partnerPositionWrap\",\"partnerAddressWrap\",\"partnerSigningWrap\",\"partnerCompanyDocWrap\"].forEach(function(id){document.getElementById(id).classList.toggle(\"hide\",!company);});\n    }\n    typeSelect.onchange=updateTypeFields;\n    updateTypeFields();\n    if(!existing||!existing.phone){\n      api(\"/api/user/fields\").then(function(d){var p=d.values&&d.values[\"contact.phone\"];if(p&&!document.getElementById(\"partnerPhone\").value)document.getElementById(\"partnerPhone\").value=String(p);}).catch(function(){});\n    }\n    var purposeSelect=document.getElementById(\"partnerPurpose\");\n    purposeSelect.onchange=function(){var on=purposeSelect.value===\"อื่น ๆ\";var wrap=document.getElementById(\"partnerPurposeOtherWrap\");wrap.classList.toggle(\"hide\",!on);document.getElementById(\"partnerPurposeOther\").required=on;};\n    purposeSelect.onchange();\n    function uploadPartnerFile(file,kind){\n      if(!file)return Promise.resolve(null);\n      var formData=new FormData();formData.append(\"file\",file);\n      return fetch(\"/api/user/documents\",{method:\"POST\",credentials:\"same-origin\",body:formData}).then(function(r){return r.json().then(function(x){if(!r.ok||x.ok===false)throw new Error(x.message||\"อัปโหลดเอกสารไม่สำเร็จ\");return {kind:kind,document_id:x.document.id,filename:x.document.filename};});});\n    }\n    document.getElementById(\"partnerForm\").onsubmit=function(e){\n      e.preventDefault();\n      var form=new FormData(e.target);\n      var purpose=String(form.get(\"purpose\")||\"\");\n      var purposeOther=String(form.get(\"purposeOther\")||\"\").trim();\n      if(purpose===\"อื่น ๆ\"&&!purposeOther){showMessage(\"กรุณากรอกวัตถุประสงค์อื่น ๆ\");return;}\n      var socialLinks=Array.from(socialPanel.querySelectorAll(\".partner-social-row\")).map(function(row){return {name:row.querySelector(\"[data-social-name]\").value.trim(),url:row.querySelector(\"[data-social-url]\").value.trim()};}).filter(function(x){return x.name||x.url;});\n      for(var i=0;i<socialLinks.length;i++){if(!socialLinks[i].name||!/^https?:\\/\\/\\S+$/i.test(socialLinks[i].url)){showMessage(\"กรุณากรอกชื่อช่องทางและ URL ให้ครบถ้วน\");return;}}\n      var company=typeSelect.value===\"company\";\n      var nationalInput=document.getElementById(\"partnerNationalIdFile\");\n      var companyInput=document.getElementById(\"partnerCompanyFile\");\n      var oldDocs=docs.slice();\n      var hasNational=oldDocs.some(function(x){return x.kind===\"national_id\";});\n      var hasCompany=oldDocs.some(function(x){return x.kind===\"company_certificate\";});\n      var tasks=[];\n      if(nationalInput.files&&nationalInput.files[0])tasks.push(uploadPartnerFile(nationalInput.files[0],\"national_id\"));\n      else if(!hasNational){showMessage(\"กรุณาแนบสำเนาบัตรประจำตัวประชาชน\");return;}\n      if(company){\n        if(companyInput.files&&companyInput.files[0])tasks.push(uploadPartnerFile(companyInput.files[0],\"company_certificate\"));\n        else if(!hasCompany){showMessage(\"กรุณาแนบหนังสือรับรองบริษัท\");return;}\n      }\n      var button=document.getElementById(\"submitPartnerApplication\");button.disabled=true;button.textContent=\"กำลังส่งข้อมูลและเอกสาร...\";\n      Promise.all(tasks).then(function(uploaded){\n        uploaded.forEach(function(x){if(x){oldDocs=oldDocs.filter(function(d){return d.kind!==x.kind;});oldDocs.push(x);}});\n        var payload={\n          applicantType:typeSelect.value,legalName:form.get(\"legalName\"),businessName:form.get(\"businessName\"),\n          purpose:purpose,purposeOther:purpose===\"อื่น ๆ\"?purposeOther:\"\",\n          registrationNumber:form.get(\"registrationNumber\"),position:form.get(\"position\"),contactName:form.get(\"contactName\"),\n          contactEmail:form.get(\"contactEmail\"),phone:form.get(\"phone\"),address:form.get(\"address\"),\n          signingType:form.get(\"signingType\"),authorizedSignatory:form.get(\"authorizedSignatory\"),\n          socialLinks:socialLinks,documents:oldDocs\n        };\n        var path=updating?\"/api/partners/applications/\"+encodeURIComponent(existing.id):\"/api/partners/applications\";\n        return api(path,updating?\"PATCH\":\"POST\",payload);\n      }).then(function(){userTab(\"partner\");}).catch(function(x){showMessage(x.message||\"ไม่สามารถส่งคำขอ Partner ได้\");button.disabled=false;button.textContent=updating?\"ส่งข้อมูลเพิ่มเติม\":\"ยืนยันตัวตนและส่งคำขอ\";});\n    };\n  }\n  function userTab(tab) {\n    var p=document.getElementById(\"userPanel\");\n    if(!p) return;\n    p.textContent=\"กำลังโหลดข้อมูล...\";\n    if(tab===\"home\") {\n      Promise.all([api(\"/api/user/fields\"),api(\"/api/user/notifications\")]).then(function(results){\n        var fields=results[0],notifications=(results[1].notifications||[]);\n        var recent=notifications.slice(0,8);\n        var unread=notifications.filter(function(n){return !n.read_at;}).length;\n        p.innerHTML='<h2>หน้าหลัก</h2><p class=\"muted\">ภาพรวมข้อมูลส่วนตัวและคำขอจากพาร์ทเนอร์</p><div class=\"notice\"><b>ข้อมูลที่กรอกแล้ว '+fields.progress.completed+'/'+fields.progress.total+'</b><div class=\"muted\">'+fields.progress.percent+'% ของข้อมูลทั้งหมด · ยังไม่จำเป็นต้องกรอกให้ครบทุกช่อง</div><div style=\"height:8px;background:#e8edf3;border-radius:9px;overflow:hidden;margin-top:8px\"><div style=\"height:8px;width:'+fields.progress.percent+'%;background:#2563eb\"></div></div><button class=\"btn secondary\" id=\"homeAddData\">เพิ่มหรือแก้ไขข้อมูล</button></div><div class=\"actions\"><h3>การแจ้งเตือนล่าสุด</h3><span class=\"muted\">'+unread+' รายการที่ยังไม่อ่าน</span></div>'+(recent.length?recent.map(function(n){\n          var body=esc(n.body||\"\").replace(/IDCHOICE/g,'<a href=\"/\">IDCHOICE</a>');\n          return '<div class=\"notice '+(n.read_at?'':'notice-unread')+'\"><b>'+esc(n.title)+'</b><p>'+body+'</p><small class=\"muted\">'+esc(n.created_at)+'</small>'+(n.payload&&n.payload.request_id?'<div class=\"actions\"><button class=\"btn secondary\" data-home-request=\"'+esc(n.payload.request_id)+'\">ดูคำขอ</button>'+(n.type===\"partner_missing_fields\"?'<button class=\"btn\" data-home-fill=\"'+esc(n.payload.request_id)+'\">กรอกข้อมูลที่ร้องขอ</button>':\"\")+'</div>':\"\")+'</div>';\n        }).join(\"\"):'<div class=\"notice\">ยังไม่มีการแจ้งเตือน</div>')+'<div id=\"requestDetail\"></div>';\n        document.getElementById(\"homeAddData\").onclick=function(){userTab(\"addData\");};\n        Array.from(p.querySelectorAll(\"[data-home-request]\")).forEach(function(button){button.onclick=function(){showRequest(button.dataset.homeRequest);};});\n        Array.from(p.querySelectorAll(\"[data-home-fill]\")).forEach(function(button){button.onclick=function(){api(\"/api/user/data-requests/\"+encodeURIComponent(button.dataset.homeFill)).then(function(x){openMissingFields(x.request.missing_fields||x.request.fields||[]);}).catch(function(){showMessage(\"ไม่สามารถทำรายการได้\");});};});\n      }).catch(function(){p.textContent=\"ไม่สามารถโหลดข้อมูลได้\";});\n    } else if(tab===\"addData\" || tab===\"profile\") {\n      api(\"/api/user/fields\").then(function(d){\n        var categories=d.categories||[];\n        var values=d.values||{};\n        var html='<h2>เพิ่มข้อมูลของฉัน</h2><p class=\"muted\">กรอกเฉพาะข้อมูลที่ต้องการได้ ไม่จำเป็นต้องกรอกให้ครบในครั้งเดียว</p><div class=\"notice\"><b>กรอกข้อมูลแล้ว '+d.progress.completed+'/'+d.progress.total+'</b><div class=\"muted\">ความคืบหน้า '+d.progress.percent+'%</div><div style=\"height:8px;background:#e8edf3;border-radius:9px;overflow:hidden;margin-top:8px\"><div style=\"height:8px;width:'+d.progress.percent+'%;background:#2563eb\"></div></div></div>';\n        html+=categories.map(function(category,index){\n          var done=0;\n          category.fields.forEach(function(field){if(valueIsFilledClient(values[category.key+\".\"+field.key]))done++;});\n          return '<details class=\"field-category\" data-category=\"'+category.key+'\"><summary><b>'+esc((index+1)+\". \"+category.title)+'</b><span class=\"muted\"> · '+done+'/'+category.fields.length+'</span></summary><div class=\"field-grid\">'+category.fields.map(function(field){\n            var value=values[category.key+\".\"+field.key];\n            return '<div class=\"field field-card\"><label for=\"field-'+category.key+'-'+field.key+'\">'+esc(field.label)+'</label>'+makeFieldControl(category.key,field,value)+( [\"auto\",\"readonly\",\"device\",\"auth\",\"password\",\"action\"].indexOf(field.type)>=0?\"\":'<button type=\"button\" class=\"btn secondary\" data-save-field=\"'+category.key+'.'+field.key+'\">บันทึก</button>')+'</div>';\n          }).join(\"\")+'</div></details>';\n        }).join(\"\");\n        html+='<h3>เอกสารที่อัปโหลด</h3><div id=\"docList\" class=\"muted small\">กำลังโหลดเอกสาร...</div>';\n        p.innerHTML=html;\n        Array.from(p.querySelectorAll(\"[data-tag-control]\")).forEach(function(root){\n          var id=root.dataset.tagControl;\n          var hidden=document.getElementById(id),entry=document.getElementById(id+\"-input\"),chips=document.getElementById(id+\"-chips\");\n          function values(){return String(hidden.value||\"\").split(/[\\\\n,]+/).map(function(x){return x.trim();}).filter(Boolean);}\n          function paint(){\n            chips.innerHTML=values().map(function(value,index){return '<span class=\"badge\">'+esc(value)+' <button type=\"button\" data-tag-remove=\"'+index+'\" aria-label=\"ลบรายการ\">×</button></span>';}).join(\"\");\n          }\n          function add(){\n            var value=String(entry.value||\"\").trim();\n            if(!value)return;\n            var list=values();if(list.indexOf(value)<0)list.push(value);\n            hidden.value=list.join(\"\\\\n\");entry.value=\"\";paint();\n          }\n          var addButton=root.querySelector(\"[data-tag-add]\");\n          if(addButton)addButton.onclick=add;\n          if(entry)entry.onkeydown=function(event){if(event.key===\"Enter\"){event.preventDefault();add();}};\n          chips.onclick=function(event){\n            var button=event.target.closest(\"[data-tag-remove]\");\n            if(!button)return;\n            var list=values();list.splice(Number(button.dataset.tagRemove),1);hidden.value=list.join(\"\\\\n\");paint();\n          };\n          paint();\n        });\n        Array.from(p.querySelectorAll(\"[data-repeater-control]\")).forEach(function(root){\n          var id=root.dataset.repeaterControl,hidden=document.getElementById(id),rows=document.getElementById(id+\"-rows\");\n          function sync(){hidden.value=Array.from(rows.querySelectorAll(\"input\")).map(function(input){return input.value.trim();}).filter(Boolean).join(\"\\\\n\");}\n          function bindRow(row){\n            var input=row.querySelector(\"input\"),remove=row.querySelector(\"[data-repeater-remove]\");\n            if(input)input.oninput=sync;\n            if(remove)remove.onclick=function(){row.remove();sync();};\n          }\n          function add(value){\n            var row=document.createElement(\"div\");row.className=\"actions\";row.setAttribute(\"data-repeater-row\",id);\n            var input=document.createElement(\"input\");input.className=\"input\";input.type=\"text\";input.value=value||\"\";\n            var remove=document.createElement(\"button\");remove.type=\"button\";remove.className=\"btn secondary\";remove.textContent=\"ลบ\";remove.setAttribute(\"data-repeater-remove\",\"1\");\n            row.appendChild(input);row.appendChild(remove);rows.appendChild(row);bindRow(row);sync();\n          }\n          Array.from(rows.querySelectorAll(\"[data-repeater-row]\")).forEach(bindRow);\n          var addButton=root.querySelector(\"[data-repeater-add]\");\n          if(addButton)addButton.onclick=function(){add(\"\");};\n          sync();\n        });\n        Array.from(p.querySelectorAll(\"[data-save-field]\")).forEach(function(button){\n          button.onclick=function(){\n            var parts=button.dataset.saveField.split(\".\");\n            var category=categories.find(function(c){return c.key===parts[0];});\n            var field=category && category.fields.find(function(x){return x.key===parts[1];});\n            if(field) saveField(category.key,field);\n          };\n        });\n        (function initThaiAddressSelectors(){\n          var province=document.getElementById(\"field-contact-province\");\n          var district=document.getElementById(\"field-contact-district\");\n          var subdistrict=document.getElementById(\"field-contact-subdistrict\");\n          if(!province || !district || !subdistrict) return;\n          var oldProvince=province.value,oldDistrict=district.value,oldSubdistrict=subdistrict.value;\n          var otherDistrict=document.getElementById(\"field-contact-district-other\");\n          var otherSubdistrict=document.getElementById(\"field-contact-subdistrict-other\");\n          var apiBase=\"https://geothai.fasu.dev/api/v1\";\n          function setOptions(select,items,selected,placeholder){\n            select.innerHTML='<option value=\"\">'+esc(placeholder)+'</option>'+items.map(function(item){return '<option value=\"'+esc(item.name_th)+'\" data-code=\"'+esc(item.code)+'\" '+(item.name_th===selected?'selected':'')+'>'+esc(item.name_th)+'</option>';}).join(\"\")+'<option value=\"อื่น ๆ\" '+(selected && !items.some(function(item){return item.name_th===selected;})?'selected':'')+'>อื่น ๆ</option>';\n          }\n          function loadSubdistricts(districtCode,selected){\n            if(!districtCode) return Promise.resolve();\n            subdistrict.disabled=true;\n            return fetch(apiBase+\"/districts/\"+encodeURIComponent(districtCode)+\"/subdistricts.json\").then(function(response){if(!response.ok)throw new Error(\"address\");return response.json();}).then(function(result){\n              setOptions(subdistrict,result.data||[],selected,\"เลือกตำบล\");\n              subdistrict.disabled=false;\n            }).catch(function(){subdistrict.disabled=false;});\n          }\n          function loadDistricts(provinceCode,selectedDistrict,selectedSubdistrict){\n            if(!provinceCode)return Promise.resolve();\n            district.disabled=true;subdistrict.disabled=true;\n            return fetch(apiBase+\"/provinces/\"+encodeURIComponent(provinceCode)+\"/districts.json\").then(function(response){if(!response.ok)throw new Error(\"address\");return response.json();}).then(function(result){\n              var items=result.data||[];\n              setOptions(district,items,selectedDistrict,\"เลือกอำเภอ\");\n              district.disabled=false;\n              var selectedOption=district.options[district.selectedIndex];\n              return loadSubdistricts(selectedOption && selectedOption.dataset.code,selectedSubdistrict);\n            }).catch(function(){district.disabled=false;subdistrict.disabled=false;});\n          }\n          province.onchange=function(){\n            if(otherDistrict)otherDistrict.value=\"\";\n            if(otherSubdistrict)otherSubdistrict.value=\"\";\n            var code=THAI_PROVINCE_CODES[province.value];\n            district.innerHTML='<option value=\"\">'+(code?\"กำลังโหลดอำเภอ...\":\"เลือกจังหวัดก่อน\")+'</option>';\n            subdistrict.innerHTML='<option value=\"\">เลือกอำเภอก่อน</option>';\n            if(code)loadDistricts(code,\"\",\"\");\n          };\n          district.onchange=function(){\n            if(otherSubdistrict)otherSubdistrict.value=\"\";\n            var option=district.options[district.selectedIndex];\n            subdistrict.innerHTML='<option value=\"\">กำลังโหลดตำบล...</option>';\n            if(option && option.dataset.code)loadSubdistricts(option.dataset.code,\"\");\n            else subdistrict.innerHTML='<option value=\"\">เลือกอำเภอก่อน</option>';\n          };\n          var provinceCode=THAI_PROVINCE_CODES[oldProvince];\n          if(provinceCode){\n            province.value=oldProvince;\n            loadDistricts(provinceCode,oldDistrict,oldSubdistrict);\n          }\n        })();\n        Array.from(p.querySelectorAll(\"[data-security-link],[data-password-link]\")).forEach(function(button){button.onclick=function(){userTab(\"security\");};});\n        var download=p.querySelector(\"[data-download-data]\");\n        if(download) download.onclick=function(){window.location.href=\"/api/user/export\";};\n        var deleteAccount=p.querySelector(\"[data-delete-account]\");\n        if(deleteAccount)deleteAccount.onclick=async function(){\n          if(!(await askConfirm(\"การลบบัญชีจะลบข้อมูลส่วนตัว เอกสาร และสิทธิ์ที่เชื่อมต่ออย่างถาวร ต้องการดำเนินการต่อหรือไม่\",{tone:\"danger\",title:\"ยืนยันการลบบัญชี\",submitLabel:\"ลบบัญชี\"})))return;\n          var password=await askInput(\"กรอกรหัสผ่านปัจจุบันเพื่อยืนยันการลบบัญชี\",{type:\"password\",title:\"ยืนยันรหัสผ่าน\",submitLabel:\"ตรวจสอบ\"});\n          if(!password)return;\n          api(\"/api/user/security\").then(async function(security){\n            var code=security.mfaEnabled?await askInput(\"กรอกรหัส 6 หลักจากแอป Authenticator\",{title:\"ยืนยัน MFA\",inputMode:\"numeric\",maxLength:6,pattern:\"[0-9]{6}\"}):\"\";\n            if(security.mfaEnabled&&!code)throw new Error(\"ยกเลิกการยืนยัน\");\n            return api(\"/api/user/account/delete\",\"POST\",{confirmation:\"DELETE\",password:password,code:code||\"\"});\n          }).then(async function(){await showMessage(\"ลบบัญชีและข้อมูลส่วนตัวแล้ว\");location.href=\"/\";}).catch(function(){showMessage(\"ไม่สามารถลบบัญชีได้ กรุณาตรวจสอบข้อมูลและลองอีกครั้ง\");});\n        };\n        api(\"/api/user/documents\").then(function(docs){\n          var el=document.getElementById(\"docList\");\n          if(el) el.innerHTML=(docs.documents||[]).map(function(doc){return '<div class=\"notice\">'+esc(doc.filename)+' · '+Math.ceil(doc.size_bytes/1024)+' KB · <a href=\"/api/user/documents/'+encodeURIComponent(doc.id)+'\">ดาวน์โหลด</a></div>';}).join(\"\")||\"ยังไม่มีเอกสาร\";\n        }).catch(function(){var el=document.getElementById(\"docList\");if(el)el.textContent=\"ไม่สามารถโหลดข้อมูลได้\";});\n      }).catch(function(){p.textContent=\"ไม่สามารถโหลดข้อมูลได้\";});\n    } else if(tab===\"notifications\") {\n      api(\"/api/user/notifications\").then(function(d){\n        var rows=d.notifications||[];\n        p.innerHTML='<h2>การแจ้งเตือน</h2><p class=\"muted\">คำขอจากพาร์ทเนอร์และสถานะบัญชีของคุณจะแสดงที่นี่</p>'+(rows.length?rows.map(function(n){\n          var linkText=esc(n.body||\"\").replace(/IDCHOICE/g,'<a href=\"/\">IDCHOICE</a>');\n          return '<div class=\"notice '+(n.read_at?'':'notice-unread')+'\"><b>'+esc(n.title)+'</b><p>'+linkText+'</p><small class=\"muted\">'+esc(n.created_at)+'</small>'+(!n.read_at?'<button type=\"button\" class=\"link\" data-mark-read=\"'+esc(n.id)+'\">ทำเครื่องหมายว่าอ่านแล้ว</button>':\"\")+(n.payload&&n.payload.request_id?'<div class=\"actions\"><button type=\"button\" class=\"btn secondary\" data-open-request=\"'+esc(n.payload.request_id)+'\">ตรวจสอบคำขอ</button>'+(n.type===\"partner_missing_fields\"?'<button type=\"button\" class=\"btn\" data-fill-request=\"'+esc(n.payload.request_id)+'\">กรอกข้อมูลที่ร้องขอ</button>':\"\")+'</div>':\"\")+'</div>';\n        }).join(\"\"):'<div class=\"notice\">ยังไม่มีการแจ้งเตือน</div>')+'<div id=\"requestDetail\"></div>';\n        Array.from(p.querySelectorAll(\"[data-mark-read]\")).forEach(function(button){button.onclick=function(){api(\"/api/user/notifications/\"+encodeURIComponent(button.dataset.markRead)+\"/read\",\"POST\",{}).then(function(){userTab(\"notifications\");}).catch(function(){showMessage(\"ไม่สามารถทำรายการได้\");});};});\n        Array.from(p.querySelectorAll(\"[data-open-request]\")).forEach(function(button){button.onclick=function(){showRequest(button.dataset.openRequest);};});\n        Array.from(p.querySelectorAll(\"[data-fill-request]\")).forEach(function(button){button.onclick=function(){api(\"/api/user/data-requests/\"+encodeURIComponent(button.dataset.fillRequest)).then(function(x){openMissingFields(x.request.missing_fields||x.request.fields||[]);}).catch(function(){showMessage(\"ไม่สามารถทำรายการได้\");});};});\n      }).catch(function(){p.textContent=\"ไม่สามารถโหลดข้อมูลได้\";});\n    } else if(tab===\"connectedApps\") {\n      api(\"/api/user/oidc/consents\").then(function(d){\n        const rows=d.consents||[];\n        p.innerHTML='<h2>เว็บไซต์ที่เชื่อมต่อกับ IDCHOICE</h2><p class=\"muted\">ตรวจสอบและเพิกถอนสิทธิ์เข้าสู่ระบบของเว็บไซต์อื่นได้จากที่นี่</p>'+(rows.length?rows.map(function(item){\n          return '<div class=\"notice\"><b>'+esc(item.app_name)+'</b><br><small class=\"muted\">'+esc(item.client_id)+'</small><p>ข้อมูลที่อนุญาต: '+esc(item.scopes.join(\", \"))+'</p><small class=\"muted\">อนุญาตเมื่อ '+esc(item.granted_at)+' · ใช้ล่าสุด '+esc(item.last_used_at||\"ยังไม่มี\")+'</small><p><b>'+ (item.active?'เชื่อมต่ออยู่':'เพิกถอนแล้ว') +'</b></p>'+(item.active?'<button class=\"btn danger\" data-revoke-oidc=\"'+esc(item.id)+'\">เพิกถอนการเชื่อมต่อ</button>':\"\")+'</div>';\n        }).join(\"\"):'<div class=\"notice\">ยังไม่มีเว็บไซต์ที่เชื่อมต่อบัญชี IDCHOICE</div>');\n        Array.from(p.querySelectorAll(\"[data-revoke-oidc]\")).forEach(function(button){button.onclick=async function(){if(!(await askConfirm(\"เพิกถอนการเข้าสู่ระบบและ Token ของเว็บไซต์นี้ทันทีหรือไม่\",{tone:\"danger\"})))return;api(\"/api/user/oidc/consents/\"+encodeURIComponent(button.dataset.revokeOidc)+\"/revoke\",\"POST\",{}).then(function(){userTab(\"connectedApps\");}).catch(function(e){showMessage(e.message||\"ไม่สามารถเพิกถอนสิทธิ์ได้\");});};});\n      }).catch(function(){p.textContent=\"ไม่สามารถโหลดเว็บไซต์ที่เชื่อมต่อได้\";});\n    } else if(tab===\"security\") api(\"/api/user/security\").then(function(d){\n      p.innerHTML='<h2>การตั้งค่าความปลอดภัย</h2><p>สถานะการยืนยันตัวตนสองชั้น: <b>'+(d.mfaEnabled?\"เปิดใช้งาน\":\"ยังไม่เปิดใช้งาน\")+'</b></p><p class=\"muted\">TOTP ใช้ได้กับ Google Authenticator และ Duo Mobile ที่รองรับรหัสแบบ TOTP เมื่อเข้าสู่ระบบจากอุปกรณ์ใหม่</p><div id=\"setupArea\"></div>'+(d.mfaEnabled?'<button class=\"btn danger\" id=\"disableMfa\">ปิดการยืนยันตัวตนสองชั้น</button>':'<button class=\"btn\" id=\"setupMfa\">ตั้งค่า Authenticator</button>')+(d.mfaEnabled?'<div class=\"notice\">Recovery Codes ที่ยังใช้ได้: '+Number(d.recoveryCodesRemaining||0)+'</div><button class=\"btn secondary\" id=\"regenerateRecoveryCodes\">สร้างรหัสสำรองชุดใหม่</button>':'')+'<h3>อุปกรณ์ที่เชื่อถือ</h3><p class=\"muted\">อุปกรณ์ที่เลือกจดจำจะไม่ต้องกรอกรหัส MFA ซ้ำจนกว่าจะหมดอายุหรือถูกเพิกถอน</p>'+(d.devices||[]).map(function(x){return '<div class=\"notice\">'+esc(x.device_label)+' · หมดอายุ '+esc(x.expires_at)+' <button class=\"btn secondary\" data-revoke-device=\"'+esc(x.id)+'\">ยกเลิกอุปกรณ์นี้</button></div>';}).join(\"\")+(d.devices&&d.devices.length?'<button class=\"btn danger\" id=\"revokeAllDevices\">ยกเลิกอุปกรณ์ที่จดจำทั้งหมด</button>':'<div class=\"notice\">ยังไม่มีอุปกรณ์ที่จดจำ</div>')+'<h3>Passkeys</h3><p class=\"muted\">จัดการกุญแจเข้าสู่ระบบ</p><div id=\"passkeyList\"></div><button class=\"btn secondary\" id=\"addAnotherPasskey\">เพิ่ม Passkey</button><h3>เปลี่ยนรหัสผ่าน</h3><form id=\"changePasswordForm\"><div class=\"field\"><label>รหัสผ่านปัจจุบัน</label><input name=\"currentPassword\" type=\"password\" autocomplete=\"current-password\" required></div><div class=\"field\"><label>รหัสผ่านใหม่ (อย่างน้อย 12 ตัวอักษร มีตัวเล็ก ตัวใหญ่ ตัวเลข และอักขระพิเศษ)</label><input name=\"newPassword\" type=\"password\" minlength=\"12\" autocomplete=\"new-password\" required></div><div class=\"field\"><label>ยืนยันรหัสผ่านใหม่</label><input name=\"confirmPassword\" type=\"password\" minlength=\"12\" autocomplete=\"new-password\" required></div>'+(d.mfaEnabled?'<div class=\"field\"><label>รหัส MFA 6 หลัก</label><input name=\"code\" inputmode=\"numeric\" maxlength=\"6\" required></div>':'')+'<button class=\"btn\">บันทึกรหัสผ่านใหม่</button></form>';\n      var passkeyList=document.getElementById(\"passkeyList\");\n      function renderPasskeys(items){if(!passkeyList)return;passkeyList.innerHTML=(items||[]).length?items.map(function(x){return '<div class=\"notice\"><b>'+esc(x.device_name||\"Passkey\")+'</b><br><small class=\"muted\">'+esc(x.created_at||\"-\")+' · ใช้ล่าสุด '+esc(x.last_used_at||\"ยังไม่เคยใช้\")+'</small><br><button class=\"btn danger\" data-revoke-passkey=\"'+esc(x.id)+'\">เพิกถอน</button></div>';}).join(\"\"):'<div class=\"notice\">ยังไม่มี Passkey</div>';Array.from(passkeyList.querySelectorAll(\"[data-revoke-passkey]\")).forEach(function(b){b.onclick=async function(){if(!(await askConfirm(\"ยืนยันเพิกถอน Passkey นี้หรือไม่\",{tone:\"danger\"})))return;api(\"/api/user/passkeys/\"+encodeURIComponent(b.dataset.revokePasskey)+\"/revoke\",\"POST\",{}).then(function(){return api(\"/api/user/passkeys\");}).then(function(x){renderPasskeys(x.passkeys);}).catch(function(e){showMessage(e.message||\"ไม่สามารถเพิกถอนได้\");});};});}\n      renderPasskeys(d.passkeys||[]);\n      var addPasskeyButton=document.getElementById(\"addAnotherPasskey\");if(addPasskeyButton)addPasskeyButton.onclick=function(){addPasskeyButton.disabled=true;createPasskeyForCurrentUser().then(function(){return api(\"/api/user/passkeys\");}).then(function(x){renderPasskeys(x.passkeys);showMessage(\"เพิ่ม Passkey สำเร็จ\");}).catch(function(e){showMessage(e.message||\"ไม่สามารถเพิ่ม Passkey ได้\");}).finally(function(){addPasskeyButton.disabled=false;});};\n      var setup=document.getElementById(\"setupMfa\");\n      if(setup)setup.onclick=function(){api(\"/api/user/mfa/setup\",\"POST\",{}).then(function(x){\n        document.getElementById(\"setupArea\").innerHTML='<div class=\"notice\">เพิ่มบัญชี IDCHOICE ในแอป Authenticator ด้วยคีย์นี้ หรือใช้ URI ด้านล่าง</div><div class=\"mono\">'+esc(x.secret)+'</div><div class=\"mono small\">'+esc(x.otpauthUri)+'</div><div class=\"field\"><label>รหัส 6 หลักจากแอป</label><input id=\"enrollCode\" inputmode=\"numeric\" maxlength=\"6\"></div><button class=\"btn\" id=\"confirmMfa\">ยืนยันและเปิดใช้</button>';\n        document.getElementById(\"confirmMfa\").onclick=function(){api(\"/api/user/mfa/enable\",\"POST\",{code:document.getElementById(\"enrollCode\").value}).then(function(result){userTab(\"security\");if(result.recoveryCodes)showMessage(\"บันทึกรหัสสำรองเหล่านี้ไว้ในที่ปลอดภัย แต่ละรหัสใช้ได้ครั้งเดียวและจะแสดงเพียงครั้งเดียว:\\n\\n\"+result.recoveryCodes.join(\"\\n\"));}).catch(function(){showMessage(\"ไม่สามารถทำรายการได้\");});};\n      }).catch(function(){showMessage(\"ไม่สามารถทำรายการได้\");});};\n      var disable=document.getElementById(\"disableMfa\");\n      if(disable)disable.onclick=async function(){var code=await askInput(\"กรอกรหัส 6 หลักจากแอปเพื่อปิด MFA\",{title:\"ยืนยันการปิด MFA\",inputMode:\"numeric\",maxLength:6,pattern:\"[0-9]{6}\"});if(code)api(\"/api/user/mfa/disable\",\"POST\",{code:code}).then(function(){userTab(\"security\");}).catch(function(){showMessage(\"ไม่สามารถทำรายการได้\");});};\n      var recoveryButton=document.getElementById(\"regenerateRecoveryCodes\");\n      if(recoveryButton)recoveryButton.onclick=async function(){var code=await askInput(\"กรอกรหัส TOTP 6 หลักเพื่อสร้าง Recovery Codes ชุดใหม่\",{title:\"ยืนยัน TOTP\",inputMode:\"numeric\",maxLength:6,pattern:\"[0-9]{6}\"});if(!code)return;api(\"/api/user/mfa/recovery-codes\",\"POST\",{code:code}).then(function(result){showMessage(\"บันทึกรหัสสำรองชุดใหม่ไว้ในที่ปลอดภัย รหัสเดิมทั้งหมดถูกยกเลิก:\\n\\n\"+result.recoveryCodes.join(\"\\n\"));userTab(\"security\");}).catch(function(){showMessage(\"ไม่สามารถสร้างรหัสสำรองได้\");});};\n      Array.from(p.querySelectorAll(\"[data-revoke-device]\")).forEach(function(button){button.onclick=function(){api(\"/api/user/security/devices/\"+encodeURIComponent(button.dataset.revokeDevice)+\"/revoke\",\"POST\",{}).then(function(){userTab(\"security\");}).catch(function(){showMessage(\"ไม่สามารถทำรายการได้\");});};});\n      var revokeAll=document.getElementById(\"revokeAllDevices\");\n      if(revokeAll)revokeAll.onclick=async function(){if(await askConfirm(\"ยืนยันยกเลิกอุปกรณ์ที่จดจำทั้งหมดหรือไม่\",{tone:\"danger\"}))api(\"/api/user/security/devices/revoke-all\",\"POST\",{}).then(function(){userTab(\"security\");}).catch(function(){showMessage(\"ไม่สามารถทำรายการได้\");});};\n      var changePassword=document.getElementById(\"changePasswordForm\");\n      if(changePassword)changePassword.onsubmit=function(e){e.preventDefault();var form=new FormData(changePassword);api(\"/api/user/password/change\",\"POST\",{currentPassword:form.get(\"currentPassword\"),newPassword:form.get(\"newPassword\"),confirmPassword:form.get(\"confirmPassword\"),code:form.get(\"code\")||\"\"}).then(function(){showMessage(\"เปลี่ยนรหัสผ่านแล้ว และออกจากระบบอุปกรณ์อื่นแล้ว\");userTab(\"security\");}).catch(function(){showMessage(\"ไม่สามารถเปลี่ยนรหัสผ่านได้ กรุณาตรวจสอบข้อมูล\");});};\n    }).catch(function(){p.textContent=\"ไม่สามารถโหลดข้อมูลได้\";});\n    else if(tab===\"partner\") {\n      api(\"/api/partner/apps\").then(function(d){\n        if((d.apps||[]).length){\n          var app=d.apps[0];\n          api(\"/api/partner/scopes\").then(function(scopeData){\n            var currentUris=[];try{currentUris=JSON.parse(app.redirect_uris_json||\"[]\");}catch(_){}\n            p.innerHTML='<h2>Partner Developer Portal</h2><p class=\"muted\">ตั้งค่าแอปพลิเคชัน ขออนุมัติ Scope และใช้ API เพื่อขอข้อมูลผู้ใช้ตามวัตถุประสงค์</p><div class=\"notice\">Client ID: <span class=\"mono\">'+esc(app.client_id)+'</span><br>สถานะ: '+esc(app.status)+'</div><p class=\"muted\">Sign in with IDCHOICE ต้องตั้ง Redirect URI และได้รับอนุมัติสถานะแอปก่อนใช้งาน</p><button class=\"btn secondary\" id=\"createPartnerSecret\">สร้าง Client Secret</button><div id=\"partnerSecret\" class=\"notice hide\"></div><p><a href=\"https://github.com/shph-watko/IDCHOICE/blob/main/API.md\" target=\"_blank\" rel=\"noopener\">คู่มือ API IDCHOICE ฉบับเต็ม</a></p><form id=\"appConfig\"><div class=\"field\"><label>ชื่อแอปพลิเคชัน</label><input name=\"name\" value=\"'+esc(app.name)+'\" required></div><div class=\"field\"><label>Redirect URI (หนึ่ง URL ต่อบรรทัด, ต้องเป็น HTTPS)</label><textarea name=\"uris\" rows=\"3\">'+esc(currentUris.join(\"\\\\n\"))+'</textarea></div><button class=\"btn\">บันทึกการตั้งค่าแอป</button></form><hr><h3>ขอสิทธิ์ข้อมูล (Scope)</h3><p class=\"muted\">เลือกเฉพาะข้อมูลที่จำเป็น ระดับ L4 ต้องผ่านการตรวจสอบอย่างเข้มงวด และทุกฟิลด์ต้องได้รับความยินยอมจากเจ้าของข้อมูลก่อนส่งมอบ</p><div class=\"field\"><label>วัตถุประสงค์การใช้งาน</label><textarea id=\"scopePurpose\" rows=\"2\"></textarea></div><div class=\"table-wrap\"><table><thead><tr><th>เลือก</th><th>Scope</th><th>ความเสี่ยง</th></tr></thead><tbody>'+(scopeData.scopes||[]).map(function(s){return '<tr><td><input type=\"checkbox\" data-scope=\"'+esc(s.scope)+'\"></td><td>'+esc(s.scope)+'<br><small>'+esc(s.title_th)+'</small></td><td>'+esc(s.risk_level)+'</td></tr>';}).join(\"\")+'</tbody></table></div><button class=\"btn secondary\" id=\"requestScopes\">ส่งคำขอ Scope</button>';\n            document.getElementById(\"createPartnerSecret\").onclick=function(){api(\"/api/partner/apps/\"+encodeURIComponent(app.id)+\"/credentials\",\"POST\",{}).then(function(x){var box=document.getElementById(\"partnerSecret\");box.className=\"notice\";box.innerHTML='<b>Client Secret (แสดงครั้งเดียว)</b><div class=\"mono\">'+esc(x.client_secret)+'</div><p class=\"muted\">คัดลอกและเก็บไว้ในระบบที่ปลอดภัย ห้ามส่งให้ผู้ใช้ปลายทาง</p>';}).catch(function(){showMessage(\"ไม่สามารถทำรายการได้\");});};\n            document.getElementById(\"appConfig\").onsubmit=function(e){e.preventDefault();var form=new FormData(e.target);api(\"/api/partner/apps/\"+encodeURIComponent(app.id),\"PATCH\",{name:form.get(\"name\"),redirectUris:String(form.get(\"uris\")||\"\").split(\"\\\\n\").map(function(x){return x.trim();}).filter(Boolean)}).then(function(){showMessage(\"บันทึกการตั้งค่าแล้ว\");userTab(\"partner\");}).catch(function(){showMessage(\"ไม่สามารถทำรายการได้\");});};\n            document.getElementById(\"requestScopes\").onclick=function(){var scopes=Array.from(p.querySelectorAll(\"[data-scope]:checked\")).map(function(x){return x.dataset.scope;});api(\"/api/partner/apps/\"+encodeURIComponent(app.id)+\"/scopes\",\"POST\",{scopes:scopes,purpose:document.getElementById(\"scopePurpose\").value}).then(function(){showMessage(\"ส่งคำขอ Scope แล้ว\");}).catch(function(){showMessage(\"ไม่สามารถทำรายการได้\");});};\n          }).catch(function(){p.innerHTML='<h2>Partner Portal</h2><div class=\"notice\">ไม่สามารถโหลดข้อมูลได้</div>';});\n        } else {\n          api(\"/api/partners/applications\").then(function(applicationData){\n            renderPartnerApplication(p,(applicationData.applications||[])[0]||null);\n          }).catch(function(){p.innerHTML='<h2>สมัครเป็น Partner</h2><div class=\"notice error\">ไม่สามารถโหลดสถานะคำขอได้ กรุณาลองใหม่</div>';});\n        }\n      }).catch(function(){p.innerHTML='<h2>สมัครเป็น Partner</h2><p class=\"muted\">ส่งคำขอเพื่อเข้าสู่ Partner Portal</p><div class=\"notice\">ไม่สามารถโหลดข้อมูลได้</div>';});\n    }\n  }\n  function showRequest(id) {\n    var detail=document.getElementById(\"requestDetail\");\n    if(!detail) return;\n    detail.textContent=\"กำลังโหลดคำขอ...\";\n    api(\"/api/user/data-requests/\"+encodeURIComponent(id)).then(function(d){\n      var request=d.request;\n      detail.innerHTML='<div class=\"notice\"><h3>คำขอจาก '+esc(request.partner_name)+'</h3><p>วัตถุประสงค์: '+esc(request.purpose)+'</p><p>สถานะ: '+esc(request.status)+'</p><ul>'+(request.fields||[]).map(function(field){return '<li>'+esc(field.label)+' · '+esc(field.category_key)+'.'+esc(field.field_key)+'</li>';}).join(\"\")+'</ul>'+(request.status===\"waiting_for_profile\"?'<p>กรุณากรอกข้อมูลที่ร้องขอ แล้วกลับมายืนยันอีกครั้ง</p><button class=\"btn\" id=\"fillFields\">กรอกข้อมูล</button>':request.status===\"awaiting_consent\"?'<p>ระบบจะแชร์เฉพาะข้อมูลที่แสดงในรายการนี้ เมื่อคุณกดยินยอมเท่านั้น</p><div class=\"actions\"><button class=\"btn\" id=\"approveRequest\">อนุญาตให้เข้าถึงข้อมูล</button><button class=\"btn danger\" id=\"rejectRequest\">ไม่อนุญาต</button></div>':request.status===\"granted\"?'<p>คุณอนุญาตให้เข้าถึงข้อมูลแล้ว คุณสามารถเพิกถอนสิทธิ์ได้</p><button class=\"btn danger\" id=\"revokeRequest\">เพิกถอนสิทธิ์</button>':'<p>คำขอนี้ดำเนินการแล้ว</p>')+'</div>';\n      var fill=document.getElementById(\"fillFields\");\n      if(fill)fill.onclick=function(){openMissingFields(request.missing_fields||[]);};\n      var approve=document.getElementById(\"approveRequest\");\n      if(approve)approve.onclick=function(){api(\"/api/user/data-requests/\"+encodeURIComponent(id)+\"/decision\",\"POST\",{action:\"approve\"}).then(function(){userTab(\"notifications\");}).catch(function(){showMessage(\"ไม่สามารถทำรายการได้\");});};\n      var reject=document.getElementById(\"rejectRequest\");\n      if(reject)reject.onclick=async function(){if(await askConfirm(\"ยืนยันไม่อนุญาตให้เข้าถึงข้อมูลที่ร้องขอหรือไม่\",{tone:\"danger\"}))api(\"/api/user/data-requests/\"+encodeURIComponent(id)+\"/decision\",\"POST\",{action:\"reject\"}).then(function(){userTab(\"notifications\");}).catch(function(){showMessage(\"ไม่สามารถทำรายการได้\");});};\n      var revoke=document.getElementById(\"revokeRequest\");\n      if(revoke)revoke.onclick=async function(){if(await askConfirm(\"ยืนยันเพิกถอนสิทธิ์การเข้าถึงข้อมูลนี้หรือไม่\",{tone:\"danger\"}))api(\"/api/user/data-requests/\"+encodeURIComponent(id)+\"/revoke\",\"POST\",{}).then(function(){userTab(\"notifications\");}).catch(function(){showMessage(\"ไม่สามารถทำรายการได้\");});};\n    }).catch(function(){detail.textContent=\"ไม่สามารถโหลดคำขอได้\";});\n  }\n  function adminSetupView(token) {\n    shell('<section class=\"card narrow\"><h1 class=\"title\">ตั้งค่าผู้ดูแลระบบ</h1><p class=\"muted\">ลิงก์นี้ใช้ได้ครั้งเดียว ตั้งรหัสยืนยันตัวตนและ PIN ใหม่ ระบบจะจัดเก็บเฉพาะค่าแฮช</p><div id=\"message\" class=\"notice hide\"></div><form id=\"adminSetupForm\"><div class=\"field\"><label>รหัสยืนยันตัวตนแอดมิน (12–128 ตัวอักษร)</label><input name=\"identityCode\" type=\"password\" minlength=\"12\" maxlength=\"128\" autocomplete=\"new-password\" required></div><div class=\"field\"><label>ยืนยันรหัสยืนยันตัวตน</label><input name=\"identityConfirm\" type=\"password\" minlength=\"12\" maxlength=\"128\" autocomplete=\"new-password\" required></div><div class=\"field\"><label>PIN แอดมิน (8 หลัก)</label><input name=\"pin\" type=\"password\" inputmode=\"numeric\" pattern=\"[0-9]{8}\" maxlength=\"8\" autocomplete=\"new-password\" required></div><div class=\"field\"><label>ยืนยัน PIN แอดมิน</label><input name=\"pinConfirm\" type=\"password\" inputmode=\"numeric\" pattern=\"[0-9]{8}\" maxlength=\"8\" autocomplete=\"new-password\" required></div><button class=\"btn full\">บันทึกข้อมูลผู้ดูแลระบบ</button></form></section>');\n    document.getElementById(\"adminSetupForm\").onsubmit = function(e) {\n      e.preventDefault();\n      var f = new FormData(e.target);\n      if (f.get(\"identityCode\") !== f.get(\"identityConfirm\")) return notice(\"รหัสยืนยันตัวตนไม่ตรงกัน\");\n      if (f.get(\"pin\") !== f.get(\"pinConfirm\")) return notice(\"PIN ไม่ตรงกัน\");\n      api(\"/api/admin/bootstrap-complete\", \"POST\", { token:token, identityCode:f.get(\"identityCode\"), pin:f.get(\"pin\") })\n        .then(function() { shell('<section class=\"card narrow\"><h1 class=\"title\">ตั้งค่าสำเร็จ</h1><div class=\"notice success\">บันทึกข้อมูลผู้ดูแลระบบแล้ว ลิงก์นี้ถูกใช้และไม่สามารถเปิดซ้ำได้</div><button class=\"btn full\" id=\"openAdmin\">เข้าสู่ระบบผู้ดูแล</button></section>'); document.getElementById(\"openAdmin\").onclick = function(){ location.href=\"/dashboard\"; }; })\n        .catch(function(x) { notice(x.message); });\n    };\n  }\n  function logout() { api(\"/api/auth/logout\", \"POST\", {}).finally(function () { location.href = adminMode ? \"/dashboard\" : \"/\"; }); }\n  if (resetToken) { resetPasswordView(resetToken); } else if (setupToken) { adminSetupView(setupToken); } else { api(\"/api/auth/me\").then(function (d) { if (adminMode) { if (d.accountType === \"admin\") adminHome(); else loginView(); } else if (d.accountType === \"user\") completeUserLogin(); else loginView(); }).catch(loginView); }\n})();";
const FIELD_CATALOG = [{"key":"personal","title":"ข้อมูลส่วนบุคคล","title_en":"Personal Information","risk_level":"L2","fields":[{"key":"profile_image","label":"รูปโปรไฟล์","type":"image","risk_level":"L2"},{"key":"prefix","label":"คำนำหน้า","type":"text","risk_level":"L2"},{"key":"first_name","label":"ชื่อจริง","type":"text","risk_level":"L2"},{"key":"last_name","label":"นามสกุล","type":"text","risk_level":"L2"},{"key":"nickname","label":"ชื่อเล่น","type":"text","risk_level":"L2"},{"key":"preferred_name","label":"ชื่อที่ต้องการให้เรียก","type":"text","risk_level":"L2"},{"key":"birth_date","label":"วันเดือนปีเกิด","type":"date","risk_level":"L2"},{"key":"age","label":"อายุ","type":"auto","risk_level":"L2"},{"key":"gender","label":"เพศ","type":"dropdown","risk_level":"L2","options":["ชาย","หญิง","ไม่ระบุ","อื่น ๆ"]},{"key":"pronouns","label":"สรรพนาม","type":"select_text","risk_level":"L2","options":["เขา/เขา","เธอ/เธอ","พวกเขา/พวกเขา","ใช้ชื่อแทนสรรพนาม","อื่น ๆ"]},{"key":"nationality","label":"สัญชาติ","type":"dropdown","risk_level":"L2","options":["ไทย","อื่น ๆ"]},{"key":"ethnicity","label":"เชื้อชาติ","type":"select_text","risk_level":"L2","options":["ไทย","จีน","มลายู","อื่น ๆ","ไม่ประสงค์ระบุ"]},{"key":"religion","label":"ศาสนา","type":"dropdown","risk_level":"L2","options":["พุทธ","คริสต์","อิสลาม","ฮินดู","อื่น ๆ","ไม่ประสงค์ระบุ"]},{"key":"marital_status","label":"สถานภาพสมรส","type":"radio","risk_level":"L2","options":["โสด","สมรส","หย่าร้าง","หม้าย","แยกกันอยู่","ไม่ประสงค์ระบุ"]},{"key":"languages","label":"ภาษาที่ใช้","type":"checkbox","risk_level":"L2","options":["ไทย","อังกฤษ","จีน","ญี่ปุ่น","เกาหลี","อื่น ๆ"]},{"key":"introduction","label":"คำแนะนำตัว","type":"textarea","risk_level":"L2"},{"key":"personality_traits","label":"ลักษณะนิสัย","type":"checkbox","risk_level":"L2","options":["เป็นมิตร","รอบคอบ","ชอบเข้าสังคม","รักความสงบ","สร้างสรรค์","มีความเป็นผู้นำ","ปรับตัวเก่ง","อื่น ๆ"]},{"key":"likes","label":"สิ่งที่ชอบ","type":"tags","risk_level":"L2"},{"key":"dislikes","label":"สิ่งที่ไม่ชอบ","type":"tags","risk_level":"L2"}]},{"key":"contact","title":"ข้อมูลการติดต่อ","title_en":"Contact Information","risk_level":"L2","fields":[{"key":"email","label":"อีเมลสำหรับติดต่อ (แยกจากอีเมลเข้าสู่ระบบ)","type":"email","risk_level":"L2"},{"key":"phone","label":"เบอร์โทรศัพท์","type":"phone","risk_level":"L2"},{"key":"alternate_phone","label":"เบอร์โทรศัพท์สำรอง","type":"phone","risk_level":"L2"},{"key":"line_id","label":"LINE ID","type":"text","risk_level":"L2"},{"key":"facebook","label":"Facebook","type":"url","risk_level":"L2"},{"key":"instagram","label":"Instagram","type":"url","risk_level":"L2"},{"key":"tiktok","label":"TikTok","type":"url","risk_level":"L2"},{"key":"website","label":"เว็บไซต์ส่วนตัว","type":"url","risk_level":"L2"},{"key":"current_address","label":"ที่อยู่ปัจจุบัน","type":"textarea","risk_level":"L2"},{"key":"province","label":"จังหวัด","type":"dropdown","risk_level":"L2","options":["กรุงเทพมหานคร","กระบี่","กาญจนบุรี","กาฬสินธุ์","กำแพงเพชร","ขอนแก่น","จันทบุรี","ฉะเชิงเทรา","ชลบุรี","ชัยนาท","ชัยภูมิ","ชุมพร","เชียงราย","เชียงใหม่","ตรัง","ตราด","ตาก","นครนายก","นครปฐม","นครพนม","นครราชสีมา","นครศรีธรรมราช","นครสวรรค์","นนทบุรี","นราธิวาส","น่าน","บึงกาฬ","บุรีรัมย์","ปทุมธานี","ประจวบคีรีขันธ์","ปราจีนบุรี","ปัตตานี","พระนครศรีอยุธยา","พะเยา","พังงา","พัทลุง","พิจิตร","พิษณุโลก","เพชรบุรี","เพชรบูรณ์","แพร่","ภูเก็ต","มหาสารคาม","มุกดาหาร","แม่ฮ่องสอน","ยโสธร","ยะลา","ร้อยเอ็ด","ระนอง","ระยอง","ราชบุรี","ลพบุรี","ลำปาง","ลำพูน","เลย","ศรีสะเกษ","สกลนคร","สงขลา","สตูล","สมุทรปราการ","สมุทรสงคราม","สมุทรสาคร","สระแก้ว","สระบุรี","สิงห์บุรี","สุโขทัย","สุพรรณบุรี","สุราษฎร์ธานี","สุรินทร์","หนองคาย","หนองบัวลำภู","อ่างทอง","อำนาจเจริญ","อุดรธานี","อุตรดิตถ์","อุทัยธานี","อุบลราชธานี"]},{"key":"district","label":"อำเภอ","type":"dropdown","risk_level":"L2","options":["อื่น ๆ"]},{"key":"subdistrict","label":"ตำบล","type":"dropdown","risk_level":"L2","options":["อื่น ๆ"]},{"key":"postal_code","label":"รหัสไปรษณีย์","type":"number","risk_level":"L2"},{"key":"country","label":"ประเทศ","type":"dropdown","risk_level":"L2","options":["ประเทศไทย","มาเลเซีย","สิงคโปร์","อินโดนีเซีย","เวียดนาม","ฟิลิปปินส์","จีน","ญี่ปุ่น","เกาหลีใต้","อินเดีย","ออสเตรเลีย","นิวซีแลนด์","สหรัฐอเมริกา","แคนาดา","สหราชอาณาจักร","ฝรั่งเศส","เยอรมนี","สวิตเซอร์แลนด์","อื่น ๆ"]},{"key":"preferred_contact_channel","label":"ช่องทางติดต่อที่สะดวก","type":"radio","risk_level":"L2","options":["โทรศัพท์","อีเมล","LINE","SMS","อื่น ๆ"]}]},{"key":"family","title":"ข้อมูลครอบครัว","title_en":"Family Information","risk_level":"L3","fields":[{"key":"family_status","label":"สถานภาพครอบครัว","type":"dropdown","risk_level":"L3","options":["อยู่กับครอบครัว","อยู่คนเดียว","อยู่กับคู่สมรส","อยู่กับญาติ","อื่น ๆ"]},{"key":"family_member_count","label":"จำนวนสมาชิกในครอบครัว","type":"number","risk_level":"L3"},{"key":"father_name","label":"ชื่อบิดา","type":"text","risk_level":"L3"},{"key":"father_occupation","label":"อาชีพบิดา","type":"text","risk_level":"L3"},{"key":"mother_name","label":"ชื่อมารดา","type":"text","risk_level":"L3"},{"key":"mother_occupation","label":"อาชีพมารดา","type":"text","risk_level":"L3"},{"key":"siblings_count","label":"จำนวนพี่น้อง","type":"number","risk_level":"L3"},{"key":"birth_order","label":"ลำดับการเป็นบุตร","type":"number","risk_level":"L3"},{"key":"spouse_information","label":"ข้อมูลคู่สมรส","type":"text","risk_level":"L3"},{"key":"children_count","label":"จำนวนบุตร","type":"number","risk_level":"L3"},{"key":"living_with","label":"บุคคลที่อาศัยอยู่ด้วย","type":"text","risk_level":"L3"},{"key":"emergency_contact","label":"ผู้ติดต่อฉุกเฉิน","type":"text","risk_level":"L3"},{"key":"emergency_phone","label":"เบอร์โทรศัพท์ผู้ติดต่อฉุกเฉิน","type":"phone","risk_level":"L3"},{"key":"emergency_relationship","label":"ความสัมพันธ์กับผู้ติดต่อฉุกเฉิน","type":"dropdown","risk_level":"L3","options":["บิดา/มารดา","คู่สมรส","บุตร","พี่น้อง","ญาติ","เพื่อน","อื่น ๆ"]}]},{"key":"health","title":"ข้อมูลสุขภาพและการแพทย์","title_en":"Health & Medical Information","risk_level":"L4","fields":[{"key":"blood_type","label":"กรุ๊ปเลือด","type":"dropdown","risk_level":"L4","options":["A","B","AB","O","ไม่ทราบ","ไม่ประสงค์ระบุ"]},{"key":"height_cm","label":"ส่วนสูง (cm)","type":"number","risk_level":"L4"},{"key":"weight_kg","label":"น้ำหนัก (kg)","type":"number","risk_level":"L4"},{"key":"chronic_conditions","label":"โรคประจำตัว","type":"textarea","risk_level":"L4"},{"key":"illness_history","label":"ประวัติการเจ็บป่วย","type":"textarea","risk_level":"L4"},{"key":"surgery_history","label":"ประวัติการผ่าตัด","type":"textarea","risk_level":"L4"},{"key":"drug_allergies","label":"ประวัติการแพ้ยา","type":"textarea","risk_level":"L4"},{"key":"food_allergies","label":"ประวัติการแพ้อาหาร","type":"textarea","risk_level":"L4"},{"key":"current_medications","label":"ยาที่กำลังรับประทาน","type":"repeater","risk_level":"L4"},{"key":"vaccination_history","label":"ประวัติการฉีดวัคซีน","type":"repeater","risk_level":"L4"},{"key":"treatment_history","label":"ประวัติการรักษา","type":"textarea","risk_level":"L4"},{"key":"hospital","label":"โรงพยาบาลที่ใช้บริการ","type":"text","risk_level":"L4"},{"key":"personal_doctor","label":"แพทย์ประจำตัว","type":"text","risk_level":"L4"},{"key":"medical_entitlement","label":"สิทธิการรักษา","type":"dropdown","risk_level":"L4","options":["บัตรทอง","ประกันสังคม","สิทธิข้าราชการ","ประกันเอกชน","ชำระเอง","อื่น ๆ","ไม่ประสงค์ระบุ"]},{"key":"health_insurance","label":"ประกันสุขภาพ","type":"text","risk_level":"L4"},{"key":"exercise_type","label":"การออกกำลังกาย","type":"dropdown","risk_level":"L4","options":["ไม่ออกกำลังกาย","เดิน","วิ่ง","ฟิตเนส","ว่ายน้ำ","โยคะ","กีฬา","อื่น ๆ"]},{"key":"average_sleep_hours","label":"ชั่วโมงการนอนเฉลี่ย","type":"number","risk_level":"L4"},{"key":"eating_habits","label":"พฤติกรรมการรับประทานอาหาร","type":"checkbox","risk_level":"L4","options":["รับประทานอาหารครบมื้อ","รับประทานอาหารไม่เป็นเวลา","ควบคุมอาหาร","รับประทานอาหารเสริม","อื่น ๆ","ไม่ประสงค์ระบุ"]},{"key":"health_limitations","label":"ข้อจำกัดด้านสุขภาพ","type":"textarea","risk_level":"L4"},{"key":"mental_health_notes","label":"ข้อมูลสุขภาพจิตที่ต้องการบันทึก","type":"textarea","risk_level":"L4"}]},{"key":"education","title":"ข้อมูลการศึกษา","title_en":"Education Information","risk_level":"L2","fields":[{"key":"highest_education","label":"ระดับการศึกษาสูงสุด","type":"dropdown","risk_level":"L2","options":["ประถมศึกษา","มัธยมศึกษาตอนต้น","มัธยมศึกษาตอนปลาย","ปวช.","ปวส.","อนุปริญญา","ปริญญาตรี","ปริญญาโท","ปริญญาเอก","อื่น ๆ"]},{"key":"institution","label":"ชื่อสถานศึกษา","type":"text","risk_level":"L2"},{"key":"faculty","label":"คณะ","type":"text","risk_level":"L2"},{"key":"major","label":"สาขาวิชา","type":"text","risk_level":"L2"},{"key":"concentration","label":"วิชาเอก","type":"text","risk_level":"L2"},{"key":"minor","label":"วิชาโท","type":"text","risk_level":"L2"},{"key":"class_level","label":"ระดับชั้น","type":"dropdown","risk_level":"L2","options":["อนุบาล","ประถมศึกษา","มัธยมศึกษาตอนต้น","มัธยมศึกษาตอนปลาย","ปวช.","ปวส.","ปริญญาตรี","ปริญญาโท","ปริญญาเอก","อื่น ๆ"]},{"key":"year_of_study","label":"ชั้นปี","type":"dropdown","risk_level":"L2","options":["ปี 1","ปี 2","ปี 3","ปี 4","ปี 5","ปี 6","ปี 7","อื่น ๆ"]},{"key":"enrollment_year","label":"ปีที่เข้าศึกษา","type":"year","risk_level":"L2"},{"key":"graduation_year","label":"ปีที่สำเร็จการศึกษา","type":"year","risk_level":"L2"},{"key":"gpa","label":"เกรดเฉลี่ย (GPA)","type":"number","risk_level":"L2"},{"key":"previous_education","label":"ประวัติการศึกษาก่อนหน้า","type":"repeater","risk_level":"L2"},{"key":"training_courses","label":"หลักสูตรที่เคยอบรม","type":"repeater","risk_level":"L2"},{"key":"certificates","label":"ใบประกาศนียบัตร","type":"file","risk_level":"L2"},{"key":"language_proficiency","label":"ความสามารถทางภาษา","type":"dropdown","risk_level":"L2","options":["พื้นฐาน","ปานกลาง","ดี","ดีมาก","คล่องแคล่ว","เจ้าของภาษา"]},{"key":"language_test_score","label":"ผลสอบภาษา","type":"number_file","risk_level":"L2"},{"key":"academic_portfolio","label":"ผลงานทางการศึกษา","type":"url_file","risk_level":"L2"},{"key":"scholarships","label":"ทุนการศึกษา","type":"textarea","risk_level":"L2"}]},{"key":"employment","title":"ข้อมูลการทำงานและอาชีพ","title_en":"Career & Employment","risk_level":"L3","fields":[{"key":"employment_status","label":"สถานะการทำงาน","type":"radio","risk_level":"L3","options":["ทำงานประจำ","ทำงานอิสระ","เจ้าของกิจการ","ว่างงาน","นักเรียน/นักศึกษา","เกษียณ","อื่น ๆ"]},{"key":"current_occupation","label":"อาชีพปัจจุบัน","type":"text","risk_level":"L3"},{"key":"job_title","label":"ตำแหน่งงาน","type":"text","risk_level":"L3"},{"key":"company_name","label":"ชื่อบริษัท","type":"text","risk_level":"L3"},{"key":"business_type","label":"ประเภทธุรกิจ","type":"dropdown","risk_level":"L3","options":["เทคโนโลยี","การเงิน","การศึกษา","สุขภาพ","ค้าปลีก","บริการ","การผลิต","เกษตรกรรม","ขนส่งและโลจิสติกส์","ท่องเที่ยว","อสังหาริมทรัพย์","อื่น ๆ"]},{"key":"department","label":"แผนก","type":"text","risk_level":"L3"},{"key":"years_of_service","label":"อายุงาน","type":"number","risk_level":"L3"},{"key":"start_date","label":"วันที่เริ่มทำงาน","type":"date","risk_level":"L3"},{"key":"work_mode","label":"รูปแบบการทำงาน","type":"radio","risk_level":"L3","options":["ที่สำนักงาน","ทำงานระยะไกล","Hybrid","อิสระ","อื่น ๆ"]},{"key":"work_history","label":"ประวัติการทำงาน","type":"repeater","risk_level":"L3"},{"key":"salary","label":"เงินเดือน","type":"number","risk_level":"L3"},{"key":"work_skills","label":"ทักษะในการทำงาน","type":"tags","risk_level":"L3"},{"key":"career_goals","label":"เป้าหมายในอาชีพ","type":"textarea","risk_level":"L3"},{"key":"career_interests","label":"อาชีพที่สนใจ","type":"checkbox","risk_level":"L3","options":["พนักงานประจำ","ผู้ประกอบการ","Freelance","งานราชการ","นักวิจัย","งานด้านเทคโนโลยี","อื่น ๆ"]},{"key":"resume","label":"Resume","type":"file","risk_level":"L3"},{"key":"portfolio","label":"Portfolio","type":"url_file","risk_level":"L3"},{"key":"employment_certificate","label":"หนังสือรับรองการทำงาน","type":"file","risk_level":"L3"}]},{"key":"financial","title":"ข้อมูลทางการเงิน","title_en":"Financial Information","risk_level":"L4","fields":[{"key":"monthly_income","label":"รายได้ต่อเดือน","type":"number","risk_level":"L4"},{"key":"additional_income","label":"รายได้เสริม","type":"number","risk_level":"L4"},{"key":"monthly_expenses","label":"ค่าใช้จ่ายต่อเดือน","type":"number","risk_level":"L4"},{"key":"recurring_expenses","label":"ค่าใช้จ่ายประจำ","type":"repeater","risk_level":"L4"},{"key":"savings","label":"เงินออม","type":"number","risk_level":"L4"},{"key":"investments","label":"เงินลงทุน","type":"number","risk_level":"L4"},{"key":"investment_types","label":"ประเภทการลงทุน","type":"checkbox","risk_level":"L4","options":["หุ้น","กองทุนรวม","พันธบัตร","อสังหาริมทรัพย์","ทองคำ","สินทรัพย์ดิจิทัล","อื่น ๆ"]},{"key":"debts","label":"หนี้สิน","type":"number","risk_level":"L4"},{"key":"savings_goals","label":"เป้าหมายการออม","type":"textarea","risk_level":"L4"},{"key":"financial_goals","label":"เป้าหมายทางการเงิน","type":"textarea","risk_level":"L4"},{"key":"bank_account_types","label":"ประเภทบัญชีที่ใช้","type":"checkbox","risk_level":"L4","options":["ออมทรัพย์","กระแสรายวัน","ฝากประจำ","เงินฝากสกุลต่างประเทศ","อื่น ๆ"]},{"key":"currency","label":"สกุลเงินที่ใช้","type":"dropdown","risk_level":"L4","options":["THB - บาทไทย","USD - ดอลลาร์สหรัฐ","EUR - ยูโร","GBP - ปอนด์สเตอร์ลิง","JPY - เยนญี่ปุ่น","CNY - หยวนจีน","SGD - ดอลลาร์สิงคโปร์","MYR - ริงกิตมาเลเซีย","อื่น ๆ"]},{"key":"insurance_types","label":"ประเภทประกัน","type":"checkbox","risk_level":"L4","options":["ประกันชีวิต","ประกันสุขภาพ","ประกันอุบัติเหตุ","ประกันรถยนต์","ประกันทรัพย์สิน","อื่น ๆ"]},{"key":"installments","label":"ภาระผ่อนชำระ","type":"repeater","risk_level":"L4"}]},{"key":"skills","title":"ข้อมูลทักษะและความสามารถ","title_en":"Skills & Abilities","risk_level":"L1","fields":[{"key":"computer_skills","label":"ทักษะด้านคอมพิวเตอร์","type":"tags","risk_level":"L1"},{"key":"language_skills","label":"ทักษะด้านภาษา","type":"repeater","risk_level":"L1"},{"key":"communication_skill","label":"ทักษะการสื่อสาร","type":"rating","risk_level":"L1","options":["1","2","3","4","5"]},{"key":"teamwork_skill","label":"ทักษะการทำงานเป็นทีม","type":"rating","risk_level":"L1","options":["1","2","3","4","5"]},{"key":"problem_solving_skill","label":"ทักษะการแก้ปัญหา","type":"rating","risk_level":"L1","options":["1","2","3","4","5"]},{"key":"technical_skills","label":"ทักษะด้านเทคนิค","type":"tags","risk_level":"L1"},{"key":"art_skills","label":"ทักษะด้านศิลปะ","type":"tags","risk_level":"L1"},{"key":"sports_skills","label":"ทักษะด้านกีฬา","type":"tags","risk_level":"L1"},{"key":"software_skills","label":"โปรแกรมที่ใช้งานได้","type":"tags","risk_level":"L1"},{"key":"tools_skills","label":"เครื่องมือที่ใช้งานได้","type":"tags","risk_level":"L1"},{"key":"special_abilities","label":"ความสามารถพิเศษ","type":"textarea","risk_level":"L1"},{"key":"skill_certificates","label":"ใบรับรองทักษะ","type":"file","risk_level":"L1"},{"key":"expertise_level","label":"ระดับความเชี่ยวชาญ","type":"dropdown","risk_level":"L1","options":["เริ่มต้น","พื้นฐาน","ปานกลาง","เชี่ยวชาญ","ผู้เชี่ยวชาญ"]},{"key":"work_samples","label":"ตัวอย่างผลงาน","type":"url_file","risk_level":"L1"}]},{"key":"interests","title":"ข้อมูลความสนใจและงานอดิเรก","title_en":"Interests & Hobbies","risk_level":"L1","fields":[{"key":"hobbies","label":"งานอดิเรก","type":"checkbox","risk_level":"L1","options":["อ่านหนังสือ","ทำอาหาร","ถ่ายภาพ","ท่องเที่ยว","ปลูกต้นไม้","ฟังเพลง","เล่นเกม","ออกกำลังกาย","อื่น ๆ"]},{"key":"favorite_sports","label":"กีฬาที่ชอบ","type":"checkbox","risk_level":"L1","options":["ฟุตบอล","แบดมินตัน","ว่ายน้ำ","วิ่ง","บาสเกตบอล","วอลเลย์บอล","อื่น ๆ"]},{"key":"favorite_music","label":"เพลงที่ชอบ","type":"text","risk_level":"L1"},{"key":"music_genres","label":"แนวเพลงที่ชอบ","type":"checkbox","risk_level":"L1","options":["Pop","Rock","Jazz","Classical","Hip-hop","ลูกทุ่ง","ลูกกรุง","อื่น ๆ"]},{"key":"favorite_movies","label":"ภาพยนตร์ที่ชอบ","type":"text","risk_level":"L1"},{"key":"book_genres","label":"ประเภทหนังสือที่ชอบ","type":"checkbox","risk_level":"L1","options":["นิยาย","ธุรกิจ","วิทยาศาสตร์","ประวัติศาสตร์","พัฒนาตนเอง","การเงิน","อื่น ๆ"]},{"key":"games","label":"เกมที่เล่น","type":"tags","risk_level":"L1"},{"key":"favorite_foods","label":"อาหารที่ชอบ","type":"tags","risk_level":"L1"},{"key":"favorite_drinks","label":"เครื่องดื่มที่ชอบ","type":"tags","risk_level":"L1"},{"key":"favorite_animals","label":"สัตว์ที่ชอบ","type":"checkbox","risk_level":"L1","options":["สุนัข","แมว","นก","ปลา","กระต่าย","อื่น ๆ"]},{"key":"favorite_places","label":"สถานที่ที่ชอบ","type":"textarea","risk_level":"L1"},{"key":"free_time_activities","label":"กิจกรรมยามว่าง","type":"textarea","risk_level":"L1"},{"key":"favorite_people","label":"บุคคลที่ชื่นชอบ","type":"text","risk_level":"L1"},{"key":"special_interests","label":"สิ่งที่สนใจเป็นพิเศษ","type":"tags","risk_level":"L1"}]},{"key":"lifestyle","title":"ข้อมูลไลฟ์สไตล์และพฤติกรรม","title_en":"Lifestyle & Habits","risk_level":"L3","fields":[{"key":"wake_up_time","label":"เวลาตื่นนอน","type":"time","risk_level":"L3"},{"key":"sleep_time","label":"เวลานอน","type":"time","risk_level":"L3"},{"key":"work_study_time","label":"เวลาทำงานหรือเรียน","type":"time","risk_level":"L3"},{"key":"lifestyle_type","label":"รูปแบบการใช้ชีวิต","type":"dropdown","risk_level":"L3","options":["เรียบง่าย","เร่งรีบ","ยืดหยุ่น","ชอบเข้าสังคม","ชอบความสงบ","อื่น ๆ"]},{"key":"weekly_exercise","label":"การออกกำลังกายต่อสัปดาห์","type":"dropdown","risk_level":"L3","options":["ไม่ออกกำลังกาย","1–2 วัน/สัปดาห์","3–4 วัน/สัปดาห์","5 วันขึ้นไป/สัปดาห์"]},{"key":"diet_types","label":"รูปแบบอาหาร","type":"checkbox","risk_level":"L3","options":["อาหารทั่วไป","มังสวิรัติ","วีแกน","ฮาลาล","คีโต","เจ","อื่น ๆ"]},{"key":"eating_behavior","label":"พฤติกรรมการรับประทานอาหาร","type":"textarea","risk_level":"L3"},{"key":"daily_transport","label":"การเดินทางประจำวัน","type":"dropdown","risk_level":"L3","options":["รถยนต์","รถจักรยานยนต์","รถโดยสารสาธารณะ","รถไฟฟ้า/รถไฟ","เดิน","จักรยาน","อื่น ๆ"]},{"key":"free_time_use","label":"การใช้เวลาว่าง","type":"textarea","risk_level":"L3"},{"key":"technology_habits","label":"พฤติกรรมการใช้เทคโนโลยี","type":"dropdown","risk_level":"L3","options":["ใช้งานพื้นฐาน","ใช้งานเป็นประจำ","ใช้งานขั้นสูง","ใช้งานเพื่อการทำงาน","อื่น ๆ"]},{"key":"smoking","label":"การสูบบุหรี่","type":"radio_decline","risk_level":"L3","options":["สูบ","ไม่สูบ","เคยสูบ","ไม่ประสงค์ระบุ"]},{"key":"alcohol","label":"การดื่มเครื่องดื่มแอลกอฮอล์","type":"radio_decline","risk_level":"L3","options":["ดื่ม","ไม่ดื่ม","ดื่มเป็นบางครั้ง","ไม่ประสงค์ระบุ"]},{"key":"pets","label":"สัตว์เลี้ยง","type":"repeater","risk_level":"L3"},{"key":"life_improvements","label":"สิ่งที่ต้องการปรับปรุงในชีวิต","type":"textarea","risk_level":"L3"}]},{"key":"goals","title":"ข้อมูลเป้าหมายและแผนชีวิต","title_en":"Goals & Personal Development","risk_level":"L2","fields":[{"key":"short_term_goals","label":"เป้าหมายระยะสั้น","type":"textarea","risk_level":"L2"},{"key":"medium_term_goals","label":"เป้าหมายระยะกลาง","type":"textarea","risk_level":"L2"},{"key":"long_term_goals","label":"เป้าหมายระยะยาว","type":"textarea","risk_level":"L2"},{"key":"education_goals","label":"เป้าหมายด้านการศึกษา","type":"textarea","risk_level":"L2"},{"key":"career_goals_plan","label":"เป้าหมายด้านอาชีพ","type":"textarea","risk_level":"L2"},{"key":"health_goals","label":"เป้าหมายด้านสุขภาพ","type":"textarea","risk_level":"L2"},{"key":"financial_goals_plan","label":"เป้าหมายด้านการเงิน","type":"textarea","risk_level":"L2"},{"key":"learning_interests","label":"สิ่งที่ต้องการเรียนรู้","type":"tags","risk_level":"L2"},{"key":"skills_to_develop","label":"ทักษะที่ต้องการพัฒนา","type":"tags","risk_level":"L2"},{"key":"achievements_to_complete","label":"สิ่งที่อยากทำให้สำเร็จ","type":"textarea","risk_level":"L2"},{"key":"goal_deadline","label":"กำหนดเวลาของเป้าหมาย","type":"date","risk_level":"L2"},{"key":"goal_status","label":"สถานะของเป้าหมาย","type":"dropdown","risk_level":"L2","options":["ยังไม่เริ่ม","กำลังดำเนินการ","สำเร็จแล้ว","พักไว้","ยกเลิก"]}]},{"key":"residence","title":"ข้อมูลที่อยู่อาศัยและทรัพย์สิน","title_en":"Residence & Assets","risk_level":"L3","fields":[{"key":"residence_type","label":"ลักษณะที่อยู่อาศัย","type":"dropdown","risk_level":"L3","options":["บ้านเดี่ยว","ทาวน์เฮาส์","คอนโดมิเนียม","อพาร์ตเมนต์","หอพัก","บ้านแฝด","อื่น ๆ"]},{"key":"residence_status","label":"สถานะที่อยู่อาศัย","type":"radio","risk_level":"L3","options":["เป็นเจ้าของ","เช่า","อาศัยกับครอบครัว","อาศัยฟรี","อื่น ๆ"]},{"key":"residents_count","label":"จำนวนผู้อยู่อาศัย","type":"number","risk_level":"L3"},{"key":"residence_province","label":"จังหวัดที่พักอาศัย","type":"dropdown","risk_level":"L3","options":["กรุงเทพมหานคร","กระบี่","กาญจนบุรี","กาฬสินธุ์","กำแพงเพชร","ขอนแก่น","จันทบุรี","ฉะเชิงเทรา","ชลบุรี","ชัยนาท","ชัยภูมิ","ชุมพร","เชียงราย","เชียงใหม่","ตรัง","ตราด","ตาก","นครนายก","นครปฐม","นครพนม","นครราชสีมา","นครศรีธรรมราช","นครสวรรค์","นนทบุรี","นราธิวาส","น่าน","บึงกาฬ","บุรีรัมย์","ปทุมธานี","ประจวบคีรีขันธ์","ปราจีนบุรี","ปัตตานี","พระนครศรีอยุธยา","พะเยา","พังงา","พัทลุง","พิจิตร","พิษณุโลก","เพชรบุรี","เพชรบูรณ์","แพร่","ภูเก็ต","มหาสารคาม","มุกดาหาร","แม่ฮ่องสอน","ยโสธร","ยะลา","ร้อยเอ็ด","ระนอง","ระยอง","ราชบุรี","ลพบุรี","ลำปาง","ลำพูน","เลย","ศรีสะเกษ","สกลนคร","สงขลา","สตูล","สมุทรปราการ","สมุทรสงคราม","สมุทรสาคร","สระแก้ว","สระบุรี","สิงห์บุรี","สุโขทัย","สุพรรณบุรี","สุราษฎร์ธานี","สุรินทร์","หนองคาย","หนองบัวลำภู","อ่างทอง","อำนาจเจริญ","อุดรธานี","อุตรดิตถ์","อุทัยธานี","อุบลราชธานี"]},{"key":"house_type","label":"ประเภทบ้าน","type":"dropdown","risk_level":"L3","options":["บ้านเดี่ยว","บ้านแฝด","ทาวน์เฮาส์","คอนโดมิเนียม","อพาร์ตเมนต์","หอพัก","อื่น ๆ"]},{"key":"vehicles","label":"ยานพาหนะที่มี","type":"checkbox","risk_level":"L3","options":["รถยนต์","รถจักรยานยนต์","จักรยาน","รถยนต์ไฟฟ้า","อื่น ๆ"]},{"key":"vehicle_models","label":"รุ่นยานพาหนะ","type":"text","risk_level":"L3"},{"key":"pets_count","label":"จำนวนสัตว์เลี้ยง","type":"number","risk_level":"L3"},{"key":"assets","label":"ทรัพย์สินที่ต้องการบันทึก","type":"repeater","risk_level":"L3"},{"key":"insured_assets","label":"ทรัพย์สินที่ต้องการทำประกัน","type":"repeater","risk_level":"L3"}]},{"key":"travel","title":"ข้อมูลการเดินทาง","title_en":"Travel Information","risk_level":"L3","fields":[{"key":"visited_countries","label":"ประเทศที่เคยเดินทางไป","type":"multi","risk_level":"L3","options":["ไทย","มาเลเซีย","สิงคโปร์","อินโดนีเซีย","เวียดนาม","ฟิลิปปินส์","บรูไน","กัมพูชา","ลาว","เมียนมา","จีน","ญี่ปุ่น","เกาหลีใต้","อินเดีย","บังกลาเทศ","ศรีลังกา","เนปาล","ออสเตรเลีย","นิวซีแลนด์","สหรัฐอเมริกา","แคนาดา","เม็กซิโก","บราซิล","สหราชอาณาจักร","ไอร์แลนด์","ฝรั่งเศส","เยอรมนี","อิตาลี","สเปน","โปรตุเกส","เนเธอร์แลนด์","เบลเยียม","สวิตเซอร์แลนด์","ออสเตรีย","สวีเดน","นอร์เวย์","เดนมาร์ก","ฟินแลนด์","โปแลนด์","กรีซ","ตุรกี","สหรัฐอาหรับเอมิเรตส์","ซาอุดีอาระเบีย","แอฟริกาใต้","อียิปต์","อื่น ๆ"]},{"key":"visited_provinces","label":"จังหวัดที่เคยเดินทางไป","type":"multi","risk_level":"L3","options":["กรุงเทพมหานคร","กระบี่","กาญจนบุรี","กาฬสินธุ์","กำแพงเพชร","ขอนแก่น","จันทบุรี","ฉะเชิงเทรา","ชลบุรี","ชัยนาท","ชัยภูมิ","ชุมพร","เชียงราย","เชียงใหม่","ตรัง","ตราด","ตาก","นครนายก","นครปฐม","นครพนม","นครราชสีมา","นครศรีธรรมราช","นครสวรรค์","นนทบุรี","นราธิวาส","น่าน","บึงกาฬ","บุรีรัมย์","ปทุมธานี","ประจวบคีรีขันธ์","ปราจีนบุรี","ปัตตานี","พระนครศรีอยุธยา","พะเยา","พังงา","พัทลุง","พิจิตร","พิษณุโลก","เพชรบุรี","เพชรบูรณ์","แพร่","ภูเก็ต","มหาสารคาม","มุกดาหาร","แม่ฮ่องสอน","ยโสธร","ยะลา","ร้อยเอ็ด","ระนอง","ระยอง","ราชบุรี","ลพบุรี","ลำปาง","ลำพูน","เลย","ศรีสะเกษ","สกลนคร","สงขลา","สตูล","สมุทรปราการ","สมุทรสงคราม","สมุทรสาคร","สระแก้ว","สระบุรี","สิงห์บุรี","สุโขทัย","สุพรรณบุรี","สุราษฎร์ธานี","สุรินทร์","หนองคาย","หนองบัวลำภู","อ่างทอง","อำนาจเจริญ","อุดรธานี","อุตรดิตถ์","อุทัยธานี","อุบลราชธานี"]},{"key":"wish_countries","label":"ประเทศที่อยากไป","type":"multi","risk_level":"L3","options":["ไทย","มาเลเซีย","สิงคโปร์","อินโดนีเซีย","เวียดนาม","ฟิลิปปินส์","บรูไน","กัมพูชา","ลาว","เมียนมา","จีน","ญี่ปุ่น","เกาหลีใต้","อินเดีย","บังกลาเทศ","ศรีลังกา","เนปาล","ออสเตรเลีย","นิวซีแลนด์","สหรัฐอเมริกา","แคนาดา","เม็กซิโก","บราซิล","สหราชอาณาจักร","ไอร์แลนด์","ฝรั่งเศส","เยอรมนี","อิตาลี","สเปน","โปรตุเกส","เนเธอร์แลนด์","เบลเยียม","สวิตเซอร์แลนด์","ออสเตรีย","สวีเดน","นอร์เวย์","เดนมาร์ก","ฟินแลนด์","โปแลนด์","กรีซ","ตุรกี","สหรัฐอาหรับเอมิเรตส์","ซาอุดีอาระเบีย","แอฟริกาใต้","อียิปต์","อื่น ๆ"]},{"key":"favorite_destinations","label":"สถานที่ท่องเที่ยวที่ชอบ","type":"tags","risk_level":"L3"},{"key":"travel_styles","label":"รูปแบบการท่องเที่ยว","type":"checkbox","risk_level":"L3","options":["พักผ่อน","ผจญภัย","ธรรมชาติ","วัฒนธรรม","ธุรกิจ","ท่องเที่ยวเชิงอาหาร","อื่น ๆ"]},{"key":"travel_vehicles","label":"พาหนะที่ใช้เดินทาง","type":"checkbox","risk_level":"L3","options":["เครื่องบิน","รถยนต์","รถไฟ","รถโดยสาร","เรือ","รถจักรยานยนต์","อื่น ๆ"]},{"key":"passport_number","label":"หมายเลขหนังสือเดินทาง","type":"text","risk_level":"L3"},{"key":"passport_expiry","label":"วันหมดอายุหนังสือเดินทาง","type":"date","risk_level":"L3"},{"key":"travel_history","label":"ประวัติการเดินทาง","type":"repeater","risk_level":"L3"},{"key":"travel_companions","label":"ผู้ร่วมเดินทางประจำ","type":"text","risk_level":"L3"}]},{"key":"digital_profile","title":"ข้อมูลดิจิทัลและเทคโนโลยี","title_en":"Digital Profile","risk_level":"L3","fields":[{"key":"operating_systems","label":"ระบบปฏิบัติการที่ใช้","type":"checkbox","risk_level":"L3","options":["Windows","macOS","Linux","Android","iOS","อื่น ๆ"]},{"key":"devices","label":"อุปกรณ์ที่ใช้งาน","type":"checkbox","risk_level":"L3","options":["สมาร์ตโฟน","แท็บเล็ต","คอมพิวเตอร์","สมาร์ตวอทช์","อุปกรณ์ IoT","อื่น ๆ"]},{"key":"phone_model","label":"รุ่นโทรศัพท์","type":"text","risk_level":"L3"},{"key":"computer_brand","label":"แบรนด์คอมพิวเตอร์","type":"text","risk_level":"L3"},{"key":"platforms","label":"แพลตฟอร์มที่ใช้งาน","type":"checkbox","risk_level":"L3","options":["Facebook","Instagram","TikTok","LINE","YouTube","X","LinkedIn","อื่น ๆ"]},{"key":"technology_proficiency","label":"ความถนัดด้านเทคโนโลยี","type":"dropdown","risk_level":"L3","options":["พื้นฐาน","ปานกลาง","ดี","ดีมาก","ผู้เชี่ยวชาญ"]},{"key":"technology_interests","label":"ความสนใจด้านเทคโนโลยี","type":"tags","risk_level":"L3"},{"key":"frequently_used_websites","label":"เว็บไซต์ที่ใช้งานบ่อย","type":"repeater","risk_level":"L3"},{"key":"social_channels","label":"ช่องทางโซเชียลมีเดีย","type":"repeater","risk_level":"L3"},{"key":"internet_usage","label":"รูปแบบการใช้อินเทอร์เน็ต","type":"dropdown","risk_level":"L3","options":["ทั่วไป","ทำงาน","เรียน","ความบันเทิง","ซื้อขายออนไลน์","อื่น ๆ"]}]},{"key":"legal","title":"ข้อมูลกฎหมายและเอกสารส่วนตัว","title_en":"Legal & Documents","risk_level":"L4","fields":[{"key":"identity_document_types","label":"ประเภทเอกสารประจำตัว","type":"checkbox","risk_level":"L4","options":["บัตรประชาชน","หนังสือเดินทาง","ใบขับขี่","เอกสารอื่น ๆ"]},{"key":"national_id_document","label":"บัตรประชาชน","type":"file","risk_level":"L4"},{"key":"passport_document","label":"หนังสือเดินทาง","type":"file","risk_level":"L4"},{"key":"driving_license","label":"ใบขับขี่","type":"file","risk_level":"L4"},{"key":"house_registration","label":"เอกสารทะเบียนบ้าน","type":"file","risk_level":"L4"},{"key":"education_documents","label":"เอกสารรับรองการศึกษา","type":"file","risk_level":"L4"},{"key":"employment_documents","label":"เอกสารการทำงาน","type":"file","risk_level":"L4"},{"key":"insurance_documents","label":"เอกสารประกัน","type":"file","risk_level":"L4"},{"key":"document_expiry","label":"วันหมดอายุเอกสาร","type":"date","risk_level":"L4"},{"key":"document_notes","label":"หมายเหตุเกี่ยวกับเอกสาร","type":"textarea","risk_level":"L4"}]},{"key":"accessibility","title":"ข้อมูลความต้องการพิเศษและการเข้าถึง","title_en":"Accessibility & Special Needs","risk_level":"L4","fields":[{"key":"accessibility_needs","label":"ความต้องการด้านการเข้าถึง","type":"checkbox","risk_level":"L4","options":["การมองเห็น","การได้ยิน","การเคลื่อนไหว","การเรียนรู้","อื่น ๆ"]},{"key":"visual_impairment","label":"ความบกพร่องทางการมองเห็น","type":"textarea_decline","risk_level":"L4"},{"key":"hearing_impairment","label":"ความบกพร่องทางการได้ยิน","type":"textarea_decline","risk_level":"L4"},{"key":"mobility_limitations","label":"ข้อจำกัดในการเคลื่อนไหว","type":"textarea_decline","risk_level":"L4"},{"key":"assistive_devices","label":"อุปกรณ์ช่วยเหลือที่ใช้","type":"textarea","risk_level":"L4"},{"key":"preferred_font","label":"รูปแบบตัวอักษรที่ต้องการ","type":"dropdown","risk_level":"L4","options":["ขนาดปกติ","ขนาดใหญ่","ขนาดใหญ่มาก","ฟอนต์อ่านง่าย"]},{"key":"website_language","label":"ภาษาที่ต้องการใช้งานเว็บไซต์","type":"dropdown","risk_level":"L4","options":["ไทย","English"]},{"key":"display_preferences","label":"การตั้งค่าการแสดงผล","type":"checkbox","risk_level":"L4","options":["ตัวอักษรใหญ่","ความคมชัดสูง","ลดภาพเคลื่อนไหว","โหมดอ่านง่าย","อื่น ๆ"]}]},{"key":"personality","title":"ข้อมูลบุคลิกภาพและความชอบส่วนตัว","title_en":"Personality & Preferences","risk_level":"L2","fields":[{"key":"overall_personality","label":"ลักษณะนิสัยโดยรวม","type":"checkbox","risk_level":"L2","options":["เป็นมิตร","ชอบเข้าสังคม","รอบคอบ","สร้างสรรค์","เป็นผู้นำ","รักความสงบ","ชอบช่วยเหลือผู้อื่น","อื่น ๆ"]},{"key":"personal_strengths","label":"จุดแข็งของตัวเอง","type":"textarea","risk_level":"L2"},{"key":"development_areas","label":"จุดที่ต้องการพัฒนา","type":"textarea","risk_level":"L2"},{"key":"preferred_work_style","label":"รูปแบบการทำงานที่ชอบ","type":"radio","risk_level":"L2","options":["ทำงานเดี่ยว","ทำงานเป็นทีม","ทำงานแบบผสม","ยืดหยุ่น"]},{"key":"preferred_learning_style","label":"รูปแบบการเรียนรู้ที่ชอบ","type":"radio","risk_level":"L2","options":["อ่าน","ฟัง","ลงมือปฏิบัติ","ดูวิดีโอ","สังเกตตัวอย่าง","ผสมผสาน"]},{"key":"solo_or_team","label":"การทำงานคนเดียวหรือเป็นทีม","type":"radio","risk_level":"L2","options":["ทำงานคนเดียว","ทำงานเป็นทีม","ขึ้นอยู่กับลักษณะงาน"]},{"key":"preferred_environment","label":"สภาพแวดล้อมที่ชอบ","type":"checkbox","risk_level":"L2","options":["เงียบสงบ","เปิดโล่ง","ทำงานร่วมกัน","ทำงานที่บ้าน","พื้นที่ส่วนตัว","อื่น ๆ"]},{"key":"favorite_color","label":"สีที่ชอบ","type":"color","risk_level":"L2"},{"key":"clothing_style","label":"สไตล์การแต่งตัว","type":"checkbox","risk_level":"L2","options":["ลำลอง","ทางการ","สปอร์ต","มินิมอล","แฟชั่น","อื่น ๆ"]},{"key":"communication_preference","label":"รูปแบบการสื่อสารที่ชอบ","type":"dropdown","risk_level":"L2","options":["ข้อความ","โทรศัพท์","ประชุมออนไลน์","พบปะโดยตรง"]},{"key":"motto","label":"คติประจำใจ","type":"text","risk_level":"L2"},{"key":"personal_values","label":"ค่านิยมส่วนตัว","type":"textarea","risk_level":"L2"}]},{"key":"activities","title":"ข้อมูลกิจกรรมและประสบการณ์","title_en":"Activities & Experiences","risk_level":"L2","fields":[{"key":"participated_activities","label":"กิจกรรมที่เคยเข้าร่วม","type":"repeater","risk_level":"L2"},{"key":"volunteer_experience","label":"ประสบการณ์จิตอาสา","type":"textarea","risk_level":"L2"},{"key":"leadership_experience","label":"ประสบการณ์เป็นผู้นำ","type":"textarea","risk_level":"L2"},{"key":"team_experience","label":"ประสบการณ์ทำงานเป็นทีม","type":"textarea","risk_level":"L2"},{"key":"competitions","label":"การแข่งขันที่เคยเข้าร่วม","type":"repeater","risk_level":"L2"},{"key":"awards","label":"รางวัลที่เคยได้รับ","type":"repeater","risk_level":"L2"},{"key":"proud_works","label":"ผลงานที่ภาคภูมิใจ","type":"textarea","risk_level":"L2"},{"key":"social_activities","label":"กิจกรรมทางสังคม","type":"repeater","risk_level":"L2"},{"key":"life_experiences","label":"ประสบการณ์สำคัญในชีวิต","type":"textarea","risk_level":"L2"},{"key":"activity_photos","label":"ภาพกิจกรรม","type":"file","risk_level":"L2"}]},{"key":"relationships","title":"ข้อมูลความสัมพันธ์และเครือข่ายทางสังคม","title_en":"Social & Relationships","risk_level":"L3","fields":[{"key":"relationship_status","label":"สถานะความสัมพันธ์","type":"dropdown","risk_level":"L3","options":["โสด","กำลังคบหา","สมรส","แยกกันอยู่","หย่าร้าง","หม้าย","ไม่ประสงค์ระบุ"]},{"key":"important_people","label":"บุคคลสำคัญในชีวิต","type":"textarea","risk_level":"L3"},{"key":"communities","label":"กลุ่มหรือชุมชนที่เข้าร่วม","type":"repeater","risk_level":"L3"},{"key":"member_organizations","label":"องค์กรที่เป็นสมาชิก","type":"repeater","risk_level":"L3"},{"key":"professional_network","label":"เครือข่ายทางวิชาชีพ","type":"repeater","risk_level":"L3"},{"key":"social_activities_interests","label":"กิจกรรมทางสังคมที่สนใจ","type":"checkbox","risk_level":"L3","options":["จิตอาสา","กิจกรรมชุมชน","กิจกรรมวิชาชีพ","กิจกรรมสาธารณะ","กิจกรรมเพื่อสิ่งแวดล้อม","อื่น ๆ"]},{"key":"social_contact_channels","label":"ช่องทางการติดต่อทางสังคม","type":"url","risk_level":"L3"}]},{"key":"account","title":"ข้อมูลบัญชีและความเป็นส่วนตัว","title_en":"Account & Privacy","risk_level":"L2","fields":[{"key":"username","label":"ชื่อผู้ใช้งาน","type":"readonly","risk_level":"L2"},{"key":"login_email","label":"อีเมลสำหรับเข้าสู่ระบบ","type":"readonly","risk_level":"L2"},{"key":"password","label":"รหัสผ่าน","type":"password","risk_level":"L2"},{"key":"mfa_setting","label":"การยืนยันตัวตน","type":"auth","risk_level":"L2"},{"key":"notifications","label":"การแจ้งเตือน","type":"toggle","risk_level":"L2"},{"key":"site_language_setting","label":"ภาษาของเว็บไซต์","type":"dropdown","risk_level":"L2","options":["ไทย","English"]},{"key":"theme","label":"ธีมเว็บไซต์","type":"radio","risk_level":"L2","options":["สว่าง","มืด","ตามระบบ"]},{"key":"profile_visibility","label":"การแสดงโปรไฟล์","type":"radio","risk_level":"L2","options":["ส่วนตัว","แสดงเฉพาะที่อนุญาต","สาธารณะ"]},{"key":"data_usage_consent","label":"การอนุญาตให้ใช้ข้อมูล","type":"checkbox","risk_level":"L2","options":["อนุญาตให้ใช้ข้อมูลตามคำขอและวัตถุประสงค์ที่ยืนยันแล้ว"]},{"key":"news_consent","label":"การอนุญาตรับข่าวสาร","type":"checkbox","risk_level":"L2","options":["อนุญาตรับข่าวสารจาก IDCHOICE"]},{"key":"download_data","label":"การดาวน์โหลดข้อมูลส่วนตัว","type":"action","risk_level":"L2"},{"key":"delete_account","label":"การลบบัญชี","type":"action","risk_level":"L2"},{"key":"device_management","label":"การจัดการอุปกรณ์ที่เข้าสู่ระบบ","type":"device","risk_level":"L2"}]}];
function getFieldDefinition(categoryKey, fieldKey) {
  const category = FIELD_CATALOG.find(function (item) { return item.key === categoryKey; });
  return category ? category.fields.find(function (field) { return field.key === fieldKey; }) || null : null;
}
function parseStoredValue(value) {
  if (value == null) return null;
  try { return JSON.parse(value); } catch (_) { return value; }
}
function isEncryptedProfileEnvelope(value) {
  return !!(value && typeof value === "object"
    && value.__idchoice === "profile-v1"
    && typeof value.key_version === "string"
    && typeof value.iv === "string"
    && typeof value.ciphertext === "string");
}
async function readUserDataValue(env, userId, category, field, row) {
  const raw = row && row.value_json;
  const parsed = parseStoredValue(raw);
  if (isEncryptedProfileEnvelope(parsed)) {
    return await decryptProfileValue(env, userId, category, field, parsed);
  }
  const encrypted = await encryptProfileValue(env, userId, category, field, parsed);
  const now = new Date().toISOString();
  await run(env,
    "UPDATE user_data SET value_json=?,updated_at=? WHERE user_id=? AND category_key=? AND field_key=? AND value_json=?",
    [encrypted, now, userId, category, field, raw]);
  return parsed;
}
const PROFILE_COLUMN_MAP = {
  prefix: ["personal", "prefix"],
  custom_prefix: ["personal", "custom_prefix"],
  first_name: ["personal", "first_name"],
  last_name: ["personal", "last_name"],
  phone_e164: ["contact", "phone"]
};
async function encryptProfileColumn(env, userId, column, value) {
  const mapping = PROFILE_COLUMN_MAP[column];
  if (!mapping) throw new Error("profile_column_not_allowed");
  if (value == null || value === "") return value == null ? null : "";
  return await encryptProfileValue(env, userId, mapping[0], mapping[1], value);
}
async function readProfileColumn(env, userId, column, storedValue) {
  const mapping = PROFILE_COLUMN_MAP[column];
  if (!mapping) throw new Error("profile_column_not_allowed");
  if (storedValue == null || storedValue === "") return storedValue;
  const parsed = parseStoredValue(storedValue);
  let value;
  if (isEncryptedProfileEnvelope(parsed)) {
    value = await decryptProfileValue(env, userId, mapping[0], mapping[1], parsed);
  } else {
    value = parsed;
    const encrypted = await encryptProfileValue(env, userId, mapping[0], mapping[1], value);
    await run(env, "UPDATE user_profiles SET " + column + "=? WHERE user_id=? AND " + column + "=?",
      [encrypted, userId, storedValue]);
  }
  return value;
}
async function readProfileRecord(env, userId, profile) {
  if (!profile) return profile;
  const result = Object.assign({}, profile);
  for (const column of Object.keys(PROFILE_COLUMN_MAP)) {
    if (Object.prototype.hasOwnProperty.call(result, column)) {
      result[column] = await readProfileColumn(env, userId, column, result[column]);
    }
  }
  return result;
}
function valueIsFilled(value) {
  if (value == null) return false;
  if (typeof value === "string") return value.trim().length > 0;
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === "object") {
    if (value.document) return !!value.document.id;
    if (Object.prototype.hasOwnProperty.call(value,"value")) return valueIsFilled(value.value);
    return Object.keys(value).length > 0;
  }
  return true;
}
function getBearer(request) {
  const header = request.headers.get("Authorization") || "";
  const match = header.match(/^Bearer\\s+(.+)$/i);
  return match ? match[1].trim() : "";
}
async function requirePartnerApi(request, env) {
  const token = getBearer(request);
  if (!token) return null;
  return await first(env, "SELECT t.id AS token_id,t.partner_app_id,t.expires_at,COALESCE(NULLIF(a.business_name,''),a.legal_name,p.name) AS name,p.status AS app_status,a.status AS application_status FROM partner_access_tokens t JOIN partner_apps p ON p.id=t.partner_app_id JOIN partner_applications a ON a.id=p.application_id WHERE t.token_hash=? AND t.revoked_at IS NULL AND t.expires_at>? LIMIT 1", [await sha256(token), new Date().toISOString()]);
}
async function getUserFieldValue(env, userId, category, field) {
  const row = await first(env, "SELECT value_json FROM user_data WHERE user_id=? AND category_key=? AND field_key=?", [userId,category,field]);
  if (row) return await readUserDataValue(env, userId, category, field, row);
  if (category === "personal" && ["prefix","first_name","last_name"].indexOf(field)>=0) {
    const profile = await first(env,"SELECT prefix,first_name,last_name FROM user_profiles WHERE user_id=?",[userId]);
    return profile ? await readProfileColumn(env, userId, field, profile[field]) : null;
  }
  if (category === "contact" && field === "phone") {
    const profile = await first(env,"SELECT phone_e164 FROM user_profiles WHERE user_id=?",[userId]);
    return profile ? await readProfileColumn(env, userId, "phone_e164", profile.phone_e164) : null;
  }
  if (category === "account" && field === "username") {
    const user = await first(env,"SELECT username FROM users WHERE id=?",[userId]);
    return user ? user.username : null;
  }
  if (category === "account" && field === "login_email") {
    const user = await first(env,"SELECT email FROM users WHERE id=?",[userId]);
    return user ? user.email : null;
  }
  if (category === "personal" && field === "age") {
    const birth = await getUserFieldValue(env,userId,"personal","birth_date");
    return ageFromBirthDate(birth);
  }
  return null;
}
async function refreshPendingDataRequests(env, userId) {
  const requests = await all(env, "SELECT id,partner_app_id,purpose,requested_fields_json FROM partner_data_requests WHERE user_id=? AND status='waiting_for_profile' AND expires_at>?", [userId,new Date().toISOString()]);
  for (const item of requests) {
    let requested = [];
    try { requested = JSON.parse(item.requested_fields_json || "[]"); } catch (_) {}
    const missing = [];
    for (const field of requested) {
      const value = await getUserFieldValue(env,userId,field.category_key,field.field_key);
      if (!valueIsFilled(value)) missing.push(Object.assign({},field,{label:getFieldLabel(field.category_key,field.field_key)}));
    }
    const now = new Date().toISOString();
    const app = await first(env,"SELECT name FROM partner_apps WHERE id=?",[item.partner_app_id]);
    if (missing.length === 0) {
      await run(env,"UPDATE partner_data_requests SET status='awaiting_consent',missing_fields_json='[]',updated_at=? WHERE id=? AND status='waiting_for_profile'",[now,item.id]);
      await run(env,"INSERT INTO notifications (id,user_id,type,title,body,payload_json,created_at) VALUES (?,?,?,?,?,?,?)",[uid(),userId,"partner_data_consent","มีคำขออนุญาตใช้ข้อมูล",String(app && app.name || "พาร์ทเนอร์")+" ต้องการเข้าถึงข้อมูลที่คุณกรอกไว้ กรุณาตรวจสอบและยืนยันก่อนดำเนินการ",JSON.stringify({request_id:item.id}),now]);
    } else {
      await run(env,"UPDATE partner_data_requests SET missing_fields_json=?,updated_at=? WHERE id=? AND status='waiting_for_profile'",[JSON.stringify(missing),now,item.id]);
    }
  }
}

const FIELD_SCOPE_GROUPS = {
  personal:{profile:["profile_image","prefix","first_name","last_name","nickname","preferred_name","introduction"],demographics:["birth_date","age","gender","pronouns","nationality","ethnicity","religion","marital_status"],preferences:["languages","personality_traits","likes","dislikes"]},
  contact:{address:["current_address","province","district","subdistrict","postal_code","country"],email:["email"],phone:["phone","alternate_phone"],preferred_channel:["preferred_contact_channel"],social:["line_id","facebook","instagram","tiktok","website"]},
  family:{profile:["family_status","family_member_count","father_name","father_occupation","mother_name","mother_occupation","siblings_count","birth_order","spouse_information","children_count","living_with"],emergency_contact:["emergency_contact","emergency_phone","emergency_relationship"]},
  health:{physical:["blood_type","height_cm","weight_kg","health_insurance","medical_entitlement"],medical_history:["chronic_conditions","illness_history","surgery_history","drug_allergies","food_allergies"],medications:["current_medications"],vaccinations:["vaccination_history"],treatment:["treatment_history","hospital","personal_doctor"],wellbeing:["exercise_type","average_sleep_hours","eating_habits","health_limitations"],mental_health:["mental_health_notes"]},
  education:{profile:["highest_education","institution","faculty","major","concentration","minor","class_level","year_of_study","enrollment_year","graduation_year","gpa","academic_portfolio","scholarships"],history:["previous_education","training_courses"],certifications:["certificates"],language_proficiency:["language_proficiency","language_test_score"]},
  employment:{current:["employment_status","current_occupation","job_title","company_name","business_type","department","years_of_service","start_date","work_mode"],history:["work_history"],compensation:["salary"],skills:["work_skills","career_goals","career_interests","resume","portfolio","employment_certificate"]},
  financial:{income:["monthly_income","additional_income"],expenses:["monthly_expenses","recurring_expenses"],savings:["savings","savings_goals"],investments:["investments","investment_types"],liabilities:["debts"],accounts:["bank_account_types","currency"],insurance:["insurance_types"],installments:["installments","financial_goals"]},
  skills:{profile:["computer_skills","technical_skills","art_skills","sports_skills","software_skills","tools_skills","special_abilities","expertise_level"],language:["language_skills"],ratings:["communication_skill","teamwork_skill","problem_solving_skill"],certifications:["skill_certificates"],portfolio:["work_samples"]},
  interests:{profile:["favorite_music","favorite_movies","favorite_animals"],hobbies:["hobbies","favorite_sports"],preferences:["music_genres","book_genres","games","favorite_foods","favorite_drinks","favorite_places","free_time_activities","favorite_people","special_interests"]},
  lifestyle:{routine:["wake_up_time","sleep_time","work_study_time"],preferences:["lifestyle_type","daily_transport","free_time_use","technology_habits","pets","life_improvements"],behaviors:["diet_types","eating_behavior","smoking","alcohol"],health_habits:["weekly_exercise"]},
  goals:{personal:["short_term_goals","medium_term_goals","long_term_goals","achievements_to_complete","goal_deadline","goal_status","learning_interests","skills_to_develop"],education:["education_goals"],career:["career_goals_plan"],health:["health_goals"],financial:["financial_goals_plan"]},
  residence:{profile:["residence_type","residence_status","residence_province","house_type"],household:["residents_count","pets_count"],vehicles:["vehicles","vehicle_models"],properties:["assets"],valuables:["insured_assets"]},
  travel:{preferences:["visited_countries","visited_provinces","wish_countries","favorite_destinations","travel_styles","travel_vehicles","travel_companions"],passport:["passport_number","passport_expiry"],history:["travel_history"]},
  digital_profile:{devices:["devices","phone_model","computer_brand"],platforms:["operating_systems","platforms"],usage:["technology_proficiency","internet_usage"],websites:["technology_interests","frequently_used_websites","social_channels"]},
  legal:{documents_metadata:["identity_document_types","document_expiry","document_notes"],documents_files:["national_id_document","passport_document","driving_license","house_registration","education_documents","employment_documents","insurance_documents"],identity_numbers:[]},
  accessibility:{needs:["accessibility_needs"],accommodations:["visual_impairment","hearing_impairment","mobility_limitations","assistive_devices","preferred_font","website_language","display_preferences"]},
  personality:{traits:["overall_personality"],preferences:["preferred_work_style","preferred_learning_style","solo_or_team","preferred_environment","favorite_color","clothing_style","communication_preference","motto"],values:["personal_strengths","development_areas","personal_values"]},
  activities:{participation:["participated_activities","competitions","activity_photos"],awards:["awards"],volunteering:["volunteer_experience"],experiences:["leadership_experience","team_experience","proud_works","social_activities","life_experiences"]},
  relationships:{status:["relationship_status"],contacts:["important_people","social_contact_channels"],organizations:["member_organizations"],professional_network:["professional_network"],social_groups:["communities","social_activities_interests"]},
  account:{profile:["username","login_email","password"],preferences:["notifications","theme","profile_visibility","site_language_setting","news_consent","data_usage_consent"],verification_status:["mfa_setting","device_management","download_data","delete_account"]}
};
function getScopeForField(category, fieldKey) {
  const groups = FIELD_SCOPE_GROUPS[category] || {};
  for (const group of Object.keys(groups)) if (groups[group].indexOf(fieldKey) >= 0) return "idc:" + category + "." + group + ".read";
  return null;
}
function getFieldLabel(category, fieldKey) {
  const field = getFieldDefinition(category, fieldKey);
  const cat = FIELD_CATALOG.find(function (item) { return item.key === category; });
  return field ? field.label : (cat ? cat.title : fieldKey);
}
function fieldIsShareable(category, fieldKey) {
  const field = getFieldDefinition(category, fieldKey);
  if (category === "account") return false;
  return !!field && ["password","auth","device","action","readonly"].indexOf(field.type) < 0 && (field.type !== "auto" || (category === "personal" && fieldKey === "age")) && !!getScopeForField(category, fieldKey);
}
function ageFromBirthDate(value) {
  if (!value || !/^\\d{4}-\\d{2}-\\d{2}$/.test(String(value))) return null;
  const birth = new Date(String(value) + "T00:00:00Z");
  if (Number.isNaN(birth.getTime())) return null;
  const now = new Date();
  let age = now.getUTCFullYear() - birth.getUTCFullYear();
  if (now.getUTCMonth() < birth.getUTCMonth() || (now.getUTCMonth() === birth.getUTCMonth() && now.getUTCDate() < birth.getUTCDate())) age--;
  return age >= 0 && age <= 130 ? age : null;
}

async function fetchHandler(request, env) {
  const url = new URL(request.url);
  const path = url.pathname;
  const method = request.method.toUpperCase();
  if (path === "/health") return json({ ok: true, service: "idchoice", database: !!env.DB, storage: !!env.FILES, email: !!env.EMAIL, gmailConfigured: !!(env.GMAIL_CLIENT_ID && env.GMAIL_CLIENT_SECRET && env.GMAIL_REFRESH_TOKEN && env.GMAIL_SENDER_EMAIL), time: new Date().toISOString() });
  if (path === "/logo.webp" && method === "GET") {
    const encoded=String(LOGO_DATA_URI).split(",")[1]||"";
    const binary=atob(encoded);
    const bytes=new Uint8Array(binary.length);
    for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
    return new Response(bytes,{headers:{"Content-Type":"image/webp","Cache-Control":"public, max-age=86400","X-Content-Type-Options":"nosniff"}});
  }
  if (path === "/demo" && method === "GET") {
    const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>IDCHOICE Demo</title><style>
:root{font-family:"Manrope","IBM Plex Sans Thai",system-ui,sans-serif;color:#17264c;background:#f5f7fc;--brand:#3267e9;--brand-dark:#2451c9;--navy:#17264c;--lime:#dce7ff;--line:#e4e9f2}
*{box-sizing:border-box}
body{margin:0;min-height:100vh;background:#f5f7fc;color:#17264c;font-family:"Manrope","IBM Plex Sans Thai",system-ui,sans-serif}
a{color:inherit}
.card{background:#fff;border:1px solid #e4e9f2;border-radius:15px;box-shadow:0 16px 46px rgba(25,42,90,.08)}
.btn{border:1px solid #3267e9;background:#3267e9;color:#fff;border-radius:9px;padding:12px 17px;font-weight:800;cursor:pointer}
.btn:hover{background:#2451c9;border-color:#2451c9}
.muted{color:#77839a;line-height:1.8}
.error{color:#c63f59}

body{display:grid;place-items:center;padding:24px}
.card{position:relative;width:min(92vw,480px);padding:42px 38px;text-align:left;overflow:hidden}
.logo{font-weight:850;font-size:29px;letter-spacing:-1.4px;margin:0 0 9px;color:#17264c}
.sub{color:#77839a;margin:0 0 27px;line-height:1.8}
.btn{display:block;width:100%;padding:14px 17px;text-decoration:none;font-size:13px}
.foot{font-size:9px;color:#9aa5b8;margin-top:23px;letter-spacing:.14em}
.card:after{content:"";position:absolute;width:82px;height:82px;right:-39px;top:-39px;border-radius:24px;background:#dce7ff;transform:rotate(18deg)}
@media(max-width:480px){.card{padding:32px 24px}}
</style></head><body><main class="card"><h1 class="logo">IDCHOICE</h1><p class="sub">ตัวอย่างเว็บไซต์สำหรับทดสอบการเชื่อมต่อ</p><a class="btn" href="/login?next=%2Fdemo%2Fdashboard">Continue with IDCHOICE</a><div class="foot">Demo application · Secure sign-in</div></main></body></html>`;
    return new Response(html,{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
  }
  if (path === "/demo/dashboard" && method === "GET") {
    const html = `<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Demo Dashboard · IDCHOICE</title><style>
:root{font-family:"Manrope","IBM Plex Sans Thai",system-ui,sans-serif;color:#17264c;background:#f5f7fc;--brand:#3267e9;--brand-dark:#2451c9;--navy:#17264c;--lime:#dce7ff;--line:#e4e9f2}
*{box-sizing:border-box}
body{margin:0;min-height:100vh;background:#f5f7fc;color:#17264c;font-family:"Manrope","IBM Plex Sans Thai",system-ui,sans-serif}
a{color:inherit}
.card{background:#fff;border:1px solid #e4e9f2;border-radius:15px;box-shadow:0 16px 46px rgba(25,42,90,.08)}
.btn{border:1px solid #3267e9;background:#3267e9;color:#fff;border-radius:9px;padding:12px 17px;font-weight:800;cursor:pointer}
.btn:hover{background:#2451c9;border-color:#2451c9}
.muted{color:#77839a;line-height:1.8}
.error{color:#c63f59}

body{min-height:100vh}
.top{height:70px;background:#fff;border-bottom:1px solid #e4e9f2;display:flex;align-items:center;justify-content:space-between;padding:0 max(22px,calc((100vw - 1100px)/2))}
.brand{font-size:21px;font-weight:850;letter-spacing:-1px;color:#17264c}
.tag{font-size:9px;color:#8994a9;font-weight:850;letter-spacing:.15em}
.wrap{max-width:1100px;margin:36px auto;padding:0 22px}
.welcome{position:relative;background:#fff;border:1px solid #e4e9f2;border-radius:14px;padding:30px;margin-bottom:16px;overflow:hidden}
.welcome:before{content:"DEMO / IDENTITY SESSION";display:block;color:#3267e9;font-size:9px;font-weight:850;letter-spacing:.17em}
.welcome h1{font-size:29px;letter-spacing:-.05em;margin:12px 0;color:#17264c}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}
.tile{background:#fff;border:1px solid #e4e9f2;border-radius:12px;padding:21px}
.tile b{display:block;margin-bottom:8px;color:#4054e5;font-size:12px}
.foot{margin-top:25px;color:#9aa5b8;font-size:9px;text-align:center;letter-spacing:.13em}
@media(max-width:600px){.top{padding:0 14px}.wrap{margin:24px auto;padding:0 14px}.welcome{padding:22px}}
</style></head><body><header class="top"><div class="brand">IDCHOICE</div><span class="tag">DEMO DASHBOARD</span></header><main class="wrap"><section class="welcome"><p class="muted">เข้าสู่ระบบสำเร็จ</p><h1 id="hello">กำลังโหลด...</h1><p class="muted">นี่คือแดชบอร์ดตัวอย่างสำหรับทดสอบการเชื่อมต่อด้วย IDCHOICE</p><button class="btn" id="logout">ออกจากระบบ</button></section><section class="grid"><article class="tile"><b>บัญชีของฉัน</b><span id="account">กำลังโหลดข้อมูล...</span></article><article class="tile"><b>สถานะการเชื่อมต่อ</b><span>เชื่อมต่อผ่าน IDCHOICE แล้ว</span></article></section><div class="foot">Demo only · ข้อมูลตัวอย่างสำหรับทดสอบ</div></main><script>
      fetch("/api/auth/me",{credentials:"same-origin"}).then(function(r){if(!r.ok)throw new Error("unauthorized");return r.json();}).then(function(d){if(d.accountType!=="user")throw new Error("unauthorized");var u=d.user||{};document.getElementById("hello").textContent="สวัสดี "+(u.first_name||u.username||"ผู้ใช้งาน");document.getElementById("account").textContent=u.email||u.username||"บัญชี IDCHOICE";}).catch(function(){location.replace("/login?next=%2Fdemo%2Fdashboard");});
      document.getElementById("logout").onclick=function(){fetch("/api/auth/logout",{method:"POST",credentials:"same-origin"}).finally(function(){location.href="/demo";});};
      </script></body></html>`;
    return new Response(html,{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
  }
  if (path === "/.well-known/openid-configuration" && method === "GET") {
    const issuer=oidcIssuer(env);
    return json({issuer:issuer,authorization_endpoint:issuer+"/oauth/authorize",token_endpoint:issuer+"/oauth/token",userinfo_endpoint:issuer+"/oauth/userinfo",jwks_uri:issuer+"/oauth/jwks.json",revocation_endpoint:issuer+"/oauth/revoke",response_types_supported:["code"],response_modes_supported:["query"],grant_types_supported:["authorization_code"],subject_types_supported:["public"],id_token_signing_alg_values_supported:["RS256"],token_endpoint_auth_methods_supported:["client_secret_basic","client_secret_post"],scopes_supported:["openid","profile","email"],claims_supported:["iss","sub","aud","exp","iat","nonce","email","email_verified","name","given_name","family_name","preferred_username","locale"],authorization_response_iss_parameter_supported:true,code_challenge_methods_supported:["S256"],claims_parameter_supported:false,request_parameter_supported:false,request_uri_parameter_supported:false});
  }
  if (path === "/oauth/jwks.json" && method === "GET") {
    try{return json({keys:[await oidcPublicJwk(env)]});}catch(_){return fail("ระบบลงนาม ID Token ยังตั้งค่าไม่ครบ",503);}
  }
  if (path === "/" || path === "/login" || path === "/dashboard" || path === "/portal" || path.startsWith("/admin/setup/")) {
    return new Response("<!doctype html><html lang=\"th\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>IDCHOICE</title><link rel=\"preconnect\" href=\"https://fonts.googleapis.com\"><link href=\"https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@300;400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap\" rel=\"stylesheet\"><style>" + CSS + "</style></head><body><div id=\"app\"></div><script>" + CLIENT.replace("__IDCHOICE_LOGO__", LOGO_DATA_URI).replace("__PHONE_COUNTRIES_JSON__", JSON.stringify(PHONE_COUNTRIES)) + "</script></body></html>", { headers: headersForHtml() });
  }
  if (path.startsWith("/api/") && method !== "GET" && method !== "HEAD") {
    const origin = request.headers.get("Origin");
    if (origin && origin !== url.origin) return fail("ไม่สามารถทำรายการได้", 403);
  }
  try {
    if (path === "/api/admin/bootstrap-complete" && method === "POST") {
      const body = await bodyJson(request);
      const attemptKey = "admin_bootstrap:" + await sha256(ipAddress(request));
      if (await checkRate(env, attemptKey)) return fail("ไม่สามารถทำรายการได้", 429);
      const token = String(body.token || "");
      const identityCode = String(body.identityCode || "");
      const pin = String(body.pin || "");
      if (!env.MFA_ENCRYPTION_KEY) return fail("ระบบยังตั้งค่าความปลอดภัยไม่ครบ", 503);
      if (identityCode.length < 12 || identityCode.length > 128) return fail("รหัสยืนยันตัวตนต้องมี 12–128 ตัวอักษร");
      if (!/^\d{8}$/.test(pin)) return fail("PIN ต้องเป็นตัวเลข 8 หลัก");
      const existing = await first(env, "SELECT id FROM admin_credentials WHERE id='primary'");
      if (existing) return fail("ข้อมูลผู้ดูแลระบบถูกตั้งค่าแล้ว", 409);
      const now = new Date().toISOString();
      const tokenHash = await sha256(token);
      const claim = await first(env, "UPDATE admin_bootstrap_tokens SET used_at=? WHERE token_hash=? AND used_at IS NULL AND expires_at>? RETURNING id", [now, tokenHash, now]);
      if (!claim || !claim.id) {
        await recordAttempt(env, attemptKey, false);
        return fail("ลิงก์นี้หมดอายุหรือถูกใช้ไปแล้ว กรุณาขอลิงก์ใหม่", 410);
      }
      let credentialsSaved = false;
      try {
        const identityHash = await passwordHash(identityCode);
        const pinHash = await passwordHash(pin);
        await run(env, "INSERT INTO admin_credentials (id,identity_hash,pin_hash,created_at,updated_at) VALUES ('primary',?,?,?,?)", [identityHash, pinHash, now, now]);
        credentialsSaved = true;
      } catch (error) {
        console.error("IDCHOICE_ADMIN_BOOTSTRAP_SAVE_ERROR", error && error.message ? error.message : "unknown");
        try { await run(env, "UPDATE admin_bootstrap_tokens SET used_at=NULL WHERE id=? AND used_at=?", [claim.id, now]); }
        catch (rollbackError) { console.error("IDCHOICE_ADMIN_BOOTSTRAP_RELEASE_ERROR", rollbackError && rollbackError.message ? rollbackError.message : "unknown"); }
        const detail = String(error && error.message || "").toLowerCase();
        if (detail.includes("unique") || detail.includes("constraint")) return fail("ข้อมูลผู้ดูแลระบบถูกตั้งค่าแล้ว กรุณาเข้าสู่ระบบ", 409);
        return fail("ไม่สามารถบันทึกข้อมูลผู้ดูแลระบบได้ กรุณาลองใหม่อีกครั้ง", 503);
      }
      if (!credentialsSaved) return fail("ไม่สามารถบันทึกข้อมูลผู้ดูแลระบบได้ กรุณาลองใหม่อีกครั้ง", 503);
      try { await recordAttempt(env, attemptKey, true); }
      catch (error) { console.error("IDCHOICE_ADMIN_BOOTSTRAP_RATELOG_ERROR", error && error.message ? error.message : "unknown"); }
      try { await audit(env, "system", null, "admin.credentials.initialized", "admin", "primary", {}, request); }
      catch (error) { console.error("IDCHOICE_ADMIN_BOOTSTRAP_AUDIT_ERROR", error && error.message ? error.message : "unknown"); }
      let session = null;
      try { session = await makeSession(env, "admin", null, "active", false, request); }
      catch (error) { console.error("IDCHOICE_ADMIN_BOOTSTRAP_SESSION_ERROR", error && error.message ? error.message : "unknown"); }
      const headers = session ? { "Set-Cookie":cookie(SESSION_COOKIE, session.token, session.age) } : {};
      return json({ ok:true, accountType:"admin", sessionEstablished:!!session }, 201, headers);
    }
    if (path === "/api/auth/admin/login" && method === "POST") {
      const body = await bodyJson(request);
      const key = "admin:" + await sha256(ipAddress(request));
      if (await checkRate(env, key)) return fail("ไม่สามารถทำรายการได้", 429);
      const storedAdmin = await first(env, "SELECT identity_hash,pin_hash FROM admin_credentials WHERE id='primary'");
      const identityVerifier = storedAdmin ? storedAdmin.identity_hash : env.ADMIN_IDENTITY_HASH;
      const pinVerifier = storedAdmin ? storedAdmin.pin_hash : env.ADMIN_PIN_HASH;
      const valid = await verifyAdminCredential(body.identityCode, identityVerifier, storedAdmin ? null : env.ADMIN_IDENTITY_CODE) &&
        await verifyAdminCredential(body.pin, pinVerifier, storedAdmin ? null : env.ADMIN_PIN);
      await recordAttempt(env, key, valid);
      if (!valid) {
        await audit(env, "system", null, "admin.login.failed", "admin", null, {}, request);
        return fail("ไม่สามารถเข้าสู่ระบบได้ กรุณาตรวจสอบข้อมูลและลองอีกครั้ง", 401);
      }
      const session = await makeSession(env, "admin", null, "active", !!body.remember, request);
      await audit(env, "admin", "primary", "admin.login.success", "admin", "primary", {}, request);
      return json({ ok: true, accountType: "admin" }, 200, { "Set-Cookie": cookie(SESSION_COOKIE, session.token, session.age) });
    }
    if (path === "/api/auth/email-verification/send" && method === "POST") {
      const body=await bodyJson(request);
      const email=String(body.email||"").trim().toLowerCase();
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||email.length>254)return fail("กรุณาตรวจสอบรูปแบบอีเมล");
      const existing=await first(env,"SELECT id FROM users WHERE email=? COLLATE NOCASE",[email]);
      if(existing)return fail("อีเมลนี้ถูกใช้แล้ว กรุณาเข้าสู่ระบบหรือใช้เมลอื่น",409);
      const rateKey="email_otp:"+await sha256(ipAddress(request)+":"+email);
      if(await checkRate(env,rateKey))return fail("ส่งรหัสถี่เกินไป กรุณารอสักครู่",429);
      const recent=await first(env,"SELECT created_at FROM email_verification_codes WHERE email=? ORDER BY created_at DESC LIMIT 1",[email]);
      if(recent && Date.now()-Date.parse(recent.created_at)<60000)return fail("กรุณารอสักครู่ก่อนขอรหัสใหม่",429);
      const code=String(crypto.getRandomValues(new Uint32Array(1))[0]%1000000).padStart(6,"0");
      const id=uid();
      const now=new Date().toISOString();
      const expires=new Date(Date.now()+5*60*1000).toISOString();
      const codeHash=await sha256(email+":"+code);
      await run(env,"DELETE FROM email_verification_codes WHERE email=? AND consumed_at IS NULL",[email]);
      await run(env,"INSERT INTO email_verification_codes (id,email,code_hash,expires_at,consumed_at,created_at) VALUES (?,?,?,?,NULL,?)",[id,email,codeHash,expires,now]);
      await recordAttempt(env,rateKey,false);
      try {
        const origin=new URL(request.url).origin;
        const html=emailShell(origin,"รหัสยืนยันอีเมล IDCHOICE",
          '<p style="font-size:15px;line-height:1.7">ใช้รหัส 6 หลักด้านล่างเพื่อยืนยันอีเมลของคุณ รหัสนี้มีอายุ <b>5 นาที</b></p><div style="background:#f0f4ff;border:1px solid #dbe5fb;border-radius:12px;text-align:center;padding:18px;margin:22px 0"><span style="font-size:32px;letter-spacing:9px;font-weight:700;color:#1d4ed8">'+code+'</span></div><p style="font-size:13px;color:#667085">หากคุณไม่ได้เป็นผู้ร้องขอ สามารถละเว้นอีเมลฉบับนี้ได้</p>');
        await sendTransactionalEmail(env,email,"รหัสยืนยันอีเมล IDCHOICE",html,"รหัสยืนยัน IDCHOICE: "+code+" (หมดอายุใน 5 นาที)");
      } catch(error) {
        console.error("IDCHOICE_EMAIL_OTP_SEND_ERROR",String(error&&error.code||error&&error.message||"unknown"));
        await run(env,"DELETE FROM email_verification_codes WHERE id=?",[id]);
        return fail(emailSendFailureMessage(error),503);
      }
      return json({ok:true,verification_id:id,expires_in:300});
    }
    if (path === "/api/auth/email-verification/verify" && method === "POST") {
      const body=await bodyJson(request);
      const email=String(body.email||"").trim().toLowerCase();
      const code=String(body.code||"").trim();
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return fail("กรุณาตรวจสอบอีเมล");
      if(!/^\d{6}$/.test(code))return fail("กรุณากรอกรหัสยืนยัน 6 หลัก");
      const now=new Date().toISOString();
      const row=await first(env,"SELECT id FROM email_verification_codes WHERE email=? AND code_hash=? AND consumed_at IS NULL AND expires_at>? ORDER BY created_at DESC LIMIT 1",[email,await sha256(email+":"+code),now]);
      if(!row){
        const latest=await first(env,"SELECT expires_at FROM email_verification_codes WHERE email=? ORDER BY created_at DESC LIMIT 1",[email]);
        if(!latest||latest.expires_at<=now)return fail("รหัสยืนยันตัวตนหมดอายุ กรุณาขอรหัสใหม่",410);
        return fail("รหัสยืนยันไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง",400);
      }
      const consumed=await first(env,"UPDATE email_verification_codes SET consumed_at=? WHERE id=? AND consumed_at IS NULL AND expires_at>? RETURNING id",[now,row.id,now]);
      if(!consumed)return fail("รหัสยืนยันตัวตนหมดอายุ กรุณาขอรหัสใหม่",410);
      return json({ok:true,message:"ยืนยันตัวตนสำเร็จ"});
    }
    if (path === "/api/auth/password-reset/request" && method === "POST") {
      const body=await bodyJson(request);
      const email=String(body.email||"").trim().toLowerCase();
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||email.length>254)return fail("กรุณาตรวจสอบรูปแบบอีเมล");
      const rateKey="password_reset:"+await sha256(ipAddress(request)+":"+email);
      if(await checkRate(env,rateKey))return fail("ส่งคำขอถี่เกินไป กรุณารอสักครู่",429);
      const user=await first(env,"SELECT id,email FROM users WHERE email=? COLLATE NOCASE",[email]);
      const requestId=uid();
      const now=new Date().toISOString();
      const expires=new Date(Date.now()+15*60*1000).toISOString();
      await run(env,"INSERT INTO password_reset_requests (id,expires_at,opened_at,completed_at,created_at) VALUES (?,?,NULL,NULL,?)",[requestId,expires,now]);
      await recordAttempt(env,rateKey,false);
      if(user){
        const recent=await first(env,"SELECT created_at FROM password_reset_tokens WHERE user_id=? ORDER BY created_at DESC LIMIT 1",[user.id]);
        if(!recent || Date.now()-Date.parse(recent.created_at)>=60000){
          const token=bytesToB64(crypto.getRandomValues(new Uint8Array(32)));
          const tokenId=uid();
          await run(env,"INSERT INTO password_reset_tokens (id,user_id,token_hash,expires_at,used_at,created_at,opened_at,request_id) VALUES (?,?,?,?,NULL,?,NULL,?)",
            [tokenId,user.id,await sha256(token),expires,now,requestId]);
          try{
            const origin=new URL(request.url).origin;
            const link=origin+"/reset-password/"+encodeURIComponent(token);
            const html=emailShell(origin,"ยืนยันการรีเซ็ตรหัสผ่าน IDCHOICE",
              '<p style="font-size:15px;line-height:1.7">เราได้รับคำขอให้ตั้งรหัสผ่านใหม่สำหรับบัญชี IDCHOICE ของคุณ กดปุ่มด้านล่างเพื่อยืนยันตัวตนและดำเนินการ</p><p style="text-align:center;margin:28px 0"><a href="'+safeHtml(link)+'" style="display:inline-block;background:#2458d6;color:#fff;text-decoration:none;padding:14px 24px;border-radius:9px;font-weight:700">ยืนยันตัวตนและตั้งรหัสผ่านใหม่</a></p><p style="font-size:13px;color:#667085">ลิงก์นี้มีอายุ 15 นาทีและใช้ได้ครั้งเดียว หากคุณไม่ได้ร้องขอ สามารถละเว้นอีเมลนี้ได้</p>');
            await sendTransactionalEmail(env,email,"ยืนยันการรีเซ็ตรหัสผ่าน IDCHOICE",html,"เปิดลิงก์นี้เพื่อรีเซ็ตรหัสผ่าน: "+link+" (หมดอายุใน 15 นาที)");
          }catch(error){
            console.error("IDCHOICE_PASSWORD_RESET_SEND_ERROR",String(error&&error.code||error&&error.message||"unknown"));
            await run(env,"DELETE FROM password_reset_tokens WHERE id=?",[tokenId]);
          }
        }
      }
      return json({ok:true,request_id:requestId,expires_in:900,message:"หากอีเมลนี้ลงทะเบียนไว้ ระบบจะส่งลิงก์สำหรับตั้งรหัสผ่านใหม่ให้"});
    }
    if (path.startsWith("/api/auth/password-reset/status/") && method === "GET") {
      const id=path.split("/").pop();
      const row=await first(env,"SELECT expires_at,opened_at,completed_at FROM password_reset_requests WHERE id=?",[id]);
      if(!row)return json({ok:true,opened:false,completed:false,expired:true});
      const now=new Date().toISOString();
      return json({ok:true,opened:!!row.opened_at,completed:!!row.completed_at,expired:row.expires_at<=now});
    }
    if (path === "/api/auth/password-reset/open" && method === "POST") {
      const body=await bodyJson(request);
      const token=String(body.token||"");
      if(!token)return fail("ลิงก์ยืนยันไม่ถูกต้อง");
      const now=new Date().toISOString();
      const row=await first(env,"SELECT id,request_id FROM password_reset_tokens WHERE token_hash=? AND used_at IS NULL AND expires_at>?",[await sha256(token),now]);
      if(!row)return fail("ลิงก์ยืนยันหมดอายุหรือถูกใช้ไปแล้ว",410);
      await run(env,"UPDATE password_reset_tokens SET opened_at=COALESCE(opened_at,?) WHERE id=? AND used_at IS NULL",[now,row.id]);
      if(row.request_id)await run(env,"UPDATE password_reset_requests SET opened_at=COALESCE(opened_at,?) WHERE id=?",[now,row.request_id]);
      return json({ok:true});
    }
    if (path === "/api/auth/password-reset/complete" && method === "POST") {
      const body=await bodyJson(request);
      const token=String(body.token||"");
      const password=String(body.password||"");
      const confirm=String(body.confirmPassword||"");
      if(password.length<12||password.length>128||!/[a-z]/.test(password)||!/[A-Z]/.test(password)||!/\d/.test(password)||!/[^A-Za-z0-9]/.test(password))return fail("รหัสผ่านต้องมีอย่างน้อย 12 ตัวอักษร และประกอบด้วยตัวพิมพ์เล็ก ตัวพิมพ์ใหญ่ ตัวเลข และอักขระพิเศษ");
      if(password!==confirm)return fail("รหัสผ่านไม่ตรงกัน");
      const now=new Date().toISOString();
      const tokenHash=await sha256(token);
      const preview=await first(env,"SELECT id,user_id,request_id FROM password_reset_tokens WHERE token_hash=? AND used_at IS NULL AND expires_at>?",[tokenHash,now]);
      if(!preview)return fail("ลิงก์ยืนยันหมดอายุหรือถูกใช้ไปแล้ว",410);
      const hashed=await passwordHash(password);
      const claimed=await first(env,"UPDATE password_reset_tokens SET used_at=?,opened_at=COALESCE(opened_at,?) WHERE id=? AND used_at IS NULL AND expires_at>? RETURNING user_id",[now,now,preview.id,now]);
      if(!claimed)return fail("ลิงก์ยืนยันหมดอายุหรือถูกใช้ไปแล้ว",410);
      try{
        await run(env,"UPDATE users SET password_hash=?,updated_at=? WHERE id=?",[hashed,now,claimed.user_id]);
        await run(env,"UPDATE sessions SET state='revoked' WHERE user_id=? AND account_type='user'",[claimed.user_id]);
        await run(env,"DELETE FROM trusted_devices WHERE user_id=?",[claimed.user_id]);
        await audit(env,"user",claimed.user_id,"user.password.reset","user",claimed.user_id,{},request);
        if(preview.request_id)await run(env,"UPDATE password_reset_requests SET completed_at=? WHERE id=?",[now,preview.request_id]);
      }catch(error){
        console.error("IDCHOICE_PASSWORD_RESET_SAVE_ERROR",String(error&&error.message||"unknown"));
        try{await run(env,"UPDATE password_reset_tokens SET used_at=NULL WHERE id=? AND used_at=?",[preview.id,now]);}catch(_){}
        return fail("ไม่สามารถบันทึกรหัสผ่านใหม่ได้ กรุณาลองอีกครั้ง",503);
      }
      return json({ok:true,message:"ตั้งรหัสผ่านใหม่สำเร็จ กรุณาเข้าสู่ระบบ"});
    }
    if (path === "/api/public/legal" && method === "GET") {
      const [privacyRow,termsRow]=await Promise.all([
        first(env,"SELECT value_json FROM system_settings WHERE key='legal_privacy_html'"),
        first(env,"SELECT value_json FROM system_settings WHERE key='legal_terms_html'")
      ]);
      const readSetting=function(row,fallback){if(!row)return fallback;try{return String(JSON.parse(row.value_json)||"");}catch(_){return fallback;}};
      return json({ok:true,privacy_html:readSetting(privacyRow,"<h2>นโยบายความเป็นส่วนตัว</h2><p>เนื้อหานโยบายความเป็นส่วนตัวจะแสดงที่นี่</p>"),terms_html:readSetting(termsRow,"<h2>เงื่อนไขการให้บริการ</h2><p>เนื้อหาเงื่อนไขการให้บริการจะแสดงที่นี่</p>")});
    }
    if (path === "/api/auth/register" && method === "POST") {
      const b = await bodyJson(request);
      const email = String(b.email || "").trim().toLowerCase();
      const username = String(b.username || "").trim().toLowerCase();
      const password = String(b.password || "");
      const firstName = String(b.firstName || "").trim();
      const lastName = String(b.lastName || "").trim();
      const prefix = String(b.prefix || "").trim();
      const customPrefix = String(b.customPrefix || "").trim();
      const phone = String(b.phone || "").trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("กรุณาตรวจสอบรูปแบบอีเมล");
      if (!/^[a-z0-9._]{5,20}$/.test(username)) return fail("ชื่อผู้ใช้ต้องมี 5–20 ตัวอักษร และใช้ได้เฉพาะ a-z, 0-9, จุด และขีดล่าง");
      if (!firstName || !lastName) return fail("กรุณากรอกชื่อและนามสกุล");
      if (["เด็กหญิง","เด็กชาย","นาย","นาง","นางสาว","อื่น ๆ"].indexOf(prefix)<0) return fail("กรุณาเลือกคำนำหน้า");
      if (prefix==="อื่น ๆ" && !customPrefix) return fail("กรุณากรอกคำนำหน้าพิเศษ");
      if (email.length > 254 || firstName.length > 100 || lastName.length > 100 || customPrefix.length > 40 || phone.length > 30) return fail("กรุณาตรวจสอบความยาวของข้อมูล");
      if (phone && !/^\+[1-9]\d{6,14}$/.test(phone)) return fail("กรุณาตรวจสอบเบอร์โทรศัพท์และรหัสประเทศ");
      if (password.length < 12 || !/[a-z]/.test(password) || !/[A-Z]/.test(password) || !/\d/.test(password) || !/[^A-Za-z0-9]/.test(password)) return fail("รหัสผ่านต้องมีอย่างน้อย 12 ตัวอักษร และประกอบด้วยตัวพิมพ์เล็ก ตัวพิมพ์ใหญ่ ตัวเลข และอักขระพิเศษ");
      if (password !== String(b.confirmPassword || "")) return fail("รหัสผ่านไม่ตรงกัน");
      if (b.acceptedTerms !== true) return fail("กรุณายอมรับข้อกำหนดการใช้งานและนโยบายความเป็นส่วนตัว");
      const verifiedEmail=await first(env,"SELECT id FROM email_verification_codes WHERE email=? AND consumed_at IS NOT NULL AND expires_at>? ORDER BY created_at DESC LIMIT 1",[email,new Date().toISOString()]);
      if(!verifiedEmail)return fail("กรุณายืนยันอีเมลก่อนสร้างบัญชี",403);
      const id = uid();
      const now = new Date().toISOString();
      try {
        const hashed = await passwordHash(password);
        const protectedPrefix = await encryptProfileColumn(env, id, "prefix", prefix);
        const protectedCustomPrefix = await encryptProfileColumn(env, id, "custom_prefix", prefix==="อื่น ๆ"?customPrefix:null);
        const protectedFirstName = await encryptProfileColumn(env, id, "first_name", firstName);
        const protectedLastName = await encryptProfileColumn(env, id, "last_name", lastName);
        const protectedPhone = await encryptProfileColumn(env, id, "phone_e164", phone||null);
        await env.DB.batch([
          env.DB.prepare("INSERT INTO users (id,email,username,password_hash,status,email_verified,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?)").bind(id,email,username,hashed,"active",1,now,now),
          env.DB.prepare("INSERT INTO user_profiles (user_id,prefix,custom_prefix,first_name,last_name,phone_e164,locale,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?)").bind(id,protectedPrefix,protectedCustomPrefix,protectedFirstName,protectedLastName,protectedPhone,"th",now,now),
          env.DB.prepare("DELETE FROM email_verification_codes WHERE email=?").bind(email)
        ]);
      } catch (error) {
        console.error("IDCHOICE_REGISTER_DB_ERROR", error && error.message ? error.message : "unknown");
        const detail = String(error && error.message || "").toLowerCase();
        if (detail.includes("unique") || detail.includes("constraint")) return fail("อีเมลหรือชื่อผู้ใช้นี้ถูกใช้แล้ว กรุณาตรวจสอบอีกครั้ง", 409);
        return fail("ไม่สามารถสร้างบัญชีได้ในขณะนี้ กรุณาลองใหม่อีกครั้ง", 503);
      }
      try { await audit(env, "user", id, "user.register", "user", id, {}, request); }
      catch (error) { console.error("IDCHOICE_REGISTER_AUDIT_ERROR", error && error.message ? error.message : "unknown"); }
      return json({ ok: true, message: "สร้างบัญชีแล้ว กรุณาเข้าสู่ระบบ" }, 201);
    }    if (path === "/api/auth/login" && method === "POST") {
      const b = await bodyJson(request);
      const key = "user:" + await sha256(ipAddress(request));
      if (await checkRate(env, key)) return fail("ไม่สามารถทำรายการได้", 429);
      const identifier = String(b.identifier || "").trim();
      const user = await first(env, "SELECT * FROM users WHERE email=? COLLATE NOCASE OR username=? COLLATE NOCASE", [identifier, identifier]);
      const valid = !!user && user.status === "active" && await verifyPassword(String(b.password || ""), user.password_hash);
      await recordAttempt(env, key, valid);
      if (!valid) return fail("ไม่สามารถเข้าสู่ระบบได้ กรุณาตรวจสอบข้อมูลและลองอีกครั้ง", 401);
      const remember = !!b.remember;
      const mfa = await first(env, "SELECT enabled FROM mfa_credentials WHERE user_id=?", [user.id]);
      const trusted = mfa && mfa.enabled ? await getTrusted(request, env, user.id) : false;
      const pending = !!(mfa && mfa.enabled && !trusted);
      const session = await makeSession(env, "user", user.id, pending ? "mfa_pending" : "active", remember, request);
      await run(env, "UPDATE users SET last_login_at=?,updated_at=? WHERE id=?", [new Date().toISOString(), new Date().toISOString(), user.id]);
      await audit(env, "user", user.id, pending ? "user.login.password_ok.mfa_pending" : "user.login.success", "user", user.id, {}, request);
      return json({ ok: true, mfaRequired: pending }, 200, { "Set-Cookie": cookie(SESSION_COOKIE, session.token, session.age) });
    }
    if (path === "/api/auth/mfa/challenge" && method === "POST") {
      const session = await loadSession(request, env);
      if (!session || session.account_type !== "user" || session.state !== "mfa_pending") return fail("ไม่สามารถทำรายการได้", 401);
      const b = await bodyJson(request);
      const cred = await first(env, "SELECT * FROM mfa_credentials WHERE user_id=? AND enabled=1", [session.user_id]);
      if (!cred) return fail("ไม่สามารถทำรายการได้", 401);
      const secret = await decryptSecret(env, cred.encrypted_secret);
      const submittedCode = String(b.code || "").trim();
      let mfaVerified = await verifyTotp(secret, submittedCode);
      if (!mfaVerified) {
        const recoveryCode = submittedCode.replace(/[\s-]/g, "").toUpperCase();
        if (!/^[A-Z2-7]{16}$/.test(recoveryCode)) return fail("รหัสยืนยันไม่ถูกต้อง", 401);
        const consumed = await first(env,
          "UPDATE mfa_recovery_codes SET used_at=? WHERE user_id=? AND code_hash=? AND used_at IS NULL RETURNING id",
          [new Date().toISOString(), session.user_id, await sha256(recoveryCode)]);
        if (!consumed) return fail("รหัสยืนยันไม่ถูกต้อง", 401);
        mfaVerified = true;
      }
      await run(env, "UPDATE sessions SET state='active',expires_at=? WHERE id=?", [
        new Date(Date.now() + (session.remember_me ? 30 * 86400 : 12 * 3600) * 1000).toISOString(), session.id]);
      const headers = {};
      if (session.remember_me) {
        const token = bytesToB64(crypto.getRandomValues(new Uint8Array(32)));
        const expires = new Date(Date.now() + 30 * 86400 * 1000).toISOString();
        await run(env, "INSERT INTO trusted_devices (id,user_id,token_hash,device_label,expires_at,created_at,last_used_at) VALUES (?,?,?,?,?,?,?)",
          [uid(), session.user_id, await sha256(token), "อุปกรณ์ที่จดจำ", expires, new Date().toISOString(), new Date().toISOString()]);
        headers["Set-Cookie"] = cookie(TRUST_COOKIE, token, 30 * 86400);
      }
      await audit(env, "user", session.user_id, "user.mfa.challenge.success", "user", session.user_id, {}, request);
      return json({ ok: true }, 200, headers);
    }
    if (path === "/api/auth/me" && method === "GET") {
      const session = await loadSession(request, env);
      if (!session || session.state !== "active") return fail("ยังไม่ได้เข้าสู่ระบบ", 401);
      if (session.account_type === "admin") return json({ ok: true, accountType: "admin" });
      const user = await first(env, "SELECT id,email,username,status,email_verified,created_at,last_login_at FROM users WHERE id=?", [session.user_id]);
      const profileRaw = await first(env, "SELECT prefix,first_name,last_name,phone_e164,locale FROM user_profiles WHERE user_id=?", [session.user_id]);
      const profile = await readProfileRecord(env, session.user_id, profileRaw);
      return json({ ok: true, accountType: "user", user: Object.assign({}, user || {}, profile || {}) });
    }
    if (path === "/api/auth/logout" && method === "POST") {
      const session = await loadSession(request, env);
      if (session) await run(env, "UPDATE sessions SET state='revoked' WHERE id=?", [session.id]);
      return json({ ok: true }, 200, { "Set-Cookie": clearCookie(SESSION_COOKIE) });
    }
    if (path === "/api/auth/forgot-password" && method === "POST") {
      const b = await bodyJson(request);
      const email = String(b.email || "").trim().toLowerCase();
      if (email) {
        const user = await first(env, "SELECT id FROM users WHERE email=? COLLATE NOCASE", [email]);
        if (user) {
          const token = bytesToB64(crypto.getRandomValues(new Uint8Array(32)));
          await run(env, "INSERT INTO password_reset_tokens (id,user_id,token_hash,expires_at,created_at) VALUES (?,?,?,?,?)",
            [uid(), user.id, await sha256(token), new Date(Date.now() + 15 * 60 * 1000).toISOString(), new Date().toISOString()]);
          await audit(env, "user", user.id, "password.reset.requested", "user", user.id, {}, request);
        }
      }
      return json({ ok: true, message: "หากอีเมลนี้ลงทะเบียนไว้ ระบบจะส่งลิงก์สำหรับตั้งรหัสผ่านใหม่ให้" });
    }
    if (path === "/api/user/passkeys/register/options" && method === "POST") {
      const session=await requireUser(request,env);
      if(!session) return fail("กรุณาเข้าสู่ระบบก่อนเพิ่มพาสคีย์",401);
      const user=await first(env,"SELECT id,username,email FROM users WHERE id=?",[session.user_id]);
      if(!user) return fail("ไม่พบบัญชีผู้ใช้",404);
      const challenge=await createWebauthnChallenge(env,session.user_id,"registration");
      const existing=await all(env,"SELECT credential_id FROM webauthn_credentials WHERE user_id=?",[session.user_id]);
      return json({ok:true,publicKey:{
        challenge,rp:{id:webauthnRpId(request,env),name:"IDCHOICE"},
        user:{id:bytesToB64(encoder.encode(user.id)),name:user.username,displayName:user.username},
        pubKeyCredParams:[{type:"public-key",alg:-7}],
        timeout:300000,attestation:"none",
        authenticatorSelection:{residentKey:"required",requireResidentKey:true,userVerification:"required"},
        excludeCredentials:existing.map(x=>({type:"public-key",id:x.credential_id}))
      }});
    }
    if (path === "/api/user/passkeys/register/verify" && method === "POST") {
      const session=await requireUser(request,env);
      if(!session) return fail("กรุณาเข้าสู่ระบบก่อนเพิ่มพาสคีย์",401);
      try {
        const b=await bodyJson(request), response=b.response||{};
        const challenge=String(b.challenge||"");
        const pending=await consumeWebauthnChallenge(env,challenge,"registration");
        if(!pending||pending.user_id!==session.user_id) return fail("คำขอเพิ่มพาสคีย์หมดอายุ กรุณาลองใหม่",400);
        const clientHash=await validateWebauthnClient(request,response.clientDataJSON,"webauthn.create",challenge);
        const attestation=cborDecode(b64ToBytes(response.attestationObject));
        if(!(attestation instanceof Map) || attestation.get("fmt")!=="none" || !(attestation.get("authData") instanceof Uint8Array)) return fail("รูปแบบ Passkey ไม่รองรับ กรุณาลองอุปกรณ์หรือเบราว์เซอร์อื่น",400);
        const authData=attestation.get("authData");
        const rpHash=new Uint8Array(await crypto.subtle.digest("SHA-256",encoder.encode(webauthnRpId(request,env))));
        if(authData.length<55 || !constantTimeEqual(bytesToB64(authData.slice(0,32)),bytesToB64(rpHash))) return fail("ไม่สามารถยืนยันเว็บไซต์ของ Passkey ได้",400);
        const flags=authData[32];
        if(!(flags&0x01) || !(flags&0x40) || !(flags&0x04)) return fail("อุปกรณ์ต้องยืนยันตัวตนผู้ใช้และรองรับ Passkey",400);
        const idLength=(authData[53]<<8)|authData[54];
        if(!idLength || 55+idLength>=authData.length) return fail("ข้อมูล Passkey ไม่ถูกต้อง",400);
        const credentialId=bytesToB64(authData.slice(55,55+idLength));
        if(credentialId!==String(b.rawId||b.id||"")) return fail("Credential ID ไม่ตรงกัน",400);
        const cose=cborDecode(authData.slice(55+idLength));
        if(!(cose instanceof Map) || cose.get(1)!==2 || cose.get(3)!==-7 || cose.get(-1)!==1 || !(cose.get(-2) instanceof Uint8Array) || !(cose.get(-3) instanceof Uint8Array)) return fail("อุปกรณ์ต้องรองรับกุญแจ ES256 (P-256)",400);
        const jwk={kty:"EC",crv:"P-256",x:bytesToB64(cose.get(-2)),y:bytesToB64(cose.get(-3)),ext:true};
        await crypto.subtle.importKey("jwk",jwk,{name:"ECDSA",namedCurve:"P-256"},false,["verify"]);
        const signCount=((authData[33]*0x1000000)+(authData[34]<<16)+(authData[35]<<8)+authData[36])>>>0;
        const transports=Array.isArray(response.transports)?response.transports.filter(x=>["usb","nfc","ble","internal","hybrid"].includes(x)):[];
        const deviceName=String(b.deviceName||"Passkey").trim().slice(0,80)||"Passkey";
        await run(env,"INSERT INTO webauthn_credentials (credential_id,user_id,public_key_jwk,sign_count,transports_json,device_name,created_at) VALUES (?,?,?,?,?,?,?)",
          [credentialId,session.user_id,JSON.stringify(jwk),signCount,JSON.stringify(transports),deviceName,new Date().toISOString()]);
        await audit(env,"user",session.user_id,"user.passkey.created","webauthn_credential",credentialId,{device_name:deviceName},request);
        return json({ok:true,message:"เพิ่มพาสคีย์สำเร็จ"});
      } catch(error) {
        console.error("IDCHOICE_PASSKEY_REGISTER_ERROR",String(error&&error.message||"unknown"));
        return fail("ไม่สามารถเพิ่มพาสคีย์ได้ กรุณาลองใหม่หรือใช้อุปกรณ์ที่รองรับ",400);
      }
    }
    if (path === "/api/auth/passkey/options" && method === "POST") {
      try {
        const challenge=await createWebauthnChallenge(env,null,"authentication");
        return json({ok:true,publicKey:{
          challenge,rpId:webauthnRpId(request,env),timeout:300000,
          userVerification:"required",allowCredentials:[]
        }});
      } catch(error) { return fail("ไม่สามารถเริ่มการเข้าสู่ระบบด้วย Passkey ได้",400); }
    }
    if (path === "/api/auth/passkey/verify" && method === "POST") {
      try {
        const b=await bodyJson(request), response=b.response||{};
        const challenge=String(b.challenge||"");
        const pending=await consumeWebauthnChallenge(env,challenge,"authentication");
        if(!pending) return fail("คำขอเข้าสู่ระบบหมดอายุ กรุณาลองใหม่",400);
        const credentialId=String(b.rawId||b.id||"");
        const credential=await first(env,"SELECT * FROM webauthn_credentials WHERE credential_id=?",[credentialId]);
        if(!credential) return fail("ไม่พบ Passkey นี้ใน IDCHOICE",401);
        const clientHash=await validateWebauthnClient(request,response.clientDataJSON,"webauthn.get",challenge);
        const authData=b64ToBytes(response.authenticatorData||"");
        const rpHash=new Uint8Array(await crypto.subtle.digest("SHA-256",encoder.encode(webauthnRpId(request,env))));
        if(authData.length<37 || !constantTimeEqual(bytesToB64(authData.slice(0,32)),bytesToB64(rpHash))) return fail("ไม่สามารถยืนยันเว็บไซต์ของ Passkey ได้",401);
        const flags=authData[32];
        if(!(flags&0x01) || !(flags&0x04)) return fail("อุปกรณ์ไม่ได้ยืนยันตัวตนผู้ใช้",401);
        if(response.userHandle) {
          const handle=new TextDecoder().decode(b64ToBytes(response.userHandle));
          if(handle!==credential.user_id) return fail("ข้อมูลบัญชี Passkey ไม่ตรงกัน",401);
        }
        const signature=b64ToBytes(response.signature||"");
        const signedData=concatBytes(authData,clientHash);
        const jwk=JSON.parse(credential.public_key_jwk);
        const key=await crypto.subtle.importKey("jwk",jwk,{name:"ECDSA",namedCurve:"P-256"},false,["verify"]);
        const valid=await crypto.subtle.verify({name:"ECDSA",hash:"SHA-256"},key,derEcdsaToRaw(signature),signedData);
        if(!valid) return fail("การยืนยัน Passkey ไม่สำเร็จ",401);
        const count=((authData[33]*0x1000000)+(authData[34]<<16)+(authData[35]<<8)+authData[36])>>>0;
        if(count!==0 && credential.sign_count!==0 && count<=credential.sign_count) return fail("ตรวจพบ Passkey ที่อาจถูกคัดลอก กรุณาติดต่อฝ่ายสนับสนุน",401);
        await run(env,"UPDATE webauthn_credentials SET sign_count=?,last_used_at=? WHERE credential_id=?",[Math.max(count,credential.sign_count||0),new Date().toISOString(),credentialId]);
        const user=await first(env,"SELECT id,status FROM users WHERE id=?",[credential.user_id]);
        if(!user||user.status!=="active") return fail("บัญชีนี้ไม่สามารถเข้าสู่ระบบได้",403);
        const mfa=await first(env,"SELECT enabled FROM mfa_credentials WHERE user_id=?",[user.id]);
        const remember=!!b.remember;
        const session=await makeSession(env,"user",user.id,mfa&&mfa.enabled?"mfa_pending":"active",remember,request);
        await audit(env,"user",user.id,mfa&&mfa.enabled?"user.passkey.login.mfa_pending":"user.passkey.login.success","user",user.id,{},request);
        return json({ok:true,mfaRequired:!!(mfa&&mfa.enabled)},200,{"Set-Cookie":cookie(SESSION_COOKIE,session.token,session.age)});
      } catch(error) {
        console.error("IDCHOICE_PASSKEY_LOGIN_ERROR",String(error&&error.message||"unknown"));
        return fail("ไม่สามารถเข้าสู่ระบบด้วย Passkey ได้ กรุณาลองอีกครั้ง",401);
      }
    }
    if (path === "/api/user/passkeys" && method === "GET") {
      const session=await requireUser(request,env);
      if(!session) return fail("กรุณาเข้าสู่ระบบ",401);
      const items=await all(env,"SELECT credential_id,device_name,transports_json,created_at,last_used_at FROM webauthn_credentials WHERE user_id=? ORDER BY created_at DESC",[session.user_id]);
      return json({ok:true,passkeys:items.map(x=>({id:x.credential_id,device_name:x.device_name,transports:(()=>{try{return JSON.parse(x.transports_json||"[]");}catch(_){return [];}})(),created_at:x.created_at,last_used_at:x.last_used_at}))});
    }
    if (path.startsWith("/api/user/passkeys/") && path.endsWith("/revoke") && method === "POST") {
      const session=await requireUser(request,env);
      if(!session) return fail("กรุณาเข้าสู่ระบบ",401);
      const id=decodeURIComponent(path.slice("/api/user/passkeys/".length,-"/revoke".length));
      const row=await first(env,"SELECT credential_id FROM webauthn_credentials WHERE credential_id=? AND user_id=?",[id,session.user_id]);
      if(!row) return fail("ไม่พบ Passkey",404);
      await run(env,"DELETE FROM webauthn_credentials WHERE credential_id=? AND user_id=?",[id,session.user_id]);
      await audit(env,"user",session.user_id,"user.passkey.revoked","webauthn_credential",id,{},request);
      return json({ok:true});
    }
    if (path === "/api/user/oidc/consents" && method === "GET") {
      const session=await requireUser(request,env);
      if(!session)return fail("กรุณาเข้าสู่ระบบ",401);
      const grants=await all(env,"SELECT c.id,c.scope_json,c.granted_at,c.last_used_at,c.revoked_at,p.name AS app_name,p.client_id FROM oidc_user_consents c JOIN partner_apps p ON p.id=c.client_app_id WHERE c.user_id=? ORDER BY c.granted_at DESC",[session.user_id]);
      return json({ok:true,consents:grants.map(function(x){let scopes=[];try{scopes=JSON.parse(x.scope_json||"[]");}catch(_){}return {id:x.id,app_name:x.app_name,client_id:x.client_id,scopes:scopes,granted_at:x.granted_at,last_used_at:x.last_used_at,revoked_at:x.revoked_at,active:!x.revoked_at};})});
    }
    if (path.startsWith("/api/user/oidc/consents/") && path.endsWith("/revoke") && method === "POST") {
      const session=await requireUser(request,env);
      if(!session)return fail("กรุณาเข้าสู่ระบบ",401);
      const id=decodeURIComponent(path.slice("/api/user/oidc/consents/".length,-"/revoke".length));
      const consent=await first(env,"SELECT id,client_app_id FROM oidc_user_consents WHERE id=? AND user_id=? AND revoked_at IS NULL",[id,session.user_id]);
      if(!consent)return fail("ไม่พบสิทธิ์การเชื่อมต่อที่ยังใช้งานอยู่",404);
      const now=new Date().toISOString();
      await run(env,"UPDATE oidc_user_consents SET revoked_at=? WHERE id=? AND user_id=?",[now,id,session.user_id]);
      await run(env,"UPDATE oidc_access_tokens SET revoked_at=? WHERE user_id=? AND client_app_id=? AND revoked_at IS NULL",[now,session.user_id,consent.client_app_id]);
      await audit(env,"user",session.user_id,"oidc.consent.revoked","partner_app",consent.client_app_id,{},request);
      return json({ok:true});
    }
    if (path === "/api/user/security" && method === "GET") {
      const session = await requireUser(request, env);
      if (!session) return fail("กรุณาเข้าสู่ระบบ", 401);
      const mfa = await first(env, "SELECT enabled,label,created_at,enabled_at FROM mfa_credentials WHERE user_id=?", [session.user_id]);
      const devices = await all(env, "SELECT id,device_label,created_at,last_used_at,expires_at FROM trusted_devices WHERE user_id=? AND expires_at>? ORDER BY created_at DESC", [session.user_id, new Date().toISOString()]);
      const passkeys=await all(env,"SELECT credential_id,device_name,created_at,last_used_at FROM webauthn_credentials WHERE user_id=? ORDER BY created_at DESC",[session.user_id]);
      const recoveryCodes = await first(env, "SELECT COUNT(*) AS n FROM mfa_recovery_codes WHERE user_id=? AND used_at IS NULL", [session.user_id]);
      return json({ ok: true, mfaEnabled: !!(mfa && mfa.enabled), mfa: mfa || null, recoveryCodesRemaining: Number(recoveryCodes && recoveryCodes.n || 0), devices: devices, passkeys:passkeys.map(x=>({id:x.credential_id,device_name:x.device_name,created_at:x.created_at,last_used_at:x.last_used_at})) });
    }

    if (path === "/api/user/security/devices/revoke-all" && method === "POST") {
      const session=await requireUser(request,env);
      if(!session) return fail("กรุณาเข้าสู่ระบบ",401);
      await run(env,"DELETE FROM trusted_devices WHERE user_id=?",[session.user_id]);
      await audit(env,"user",session.user_id,"user.trusted_devices.revoked_all","user",session.user_id,{},request);
      return json({ok:true},200,{ "Set-Cookie":clearCookie(TRUST_COOKIE) });
    }
    if (path.startsWith("/api/user/security/devices/") && path.endsWith("/revoke") && method === "POST") {
      const session=await requireUser(request,env);
      if(!session) return fail("กรุณาเข้าสู่ระบบ",401);
      const id=path.split("/")[5];
      const device=await first(env,"SELECT id FROM trusted_devices WHERE id=? AND user_id=?",[id,session.user_id]);
      if(!device) return fail("ไม่พบอุปกรณ์",404);
      await run(env,"DELETE FROM trusted_devices WHERE id=? AND user_id=?",[id,session.user_id]);
      await audit(env,"user",session.user_id,"user.trusted_device.revoked","trusted_device",id,{},request);
      return json({ok:true});
    }
    if (path === "/api/user/password/change" && method === "POST") {
      const session=await requireUser(request,env);
      if(!session) return fail("กรุณาเข้าสู่ระบบ",401);
      const body=await bodyJson(request);
      const user=await first(env,"SELECT password_hash FROM users WHERE id=?",[session.user_id]);
      const current=String(body.currentPassword||"");
      const next=String(body.newPassword||"");
      if(!user || !await verifyPassword(current,user.password_hash)) return fail("ไม่สามารถเปลี่ยนรหัสผ่านได้ กรุณาตรวจสอบข้อมูล");
      if(next.length<12 || !/[a-z]/.test(next) || !/[A-Z]/.test(next) || !/\d/.test(next) || !/[^A-Za-z0-9]/.test(next)) return fail("รหัสผ่านใหม่ต้องมีอย่างน้อย 12 ตัวอักษร และประกอบด้วยตัวพิมพ์เล็ก ตัวพิมพ์ใหญ่ ตัวเลข และอักขระพิเศษ");
      if(next!==String(body.confirmPassword||"")) return fail("รหัสผ่านใหม่ไม่ตรงกัน");
      const mfa=await first(env,"SELECT enabled,encrypted_secret FROM mfa_credentials WHERE user_id=?",[session.user_id]);
      if(mfa && mfa.enabled && !await verifyTotp(await decryptSecret(env,mfa.encrypted_secret),body.code)) return fail("กรุณายืนยันรหัสจากแอป Authenticator");
      const now=new Date().toISOString();
      await run(env,"UPDATE users SET password_hash=?,updated_at=? WHERE id=?",[await passwordHash(next),now,session.user_id]);
      await run(env,"UPDATE sessions SET state='revoked' WHERE user_id=? AND account_type='user' AND state='active' AND id<>?",[session.user_id,session.id]);
      await run(env,"DELETE FROM trusted_devices WHERE user_id=?",[session.user_id]);
      await audit(env,"user",session.user_id,"user.password.changed","user",session.user_id,{},request);
      return json({ok:true},200,{ "Set-Cookie":clearCookie(TRUST_COOKIE) });
    }
    if (path === "/api/user/account/delete" && method === "POST") {
      const session=await requireUser(request,env);
      if(!session) return fail("กรุณาเข้าสู่ระบบ",401);
      const body=await bodyJson(request);
      if(String(body.confirmation||"")!=="DELETE") return fail("กรุณายืนยันการลบบัญชี");
      const user=await first(env,"SELECT id,password_hash FROM users WHERE id=?",[session.user_id]);
      if(!user || !await verifyPassword(String(body.password||""),user.password_hash)) return fail("ไม่สามารถลบบัญชีได้ กรุณาตรวจสอบรหัสผ่าน");
      const mfa=await first(env,"SELECT enabled,encrypted_secret FROM mfa_credentials WHERE user_id=?",[session.user_id]);
      if(mfa && mfa.enabled && !await verifyTotp(await decryptSecret(env,mfa.encrypted_secret),body.code)) return fail("กรุณายืนยันรหัสจากแอป Authenticator");
      const profile=await first(env,"SELECT avatar_key FROM user_profiles WHERE user_id=?",[session.user_id]);
      const docRows=await all(env,"SELECT object_key FROM documents WHERE user_id=?",[session.user_id]);
      await audit(env,"user",session.user_id,"user.account.deletion.requested","user",session.user_id,{document_count:docRows.length},request);
      if(env.FILES){
        const keys=docRows.map(function(row){return row.object_key;}).filter(Boolean);
        if(profile && profile.avatar_key) keys.push(profile.avatar_key);
        let cursor;
        let truncated=true;
        while(truncated){
          const page=await env.FILES.list({prefix:"private/users/"+session.user_id+"/",cursor:cursor,limit:1000});
          for(const object of (page.objects||[])) keys.push(object.key);
          truncated=!!page.truncated;
          cursor=page.cursor;
        }
        const unique=Array.from(new Set(keys));
        for(let i=0;i<unique.length;i+=1000) await env.FILES.delete(unique.slice(i,i+1000));
      }
      await run(env,"DELETE FROM sessions WHERE user_id=? AND account_type='user'",[session.user_id]);
      await run(env,"DELETE FROM users WHERE id=?",[session.user_id]);
      const clearHeaders=new Headers();
      clearHeaders.append("Set-Cookie",clearCookie(SESSION_COOKIE));
      clearHeaders.append("Set-Cookie",clearCookie(TRUST_COOKIE));
      return json({ok:true,message:"ลบบัญชีและข้อมูลส่วนตัวแล้ว"},200,clearHeaders);
    }
    if (path === "/api/user/mfa/setup" && method === "POST") {
      const session = await requireUser(request, env);
      if (!session) return fail("กรุณาเข้าสู่ระบบ", 401);
      const user = await first(env, "SELECT email FROM users WHERE id=?", [session.user_id]);
      const secretBytes = crypto.getRandomValues(new Uint8Array(20));
      const secret = base32Encode(secretBytes);
      const encrypted = await encryptSecret(env, secret);
      const now = new Date().toISOString();
      await run(env, "INSERT INTO mfa_credentials (user_id,encrypted_secret,label,enabled,created_at,enabled_at) VALUES (?,?,?,?,?,NULL) ON CONFLICT(user_id) DO UPDATE SET encrypted_secret=excluded.encrypted_secret,label=excluded.label,enabled=0,created_at=excluded.created_at,enabled_at=NULL",
        [session.user_id, encrypted, "Authenticator", 0, now]);
      const issuer = encodeURIComponent(APP_NAME);
      const account = encodeURIComponent((user && user.email) || "user");
      const uri = "otpauth://totp/" + issuer + ":" + account + "?secret=" + secret + "&issuer=" + issuer + "&algorithm=SHA1&digits=6&period=30";
      return json({ ok: true, secret: secret, otpauthUri: uri });
    }
    if (path === "/api/user/mfa/enable" && method === "POST") {
      const session = await requireUser(request, env);
      if (!session) return fail("กรุณาเข้าสู่ระบบ", 401);
      const b = await bodyJson(request);
      const cred = await first(env, "SELECT * FROM mfa_credentials WHERE user_id=?", [session.user_id]);
      if (!cred) return fail("ไม่สามารถทำรายการได้", 400);
      const secret = await decryptSecret(env, cred.encrypted_secret);
      if (!await verifyTotp(secret, b.code)) return fail("รหัสยืนยันไม่ถูกต้อง", 400);
      await run(env, "UPDATE mfa_credentials SET enabled=1,enabled_at=? WHERE user_id=?", [new Date().toISOString(), session.user_id]);
      const recoveryCodes = await createMfaRecoveryCodes(env, session.user_id);
      await audit(env, "user", session.user_id, "user.mfa.enabled", "user", session.user_id, { method: "totp", recovery_code_count: recoveryCodes.length }, request);
      return json({ ok: true, recoveryCodes: recoveryCodes });
    }
    if (path === "/api/user/mfa/recovery-codes" && method === "POST") {
      const session = await requireUser(request, env);
      if (!session) return fail("กรุณาเข้าสู่ระบบ", 401);
      const body = await bodyJson(request);
      const cred = await first(env, "SELECT encrypted_secret FROM mfa_credentials WHERE user_id=? AND enabled=1", [session.user_id]);
      if (!cred) return fail("กรุณาเปิดใช้งาน MFA ก่อน", 400);
      if (!await verifyTotp(await decryptSecret(env, cred.encrypted_secret), body.code)) return fail("รหัสยืนยันไม่ถูกต้อง", 401);
      const recoveryCodes = await createMfaRecoveryCodes(env, session.user_id);
      await audit(env, "user", session.user_id, "user.mfa.recovery_codes.regenerated", "user", session.user_id, { recovery_code_count: recoveryCodes.length }, request);
      return json({ ok: true, recoveryCodes: recoveryCodes, message: "สร้างรหัสสำรองใหม่แล้ว รหัสเดิมทั้งหมดถูกยกเลิก" });
    }
    if (path === "/api/user/mfa/disable" && method === "POST") {
      const session = await requireUser(request, env);
      if (!session) return fail("กรุณาเข้าสู่ระบบ", 401);
      const b = await bodyJson(request);
      const cred = await first(env, "SELECT * FROM mfa_credentials WHERE user_id=? AND enabled=1", [session.user_id]);
      if (!cred) return fail("ไม่สามารถทำรายการได้", 400);
      if (!await verifyTotp(await decryptSecret(env, cred.encrypted_secret), b.code)) return fail("รหัสยืนยันไม่ถูกต้อง", 400);
      await run(env, "DELETE FROM mfa_recovery_codes WHERE user_id=?", [session.user_id]);
      await run(env, "DELETE FROM mfa_credentials WHERE user_id=?", [session.user_id]);
      await run(env, "DELETE FROM trusted_devices WHERE user_id=?", [session.user_id]);
      await audit(env, "user", session.user_id, "user.mfa.disabled", "user", session.user_id, {}, request);
      return json({ ok: true }, 200, { "Set-Cookie": clearCookie(TRUST_COOKIE) });
    }
    if (path === "/api/user/documents" && method === "GET") {
      const session = await requireUser(request, env);
      if (!session) return fail("กรุณาเข้าสู่ระบบ", 401);
      const documents = await all(env, "SELECT id,filename,content_type,size_bytes,created_at FROM documents WHERE user_id=? ORDER BY created_at DESC", [session.user_id]);
      return json({ ok: true, documents: documents });
    }
    if (path === "/api/user/documents" && method === "POST") {
      const session = await requireUser(request,env);
      if (!session) return fail("กรุณาเข้าสู่ระบบ",401);
      if (!env.FILES) return fail("ไม่สามารถทำรายการได้",503);
      const form=await request.formData();
      const file=form.get("file");
      const category=String(form.get("category_key")||"");
      const field=String(form.get("field_key")||"");
      const definition=category && field ? getFieldDefinition(category,field) : null;
      if(category && (!definition || ["image","file","number_file","url_file"].indexOf(definition.type)<0)) return fail("ไม่สามารถทำรายการได้",400);
      if(!file || typeof file.arrayBuffer!=="function" || file.size<1 || file.size>10*1024*1024) return fail("กรุณาเลือกไฟล์ที่มีขนาดไม่เกิน 10 MB");
      const allowed={"application/pdf":"pdf","image/jpeg":"jpg","image/png":"png"};
      if(!allowed[file.type] || (definition && definition.type==="image" && file.type==="application/pdf")) return fail("รองรับเฉพาะไฟล์ที่ระบบกำหนด");
      const bytes=new Uint8Array(await file.slice(0,8).arrayBuffer());
      const pdf=file.type==="application/pdf" && bytes[0]===37 && bytes[1]===80 && bytes[2]===68 && bytes[3]===70 && bytes[4]===45;
      const jpg=file.type==="image/jpeg" && bytes[0]===255 && bytes[1]===216 && bytes[2]===255;
      const png=file.type==="image/png" && bytes[0]===137 && bytes[1]===80 && bytes[2]===78 && bytes[3]===71 && bytes[4]===13 && bytes[5]===10 && bytes[6]===26 && bytes[7]===10;
      if(!pdf && !jpg && !png) return fail("ไฟล์ไม่ถูกต้อง");
      const id=uid();
      const filename=String(file.name||"document").replace(/[^A-Za-z0-9._-]/g,"_").slice(0,120)||"document";
      const key="private/users/"+session.user_id+"/documents/"+id+"."+allowed[file.type];
      await env.FILES.put(key,file.stream(),{httpMetadata:{contentType:file.type},customMetadata:{owner_id:session.user_id,document_id:id}});
      const now=new Date().toISOString();
      await run(env,"INSERT INTO documents (id,user_id,object_key,filename,content_type,size_bytes,created_at) VALUES (?,?,?,?,?,?,?)",[id,session.user_id,key,filename,file.type,file.size,now]);
      if(definition){
        const existing=await getUserFieldValue(env,session.user_id,category,field);
        const value=(existing && typeof existing==="object" && !Array.isArray(existing))?Object.assign({},existing):{value:existing};
        value.document={id:id,filename:filename,content_type:file.type,size_bytes:file.size};
        const encryptedValue = await encryptProfileValue(env, session.user_id, category, field, value);
        await run(env,"INSERT INTO user_data (id,user_id,category_key,field_key,value_json,risk_level,updated_at) VALUES (?,?,?,?,?,?,?) ON CONFLICT(user_id,category_key,field_key) DO UPDATE SET value_json=excluded.value_json,updated_at=excluded.updated_at",[uid(),session.user_id,category,field,encryptedValue,definition.risk_level||"L2",now]);
        await refreshPendingDataRequests(env,session.user_id);
      }
      await audit(env,"user",session.user_id,"user.document.uploaded","document",id,{content_type:file.type,size_bytes:file.size,category_key:category||null,field_key:field||null},request);
      return json({ok:true,document:{id:id,filename:filename,content_type:file.type,size_bytes:file.size,created_at:now}},201);
    }
    if (path.startsWith("/api/user/documents/") && method === "GET") {
      const session = await requireUser(request, env);
      if (!session) return fail("กรุณาเข้าสู่ระบบ", 401);
      const id = path.split("/").pop();
      const doc = await first(env, "SELECT * FROM documents WHERE id=? AND user_id=?", [id, session.user_id]);
      if (!doc || !env.FILES) return fail("ไม่พบเอกสาร", 404);
      const object = await env.FILES.get(doc.object_key);
      if (!object) return fail("ไม่พบเอกสาร", 404);
      await audit(env, "user", session.user_id, "user.document.downloaded", "document", id, {}, request);
      return new Response(object.body, { headers: { "Content-Type":doc.content_type, "Content-Disposition":'attachment; filename="' + doc.filename.replace(/["\\\\]/g, "_") + '"', "Cache-Control":"private, no-store", "X-Content-Type-Options":"nosniff" } });
    }
    if (path.startsWith("/api/admin/documents/") && method === "GET") {
      const adminSession = await requireAdmin(request, env);
      if (!adminSession) return fail("กรุณาเข้าสู่ระบบผู้ดูแล", 401);
      const id = path.split("/").pop();
      const doc = await first(env, "SELECT * FROM documents WHERE id=?", [id]);
      if (!doc || !env.FILES) return fail("ไม่พบเอกสาร", 404);
      const object = await env.FILES.get(doc.object_key);
      if (!object) return fail("ไม่พบเอกสาร", 404);
      await audit(env, "admin", "primary", "admin.document.downloaded", "document", id, { owner_id:doc.user_id }, request);
      return new Response(object.body, { headers: { "Content-Type":doc.content_type, "Content-Disposition":'attachment; filename="' + doc.filename.replace(/["\\\\]/g, "_") + '"', "Cache-Control":"private, no-store", "X-Content-Type-Options":"nosniff" } });
    }


    if (path === "/api/user/export" && method === "GET") {
      const session=await requireUser(request,env);
      if(!session) return fail("กรุณาเข้าสู่ระบบ",401);
      const user=await first(env,"SELECT id,email,username,status,email_verified,created_at,last_login_at FROM users WHERE id=?",[session.user_id]);
      const profileRaw=await first(env,"SELECT prefix,custom_prefix,first_name,last_name,phone_e164,avatar_key,created_at,updated_at FROM user_profiles WHERE user_id=?",[session.user_id]);
      const profile=await readProfileRecord(env,session.user_id,profileRaw);
      const data=await all(env,"SELECT category_key,field_key,value_json,risk_level,updated_at FROM user_data WHERE user_id=? ORDER BY category_key,field_key",[session.user_id]);
      const documents=await all(env,"SELECT id,filename,content_type,size_bytes,created_at FROM documents WHERE user_id=? ORDER BY created_at DESC",[session.user_id]);
      const consents=await all(env,"SELECT id,partner_app_id,purpose,status,granted_at,expires_at FROM user_consents WHERE user_id=? ORDER BY granted_at DESC",[session.user_id]);
      await audit(env,"user",session.user_id,"user.data.exported","user",session.user_id,{field_count:data.length,document_count:documents.length},request);
      const exportData = [];
      for (const row of data) {
        exportData.push(Object.assign({}, row, {
          value: await readUserDataValue(env, session.user_id, row.category_key, row.field_key, row)
        }));
      }
      return json({ok:true,exported_at:new Date().toISOString(),user:user,profile:profile,data:exportData,documents:documents,consents:consents},200,{"Content-Disposition":"attachment; filename=\"idchoice-personal-data.json\""});
    }
    if (path === "/api/user/fields" && method === "GET") {
      const session = await requireUser(request, env);
      if (!session) return fail("กรุณาเข้าสู่ระบบ", 401);
      const rows = await all(env, "SELECT category_key,field_key,value_json,updated_at FROM user_data WHERE user_id=?", [session.user_id]);
      const profileRaw = await first(env, "SELECT prefix,first_name,last_name,phone_e164 FROM user_profiles WHERE user_id=?", [session.user_id]);
      const profile = await readProfileRecord(env, session.user_id, profileRaw);
      const user = await first(env, "SELECT username,email,password_hash FROM users WHERE id=?", [session.user_id]);
      const mfa = await first(env, "SELECT enabled FROM mfa_credentials WHERE user_id=?", [session.user_id]);
      const devices = await all(env, "SELECT id FROM trusted_devices WHERE user_id=? AND expires_at>?", [session.user_id,new Date().toISOString()]);
      const values = {};
      for (const row of rows) values[row.category_key + "." + row.field_key] = await readUserDataValue(env, session.user_id, row.category_key, row.field_key, row);
      function prefill(key, value) { if (value != null && value !== "" && values[key] == null) values[key] = value; }
      prefill("personal.prefix", profile && profile.prefix);
      prefill("personal.first_name", profile && profile.first_name);
      prefill("personal.last_name", profile && profile.last_name);
      prefill("contact.phone", profile && profile.phone_e164);
      prefill("account.username", user && user.username);
      prefill("account.login_email", user && user.email);
      prefill("account.password", user && user.password_hash ? "ตั้งค่าแล้ว" : null);
      prefill("account.mfa_setting", mfa && mfa.enabled ? "เปิดใช้งาน" : "ยังไม่เปิดใช้งาน");
      prefill("account.device_management", devices.length ? devices.length + " อุปกรณ์" : "ยังไม่มีอุปกรณ์ที่จดจำ");
      prefill("account.download_data", "พร้อมใช้งาน");
      prefill("account.delete_account", "จัดการได้จากการตั้งค่าบัญชี");
      const age = ageFromBirthDate(values["personal.birth_date"]);
      if (age != null) values["personal.age"] = age;
      let complete = 0, total = 0;
      for (const category of FIELD_CATALOG) {
        for (const field of category.fields) {
          total++;
          if (valueIsFilled(values[category.key + "." + field.key])) complete++;
        }
      }
      const notifications = await first(env, "SELECT COUNT(*) AS n FROM notifications WHERE user_id=? AND read_at IS NULL", [session.user_id]);
      return json({ok:true,categories:FIELD_CATALOG,values:values,progress:{completed:complete,total:total,percent:Math.round(complete/total*100)},unread_notifications:Number(notifications && notifications.n || 0)});
    }
    if (path === "/api/user/notifications" && method === "GET") {
      const session = await requireUser(request, env);
      if (!session) return fail("กรุณาเข้าสู่ระบบ", 401);
      const rows = await all(env, "SELECT id,type,title,body,payload_json,read_at,created_at FROM notifications WHERE user_id=? ORDER BY created_at DESC LIMIT 100", [session.user_id]);
      return json({ok:true,notifications:rows.map(function(row){let payload={};try{payload=JSON.parse(row.payload_json||"{}");}catch(_){}return Object.assign({},row,{payload:payload});})});
    }
    if (path.startsWith("/api/user/notifications/") && path.endsWith("/read") && method === "POST") {
      const session = await requireUser(request, env);
      if (!session) return fail("กรุณาเข้าสู่ระบบ", 401);
      const id = path.split("/")[4];
      await run(env, "UPDATE notifications SET read_at=? WHERE id=? AND user_id=?", [new Date().toISOString(),id,session.user_id]);
      return json({ok:true});
    }
    if (path === "/api/user/data" && method === "GET") {
      const session = await requireUser(request, env);
      if (!session) return fail("กรุณาเข้าสู่ระบบ", 401);
      const rows = await all(env, "SELECT category_key,field_key,value_json,risk_level,updated_at FROM user_data WHERE user_id=? ORDER BY category_key,field_key", [session.user_id]);
      const items = [];
      for (const row of rows) {
        items.push({
          category_key: row.category_key,
          field_key: row.field_key,
          value: await readUserDataValue(env, session.user_id, row.category_key, row.field_key, row),
          risk_level: row.risk_level,
          updated_at: row.updated_at
        });
      }
      return json({ ok: true, items: items });
    }
    if (path === "/api/user/data" && method === "PUT") {
      const session = await requireUser(request, env);
      if (!session) return fail("กรุณาเข้าสู่ระบบ", 401);
      const b = await bodyJson(request);
      const category = String(b.category_key || "");
      const field = String(b.field_key || "").trim().toLowerCase();
      const definition = getFieldDefinition(category, field);
      if (!definition || ["auto","readonly","password","auth","device","action","image","file"].indexOf(definition.type) >= 0) return fail("ไม่สามารถทำรายการได้", 400);
      const value = b.value == null ? "" : b.value;
      const encoded = JSON.stringify(value);
      if (encoded.length > 20000) return fail("ไม่สามารถทำรายการได้", 413);
      if (definition.type === "email" && value && !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(String(value))) return fail("กรุณาตรวจสอบข้อมูลที่กรอก");
      if ((definition.type === "url" || definition.type === "url_file") && value) {
        try { const link = new URL(String(value)); if (link.protocol !== "https:" && link.protocol !== "http:") return fail("กรุณาตรวจสอบข้อมูลที่กรอก"); }
        catch (_) { return fail("กรุณาตรวจสอบข้อมูลที่กรอก"); }
      }
      if (["number","year","rating"].indexOf(definition.type) >= 0 && value !== "" && (!Number.isFinite(Number(value)) || Number(value) < 0)) return fail("กรุณาตรวจสอบข้อมูลที่กรอก");
      const now = new Date().toISOString();
      const risk = definition.risk_level || "L2";
      const encryptedValue = await encryptProfileValue(env, session.user_id, category, field, value);
      await run(env, "INSERT INTO user_data (id,user_id,category_key,field_key,value_json,risk_level,updated_at) VALUES (?,?,?,?,?,?,?) ON CONFLICT(user_id,category_key,field_key) DO UPDATE SET value_json=excluded.value_json,risk_level=excluded.risk_level,updated_at=excluded.updated_at",
        [uid(),session.user_id,category,field,encryptedValue,risk,now]);
      if (category === "personal" && ["prefix","first_name","last_name"].indexOf(field)>=0) {
        const existing = await first(env,"SELECT user_id FROM user_profiles WHERE user_id=?",[session.user_id]);
        const col = field;
        const protectedValue = await encryptProfileColumn(env, session.user_id, col, value);
        if (existing) await run(env,"UPDATE user_profiles SET " + col + "=?,updated_at=? WHERE user_id=?",[protectedValue,now,session.user_id]);
        else await run(env,"INSERT INTO user_profiles (user_id,"+col+",created_at,updated_at) VALUES (?,?,?,?)",[session.user_id,protectedValue,now,now]);
      }
      if (category === "contact" && field === "phone") {
        const existing = await first(env,"SELECT user_id FROM user_profiles WHERE user_id=?",[session.user_id]);
        const protectedPhone = await encryptProfileColumn(env, session.user_id, "phone_e164", value);
        if (existing) await run(env,"UPDATE user_profiles SET phone_e164=?,updated_at=? WHERE user_id=?",[protectedPhone,now,session.user_id]);
        else await run(env,"INSERT INTO user_profiles (user_id,phone_e164,created_at,updated_at) VALUES (?,?,?,?)",[session.user_id,protectedPhone,now,now]);
      }
      await audit(env,"user",session.user_id,"user.data.updated","user_data",category+"."+field,{risk_level:risk},request);
      await refreshPendingDataRequests(env,session.user_id);
      return json({ok:true});
    }

    if (path.startsWith("/api/user/data-requests/") && method === "GET") {
      const session = await requireUser(request,env);
      if (!session) return fail("กรุณาเข้าสู่ระบบ",401);
      const id = path.split("/").pop();
      const item = await first(env,"SELECT r.id,r.partner_app_id,r.purpose,r.requested_fields_json,r.missing_fields_json,r.status,r.created_at,r.expires_at,p.name AS partner_name,a.applicant_type,a.legal_name,a.business_name FROM partner_data_requests r JOIN partner_apps p ON p.id=r.partner_app_id JOIN partner_applications a ON a.id=p.application_id WHERE r.id=? AND r.user_id=?",[id,session.user_id]);
      if (!item) return fail("ไม่พบคำขอ",404);
      let requested=[],missing=[];
      try{requested=JSON.parse(item.requested_fields_json||"[]");}catch(_){}
      try{missing=JSON.parse(item.missing_fields_json||"[]");}catch(_){}
      const fields=requested.map(function(field){return Object.assign({},field,{label:getFieldLabel(field.category_key,field.field_key)});});
      const partnerName=item.business_name||item.partner_name||item.legal_name||"พาร์ทเนอร์";
      return json({ok:true,request:{id:item.id,purpose:item.purpose,status:item.status,created_at:item.created_at,expires_at:item.expires_at,partner_name:partnerName,fields:fields,missing_fields:missing}});
    }
    if (path.startsWith("/api/user/data-requests/") && path.endsWith("/decision") && method === "POST") {
      const session = await requireUser(request,env);
      if (!session) return fail("กรุณาเข้าสู่ระบบ",401);
      const id=path.split("/")[4];
      const body=await bodyJson(request);
      if (body.action!=="approve" && body.action!=="reject") return fail("ไม่สามารถทำรายการได้",400);
      const item=await first(env,"SELECT * FROM partner_data_requests WHERE id=? AND user_id=? AND expires_at>?",[id,session.user_id,new Date().toISOString()]);
      if(!item || item.status!=="awaiting_consent") return fail("คำขอนี้ไม่พร้อมให้ยืนยัน",409);
      let requested=[];
      try{requested=JSON.parse(item.requested_fields_json||"[]");}catch(_){}
      if(body.action==="reject"){
        await run(env,"UPDATE partner_data_requests SET status='rejected',updated_at=? WHERE id=?",[new Date().toISOString(),id]);
        const app=await first(env,"SELECT owner_user_id,name FROM partner_apps WHERE id=?",[item.partner_app_id]);
        if(app) await run(env,"INSERT INTO notifications (id,user_id,type,title,body,payload_json,created_at) VALUES (?,?,?,?,?,?,?)",[uid(),app.owner_user_id,"partner_data_rejected","ผู้ใช้ไม่อนุญาตให้เข้าถึงข้อมูล","ผู้ใช้ปฏิเสธคำขอเข้าถึงข้อมูล",JSON.stringify({request_id:id}),new Date().toISOString()]);
        await audit(env,"user",session.user_id,"user.partner_data_request.rejected","partner_data_request",id,{},request);
        return json({ok:true,status:"rejected"});
      }
      const missing=[];
      for(const field of requested){
        const value=await getUserFieldValue(env,session.user_id,field.category_key,field.field_key);
        if(!valueIsFilled(value)) missing.push(Object.assign({},field,{label:getFieldLabel(field.category_key,field.field_key)}));
      }
      if(missing.length){
        const now=new Date().toISOString();
        await run(env,"UPDATE partner_data_requests SET status='waiting_for_profile',missing_fields_json=?,updated_at=? WHERE id=?",[JSON.stringify(missing),now,id]);
        await run(env,"INSERT INTO notifications (id,user_id,type,title,body,payload_json,created_at) VALUES (?,?,?,?,?,?,?)",[uid(),session.user_id,"partner_missing_fields","ยังมีข้อมูลที่ต้องกรอก","กรุณากรอกข้อมูลที่ยังขาดใน IDCHOICE แล้วกลับมายืนยันอีกครั้ง",JSON.stringify({request_id:id,missing_fields:missing}),now]);
        return json({ok:true,status:"waiting_for_profile"});
      }
      const groups={};
      for(const field of requested){
        const scopeName=getScopeForField(field.category_key,field.field_key);
        if(!scopeName) return fail("ไม่สามารถดำเนินการขอข้อมูลได้",403);
        const approved=await first(env,"SELECT s.id,s.scope FROM scope_catalog s JOIN partner_scope_requests r ON r.scope_id=s.id WHERE r.partner_app_id=? AND s.scope=? AND s.active=1 AND r.status='approved'",[item.partner_app_id,scopeName]);
        if(!approved) return fail("ไม่สามารถดำเนินการขอข้อมูลได้",403);
        if(!groups[approved.id]) groups[approved.id]={scope_id:approved.id,scope:approved.scope,field_keys:[]};
        groups[approved.id].field_keys.push(field.field_key);
      }
      const now=new Date().toISOString();
      const consentId=uid();
      await run(env,"INSERT INTO user_consents (id,user_id,partner_app_id,purpose,status,granted_at,expires_at) VALUES (?,?,?,?,?,?,?)",[consentId,session.user_id,item.partner_app_id,item.purpose,"active",now,item.expires_at]);
      for(const group of Object.keys(groups)){
        await run(env,"INSERT INTO user_consent_items (consent_id,scope_id,field_keys_json) VALUES (?,?,?)",[consentId,group,JSON.stringify(Array.from(new Set(groups[group].field_keys)))]);
      }
      await run(env,"UPDATE partner_data_requests SET status='granted',consent_id=?,updated_at=? WHERE id=?",[consentId,now,id]);
      const app=await first(env,"SELECT owner_user_id,name FROM partner_apps WHERE id=?",[item.partner_app_id]);
      if(app) await run(env,"INSERT INTO notifications (id,user_id,type,title,body,payload_json,created_at) VALUES (?,?,?,?,?,?,?)",[uid(),app.owner_user_id,"partner_data_granted","ผู้ใช้อนุญาตให้เข้าถึงข้อมูลแล้ว","ผู้ใช้ยืนยันการอนุญาตเข้าถึงข้อมูลตามรายการที่ร้องขอแล้ว",JSON.stringify({request_id:id}),now]);
      await audit(env,"user",session.user_id,"user.partner_data_request.approved","partner_data_request",id,{field_count:requested.length,consent_id:consentId},request);
      return json({ok:true,status:"granted"});
    }

    if (path.startsWith("/api/user/data-requests/") && path.endsWith("/revoke") && method === "POST") {
      const session=await requireUser(request,env);
      if(!session) return fail("กรุณาเข้าสู่ระบบ",401);
      const id=path.split("/")[4];
      const item=await first(env,"SELECT id,consent_id,partner_app_id FROM partner_data_requests WHERE id=? AND user_id=? AND status='granted'",[id,session.user_id]);
      if(!item || !item.consent_id) return fail("ไม่พบสิทธิ์ที่ยังใช้งานได้",404);
      const now=new Date().toISOString();
      await run(env,"UPDATE user_consents SET status='revoked',revoked_at=? WHERE id=? AND user_id=?",[now,item.consent_id,session.user_id]);
      await run(env,"UPDATE partner_data_requests SET status='revoked',updated_at=? WHERE id=?",[now,id]);
      const app=await first(env,"SELECT owner_user_id FROM partner_apps WHERE id=?",[item.partner_app_id]);
      if(app) await run(env,"INSERT INTO notifications (id,user_id,type,title,body,payload_json,created_at) VALUES (?,?,?,?,?,?,?)",[uid(),app.owner_user_id,"partner_data_revoked","ผู้ใช้เพิกถอนสิทธิ์การเข้าถึงข้อมูล","ผู้ใช้เพิกถอนสิทธิ์การเข้าถึงข้อมูลแล้ว",JSON.stringify({request_id:id}),now]);
      await audit(env,"user",session.user_id,"user.partner_data_consent.revoked","partner_data_request",id,{consent_id:item.consent_id},request);
      return json({ok:true,status:"revoked"});
    }
    if (path === "/oauth/authorize" && method === "GET") {
      const params=url.searchParams,clientId=String(params.get("client_id")||""),redirectUri=String(params.get("redirect_uri")||"");
      const state=String(params.get("state")||""),nonce=String(params.get("nonce")||""),challenge=String(params.get("code_challenge")||"");
      const challengeMethod=String(params.get("code_challenge_method")||""),responseType=String(params.get("response_type")||"");
      const scopes=String(params.get("scope")||"").split(/\s+/).filter(Boolean);
      if(responseType!=="code"||!clientId||!state||!nonce||challengeMethod!=="S256"||!/^[A-Za-z0-9_-]{43,128}$/.test(challenge)||!/^[A-Za-z0-9._~-]{16,512}$/.test(state)||nonce.length<16||nonce.length>512||!scopes.includes("openid")||scopes.some(x=>!["openid","profile","email"].includes(x))) return fail("คำขอเข้าสู่ระบบไม่ถูกต้อง ต้องใช้ Authorization Code + PKCE (S256)",400);
      const app=await oidcClientById(env,clientId);
      if(!oidcClientActive(app))return fail("แอปพลิเคชันยังไม่ได้รับอนุมัติหรือถูกระงับ",403);
      let registeredUris=[];try{registeredUris=JSON.parse(app.redirect_uris_json||"[]");}catch(_){}
      if(!registeredUris.includes(redirectUri)||!oidcNormalizeRedirect(redirectUri))return fail("Redirect URI ไม่ตรงกับที่ลงทะเบียนไว้",400);
      const session=await requireUser(request,env);
      if(!session){const next=path+url.search;return Response.redirect(new URL("/login?next="+encodeURIComponent(next),url.origin).toString(),302);}
      const csrf=bytesToB64(crypto.getRandomValues(new Uint8Array(32))),id=uid(),now=new Date().toISOString(),expires=new Date(Date.now()+600000).toISOString();
      await run(env,"DELETE FROM oidc_auth_requests WHERE expires_at<=?",[now]);
      await run(env,"INSERT INTO oidc_auth_requests (id,client_app_id,user_id,redirect_uri,scope_json,state_value,nonce_value,code_challenge,csrf_hash,expires_at,created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)",
        [id,app.id,session.user_id,redirectUri,JSON.stringify(Array.from(new Set(scopes))),state,nonce,challenge,await sha256(csrf),expires,now]);
      const labels={openid:"ยืนยันตัวตนด้วย IDCHOICE",profile:"ชื่อและข้อมูลโปรไฟล์พื้นฐาน",email:"อีเมลและสถานะการยืนยันอีเมล"};
      const nonceValue=bytesToB64(crypto.getRandomValues(new Uint8Array(18)));
      const html='<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>อนุญาตการเข้าสู่ระบบ · IDCHOICE</title><style>:root{font-family:"Manrope","IBM Plex Sans Thai",system-ui,sans-serif;color:#17264c;background:#f5f7fc;--brand:#3267e9;--brand-dark:#2451c9;--navy:#17264c;--lime:#dce7ff;--line:#e4e9f2} *{box-sizing:border-box} body{margin:0;min-height:100vh;background:#f5f7fc;color:#17264c;font-family:"Manrope","IBM Plex Sans Thai",system-ui,sans-serif} a{color:inherit} .card{background:#fff;border:1px solid #e4e9f2;border-radius:15px;box-shadow:0 16px 46px rgba(25,42,90,.08)} .btn{border:1px solid #3267e9;background:#3267e9;color:#fff;border-radius:9px;padding:12px 17px;font-weight:800;cursor:pointer} .btn:hover{background:#2451c9;border-color:#2451c9} .muted{color:#77839a;line-height:1.8} .error{color:#c63f59} body{display:grid;place-items:center;padding:22px} .card{position:relative;width:min(92vw,520px);padding:33px;overflow:hidden} .card:before{content:"";position:absolute;inset:0 0 auto;height:5px;background:#3267e9} .brand{font-size:26px;font-weight:850;letter-spacing:-1.2px;color:#17264c} .scope{padding:14px 15px;border:1px solid #e4e9f2;border-radius:9px;margin:9px 0;background:#f8faff;color:#3d4c69;font-size:12px} .actions{display:flex;gap:10px;margin-top:23px} .allow{background:#3267e9;color:#fff;flex:1} .deny{background:#fff;color:#465575;border-color:#dce3ef} @media(max-width:480px){.card{padding:26px 20px}.actions{flex-direction:column}.actions button{width:100%}}</style></head><body><main class="card"><div class="brand">IDCHOICE</div><p class="muted">เว็บไซต์นี้ต้องการใช้ IDCHOICE เพื่อเข้าสู่ระบบ</p><h2>'+oidcHtml(app.name)+'</h2><p class="muted">หลังอนุญาต ระบบจะส่งข้อมูลต่อไปนี้ให้เว็บไซต์นี้:</p>'+scopes.map(x=>'<div class="scope"> '+oidcHtml(labels[x]||x)+'</div>').join("")+'<p class="muted">IDCHOICE จะไม่ส่งข้อมูลอื่นนอกเหนือจากที่ระบุ และคุณสามารถจัดการสิทธิ์ได้ภายหลัง</p><div class="actions"><button class="btn deny" id="deny">ไม่อนุญาต</button><button class="btn allow" id="allow">อนุญาตและดำเนินการต่อ</button></div><div class="error" id="error" role="alert"></div></main><script nonce="'+nonceValue+'">const requestId='+JSON.stringify(id)+',csrf='+JSON.stringify(csrf)+';async function decide(approved){const b=document.getElementById(approved?"allow":"deny");b.disabled=true;try{const r=await fetch("/oauth/authorize/decision",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({request_id:requestId,csrf:csrf,approved:approved})});const d=await r.json();if(!r.ok||!d.ok)throw new Error(d.message||"ไม่สามารถทำรายการได้");location.href=d.redirect_to;}catch(e){document.getElementById("error").textContent=e.message;b.disabled=false;}}document.getElementById("allow").onclick=()=>decide(true);document.getElementById("deny").onclick=()=>decide(false);</script></body></html>';
      return new Response(html,{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store","Content-Security-Policy":"default-src 'none'; script-src 'nonce-"+nonceValue+"'; style-src 'unsafe-inline'; connect-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'","X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer"}});
    }
    if (path === "/oauth/authorize/decision" && method === "POST") {
      const origin=request.headers.get("Origin");if(origin&&origin!==url.origin)return fail("ไม่สามารถทำรายการได้",403);
      const session=await requireUser(request,env);if(!session)return fail("กรุณาเข้าสู่ระบบใหม่",401);
      const body=await bodyJson(request);
      const req=await first(env,"SELECT * FROM oidc_auth_requests WHERE id=? AND user_id=? AND used_at IS NULL AND expires_at>?",[String(body.request_id||""),session.user_id,new Date().toISOString()]);
      if(!req||!body.csrf||!constantTimeEqual(await sha256(String(body.csrf)),req.csrf_hash))return fail("คำขออนุญาตหมดอายุหรือไม่ถูกต้อง",400);
      const app=await first(env,"SELECT p.id,p.client_id,p.status,a.status AS application_status,p.client_secret_hash FROM partner_apps p JOIN partner_applications a ON a.id=p.application_id WHERE p.id=?",[req.client_app_id]);
      if(!oidcClientActive(app))return fail("แอปพลิเคชันถูกระงับหรือไม่ได้รับอนุมัติแล้ว",403);
      const now=new Date().toISOString();
      const claimed=await first(env,"UPDATE oidc_auth_requests SET used_at=? WHERE id=? AND used_at IS NULL AND expires_at>? RETURNING id",[now,req.id,now]);
      if(!claimed)return fail("คำขอนี้ถูกใช้ไปแล้ว",409);
      const destination=new URL(req.redirect_uri);destination.searchParams.set("state",req.state_value);destination.searchParams.set("iss",oidcIssuer(env));
      if(body.approved!==true){
        destination.searchParams.set("error","access_denied");
        await audit(env,"user",session.user_id,"oidc.authorization.denied","partner_app",req.client_app_id,{},request);
        return json({ok:true,redirect_to:destination.toString()});
      }
      const scopes=JSON.parse(req.scope_json);
      await run(env,"INSERT INTO oidc_user_consents (id,user_id,client_app_id,scope_json,granted_at,last_used_at,revoked_at) VALUES (?,?,?,?,?,NULL,NULL) ON CONFLICT(user_id,client_app_id) DO UPDATE SET scope_json=excluded.scope_json,granted_at=excluded.granted_at,last_used_at=NULL,revoked_at=NULL",
        [uid(),session.user_id,req.client_app_id,JSON.stringify(scopes),now]);
      const code=await oidcIssueCode(env,req);destination.searchParams.set("code",code);
      await audit(env,"user",session.user_id,"oidc.authorization.granted","partner_app",req.client_app_id,{scopes:scopes},request);
      return json({ok:true,redirect_to:destination.toString()});
    }
    if (path === "/oauth/token" && method === "POST") {
      const body=await oidcReadRequestBody(request);
      if(String(body.grant_type||"")!=="authorization_code")return json({error:"unsupported_grant_type"},400);
      const app=await oidcAuthenticateClient(request,body,env);
      if(!app)return json({error:"invalid_client",error_description:"Client authentication failed"},401,{"WWW-Authenticate":'Basic realm="IDCHOICE OAuth"'});
      const code=String(body.code||""),redirectUri=String(body.redirect_uri||""),verifier=String(body.code_verifier||"");
      if(!code||!redirectUri||!/^[-._~A-Za-z0-9]{43,128}$/.test(verifier))return json({error:"invalid_grant",error_description:"Authorization code or PKCE verifier is invalid"},400);
      const authCode=await first(env,"SELECT * FROM oidc_authorization_codes WHERE code_hash=? AND client_app_id=? AND redirect_uri=? AND used_at IS NULL AND expires_at>?",[await sha256(code),app.id,redirectUri,new Date().toISOString()]);
      if(!authCode)return json({error:"invalid_grant",error_description:"Authorization code is invalid, expired, or already used"},400);
      const digest=await crypto.subtle.digest("SHA-256",encoder.encode(verifier)),calculated=bytesToB64(new Uint8Array(digest));
      if(!constantTimeEqual(calculated,authCode.code_challenge))return json({error:"invalid_grant",error_description:"PKCE verification failed"},400);
      const activeConsent=await first(env,"SELECT id FROM oidc_user_consents WHERE user_id=? AND client_app_id=? AND revoked_at IS NULL",[authCode.user_id,app.id]);
      if(!activeConsent)return json({error:"invalid_grant",error_description:"User grant was revoked"},400);
      const now=new Date(),nowIso=now.toISOString();
      const consumed=await first(env,"UPDATE oidc_authorization_codes SET used_at=? WHERE id=? AND used_at IS NULL AND expires_at>? RETURNING id,user_id",[nowIso,authCode.id,nowIso]);
      if(!consumed)return json({error:"invalid_grant",error_description:"Authorization code has already been used"},400);
      const scopes=JSON.parse(authCode.scope_json),user=await first(env,"SELECT id,email,username,email_verified,status FROM users WHERE id=?",[authCode.user_id]);
      if(!user||user.status!=="active")return json({error:"invalid_grant",error_description:"User is unavailable"},400);
      const profileRaw=await first(env,"SELECT first_name,last_name,locale FROM user_profiles WHERE user_id=?",[user.id]);
  const profile=await readProfileRecord(env,user.id,profileRaw);
      const nowSeconds=Math.floor(now.getTime()/1000),accessToken=bytesToB64(crypto.getRandomValues(new Uint8Array(32))),accessExpires=new Date(now.getTime()+3600000).toISOString();
      await run(env,"INSERT INTO oidc_access_tokens (id,token_hash,client_app_id,user_id,scope_json,expires_at,created_at) VALUES (?,?,?,?,?,?,?)",[uid(),await sha256(accessToken),app.id,user.id,JSON.stringify(scopes),accessExpires,nowIso]);
      const claims={iss:oidcIssuer(env),sub:user.id,aud:app.client_id,iat:nowSeconds,exp:nowSeconds+3600,nonce:authCode.nonce_value};
      if(scopes.includes("email")){claims.email=user.email;claims.email_verified=Number(user.email_verified)===1;}
      if(scopes.includes("profile")){
        const given=profile&&profile.first_name||"",family=profile&&profile.last_name||"";
        claims.preferred_username=user.username;if(given||family)claims.name=[given,family].filter(Boolean).join(" ");
        if(given)claims.given_name=given;if(family)claims.family_name=family;if(profile&&profile.locale)claims.locale=profile.locale;
      }
      let idToken;
      try{idToken=await oidcSignJwt(env,claims);}catch(error){
        console.error("IDCHOICE_OIDC_SIGNING_ERROR",String(error&&error.message||"unknown"));
        await run(env,"DELETE FROM oidc_access_tokens WHERE token_hash=?",[await sha256(accessToken)]);
        return json({error:"server_error",error_description:"ID Token signing is not configured"},503);
      }
      await run(env,"UPDATE oidc_user_consents SET last_used_at=? WHERE user_id=? AND client_app_id=? AND revoked_at IS NULL",[nowIso,user.id,app.id]);
      await audit(env,"partner",app.id,"oidc.token.issued","user",user.id,{scope:scopes},request);
      return json({access_token:accessToken,token_type:"Bearer",expires_in:3600,scope:scopes.join(" "),id_token:idToken},200,{"Pragma":"no-cache"});
    }
    if (path === "/oauth/userinfo" && method === "GET") {
      const header=request.headers.get("Authorization")||"";
      if(!header.startsWith("Bearer "))return json({error:"invalid_token"},401,{"WWW-Authenticate":'Bearer error="invalid_token"'});
      const token=header.slice(7).trim(),record=await first(env,"SELECT * FROM oidc_access_tokens WHERE token_hash=? AND revoked_at IS NULL AND expires_at>?",[await sha256(token),new Date().toISOString()]);
      if(!record)return json({error:"invalid_token"},401,{"WWW-Authenticate":'Bearer error="invalid_token"'});
      const app=await first(env,"SELECT p.status,a.status AS application_status FROM partner_apps p JOIN partner_applications a ON a.id=p.application_id WHERE p.id=?",[record.client_app_id]);
      if(!app||app.status!=="approved"||!["approved","api_enabled"].includes(app.application_status))return json({error:"invalid_token"},401);
      const grant=await first(env,"SELECT id FROM oidc_user_consents WHERE user_id=? AND client_app_id=? AND revoked_at IS NULL",[record.user_id,record.client_app_id]);
      if(!grant)return json({error:"invalid_token"},401);
      const claims=await oidcGetUserClaims(env,record.user_id,JSON.parse(record.scope_json));
      if(!claims)return json({error:"invalid_token"},401);
      return json(claims);
    }
    if (path === "/oauth/revoke" && method === "POST") {
      const body=await oidcReadRequestBody(request),app=await oidcAuthenticateClient(request,body,env);
      if(!app)return json({error:"invalid_client"},401);
      const token=String(body.token||"");
      if(token)await run(env,"UPDATE oidc_access_tokens SET revoked_at=? WHERE token_hash=? AND client_app_id=? AND revoked_at IS NULL",[new Date().toISOString(),await sha256(token),app.id]);
      return new Response(null,{status:200,headers:{"Cache-Control":"no-store","Pragma":"no-cache"}});
    }
    if (path === "/api/oauth/token" && method === "POST") {
      const body=await bodyJson(request);
      if(body.grant_type!=="client_credentials") return fail("ไม่สามารถเข้าสู่ระบบได้",400);
      const clientId=String(body.client_id||"");
      const clientSecret=String(body.client_secret||"");
      if(!clientId || !clientSecret) return fail("ไม่สามารถเข้าสู่ระบบได้",401);
      const app=await first(env,"SELECT p.id,p.client_secret_hash,p.status,a.status AS application_status FROM partner_apps p JOIN partner_applications a ON a.id=p.application_id WHERE p.client_id=?",[clientId]);
      if(!app || app.status==="suspended" || !["approved","api_enabled"].includes(app.application_status) || !app.client_secret_hash || !await verifyPassword(clientSecret,app.client_secret_hash)) return fail("ไม่สามารถเข้าสู่ระบบได้",401);
      const accessToken=bytesToB64(crypto.getRandomValues(new Uint8Array(32)));
      const now=new Date();
      const expires=new Date(now.getTime()+60*60*1000).toISOString();
      await run(env,"INSERT INTO partner_access_tokens (id,partner_app_id,token_hash,expires_at,created_at) VALUES (?,?,?,?,?)",[uid(),app.id,await sha256(accessToken),expires,now.toISOString()]);
      await audit(env,"partner",app.id,"partner.access_token.created","partner_app",app.id,{},request);
      return json({ok:true,access_token:accessToken,token_type:"Bearer",expires_in:3600});
    }
    if (path === "/api/v1/data-requests" && method === "POST") {
      const partner=await requirePartnerApi(request,env);
      if(!partner || partner.app_status==="suspended" || !["approved","api_enabled"].includes(partner.application_status)) return fail("ไม่สามารถทำรายการได้",401);
      const body=await bodyJson(request);
      const userEmail=String(body.user_email||"").trim().toLowerCase();
      const purpose=String(body.purpose||"").trim().slice(0,500);
      const input=Array.isArray(body.fields)?body.fields:[];
      if(!userEmail || !purpose || input.length<1 || input.length>60) return fail("กรุณาตรวจสอบข้อมูลที่ส่ง");
      const user=await first(env,"SELECT id FROM users WHERE lower(email)=?",[userEmail]);
      if(!user) return fail("ไม่พบผู้ใช้ IDCHOICE",404);
      const fields=[],seen={};
      for(const candidate of input){
        const category=String(candidate.category_key||"");
        const field=String(candidate.field_key||"");
        const def=getFieldDefinition(category,field);
        if(!def || !fieldIsShareable(category,field)) return fail("ไม่สามารถดำเนินการขอข้อมูลได้",403);
        const unique=category+"."+field;
        if(seen[unique]) continue;
        seen[unique]=true;
        const scopeName=getScopeForField(category,field);
        const approved=await first(env,"SELECT s.id FROM scope_catalog s JOIN partner_scope_requests r ON r.scope_id=s.id WHERE r.partner_app_id=? AND s.scope=? AND s.active=1 AND r.status='approved'",[partner.partner_app_id,scopeName]);
        if(!approved) return fail("ไม่สามารถดำเนินการขอข้อมูลได้",403);
        fields.push({category_key:category,field_key:field,scope:scopeName,label:def.label});
      }
      if(!fields.length) return fail("กรุณาเลือกข้อมูลที่ต้องการ");
      const missing=[];
      for(const field of fields){
        const value=await getUserFieldValue(env,user.id,field.category_key,field.field_key);
        if(!valueIsFilled(value)) missing.push(field);
      }
      const now=new Date();
      const expires=new Date(now.getTime()+24*60*60*1000).toISOString();
      const id=uid();
      const status=missing.length?"waiting_for_profile":"awaiting_consent";
      await run(env,"INSERT INTO partner_data_requests (id,partner_app_id,user_id,purpose,requested_fields_json,missing_fields_json,status,created_at,updated_at,expires_at) VALUES (?,?,?,?,?,?,?,?,?,?)",[id,partner.partner_app_id,user.id,purpose,JSON.stringify(fields.map(function(x){return {category_key:x.category_key,field_key:x.field_key,scope:x.scope};})),JSON.stringify(missing),status,now.toISOString(),now.toISOString(),expires]);
      const labels=fields.map(function(x){return x.label;});
      const bodyText=missing.length
        ? String(partner.name||"พาร์ทเนอร์")+" ต้องการข้อมูล "+missing.map(function(x){return x.label;}).join("、")+" ของคุณ กรุณากรอกข้อมูลที่ IDCHOICE และกลับมายืนยันตัวตนอีกครั้ง"
        : String(partner.name||"พาร์ทเนอร์")+" ต้องการเข้าถึงข้อมูล "+labels.join("、")+" ของคุณ กรุณาตรวจสอบและยืนยันก่อนดำเนินการ";
      await run(env,"INSERT INTO notifications (id,user_id,type,title,body,payload_json,created_at) VALUES (?,?,?,?,?,?,?)",[uid(),user.id,missing.length?"partner_missing_fields":"partner_data_consent",missing.length?"กรุณากรอกข้อมูลที่พาร์ทเนอร์ร้องขอ":"มีคำขออนุญาตใช้ข้อมูล",bodyText,JSON.stringify({request_id:id,requested_fields:fields,missing_fields:missing}),now.toISOString()]);
      await audit(env,"partner",partner.partner_app_id,"partner.data_request.created","user",user.id,{field_count:fields.length,purpose:purpose},request);
      return json({ok:true,request_id:id,status:status,missing_fields_count:missing.length,message:missing.length?"ผู้ใช้ยังไม่ได้กรอกข้อมูลที่ทางคุณร้องขอ กรุณาให้ผู้ใช้กรอกข้อมูลที่ IDCHOICE และกลับมายืนยันตัวตนอีกครั้ง":"ส่งคำขอแล้ว ระบบกำลังแจ้งให้ผู้ใช้ตรวจสอบและยืนยันการอนุญาต",missing_fields:missing.map(function(field){return {category_key:field.category_key,field_key:field.field_key,label:field.label};})},201);
    }
    if (/^\/api\/v1\/data-requests\/[^/]+$/.test(path) && method === "GET") {
      const partner=await requirePartnerApi(request,env);
      if(!partner || partner.app_status==="suspended") return fail("ไม่สามารถทำรายการได้",401);
      const id=path.split("/").pop();
      const item=await first(env,"SELECT id,status,purpose,requested_fields_json,missing_fields_json,created_at,expires_at FROM partner_data_requests WHERE id=? AND partner_app_id=?",[id,partner.partner_app_id]);
      if(!item) return fail("ไม่พบคำขอ",404);
      let requested=[],missing=[];
      try{requested=JSON.parse(item.requested_fields_json||"[]");}catch(_){}
      try{missing=JSON.parse(item.missing_fields_json||"[]");}catch(_){}
      const missingFields=missing.map(function(field){return Object.assign({},field,{label:getFieldLabel(field.category_key,field.field_key)});});
      const message=item.status==="waiting_for_profile"?"ผู้ใช้ยังไม่ได้กรอกข้อมูลที่คุณร้องขอ กรุณาให้ผู้ใช้กรอกข้อมูลใน IDCHOICE และกลับมายืนยันตัวตนอีกครั้ง":item.status==="awaiting_consent"?"ข้อมูลครบแล้ว กำลังรอผู้ใช้ยืนยันการอนุญาต":item.status==="granted"?"ผู้ใช้อนุญาตให้เข้าถึงข้อมูลแล้ว":item.status==="rejected"?"ผู้ใช้ไม่อนุญาตให้เข้าถึงข้อมูล":"คำขอนี้ไม่สามารถดำเนินการต่อได้";
      return json({ok:true,request:{id:item.id,status:item.status,purpose:item.purpose,created_at:item.created_at,expires_at:item.expires_at,requested_fields:requested.map(function(field){return Object.assign({},field,{label:getFieldLabel(field.category_key,field.field_key)});}),missing_fields:missingFields},message:message});
    }
    if (path.startsWith("/api/v1/data-requests/") && path.endsWith("/data") && method === "GET") {
      const partner=await requirePartnerApi(request,env);
      if(!partner || partner.app_status==="suspended" || !["approved","api_enabled"].includes(partner.application_status)) return fail("ไม่สามารถทำรายการได้",401);
      const id=path.split("/")[4];
      const item=await first(env,"SELECT * FROM partner_data_requests WHERE id=? AND partner_app_id=?",[id,partner.partner_app_id]);
      if(!item || item.status!=="granted" || !item.consent_id) return fail("ไม่สามารถเข้าถึงข้อมูลได้",403);
      const consent=await first(env,"SELECT id FROM user_consents WHERE id=? AND user_id=? AND partner_app_id=? AND status='active' AND (expires_at IS NULL OR expires_at>?)",[item.consent_id,item.user_id,partner.partner_app_id,new Date().toISOString()]);
      if(!consent) return fail("ไม่สามารถเข้าถึงข้อมูลได้",403);
      let requested=[];
      try{requested=JSON.parse(item.requested_fields_json||"[]");}catch(_){}
      const fields=[];
      for(const field of requested){
        const scopeName=getScopeForField(field.category_key,field.field_key);
        const itemConsent=await first(env,"SELECT uci.field_keys_json FROM user_consent_items uci JOIN scope_catalog s ON s.id=uci.scope_id WHERE uci.consent_id=? AND s.scope=?",[consent.id,scopeName]);
        if(!itemConsent) return fail("ไม่สามารถเข้าถึงข้อมูลได้",403);
        let permitted=[];
        try{permitted=JSON.parse(itemConsent.field_keys_json||"[]");}catch(_){}
        if(permitted.indexOf(field.field_key)<0) return fail("ไม่สามารถเข้าถึงข้อมูลได้",403);
        const value=await getUserFieldValue(env,item.user_id,field.category_key,field.field_key);
        if(!valueIsFilled(value)) return fail("ข้อมูลที่อนุญาตไม่พร้อมใช้งาน",409);
        fields.push({category_key:field.category_key,field_key:field.field_key,label:getFieldLabel(field.category_key,field.field_key),value:value});
      }
      await audit(env,"partner",partner.partner_app_id,"partner.user_data.read","user",item.user_id,{request_id:id,consent_id:consent.id,field_count:fields.length},request);
      return json({ok:true,request_id:id,consent_id:consent.id,fields:fields});
    }

    if (path.startsWith("/api/v1/data-requests/") && path.includes("/files/") && method === "GET") {
      const partner=await requirePartnerApi(request,env);
      if(!partner || partner.app_status==="suspended" || !["approved","api_enabled"].includes(partner.application_status)) return fail("ไม่สามารถทำรายการได้",401);
      const parts=path.split("/");
      const requestId=parts[4];
      const documentId=parts[6];
      const item=await first(env,"SELECT * FROM partner_data_requests WHERE id=? AND partner_app_id=? AND status='granted'",[requestId,partner.partner_app_id]);
      if(!item || !item.consent_id) return fail("ไม่สามารถเข้าถึงไฟล์ได้",403);
      const consent=await first(env,"SELECT id FROM user_consents WHERE id=? AND user_id=? AND partner_app_id=? AND status='active' AND (expires_at IS NULL OR expires_at>?)",[item.consent_id,item.user_id,partner.partner_app_id,new Date().toISOString()]);
      if(!consent) return fail("ไม่สามารถเข้าถึงไฟล์ได้",403);
      let requested=[];
      try{requested=JSON.parse(item.requested_fields_json||"[]");}catch(_){}
      let permittedDocument=false;
      for(const field of requested){
        const def=getFieldDefinition(field.category_key,field.field_key);
        if(!def || ["file","image","number_file","url_file"].indexOf(def.type)<0) continue;
        const value=await getUserFieldValue(env,item.user_id,field.category_key,field.field_key);
        if(!value || !value.document || value.document.id!==documentId) continue;
        const scopeName=getScopeForField(field.category_key,field.field_key);
        const itemConsent=await first(env,"SELECT uci.field_keys_json FROM user_consent_items uci JOIN scope_catalog s ON s.id=uci.scope_id WHERE uci.consent_id=? AND s.scope=?",[consent.id,scopeName]);
        if(!itemConsent) continue;
        let keys=[];try{keys=JSON.parse(itemConsent.field_keys_json||"[]");}catch(_){}
        if(keys.indexOf(field.field_key)>=0){permittedDocument=true;break;}
      }
      if(!permittedDocument) return fail("ไม่สามารถเข้าถึงไฟล์ได้",403);
      const doc=await first(env,"SELECT object_key,filename,content_type,size_bytes FROM documents WHERE id=? AND user_id=?",[documentId,item.user_id]);
      if(!doc) return fail("ไม่พบไฟล์",404);
      const object=await env.FILES.get(doc.object_key);
      if(!object) return fail("ไม่พบไฟล์",404);
      await audit(env,"partner",partner.partner_app_id,"partner.user_document.downloaded","document",documentId,{request_id:requestId},request);
      return new Response(object.body,{status:200,headers:{"Content-Type":doc.content_type,"Content-Length":String(doc.size_bytes),"Content-Disposition":"attachment; filename*=UTF-8''"+encodeURIComponent(doc.filename),"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
    }
    if (path.startsWith("/api/partner/apps/") && path.endsWith("/credentials") && method === "POST") {
      const session=await requireUser(request,env);
      if(!session) return fail("กรุณาเข้าสู่ระบบ",401);
      const id=path.split("/")[4];
      const app=await first(env,"SELECT p.id,p.name,p.status,p.client_id,a.status AS application_status FROM partner_apps p JOIN partner_applications a ON a.id=p.application_id WHERE p.id=? AND p.owner_user_id=?",[id,session.user_id]);
      if(!app || app.status!=="approved" || !["approved","api_enabled"].includes(app.application_status)) return fail("แอปต้องได้รับอนุมัติก่อนจึงจะสร้าง Client Secret ได้",403);
      const secret=bytesToB64(crypto.getRandomValues(new Uint8Array(32)));
      const secretHash=await passwordHash(secret);
      await run(env,"UPDATE partner_apps SET client_secret_hash=? WHERE id=?",[secretHash,id]);
      await run(env,"UPDATE partner_access_tokens SET revoked_at=? WHERE partner_app_id=? AND revoked_at IS NULL",[new Date().toISOString(),id]);
      await audit(env,"user",session.user_id,"partner.client_secret.generated","partner_app",id,{},request);
      return json({ok:true,client_id:app.client_id,client_secret:secret,message:"โปรดจัดเก็บ Client Secret อย่างปลอดภัย ระบบจะแสดงให้เห็นครั้งนี้เท่านั้น"});
    }
    if (path === "/api/partner/apps" && method === "GET") {
      const session = await requireUser(request, env);
      if (!session) return fail("กรุณาเข้าสู่ระบบ", 401);
      const apps = await all(env, "SELECT p.id,p.name,p.client_id,p.redirect_uris_json,p.status,p.created_at,a.status AS application_status FROM partner_apps p JOIN partner_applications a ON a.id=p.application_id WHERE p.owner_user_id=? ORDER BY p.created_at DESC", [session.user_id]);
      return json({ ok:true, apps:apps });
    }
    if (path === "/api/partner/scopes" && method === "GET") {
      const session = await requireUser(request, env);
      if (!session) return fail("กรุณาเข้าสู่ระบบ", 401);
      const approved = await first(env, "SELECT id FROM partner_applications WHERE applicant_user_id=? AND status IN ('approved','api_enabled') LIMIT 1", [session.user_id]);
      if (!approved) return fail("ยังไม่ได้รับอนุมัติเป็น Partner", 403);
      const scopes = await all(env, "SELECT scope,category_key,title_th,title_en,risk_level FROM scope_catalog WHERE active=1 ORDER BY category_key,scope");
      return json({ ok:true, scopes:scopes });
    }
    if (path.startsWith("/api/partner/apps/") && method === "PATCH") {
      const session = await requireUser(request, env);
      if (!session) return fail("กรุณาเข้าสู่ระบบ", 401);
      const id = path.split("/").pop();
      const app = await first(env, "SELECT id,status FROM partner_apps WHERE id=? AND owner_user_id=?", [id, session.user_id]);
      if (!app) return fail("ไม่พบแอปพลิเคชัน", 404);
      if (app.status === "suspended") return fail("ไม่สามารถทำรายการได้", 403);
      const b = await bodyJson(request);
      const name = String(b.name || "").trim().slice(0,120);
      const uris = Array.isArray(b.redirectUris) ? b.redirectUris.slice(0,10) : [];
      if (!name || uris.length === 0) return fail("กรุณาระบุชื่อแอปและ Redirect URI");
      for (const value of uris) {
        try {
          const u = new URL(String(value));
          if (u.protocol !== "https:" && !(u.hostname === "localhost" && u.protocol === "http:")) return fail("Redirect URI ต้องเป็น HTTPS หรือ localhost สำหรับทดสอบ");
          if (u.username || u.password || u.hash) return fail("Redirect URI ไม่ถูกต้อง");
        } catch (_) { return fail("Redirect URI ไม่ถูกต้อง"); }
      }
      await run(env, "UPDATE partner_apps SET name=?,redirect_uris_json=?,status='pending' WHERE id=?",
        [name, JSON.stringify(uris), id]);
      await audit(env, "user", session.user_id, "partner.app.configured", "partner_app", id, { redirect_uri_count:uris.length }, request);
      return json({ ok:true });
    }
    if (path.startsWith("/api/partner/apps/") && path.endsWith("/scopes") && method === "POST") {
      const session = await requireUser(request, env);
      if (!session) return fail("กรุณาเข้าสู่ระบบ", 401);
      const parts = path.split("/");
      const id = parts[parts.length - 2];
      const app = await first(env, "SELECT id,status FROM partner_apps WHERE id=? AND owner_user_id=?", [id, session.user_id]);
      if (!app || app.status === "suspended") return fail("ไม่พบแอปพลิเคชัน", 404);
      const b = await bodyJson(request);
      const scopes = Array.isArray(b.scopes) ? b.scopes.slice(0,100) : [];
      const purpose = String(b.purpose || "").trim().slice(0,500);
      if (!purpose || scopes.length === 0) return fail("กรุณาระบุวัตถุประสงค์และ Scope");
      for (const scope of scopes) {
        if (String(scope).includes("*")) return fail("ไม่อนุญาตให้ใช้ Wildcard Scope");
        const catalog = await first(env, "SELECT id FROM scope_catalog WHERE scope=? AND active=1", [String(scope)]);
        if (!catalog) return fail("มี Scope ที่ไม่ถูกต้อง");
        await run(env, "INSERT INTO partner_scope_requests (id,partner_app_id,scope_id,purpose,status) VALUES (?,?,?,?,?) ON CONFLICT(partner_app_id,scope_id) DO UPDATE SET purpose=excluded.purpose,status='requested',reviewed_by=NULL,reviewed_at=NULL",
          [uid(), id, catalog.id, purpose, "requested"]);
      }
      await audit(env, "user", session.user_id, "partner.scopes.requested", "partner_app", id, { scope_count:scopes.length }, request);
      return json({ ok:true });
    }
    if (path === "/api/partners/applications" && method === "GET") {
      const session = await requireUser(request, env);
      if (!session) return fail("กรุณาเข้าสู่ระบบ", 401);
      const applications = await all(env, "SELECT id,applicant_type,legal_name,business_name,purpose,purpose_other,registration_number,position,contact_name,contact_email,phone,address,signing_type,authorized_signatory,social_links_json,document_keys_json,status,admin_note,submitted_at,reviewed_at FROM partner_applications WHERE applicant_user_id=? ORDER BY submitted_at DESC LIMIT 10", [session.user_id]);
      return json({ok:true,applications:applications});
    }
    if (path === "/api/partners/applications" && method === "POST") {
      const session = await requireUser(request, env);
      if (!session) return fail("กรุณาเข้าสู่ระบบ", 401);
      const b = await bodyJson(request);
      const name = String(b.legalName || "").trim();
      const purpose = String(b.purpose || "").trim();
      const purposeOther = String(b.purposeOther || "").trim();
      const type = b.applicantType === "company" ? "company" : "individual";
      const businessName = String(b.businessName || "").trim();
      const registrationNumber = String(b.registrationNumber || "").trim();
      const position = String(b.position || "").trim();
      const contactName = String(b.contactName || "").trim();
      const contactEmail = String(b.contactEmail || "").trim().toLowerCase();
      const phone = String(b.phone || "").trim();
      const address = String(b.address || "").trim();
      const signingType = String(b.signingType || "").trim();
      const authorizedSignatory = String(b.authorizedSignatory || "").trim();
      const socialLinks = Array.isArray(b.socialLinks) ? b.socialLinks.slice(0,100).map(function(x){return {name:String(x&&x.name||"").trim(),url:String(x&&x.url||"").trim()};}).filter(function(x){return x.name||x.url;}) : [];
      const documentInput = Array.isArray(b.documents) ? b.documents.slice(0,10) : [];
      if (!name || !purpose) return fail("กรุณากรอกข้อมูลที่จำเป็น");
      if (purpose === "อื่น ๆ" && !purposeOther) return fail("กรุณากรอกวัตถุประสงค์อื่น ๆ");
      if ([name,businessName,registrationNumber,position,contactName,contactEmail,phone,address,signingType,authorizedSignatory,purpose,purposeOther].some(function(x){return x.length>2000;})) return fail("ข้อมูลยาวเกินกำหนด");
      if (contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) return fail("กรุณาตรวจสอบอีเมลผู้ประสานงาน");
      for (const link of socialLinks) {
        if (!link.name || !link.url || link.name.length>80 || link.url.length>500) return fail("กรุณากรอกชื่อช่องทางและ URL ให้ครบถ้วน");
        try { const parsed=new URL(link.url); if(parsed.protocol!=="https:" && parsed.protocol!=="http:") return fail("URL ช่องทางโซเชียลไม่ถูกต้อง"); }
        catch (_) { return fail("URL ช่องทางโซเชียลไม่ถูกต้อง"); }
      }
      const verifiedDocuments=[];
      for (const item of documentInput) {
        const kind=String(item&&item.kind||"");
        const documentId=String(item&&item.document_id||"");
        if (["national_id","company_certificate"].indexOf(kind)<0 || !documentId) return fail("รายการเอกสารไม่ถูกต้อง");
        const document=await first(env,"SELECT id,filename FROM documents WHERE id=? AND user_id=?",[documentId,session.user_id]);
        if(!document)return fail("ไม่พบเอกสารในบัญชีของคุณ",403);
        verifiedDocuments.push({kind:kind,document_id:document.id,filename:document.filename});
      }
      if (!verifiedDocuments.some(function(x){return x.kind==="national_id";})) return fail("กรุณาแนบสำเนาบัตรประจำตัวประชาชน");
      if (type==="company" && !verifiedDocuments.some(function(x){return x.kind==="company_certificate";})) return fail("กรุณาแนบหนังสือรับรองบริษัท");
      const activeApplication = await first(env, "SELECT id FROM partner_applications WHERE applicant_user_id=? AND status IN ('submitted','under_review','more_info','approved','api_enabled') ORDER BY submitted_at DESC LIMIT 1", [session.user_id]);
      if (activeApplication) return fail("มีคำขอ Partner ที่กำลังดำเนินการอยู่แล้ว กรุณาติดตามคำขอเดิม", 409);
      const id = uid();
      const now = new Date().toISOString();
      await run(env, "INSERT INTO partner_applications (id,applicant_user_id,applicant_type,legal_name,business_name,purpose,purpose_other,registration_number,position,contact_name,contact_email,phone,address,signing_type,authorized_signatory,social_links_json,document_keys_json,status,submitted_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
        [id,session.user_id,type,name,businessName,purpose,purposeOther||null,registrationNumber,position,contactName,contactEmail,phone,address,signingType,authorizedSignatory,JSON.stringify(socialLinks),JSON.stringify(verifiedDocuments),"submitted",now]);
      await audit(env, "user", session.user_id, "partner.application.submitted", "partner_application", id, { applicant_type:type, document_count:verifiedDocuments.length, social_channel_count:socialLinks.length }, request);
      return json({ ok: true, application_id:id }, 201);
    }
    if (path.startsWith("/api/partners/applications/") && method === "PATCH") {
      const session = await requireUser(request, env);
      if (!session) return fail("กรุณาเข้าสู่ระบบ", 401);
      const id = path.split("/").pop();
      const existing = await first(env, "SELECT id,status FROM partner_applications WHERE id=? AND applicant_user_id=?", [id,session.user_id]);
      if (!existing || existing.status !== "more_info") return fail("ไม่สามารถแก้ไขคำขอนี้ได้", 403);
      const b = await bodyJson(request);
      const name = String(b.legalName || "").trim();
      const purpose = String(b.purpose || "").trim();
      const purposeOther = String(b.purposeOther || "").trim();
      const type = b.applicantType === "company" ? "company" : "individual";
      const businessName = String(b.businessName || "").trim();
      const registrationNumber = String(b.registrationNumber || "").trim();
      const position = String(b.position || "").trim();
      const contactName = String(b.contactName || "").trim();
      const contactEmail = String(b.contactEmail || "").trim().toLowerCase();
      const phone = String(b.phone || "").trim();
      const address = String(b.address || "").trim();
      const signingType = String(b.signingType || "").trim();
      const authorizedSignatory = String(b.authorizedSignatory || "").trim();
      const socialLinks = Array.isArray(b.socialLinks) ? b.socialLinks.slice(0,100).map(function(x){return {name:String(x&&x.name||"").trim(),url:String(x&&x.url||"").trim()};}).filter(function(x){return x.name||x.url;}) : [];
      const documentInput = Array.isArray(b.documents) ? b.documents.slice(0,10) : [];
      if (!name || !purpose) return fail("กรุณากรอกข้อมูลที่จำเป็น");
      if (purpose === "อื่น ๆ" && !purposeOther) return fail("กรุณากรอกวัตถุประสงค์อื่น ๆ");
      if ([name,businessName,registrationNumber,position,contactName,contactEmail,phone,address,signingType,authorizedSignatory,purpose,purposeOther].some(function(x){return x.length>2000;})) return fail("ข้อมูลยาวเกินกำหนด");
      if (contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) return fail("กรุณาตรวจสอบอีเมลผู้ประสานงาน");
      for (const link of socialLinks) {
        if (!link.name || !link.url || link.name.length>80 || link.url.length>500) return fail("กรุณากรอกชื่อช่องทางและ URL ให้ครบถ้วน");
        try { const parsed=new URL(link.url); if(parsed.protocol!=="https:" && parsed.protocol!=="http:") return fail("URL ช่องทางโซเชียลไม่ถูกต้อง"); }
        catch (_) { return fail("URL ช่องทางโซเชียลไม่ถูกต้อง"); }
      }
      const verifiedDocuments=[];
      for (const item of documentInput) {
        const kind=String(item&&item.kind||"");
        const documentId=String(item&&item.document_id||"");
        if (["national_id","company_certificate"].indexOf(kind)<0 || !documentId) return fail("รายการเอกสารไม่ถูกต้อง");
        const document=await first(env,"SELECT id,filename FROM documents WHERE id=? AND user_id=?",[documentId,session.user_id]);
        if(!document)return fail("ไม่พบเอกสารในบัญชีของคุณ",403);
        verifiedDocuments.push({kind:kind,document_id:document.id,filename:document.filename});
      }
      if (!verifiedDocuments.some(function(x){return x.kind==="national_id";})) return fail("กรุณาแนบสำเนาบัตรประจำตัวประชาชน");
      if (type==="company" && !verifiedDocuments.some(function(x){return x.kind==="company_certificate";})) return fail("กรุณาแนบหนังสือรับรองบริษัท");
      const now = new Date().toISOString();
      await run(env, "UPDATE partner_applications SET applicant_type=?,legal_name=?,business_name=?,purpose=?,purpose_other=?,registration_number=?,position=?,contact_name=?,contact_email=?,phone=?,address=?,signing_type=?,authorized_signatory=?,social_links_json=?,document_keys_json=?,status='submitted',admin_note=NULL,reviewed_at=NULL,reviewed_by=NULL,submitted_at=? WHERE id=? AND applicant_user_id=? AND status='more_info'",
        [type,name,businessName,purpose,purposeOther||null,registrationNumber,position,contactName,contactEmail,phone,address,signingType,authorizedSignatory,JSON.stringify(socialLinks),JSON.stringify(verifiedDocuments),now,id,session.user_id]);
      await audit(env, "user", session.user_id, "partner.application.resubmitted", "partner_application", id, { applicant_type:type,document_count:verifiedDocuments.length }, request);
      return json({ok:true,application_id:id});
    }
    if (path === "/api/admin/settings/legal" && method === "GET") {
      const adminSession=await requireAdmin(request,env);
      if(!adminSession)return fail("กรุณาเข้าสู่ระบบผู้ดูแล",401);
      const rows=await all(env,"SELECT key,value_json FROM system_settings WHERE key IN ('legal_privacy_html','legal_terms_html')");
      const values={};for(const row of rows){try{values[row.key]=JSON.parse(row.value_json);}catch(_){values[row.key]="";}}
      return json({ok:true,privacy_html:values.legal_privacy_html||"",terms_html:values.legal_terms_html||""});
    }
    if (path === "/api/admin/settings/legal" && method === "PATCH") {
      const adminSession=await requireAdmin(request,env);
      if(!adminSession)return fail("กรุณาเข้าสู่ระบบผู้ดูแล",401);
      const b=await bodyJson(request);
      const privacy=String(b.privacy_html||"");
      const terms=String(b.terms_html||"");
      if(privacy.length>100000||terms.length>100000)return fail("เนื้อหาเอกสารยาวเกินกำหนด");
      const now=new Date().toISOString();
      await env.DB.batch([
        env.DB.prepare("INSERT INTO system_settings (key,value_json,updated_at) VALUES ('legal_privacy_html',?,?) ON CONFLICT(key) DO UPDATE SET value_json=excluded.value_json,updated_at=excluded.updated_at").bind(JSON.stringify(privacy),now),
        env.DB.prepare("INSERT INTO system_settings (key,value_json,updated_at) VALUES ('legal_terms_html',?,?) ON CONFLICT(key) DO UPDATE SET value_json=excluded.value_json,updated_at=excluded.updated_at").bind(JSON.stringify(terms),now)
      ]);
      await audit(env,"admin","primary","admin.legal_documents.updated","system_settings","legal_documents",{privacy_length:privacy.length,terms_length:terms.length},request);
      return json({ok:true});
    }
    if (path === "/api/admin/oidc/signing-key" && method === "GET") {
      const adminSession=await requireAdmin(request,env);
      if(!adminSession)return fail("กรุณาเข้าสู่ระบบผู้ดูแล",401);
      const row=await first(env,"SELECT value_json FROM system_settings WHERE key='oidc_signing_keyset'");
      if(!row)return json({ok:true,configured:false,issuer:oidcIssuer(env)});
      try{const stored=JSON.parse(row.value_json||"{}");return json({ok:true,configured:!!(stored.kid&&stored.public_jwk&&stored.private_jwk_enc),kid:stored.kid,issuer:oidcIssuer(env),jwks_uri:oidcIssuer(env)+"/oauth/jwks.json"});}
      catch(_){return fail("ข้อมูลกุญแจ OIDC เสียหาย กรุณาตรวจสอบระบบ",500);}
    }
    if (path === "/api/admin/oidc/signing-key/initialize" && method === "POST") {
      const adminSession=await requireAdmin(request,env);
      if(!adminSession)return fail("กรุณาเข้าสู่ระบบผู้ดูแล",401);
      if(!env.MFA_ENCRYPTION_KEY)return fail("ระบบยังไม่ได้ตั้งค่ากุญแจเข้ารหัส",503);
      const existing=await first(env,"SELECT value_json FROM system_settings WHERE key='oidc_signing_keyset'");
      if(existing)return fail("ระบบมี OIDC signing key อยู่แล้ว หากต้องการหมุนกุญแจต้องดำเนินการตามขั้นตอน key rotation",409);
      try{
        const pair=await crypto.subtle.generateKey({name:"RSASSA-PKCS1-v1_5",modulusLength:2048,publicExponent:new Uint8Array([1,0,1]),hash:"SHA-256"},true,["sign","verify"]);
        const privateJwk=await crypto.subtle.exportKey("jwk",pair.privateKey);
        const publicJwk=await crypto.subtle.exportKey("jwk",pair.publicKey);
        const kid="idchoice-"+bytesToB64(crypto.getRandomValues(new Uint8Array(12)));
        privateJwk.kid=kid;privateJwk.alg="RS256";privateJwk.use="sig";privateJwk.key_ops=["sign"];
        publicJwk.kid=kid;publicJwk.alg="RS256";publicJwk.use="sig";publicJwk.key_ops=["verify"];
        const encrypted=await encryptSecret(env,JSON.stringify(privateJwk));
        const value={kid:kid,private_jwk_enc:encrypted,public_jwk:publicJwk,created_at:new Date().toISOString()};
        await run(env,"INSERT INTO system_settings (key,value_json,updated_at) VALUES ('oidc_signing_keyset',?,?) ON CONFLICT(key) DO NOTHING",[JSON.stringify(value),new Date().toISOString()]);
        const saved=await first(env,"SELECT value_json FROM system_settings WHERE key='oidc_signing_keyset'");
        if(!saved)return fail("ไม่สามารถบันทึกกุญแจ OIDC ได้",500);
        const stored=JSON.parse(saved.value_json);
        await audit(env,"admin","primary","admin.oidc.signing_key.initialized","oidc_signing_key",stored.kid,{},request);
        return json({ok:true,configured:true,kid:stored.kid,issuer:oidcIssuer(env),jwks_uri:oidcIssuer(env)+"/oauth/jwks.json",message:"สร้างและจัดเก็บกุญแจลงนาม OIDC แบบเข้ารหัสแล้ว"});
      }catch(error){
        console.error("IDCHOICE_OIDC_KEY_INIT_ERROR",String(error&&error.message||"unknown"));
        return fail("ไม่สามารถสร้างกุญแจลงนาม OIDC ได้",503);
      }
    }
    if (path === "/api/admin/overview" && method === "GET") {
      const adminSession = await requireAdmin(request, env);
      if (!adminSession) return fail("กรุณาเข้าสู่ระบบผู้ดูแล", 401);
      const stats = {
        users: (await first(env, "SELECT COUNT(*) AS n FROM users")) .n,
        partners: (await first(env, "SELECT COUNT(*) AS n FROM partner_apps")) .n,
        pending: (await first(env, "SELECT COUNT(*) AS n FROM partner_applications WHERE status IN ('submitted','under_review','more_info')")) .n,
        consents: (await first(env, "SELECT COUNT(*) AS n FROM user_consents WHERE status='active'")) .n
      };
      await audit(env, "admin", "primary", "admin.dashboard.viewed", "dashboard", "overview", {}, request);
      return json({ ok: true, stats: stats });
    }
    if (path === "/api/admin/users" && method === "GET") {
      const adminSession = await requireAdmin(request, env);
      if (!adminSession) return fail("กรุณาเข้าสู่ระบบผู้ดูแล", 401);
      const users = await all(env, "SELECT u.id,u.email,u.username,u.status,u.email_verified,u.created_at,u.last_login_at,p.first_name,p.last_name FROM users u LEFT JOIN user_profiles p ON p.user_id=u.id ORDER BY u.created_at DESC LIMIT 250");
      for (const user of users) {
        user.first_name = await readProfileColumn(env, user.id, "first_name", user.first_name);
        user.last_name = await readProfileColumn(env, user.id, "last_name", user.last_name);
      }
      await audit(env, "admin", "primary", "admin.users.list.viewed", "users", null, { count:users.length }, request);
      return json({ ok: true, users: users });
    }
    if (path.startsWith("/api/admin/users/") && method === "GET") {
      const adminSession = await requireAdmin(request, env);
      if (!adminSession) return fail("กรุณาเข้าสู่ระบบผู้ดูแล", 401);
      const id = path.split("/").pop();
      const user = await first(env, "SELECT id,email,username,status,email_verified,created_at,last_login_at FROM users WHERE id=?", [id]);
      if (!user) return fail("ไม่พบข้อมูล", 404);
      const profileRaw = await first(env, "SELECT * FROM user_profiles WHERE user_id=?", [id]);
      const profile = await readProfileRecord(env, id, profileRaw);
      const data = await all(env, "SELECT category_key,field_key,value_json,risk_level,updated_at FROM user_data WHERE user_id=? ORDER BY category_key,field_key", [id]);
      const mfa = await first(env, "SELECT enabled,label,created_at,enabled_at FROM mfa_credentials WHERE user_id=?", [id]);
      const documents = await all(env, "SELECT id,filename,content_type,size_bytes,created_at FROM documents WHERE user_id=? ORDER BY created_at DESC", [id]);
      const consents = await all(env, "SELECT c.id,c.purpose,c.status,c.granted_at,c.expires_at,c.revoked_at,p.name AS partner_name FROM user_consents c JOIN partner_apps p ON p.id=c.partner_app_id WHERE c.user_id=? ORDER BY c.granted_at DESC", [id]);
      const devices = await all(env, "SELECT id,device_label,created_at,last_used_at,expires_at FROM trusted_devices WHERE user_id=? ORDER BY created_at DESC", [id]);
      const sessions = await all(env, "SELECT id,account_type,state,remember_me,created_at,last_seen_at,expires_at FROM sessions WHERE user_id=? AND account_type='user' ORDER BY created_at DESC LIMIT 100", [id]);
      const decryptedData = [];
      for (const row of data) {
        const value = await readUserDataValue(env, id, row.category_key, row.field_key, row);
        decryptedData.push(Object.assign({}, row, { value_json: JSON.stringify(value) }));
      }
      await audit(env, "admin", "primary", "admin.user.detail.viewed", "user", id, { includes_personal_data:true, document_count:documents.length, consent_count:consents.length }, request);
      return json({ ok: true, user:user, profile:profile, data:decryptedData, categories:FIELD_CATALOG, mfa:mfa, documents:documents, consents:consents, devices:devices, sessions:sessions });
    }
    if (path.startsWith("/api/admin/users/") && method === "PATCH") {
      const adminSession = await requireAdmin(request, env);
      if (!adminSession) return fail("กรุณาเข้าสู่ระบบผู้ดูแล", 401);
      const id = path.split("/")[4];
      const body = await bodyJson(request);
      if (body.status !== "active" && body.status !== "suspended") return fail("กรุณาตรวจสอบสถานะบัญชี");
      const user = await first(env, "SELECT id,status FROM users WHERE id=?", [id]);
      if (!user) return fail("ไม่พบข้อมูล", 404);
      const now = new Date().toISOString();
      await run(env, "UPDATE users SET status=?,updated_at=? WHERE id=?", [body.status,now,id]);
      if (body.status === "suspended") {
        await run(env, "UPDATE sessions SET state='revoked' WHERE user_id=? AND account_type='user' AND state='active'", [id]);
        await run(env, "DELETE FROM trusted_devices WHERE user_id=?", [id]);
      }
      await run(env, "INSERT INTO notifications (id,user_id,type,title,body,payload_json,created_at) VALUES (?,?,?,?,?,?,?)", [uid(),id,"account_status",body.status==="suspended"?"บัญชีถูกระงับการใช้งาน":"บัญชีเปิดใช้งานแล้ว",body.status==="suspended"?"บัญชีของคุณถูกระงับการใช้งาน หากคิดว่าเป็นความผิดพลาด กรุณาติดต่อ IDCHOICE":"บัญชีของคุณกลับมาใช้งานได้แล้ว","{}",now]);
      await audit(env,"admin","primary","admin.user.status.updated","user",id,{old_status:user.status,new_status:body.status},request);
      return json({ok:true,status:body.status});
    }
    if (path.startsWith("/api/admin/users/") && path.endsWith("/revoke-access") && method === "POST") {
      const adminSession = await requireAdmin(request, env);
      if (!adminSession) return fail("กรุณาเข้าสู่ระบบผู้ดูแล", 401);
      const id = path.split("/")[4];
      const user = await first(env,"SELECT id FROM users WHERE id=?",[id]);
      if(!user) return fail("ไม่พบข้อมูล",404);
      await run(env,"UPDATE sessions SET state='revoked' WHERE user_id=? AND account_type='user' AND state='active'",[id]);
      await run(env,"DELETE FROM trusted_devices WHERE user_id=?",[id]);
      await audit(env,"admin","primary","admin.user.access.revoked","user",id,{},request);
      return json({ok:true});
    }
    if (path === "/api/admin/applications" && method === "GET") {
      const adminSession = await requireAdmin(request, env);
      if (!adminSession) return fail("กรุณาเข้าสู่ระบบผู้ดูแล", 401);
      const applications = await all(env, "SELECT a.*,u.email AS applicant_email FROM partner_applications a JOIN users u ON u.id=a.applicant_user_id ORDER BY a.submitted_at DESC LIMIT 200");
      for (const application of applications) {
        let submittedDocuments=[];
        try { submittedDocuments=JSON.parse(application.document_keys_json||"[]"); } catch (_) {}
        const files=[];
        for (const item of submittedDocuments) {
          const documentId=String(item&&item.document_id||"");
          if(!documentId)continue;
          const file=await first(env,"SELECT id,filename,content_type,size_bytes,created_at FROM documents WHERE id=? AND user_id=?",[documentId,application.applicant_user_id]);
          if(file)files.push(Object.assign({},file,{kind:String(item.kind||"document")}));
        }
        application.documents=files;
      }
      await audit(env, "admin", "primary", "admin.partner_applications.viewed", "partner_applications", null, { count:applications.length }, request);
      return json({ ok: true, applications: applications });
    }
    if (path.startsWith("/api/admin/applications/") && method === "PATCH") {
      const adminSession = await requireAdmin(request, env);
      if (!adminSession) return fail("กรุณาเข้าสู่ระบบผู้ดูแล", 401);
      const id = path.split("/").pop();
      const b = await bodyJson(request);
      const allowed = ["under_review","more_info","approved","rejected"];
      if (allowed.indexOf(b.status) < 0) return fail("กรุณาตรวจสอบสถานะ");
      const adminNote = String(b.note || "").trim().slice(0,1000);
      const application = await first(env, "SELECT * FROM partner_applications WHERE id=?", [id]);
      if (!application) return fail("ไม่พบคำขอ", 404);
      const now = new Date().toISOString();
      await run(env, "UPDATE partner_applications SET status=?,admin_note=?,reviewed_at=?,reviewed_by=? WHERE id=?",
        [b.status, adminNote, now, "primary", id]);
      if (b.status === "approved") {
        const existing = await first(env, "SELECT id FROM partner_apps WHERE application_id=?", [id]);
        if (!existing) {
          await run(env, "INSERT INTO partner_apps (id,application_id,owner_user_id,name,client_id,redirect_uris_json,status,created_at) VALUES (?,?,?,?,?,?,?,?)",
            [uid(), id, application.applicant_user_id, application.business_name || application.legal_name, "idc_" + uid(), "[]", "draft", now]);
        }
        await run(env, "INSERT INTO notifications (id,user_id,type,title,body,payload_json,created_at) VALUES (?,?,?,?,?,?,?)",
          [uid(), application.applicant_user_id, "partner_approved", "คำขอ Partner ได้รับการอนุมัติ", "คุณสามารถเริ่มตั้งค่าแอปพลิเคชันใน Partner Portal ได้", JSON.stringify({ application_id:id }), now]);
      } else if (b.status === "more_info" || b.status === "rejected") {
        await run(env, "INSERT INTO notifications (id,user_id,type,title,body,payload_json,created_at) VALUES (?,?,?,?,?,?,?)",
          [uid(), application.applicant_user_id, "partner_update", "อัปเดตคำขอ Partner", b.status === "more_info" ? "ทีม IDCHOICE ขอข้อมูลเพิ่มเติม: " + adminNote : "คำขอ Partner ของคุณไม่ได้รับการอนุมัติ", JSON.stringify({ application_id:id, status:b.status, admin_note:adminNote }), now]);
      }
      await audit(env, "admin", "primary", "admin.partner_application.updated", "partner_application", id, { status:b.status }, request);
      return json({ ok: true });
    }
    if (path === "/api/admin/partner/apps" && method === "GET") {
      const adminSession=await requireAdmin(request,env);
      if(!adminSession)return fail("กรุณาเข้าสู่ระบบผู้ดูแล",401);
      const apps=await all(env,"SELECT p.id,p.name,p.client_id,p.redirect_uris_json,p.status,p.created_at,u.email AS owner_email,a.status AS application_status FROM partner_apps p JOIN partner_applications a ON a.id=p.application_id JOIN users u ON u.id=p.owner_user_id ORDER BY p.created_at DESC LIMIT 300");
      return json({ok:true,apps:apps});
    }
    if (path.startsWith("/api/admin/partner/apps/") && method === "PATCH") {
      const adminSession=await requireAdmin(request,env);
      if(!adminSession)return fail("กรุณาเข้าสู่ระบบผู้ดูแล",401);
      const id=path.split("/").pop(),body=await bodyJson(request),status=String(body.status||"");
      if(!["approved","rejected","suspended","pending"].includes(status))return fail("สถานะแอปไม่ถูกต้อง");
      const app=await first(env,"SELECT p.id,p.name,p.owner_user_id,p.redirect_uris_json,a.status AS application_status FROM partner_apps p JOIN partner_applications a ON a.id=p.application_id WHERE p.id=?",[id]);
      if(!app)return fail("ไม่พบแอปพลิเคชัน",404);
      if(status==="approved"){
        let uris=[];try{uris=JSON.parse(app.redirect_uris_json||"[]");}catch(_){}
        if(!["approved","api_enabled"].includes(app.application_status)||!uris.length||!app.name.trim())return fail("ต้องอนุมัติคำขอ Partner และตรวจ Redirect URI ก่อน");
        for(const uri of uris)if(!oidcNormalizeRedirect(uri))return fail("พบ Redirect URI ที่ไม่ปลอดภัย");
      }
      await run(env,"UPDATE partner_apps SET status=? WHERE id=?",[status,id]);
      const now=new Date().toISOString();
      await run(env,"INSERT INTO notifications (id,user_id,type,title,body,payload_json,created_at) VALUES (?,?,?,?,?,?,?)",
        [uid(),app.owner_user_id,"partner_app_status","สถานะแอปพลิเคชันเปลี่ยนแปลง","แอป "+app.name+" มีสถานะใหม่: "+status,JSON.stringify({app_id:id,status:status}),now]);
      await audit(env,"admin","primary","admin.partner_app.status.updated","partner_app",id,{status:status},request);
      return json({ok:true});
    }
    if (path === "/api/admin/scope-requests" && method === "GET") {
      const adminSession = await requireAdmin(request, env);
      if (!adminSession) return fail("กรุณาเข้าสู่ระบบผู้ดูแล", 401);
      const requests = await all(env, "SELECT r.id,r.purpose,r.status,r.reviewed_at,s.scope,s.category_key,s.risk_level,p.name AS app_name,u.email AS partner_email FROM partner_scope_requests r JOIN scope_catalog s ON s.id=r.scope_id JOIN partner_apps p ON p.id=r.partner_app_id JOIN users u ON u.id=p.owner_user_id ORDER BY r.status,r.id DESC LIMIT 500");
      await audit(env, "admin", "primary", "admin.scope_requests.viewed", "partner_scope_requests", null, { count:requests.length }, request);
      return json({ ok:true, requests:requests });
    }
    if (path.startsWith("/api/admin/scope-requests/") && method === "PATCH") {
      const adminSession = await requireAdmin(request, env);
      if (!adminSession) return fail("กรุณาเข้าสู่ระบบผู้ดูแล", 401);
      const id = path.split("/").pop();
      const b = await bodyJson(request);
      if (b.status !== "approved" && b.status !== "rejected") return fail("กรุณาตรวจสอบสถานะ");
      const item = await first(env, "SELECT id FROM partner_scope_requests WHERE id=?", [id]);
      if (!item) return fail("ไม่พบคำขอ", 404);
      await run(env, "UPDATE partner_scope_requests SET status=?,reviewed_by=?,reviewed_at=? WHERE id=?",
        [b.status, "primary", new Date().toISOString(), id]);
      await audit(env, "admin", "primary", "admin.scope_request.reviewed", "partner_scope_request", id, { status:b.status }, request);
      return json({ ok:true });
    }
    if (path === "/api/admin/audit" && method === "GET") {
      const adminSession = await requireAdmin(request, env);
      if (!adminSession) return fail("กรุณาเข้าสู่ระบบผู้ดูแล", 401);
      const logs = await all(env, "SELECT actor_type,actor_id,action,target_type,target_id,metadata_json,created_at FROM audit_logs ORDER BY created_at DESC LIMIT 200");
      return json({ ok: true, logs: logs });
    }
    if (path === "/api/admin/scopes" && method === "GET") {
      const adminSession = await requireAdmin(request, env);
      if (!adminSession) return fail("กรุณาเข้าสู่ระบบผู้ดูแล", 401);
      const scopes = await all(env, "SELECT id,scope,category_key,title_th,title_en,risk_level,active FROM scope_catalog ORDER BY category_key,scope");
      return json({ ok: true, scopes: scopes });
    }
    if (path.startsWith("/api/admin/scopes/") && method === "PATCH") {
      const adminSession = await requireAdmin(request, env);
      if (!adminSession) return fail("กรุณาเข้าสู่ระบบผู้ดูแล", 401);
      const id = path.split("/").pop();
      const body = await bodyJson(request);
      if (typeof body.active !== "boolean") return fail("กรุณาตรวจสอบสถานะ Scope");
      const scope = await first(env,"SELECT id,scope,active FROM scope_catalog WHERE id=?",[id]);
      if(!scope) return fail("ไม่พบ Scope",404);
      await run(env,"UPDATE scope_catalog SET active=? WHERE id=?",[body.active?1:0,id]);
      await audit(env,"admin","primary","admin.scope.status.updated","scope",id,{scope:scope.scope,old_active:scope.active,new_active:body.active},request);
      return json({ok:true,active:body.active});
    }
    return fail("ไม่พบหน้าที่ร้องขอ", 404);
  } catch (error) {
    console.error("IDCHOICE_REQUEST_ERROR", error && error.message ? error.message : "unknown");
    return fail("ไม่สามารถทำรายการได้", 500);
  }
}
export { encryptProfileValue, decryptProfileValue, readUserDataValue };
export default { fetch: fetchHandler };
