// Aanvraag gratis strategiegesprek (functienaam werkstroomcheck blijft voor de bestaande koppeling).
// Flow: valideer → honeypot → insert (dedupe op request_id) → melding naar info@ → bevestiging naar de aanvrager → 200.
// Deploy (alleen met akkoord): supabase functions deploy werkstroomcheck
// Env: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, RESEND_API_KEY.

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "npm:@supabase/supabase-js@2";
import { Resend } from "npm:resend@2.0.0";
import { z } from "npm:zod@3.23.8";
import { makeSchema } from "./schema.ts";
import { allow } from "../_shared/guard.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};
const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

const schema = makeSchema(z);

// Gelijk houden met src/content/site.ts (contact.calendarUrl, contact.phone).
const CALENDAR_URL = "https://calendar.app.google/9ixF1FviwEDbPi866";
const PHONE = "+31 6 25 47 15 28";
const PHONE_HREF = "tel:+31625471528";

/** Bevestiging aan de aanvrager. Bewust zonder de ingevulde tekst: het formulier mag geen doorgeefluik voor andermans berichten worden. */
function confirmation(name: string, preference: "email" | "bel") {
  const first = name.trim().split(/\s+/)[0].slice(0, 40);
  const via = preference === "bel" ? "telefonisch" : "per mail";
  const text = [
    `Hoi ${first},`,
    "",
    "Bedankt voor je aanvraag voor een gratis strategiegesprek. We hebben hem goed ontvangen.",
    "",
    `Kies direct een moment in onze agenda: ${CALENDAR_URL}`,
    `Doe je dat niet, dan nemen we ${via} contact met je op om een moment af te spreken.`,
    "",
    "In het gesprek van 20 minuten bekijken we welk werk bij jou steeds terugkomt en waar AI tijd kan schelen. Daarna krijg je een kort plan: wat we eerst aanpakken, wat het oplevert en wat de volgende stap is. Het gesprek en het plan zijn gratis.",
    "",
    "Handig, niet verplicht: houd één voorbeeld klaar van het werk dat steeds terugkomt.",
    "",
    "Met vriendelijke groet,",
    "Lead Velocity",
    `leadvelocity.nl · ${PHONE}`,
  ].join("\n");
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#0e0e0e;max-width:560px">
<p>Hoi ${esc(first)},</p>
<p>Bedankt voor je aanvraag voor een gratis strategiegesprek. We hebben hem goed ontvangen.</p>
<p><a href="${CALENDAR_URL}" style="display:inline-block;background:#3a7af2;color:#ffffff;text-decoration:none;padding:12px 20px;border-radius:999px;font-weight:600">Kies direct een moment</a></p>
<p>Doe je dat niet, dan nemen we ${via} contact met je op om een moment af te spreken.</p>
<p>In het gesprek van 20 minuten bekijken we welk werk bij jou steeds terugkomt en waar AI tijd kan schelen. Daarna krijg je een kort plan: wat we eerst aanpakken, wat het oplevert en wat de volgende stap is. Het gesprek en het plan zijn gratis.</p>
<p>Handig, niet verplicht: houd één voorbeeld klaar van het werk dat steeds terugkomt.</p>
<p>Met vriendelijke groet,<br>Lead Velocity<br><a href="https://leadvelocity.nl" style="color:#0e0e0e">leadvelocity.nl</a> · <a href="${PHONE_HREF}" style="color:#0e0e0e">${PHONE}</a></p>
</div>`;
  return { subject: "Je aanvraag voor een gratis strategiegesprek", text, html };
}
const esc = (s: unknown) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  if (req.method !== "POST") return json(405, { ok: false });

  let raw: unknown;
  try { raw = await req.json(); } catch { return json(400, { ok: false, errors: [{ path: [], message: "Ongeldige JSON" }] }); }

  const parsed = schema.safeParse(raw);
  if (!parsed.success) return json(400, { ok: false, errors: parsed.error.issues.map((i: { path: unknown; message: string }) => ({ path: i.path, message: i.message })) });
  const v = parsed.data;

  if (v.website) return json(200, { ok: true }); // honeypot: stil negeren

  const url = Deno.env.get("SUPABASE_URL");
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !key) { console.error("Supabase env ontbreekt"); return json(500, { ok: false }); }
  const db = createClient(url, key);

  // Grens per afzender en in totaal. Bij een storing in de controle gaat de
  // aanvraag door: liever een aanvraag te veel dan een gemiste klant.
  const gate = await allow(db, "werkstroomcheck", req, null, { perIp: [6, 1], global: [200, 24] });
  if (gate === "limited") return json(429, { ok: false });

  const row = {
    request_id: v.request_id, name: v.name, company: v.company, email: v.email,
    category: v.category ?? null, process: v.process ?? null, work: v.work,
    phone: v.phone ?? null, contact_preference: v.contact_preference,
    frequency: v.frequency ?? null, software: v.software ?? null, context: v.context,
  };
  const { data: inserted, error: insertError } = await db
    .from("werkstroomcheck_requests")
    .insert(row)
    .select("owner, next_action, next_action_date")
    .single();
  if (insertError) {
    if (insertError.code === "23505") return json(200, { ok: true, duplicate: true }); // unique request_id
    console.error("Insert mislukt", insertError.message);
    return json(500, { ok: false });
  }

  let notify = "sent";
  try {
    const apiKey = Deno.env.get("RESEND_API_KEY");
    if (!apiKey) throw new Error("RESEND_API_KEY ontbreekt");
    const resend = new Resend(apiKey);
    const lines: [string, unknown][] = [
      ["Naam", v.name], ["Bedrijf", v.company], ["E-mail", v.email], ["Telefoon", v.phone],
      ["Contactvoorkeur", v.contact_preference], ["Categorie", v.category], ["Proces", v.process],
      ["Werk dat terugkomt", v.work], ["Frequentie", v.frequency], ["Software", v.software],
      ["Context", JSON.stringify(v.context)], ["Request-ID", v.request_id],
      ["Eigenaar", inserted?.owner], ["Volgende actie", inserted?.next_action],
      ["Volgende actie op", inserted?.next_action_date],
    ];
    const { error: sendError } = await resend.emails.send({
      from: "Lead Velocity <info@leadvelocity.nl>",
      to: ["info@leadvelocity.nl"],
      reply_to: v.email,
      subject: `Strategiegesprek: ${v.company.replace(/[\r\n]+/g, " ")}`,
      html: `<h2>Nieuwe aanvraag strategiegesprek</h2><table>${lines.filter(([, x]) => x).map(([k, x]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(x)}</td></tr>`).join("")}</table>`,
    });
    if (sendError) throw new Error(sendError.message);
  } catch (e) {
    notify = "failed";
    console.error("Notificatie mislukt", (e as Error).message);
  }
  await db.from("werkstroomcheck_requests").update({ notify_status: notify }).eq("request_id", v.request_id);

  // Bevestiging aan de aanvrager; een fout hier blokkeert de aanvraag niet.
  // Hooguit twee per adres per dag, en alleen als de controle slaagt: deze mail
  // gaat naar een adres uit de aanvraag.
  try {
    const confirmGate = await allow(db, "werkstroomcheck-bevestiging", req, v.email, { perEmail: [2, 24], global: [200, 24] });
    if (confirmGate !== "ok") throw new Error(`limiet (${confirmGate})`);
    const apiKey = Deno.env.get("RESEND_API_KEY");
    if (!apiKey) throw new Error("RESEND_API_KEY ontbreekt");
    const c = confirmation(v.name, v.contact_preference);
    const { error: confirmError } = await new Resend(apiKey).emails.send({
      from: "Lead Velocity <info@leadvelocity.nl>",
      to: [v.email],
      reply_to: "info@leadvelocity.nl",
      subject: c.subject,
      html: c.html,
      text: c.text,
    });
    if (confirmError) throw new Error(confirmError.message);
  } catch (e) {
    console.error("Bevestiging mislukt", (e as Error).message);
  }

  return json(200, { ok: true });
});
