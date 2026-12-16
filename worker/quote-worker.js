import { EmailMessage } from "cloudflare:email";

/**
 * Vessa Pharma — Cloudflare Worker for Direct Quote Form Submission (/api/quote)
 * Uses native Cloudflare Email Routing (`SEND_EMAIL` binding) — 100% free, zero SMTP keys.
 */
const ALLOWED_ORIGINS = [
  "https://www.vessapharma.com",
  "https://vessapharma.com",
];

function encodeHeaderUTF8(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return `=?UTF-8?B?${btoa(bin)}?=`;
}

function sanitize(val, max = 1000) {
  return String(val || "").replace(/\r/g, "").trim().slice(0, max);
}

function buildMime({ from, to, replyTo, subject, body }) {
  const headers = [
    `From: Vessa Pharma Web <${from}>`,
    `To: <${to}>`,
    `Subject: ${encodeHeaderUTF8(subject)}`,
    `Date: ${new Date().toUTCString()}`,
    `Message-ID: <${crypto.randomUUID()}@vessapharma.com>`,
    `MIME-Version: 1.0`,
    `Content-Type: text/plain; charset=UTF-8`,
    `Content-Transfer-Encoding: 8bit`,
  ];
  if (replyTo) headers.splice(2, 0, `Reply-To: ${replyTo}`);
  return headers.join("\r\n") + "\r\n\r\n" + body;
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const corsOrigin = ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
    const corsHeaders = {
      "Access-Control-Allow-Origin": corsOrigin,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (request.method !== "POST") {
      return Response.json({ ok: false, error: "Method not allowed" }, { status: 405, headers: corsHeaders });
    }

    let data;
    try {
      data = await request.json();
    } catch {
      return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400, headers: corsHeaders });
    }

    // Silent honeypot check against spam bots
    if (data.website && String(data.website).trim().length > 0) {
      return Response.json({ ok: true }, { status: 200, headers: corsHeaders });
    }

    const contact = sanitize(data.contact, 200);
    if (!contact) {
      return Response.json({ ok: false, error: "Contact info required" }, { status: 400, headers: corsHeaders });
    }

    const lang = sanitize(data.lang, 10) || "tr";
    const name = sanitize(data.name, 160) || "Belirtilmedi";
    const model = sanitize(data.model, 200);
    const categories = sanitize(data.categories, 300);
    const quantity = sanitize(data.quantity, 160);
    const extras = sanitize(data.extras, 400);
    const notes = sanitize(data.notes, 2000);
    const pageUrl = sanitize(data.pageUrl, 300);

    const fromAddr = env.FROM_EMAIL || "noreply@vessapharma.com";
    const toAddr = env.TO_EMAIL || "info@vessapharma.com";
    const envelopeTo = env.DEST_EMAIL || toAddr;
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);

    const subject = `[Vessa Pharma Teklif · ${lang.toUpperCase()}] ${name} — ${quantity}`;
    const body = [
      `Yeni Fason Üretim Teklif Talebi (vessapharma.com)`,
      `==================================================`,
      `Ad / Marka       : ${name}`,
      `İletişim         : ${contact}`,
      `Üretim Modeli    : ${model}`,
      `Ürün Grupları    : ${categories}`,
      `Tahmini Adet     : ${quantity}`,
      `Ek Destekler     : ${extras}`,
      `Dil / Kaynak     : ${lang.toUpperCase()} (${pageUrl})`,
      ``,
      `Proje Notu:`,
      notes || "(Not eklenmedi)",
    ].join("\r\n");

    try {
      const rawMime = buildMime({
        from: fromAddr,
        to: toAddr,
        replyTo: isEmail ? contact : "",
        subject,
        body,
      });
      const msg = new EmailMessage(fromAddr, envelopeTo, rawMime);
      await env.SEND_EMAIL.send(msg);
      return Response.json({ ok: true }, { status: 200, headers: corsHeaders });
    } catch (err) {
      console.error("send_email failed:", err && (err.message || String(err)));
      return Response.json(
        { ok: false, error: "Email delivery failed" },
        { status: 502, headers: corsHeaders }
      );
    }
  },
};
