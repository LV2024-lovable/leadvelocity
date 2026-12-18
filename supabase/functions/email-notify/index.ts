// Melding van een formulier (whitepaper, promptpack, content-upgrade, nieuwsbrief)
// naar ons eigen postvak. Mailt nooit naar een adres uit de aanvraag.
// Env: RESEND_API_KEY, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY (limieten).

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";
import { allow, EMAIL_RE, esc, line, serviceClient } from "../_shared/guard.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};
const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders });
  if (req.method !== 'POST') return json(405, { error: 'Method not allowed' });

  try {
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    if (!resendApiKey) {
      console.error("RESEND_API_KEY ontbreekt");
      return json(500, { error: 'Email is not configured' });
    }

    let body: Record<string, unknown>;
    try { body = await req.json(); } catch { return json(400, { error: 'Invalid JSON' }); }

    const name = line(body.name, 120);
    const company = line(body.company, 160);
    const email = line(body.email, 200);
    const phone = line(body.phone, 40);
    const message = String(body.message ?? "").trim().slice(0, 4000);

    if (!name || !message || !EMAIL_RE.test(email)) return json(400, { error: 'Missing required fields' });

    // De melding gaat naar ons eigen postvak: bij een storing in de controle gaat hij door.
    const verdict = await allow(serviceClient(), "email-notify", req, null, { perIp: [10, 1], global: [300, 24] });
    if (verdict === "limited") return json(429, { error: 'Too many requests' });

    const { data, error } = await new Resend(resendApiKey).emails.send({
      from: "LeadVelocity <info@leadvelocity.nl>",
      to: ["info@leadvelocity.nl"],
      reply_to: email,
      subject: "New Contact Form Submission",
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #1d4ed8;">New Contact Form Submission</h1>
          <p><strong>Name:</strong> ${esc(name)}</p>
          ${company ? `<p><strong>Company:</strong> ${esc(company)}</p>` : ''}
          <p><strong>Email:</strong> ${esc(email)}</p>
          ${phone ? `<p><strong>Phone:</strong> ${esc(phone)}</p>` : ''}
          <p><strong>Message:</strong></p>
          <p style="white-space: pre-wrap;">${esc(message)}</p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend-fout:", error.message);
      return json(500, { error: 'Failed to send email' });
    }
    return json(200, { success: true, data });
  } catch (error) {
    console.error('Fout in email-notify:', (error as Error).message);
    return json(500, { error: 'Failed to send email notification' });
  }
});
