// Edge Function niche-intake: aanvragen vanuit de nichecheck (gids per mail of gesprek).
// Alle logica staat in core.ts; dit bestand koppelt Supabase, de limieten (_shared/guard.ts) en Resend.
//
// Deploy ALLEEN met akkoord van Bart, na `supabase db push` van 20261223120000_niche_requests.sql:
//   supabase functions deploy niche-intake --no-verify-jwt
// Env: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, RESEND_API_KEY,
//      NICHE_MAIL_MODE = "off" (standaard: niets versturen, jobs op skipped_testmode) | "live",
//      ALLOWED_ORIGINS = komma-gescheiden lijst (standaard https://leadvelocity.nl).

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";
import { z } from "npm:zod@3.23.8";
import { allow, serviceClient } from "../_shared/guard.ts";
import { makeHandler, type Manifest } from "./core.ts";
import manifest from "./manifest.json" with { type: "json" };

// Gelijk houden met src/content/site.ts (contact.calendarUrl, SITE_URL).
const CALENDAR_URL = "https://calendar.app.google/9ixF1FviwEDbPi866";
const SITE_URL = "https://leadvelocity.nl";
const NOTIFY_TO = "info@leadvelocity.nl";
const MAX_BODY = 16_000;

const handle = makeHandler(manifest as Manifest, z);
const origins = (Deno.env.get("ALLOWED_ORIGINS") ?? SITE_URL).split(",").map((s) => s.trim()).filter(Boolean);

serve(async (req) => {
  // CORS beperkt tot eigen origins. CORS is geen authenticatie; de limieten en validatie doen het werk.
  const origin = req.headers.get("origin") ?? "";
  const cors = {
    "Access-Control-Allow-Origin": origins.includes(origin) ? origin : origins[0],
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Vary": "Origin",
  };
  const json = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });
  if (req.method === "OPTIONS") return new Response(null, { headers: cors });
  if (req.method !== "POST") return json(405, { ok: false });

  const text = await req.text();
  if (text.length > MAX_BODY) return json(413, { ok: false });
  let raw: unknown;
  try { raw = JSON.parse(text); } catch { return json(400, { ok: false }); }

  const db = serviceClient();
  if (!db) { console.error("Supabase env ontbreekt"); return json(503, { ok: false }); }
  const apiKey = Deno.env.get("RESEND_API_KEY");
  const mailMode = Deno.env.get("NICHE_MAIL_MODE") === "live" && apiKey ? "live" : "off";

  const res = await handle(raw, {
    mailMode,
    siteUrl: SITE_URL,
    calendarUrl: CALENDAR_URL,
    notifyTo: NOTIFY_TO,
    now: () => new Date(),
    gateRequest: () => allow(db, "niche-intake", req, null, { perIp: [6, 1], global: [300, 24] }),
    gateRecipient: (email) => allow(db, "niche-intake-mail", req, email, { perEmail: [2, 24], global: [200, 24] }),
    insertRequest: async (row) => {
      const { error } = await db.from("niche_requests").insert(row);
      if (!error) return "inserted";
      if (error.code === "23505") return "duplicate";
      console.error("Insert mislukt", error.code);
      return "error";
    },
    insertJobs: async (jobs) => {
      const { error } = await db.from("request_jobs").insert(jobs);
      return !error;
    },
    updateJob: async (key, patch) => {
      await db.from("request_jobs").update({ ...patch, updated_at: new Date().toISOString() }).eq("idempotency_key", key);
    },
    sendMail: async (m) => {
      const { data, error } = await new Resend(apiKey!).emails.send({
        from: "Lead Velocity <info@leadvelocity.nl>", to: [m.to], reply_to: m.replyTo, subject: m.subject, html: m.html, text: m.text,
      });
      if (error) throw new Error(error.message);
      return { id: data?.id ?? null };
    },
    log: (msg) => console.error(msg),
  });
  return json(res.status, res.body);
});
