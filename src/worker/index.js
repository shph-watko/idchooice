import { PROFILE_CATEGORIES, PROFILE_FIELD_COUNT } from "../domain/profile-catalog.js";

const JSON_HEADERS = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store",
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin"
};

function jsonResponse(body, status = 200, requestId = crypto.randomUUID(), extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...JSON_HEADERS,
      "x-request-id": requestId,
      ...extraHeaders
    }
  });
}

function getAllowedOrigins(env) {
  return String(env.ALLOWED_ORIGINS || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
}

function corsHeaders(request, env) {
  const origin = request.headers.get("Origin");
  if (!origin || !getAllowedOrigins(env).includes(origin)) return {};
  return {
    "access-control-allow-origin": origin,
    "access-control-allow-methods": "GET, OPTIONS",
    "access-control-allow-headers": "content-type, authorization, x-request-id",
    "access-control-max-age": "600",
    "vary": "Origin"
  };
}

async function getReadiness(env) {
  if (!env.DB || !env.PRIVATE_FILES) {
    return { ready: false };
  }

  await env.DB.prepare("SELECT 1 AS ready").first();
  return { ready: true };
}

async function getProfileCatalog(env) {
  if (!env.DB) throw new Error("database_binding_unavailable");

  const rows = await env.DB.prepare(
    `SELECT
       c.id,
       c.label_th AS labelTh,
       c.label_en AS labelEn,
       c.sort_order AS sortOrder,
       COUNT(f.id) AS fieldCount
     FROM profile_categories c
     LEFT JOIN profile_fields f ON f.category_id = c.id AND f.is_enabled = 1
     WHERE c.is_enabled = 1
     GROUP BY c.id
     ORDER BY c.sort_order ASC`
  ).all();

  return {
    categories: rows.results || [],
    categoryCount: (rows.results || []).length,
    fieldCount: PROFILE_FIELD_COUNT
  };
}

function fallbackHtml() {
  return `<!doctype html>
<html lang="th">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="theme-color" content="#f7f7fb">
  <title>IDCHOICE — Your Identity. Your Choice.</title>
  <style>
    :root{font-family:Inter,"IBM Plex Sans Thai",system-ui,sans-serif;color:#17182b;background:#f7f7fb}
    body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;box-sizing:border-box}
    main{width:min(560px,100%);background:#fff;border:1px solid #e8e8f0;border-radius:24px;padding:36px;box-sizing:border-box;box-shadow:0 24px 70px rgba(29,27,72,.08)}
    .brand{font-weight:750;letter-spacing:-.06em;font-size:28px;color:#3420a7}
    .eyebrow{font-size:11px;letter-spacing:.16em;color:#77758b;margin-top:8px}
    h1{font-size:26px;letter-spacing:-.04em;margin:38px 0 12px}
    p{color:#737487;line-height:1.8;margin:0}
    .rule{height:1px;background:#ececf2;margin:28px 0}
    .status{display:inline-flex;align-items:center;gap:8px;color:#5c4acb;font-size:13px;font-weight:650}
    .dot{width:7px;height:7px;border-radius:50%;background:#7867df}
    footer{font-size:12px;color:#9695a5;margin-top:30px}
  </style>
</head>
<body>
  <main>
    <div class="brand">IDCHOICE</div>
    <div class="eyebrow">YOUR IDENTITY. YOUR CHOICE.</div>
    <div class="rule"></div>
    <div class="status"><span class="dot"></span> กำลังเตรียมระบบ</div>
    <h1>แพลตฟอร์มตัวตนดิจิทัลของคุณ</h1>
    <p>ขณะนี้ IDCHOICE อยู่ระหว่างการพัฒนา กรุณากลับมาใช้งานอีกครั้งเมื่อระบบพร้อมให้บริการ</p>
    <footer>IDCHOICE · Identity Platform</footer>
  </main>
</body>
</html>`;
}

export default {
  async fetch(request, env) {
    const requestId = crypto.randomUUID();
    const url = new URL(request.url);
    const headers = corsHeaders(request, env);

    try {
      if (url.pathname.startsWith("/api/")) {
        if (request.method === "OPTIONS") {
          return new Response(null, { status: 204, headers: { ...headers, "x-request-id": requestId } });
        }

        if (url.pathname === "/api/health" && request.method === "GET") {
          return jsonResponse({ status: "ok", service: "IDCHOICE", requestId }, 200, requestId, headers);
        }

        if (url.pathname === "/api/ready" && request.method === "GET") {
          const readiness = await getReadiness(env);
          return jsonResponse(
            readiness.ready
              ? { status: "ready", requestId }
              : { status: "unavailable", message: "ระบบยังไม่พร้อมให้บริการ", requestId },
            readiness.ready ? 200 : 503,
            requestId,
            headers
          );
        }

        if (url.pathname === "/api/v1/meta/profile-catalog" && request.method === "GET") {
          const catalog = await getProfileCatalog(env);
          return jsonResponse({ success: true, data: catalog, requestId }, 200, requestId, headers);
        }

        return jsonResponse(
          { success: false, message: "ไม่สามารถทำรายการได้", requestId },
          404,
          requestId,
          headers
        );
      }

      if (env.ASSETS && typeof env.ASSETS.fetch === "function") {
        return env.ASSETS.fetch(request);
      }

      return new Response(fallbackHtml(), {
        status: 200,
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "no-store",
          "x-content-type-options": "nosniff",
          "referrer-policy": "strict-origin-when-cross-origin",
          "content-security-policy": "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://i.ibb.co; base-uri 'none'; frame-ancestors 'none'",
          "x-request-id": requestId
        }
      });
    } catch (error) {
      console.error(JSON.stringify({
        event: "request_failed",
        requestId,
        path: url.pathname,
        errorName: error instanceof Error ? error.name : "UnknownError"
      }));

      return jsonResponse(
        { success: false, message: "ไม่สามารถทำรายการได้ กรุณาลองอีกครั้ง", requestId },
        500,
        requestId,
        headers
      );
    }
  }
};
