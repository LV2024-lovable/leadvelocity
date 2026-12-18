// Auto-respond Edge Function
// Sends an asset-specific welcome email to the user who just submitted a form.
// Called in parallel with email-notify (which notifies Bart).
//
// Deploy with: supabase functions deploy auto-respond-asset
// Required env: RESEND_API_KEY (already set for email-notify)

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";
import { allow, EMAIL_RE, line, serviceClient } from "../_shared/guard.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

type AssetType =
  | "tips_tricks"
  | "newsletter"
  | "whitepaper_groothandel"
  | "whitepaper_maakindustrie"
  | "whitepaper_transport"
  | "prompts_groothandel"
  | "prompts_maakindustrie"
  | "prompts_transport"
  | "ai_readiness_assessment"
  | "contact";

const BASE_URL = "https://www.leadvelocity.nl";

type TemplateContext = {
  name: string;
  email: string;
  extra?: Record<string, string>;
};

// ============================================================
// EMAIL TEMPLATES PER ASSET
// ============================================================

const templates: Record<
  AssetType,
  (ctx: TemplateContext) => { subject: string; html: string; text: string }
> = {
  tips_tricks: ({ name }) => ({
    subject: "Jouw 20 AI-tips zijn binnen",
    html: wrap(`
      <p>Hi ${esc(name)},</p>
      <p>Hier is je PDF: <a href="${BASE_URL}/downloads/tips-en-tricks-2026.pdf">20 AI-tips voor Nederlandse organisaties</a>.</p>
      <p>Vijf hoofdstukken, 20 tips, 25 pagina's. Lees 'm rustig door — er staan er zeker een paar tussen die je vandaag al kan toepassen.</p>
      <p><strong>Wat doe je hierna?</strong></p>
      <ul>
        <li>Wil je zien hoe jouw organisatie scoort op AI-readiness? <a href="${BASE_URL}/ai-readiness-assessment">Doe de Assessment</a> (5 min, persoonlijk rapport).</li>
        <li>Dieper in jouw sector duiken? Bekijk de <a href="${BASE_URL}/bronnen">whitepapers per sector</a>.</li>
      </ul>
      <p>Veel leesplezier.</p>
      <p>— Bart<br />Leadvelocity</p>
    `),
    text: `Hi ${name},

Hier is je PDF met 20 AI-tips:
${BASE_URL}/downloads/tips-en-tricks-2026.pdf

Wat doe je hierna?
- Doe de AI-Readiness Assessment: ${BASE_URL}/ai-readiness-assessment
- Bekijk sector-whitepapers: ${BASE_URL}/bronnen

Veel leesplezier.

— Bart
Leadvelocity`,
  }),

  newsletter: ({ name }) => ({
    subject: "Welkom bij de maandelijkse AI-briefing",
    html: wrap(`
      <p>Hi ${esc(name)},</p>
      <p>Welkom. Eén keer per maand ontvang je een doordachte analyse over AI in de Nederlandse industrie — met sector-benchmarks, use-cases en eerlijke observaties.</p>
      <p>Als welkom alvast dit: onze <a href="${BASE_URL}/downloads/tips-en-tricks-2026.pdf">20 AI-tips-PDF</a> — 25 pagina's praktische wijsheid uit onze dagelijkse praktijk.</p>
      <p>De eerste officiële editie komt op de eerste maandag van volgende maand. Tot dan.</p>
      <p>— Bart<br />Leadvelocity</p>
    `),
    text: `Hi ${name},

Welkom bij de Leadvelocity AI-briefing. Eén keer per maand, doordachte analyses.

Als welkom: de 20 AI-tips PDF ${BASE_URL}/downloads/tips-en-tricks-2026.pdf

Eerste editie komt eerste maandag van volgende maand.

— Bart
Leadvelocity`,
  }),

  whitepaper_groothandel: ({ name }) => ({
    subject: "Jouw whitepaper: AI in NL Technische Groothandel",
    html: wrap(`
      <p>Hi ${esc(name)},</p>
      <p>Hier is de whitepaper: <a href="${BASE_URL}/downloads/whitepaper-groothandel-2026.pdf">AI in de Nederlandse Technische Groothandel 2026</a> (25 pagina's).</p>
      <p>Wat er in staat:</p>
      <ul>
        <li>15 AI-use-cases met ROI-ranges</li>
        <li>3 scenario-cases (€10M / €30M / €75M groothandel)</li>
        <li>12-maanden implementatie-roadmap</li>
        <li>WBSO-subsidiegids voor AI-projecten 2026</li>
      </ul>
      <p><strong>Meest gestelde vervolgvragen:</strong></p>
      <p>Veel lezers vragen zich na deze whitepaper af: "Waar staan wij nu, en wat past bij onze specifieke situatie?" Daar hebben we iets voor gebouwd: de <a href="${BASE_URL}/ai-readiness-assessment">AI-Readiness Assessment</a>. Duurt 5 minuten, geeft een persoonlijk rapport met aanbevolen vervolgstappen.</p>
      <p>Of plan direct een gesprek als je concreet wilt sparren: <a href="${BASE_URL}/#contact">leadvelocity.nl/#contact</a></p>
      <p>— Bart<br />Leadvelocity</p>
    `),
    text: `Hi ${name},

Whitepaper: ${BASE_URL}/downloads/whitepaper-groothandel-2026.pdf

Inhoud:
- 15 AI-use-cases met ROI-ranges
- 3 scenario-cases
- 12-maanden roadmap
- WBSO-subsidiegids

Vervolg: doe de AI-Readiness Assessment: ${BASE_URL}/ai-readiness-assessment
Of plan gesprek: ${BASE_URL}/#contact

— Bart
Leadvelocity`,
  }),

  whitepaper_maakindustrie: ({ name }) => ({
    subject: "Jouw whitepaper: AI voor NL Maakindustrie",
    html: wrap(`
      <p>Hi ${esc(name)},</p>
      <p>Hier is de whitepaper: <a href="${BASE_URL}/downloads/whitepaper-maakindustrie-2026.pdf">AI voor Nederlandse Maakindustrie 2026</a> (25 pagina's).</p>
      <p>Wat er in staat:</p>
      <ul>
        <li>12 AI-use-cases specifiek voor NL-maakbedrijven</li>
        <li>OEE-roadmap: van 60% naar 78%</li>
        <li>Predictive maintenance, shop-floor copilot, CSRD-automation</li>
        <li>Scenario's voor €15M / €35M / €80M maakbedrijven</li>
      </ul>
      <p><strong>Vervolgstap:</strong> doe de <a href="${BASE_URL}/ai-readiness-assessment">AI-Readiness Assessment</a> (5 min, persoonlijk rapport) of <a href="${BASE_URL}/#contact">plan een gesprek</a>.</p>
      <p>— Bart<br />Leadvelocity</p>
    `),
    text: `Hi ${name},

Whitepaper: ${BASE_URL}/downloads/whitepaper-maakindustrie-2026.pdf

Vervolg:
- AI-Readiness Assessment: ${BASE_URL}/ai-readiness-assessment
- Gesprek plannen: ${BASE_URL}/#contact

— Bart
Leadvelocity`,
  }),

  whitepaper_transport: ({ name }) => ({
    subject: "Jouw whitepaper: AI voor NL Transport & Logistiek",
    html: wrap(`
      <p>Hi ${esc(name)},</p>
      <p>Hier is de whitepaper: <a href="${BASE_URL}/downloads/whitepaper-transport-2026.pdf">AI voor Nederlandse Transport & Logistiek 2026</a> (25 pagina's).</p>
      <p>Wat er in staat:</p>
      <ul>
        <li>Vrachtwagenheffing 1 juli 2026: impact-analyse per vlootgrootte</li>
        <li>15 AI-use-cases voor NL-transport</li>
        <li>CSRD scope-3 automation blueprint</li>
        <li>Scenario's voor pallet / FTL / 3PL</li>
      </ul>
      <p><strong>Vervolgstap:</strong> doe de <a href="${BASE_URL}/ai-readiness-assessment">AI-Readiness Assessment</a> of <a href="${BASE_URL}/#contact">plan een gesprek</a>.</p>
      <p>— Bart<br />Leadvelocity</p>
    `),
    text: `Hi ${name},

Whitepaper: ${BASE_URL}/downloads/whitepaper-transport-2026.pdf

Vervolg:
- AI-Readiness Assessment: ${BASE_URL}/ai-readiness-assessment
- Gesprek: ${BASE_URL}/#contact

— Bart
Leadvelocity`,
  }),

  prompts_groothandel: ({ name }) => ({
    subject: "Jouw Prompt & Template Pack — Groothandel",
    html: wrap(`
      <p>Hi ${esc(name)},</p>
      <p>Hier is je pack: <a href="${BASE_URL}/downloads/prompts-groothandel-2026.pdf">Prompt & Template Pack — Technische Groothandel</a>.</p>
      <p>12 getoetste AI-prompts voor binnendienst, sales en inkoop. Plus 8 templates (Excel/Word) voor offerte, CRM en supplier-scoring.</p>
      <p><strong>Tip:</strong> begin met prompt #1 (RFQ-interpretatie). Dat is de snelste win voor binnendienst-teams die dagelijks klant-aanvragen verwerken.</p>
      <p>Wil je dit ingebouwd zien als een echte AI-assistent in Outlook/Teams? <a href="${BASE_URL}/#contact">Plan een gesprek</a> — dan bouwen we 'm specifiek voor jullie productcatalogus.</p>
      <p>— Bart<br />Leadvelocity</p>
    `),
    text: `Hi ${name},

Pack: ${BASE_URL}/downloads/prompts-groothandel-2026.pdf

12 prompts + 8 templates voor binnendienst, sales, inkoop.

Tip: begin met prompt #1 (RFQ-interpretatie).

Wil je dit als AI-assistent ingebouwd? Plan gesprek: ${BASE_URL}/#contact

— Bart
Leadvelocity`,
  }),

  prompts_maakindustrie: ({ name }) => ({
    subject: "Jouw Prompt & Template Pack — Maakindustrie",
    html: wrap(`
      <p>Hi ${esc(name)},</p>
      <p>Hier is je pack: <a href="${BASE_URL}/downloads/prompts-maakindustrie-2026.pdf">Prompt & Template Pack — Maakindustrie</a>.</p>
      <p>12 prompts + 7 templates voor werkvoorbereiding, kwaliteit, engineering en shop-floor.</p>
      <p><strong>Tip:</strong> begin met de Shop-Floor Copilot-prompt. Kennis van senior-operators wordt doorzoekbaar voor junioren — onmiddellijke onboarding-versnelling.</p>
      <p>Wil je dit gebouwd zien als een AI-assistent op jullie shop-floor? <a href="${BASE_URL}/#contact">Plan een gesprek</a>.</p>
      <p>— Bart<br />Leadvelocity</p>
    `),
    text: `Hi ${name},

Pack: ${BASE_URL}/downloads/prompts-maakindustrie-2026.pdf

12 prompts + 7 templates.

Gesprek: ${BASE_URL}/#contact

— Bart
Leadvelocity`,
  }),

  prompts_transport: ({ name }) => ({
    subject: "Jouw Prompt & Template Pack — Transport",
    html: wrap(`
      <p>Hi ${esc(name)},</p>
      <p>Hier is je pack: <a href="${BASE_URL}/downloads/prompts-transport-2026.pdf">Prompt & Template Pack — Transport & Logistiek</a>.</p>
      <p>10 prompts + 7 templates voor planners, customer service en fleet management.</p>
      <p><strong>Tip:</strong> begin met de Planner Copilot-prompt en de CSRD-rapport-prompt — grote verladers vragen dat rapport nu al, dus directe waarde.</p>
      <p>Wil je de CSRD-automation ingebouwd? <a href="${BASE_URL}/#contact">Plan een gesprek</a>.</p>
      <p>— Bart<br />Leadvelocity</p>
    `),
    text: `Hi ${name},

Pack: ${BASE_URL}/downloads/prompts-transport-2026.pdf

10 prompts + 7 templates.

Gesprek: ${BASE_URL}/#contact

— Bart
Leadvelocity`,
  }),

  ai_readiness_assessment: ({ name, extra }) => {
    const score = extra?.score ?? "?";
    const band = extra?.band ?? "";
    const sector = extra?.sector ?? "jullie sector";
    const strongest = extra?.strongestDimension ?? "";
    const weakest = extra?.weakestDimension ?? "";
    const useCaseTitle = extra?.recommendedUseCaseTitle ?? "";
    const useCaseDescription = extra?.recommendedUseCaseDescription ?? "";
    return {
      subject: `Jouw AI-Readiness score: ${score}/100 — ${band}`,
      html: wrap(`
        <p>Hi ${esc(name)},</p>
        <p>Hier is jullie AI-Readiness uitslag, afgestemd op <strong>${esc(sector)}</strong>.</p>
        <div style="padding:20px;border-radius:12px;background:#f5f7f0;border:1px solid #c8ff0033;margin:20px 0">
          <div style="font-size:44px;font-weight:700;color:#6a9000;line-height:1">${esc(score)}<span style="font-size:20px;color:#888">/100</span></div>
          <div style="font-size:18px;font-weight:600;margin-top:6px">${esc(band)}</div>
        </div>
        <p><strong>Sterkste dimensie:</strong> ${esc(strongest)}<br/>
        <strong>Grootste rem:</strong> ${esc(weakest)}</p>
        ${useCaseTitle ? `<p><strong>Meest logische eerste toepassing:</strong> ${esc(useCaseTitle)}<br/><em>${esc(useCaseDescription)}</em></p>` : ""}
        <p>Het complete rapport met 30-dagen-advies en sector-specifieke aanbevelingen staat op <a href="${BASE_URL}/ai-readiness-assessment/resultaat">jullie result-pagina</a> (gebruik dezelfde browser) en is ook via deze mail terug te vinden.</p>
        <p><strong>Wat zou de logische volgende stap zijn?</strong></p>
        <ul>
          <li>Wil je hier gericht over sparren? <a href="${BASE_URL}/ai-ops-audit">Bekijk de AI Ops Audit</a> — 2 weken, vaste prijs, geschreven rapport.</li>
          <li>Nog inspiratie verzamelen? <a href="${BASE_URL}/downloads/tips-en-tricks-2026.pdf">Download de 20 AI-tips-PDF</a>.</li>
          <li>Dieper in jullie sector duiken? <a href="${BASE_URL}/bronnen">Bekijk de sector-whitepapers</a>.</li>
        </ul>
        <p>Veel sterkte met de volgende stap.</p>
        <p>— Team Leadvelocity</p>
      `),
      text: `Hi ${name},

AI-Readiness uitslag voor ${sector}:
Score: ${score}/100 — ${band}

Sterkste dimensie: ${strongest}
Grootste rem: ${weakest}
${useCaseTitle ? `\nMeest logische eerste toepassing: ${useCaseTitle}\n${useCaseDescription}\n` : ""}

Volledige uitslag terugzien: ${BASE_URL}/ai-readiness-assessment/resultaat

Volgende stap:
- AI Ops Audit (2 weken, vaste prijs): ${BASE_URL}/ai-ops-audit
- 20 AI-tips PDF: ${BASE_URL}/downloads/tips-en-tricks-2026.pdf
- Sector-whitepapers: ${BASE_URL}/bronnen

Veel sterkte met de volgende stap.

— Team Leadvelocity`,
    };
  },

  contact: ({ name }) => ({
    subject: "Bedankt voor je bericht — ik reageer binnen 1 werkdag",
    html: wrap(`
      <p>Hi ${esc(name)},</p>
      <p>Je bericht is binnen. Ik reageer binnen één werkdag persoonlijk.</p>
      <p>Intussen, voor de niet-dringende nieuwsgierigheid:</p>
      <ul>
        <li><a href="${BASE_URL}/ai-readiness-assessment">Doe de AI-Readiness Assessment</a> (5 min, persoonlijk rapport)</li>
        <li><a href="${BASE_URL}/downloads/tips-en-tricks-2026.pdf">Download de 20 AI-tips-PDF</a></li>
      </ul>
      <p>Tot snel.</p>
      <p>— Bart<br />Leadvelocity</p>
    `),
    text: `Hi ${name},

Je bericht is binnen. Ik reageer binnen één werkdag.

Intussen:
- AI-Readiness Assessment: ${BASE_URL}/ai-readiness-assessment
- 20 AI-tips PDF: ${BASE_URL}/downloads/tips-en-tricks-2026.pdf

Tot snel.

— Bart
Leadvelocity`,
  }),
};

// ============================================================
// HELPERS
// ============================================================

function esc(s: string | undefined): string {
  if (!s) return "";
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// De naam en de extra velden komen uit de aanvraag en belanden in een mail aan
// een derde. Daarom: kort, één regel, en geen links.
const LINK_RE = /(:\/\/|www\.|\.[a-z]{2,}\/)/i;

function cleanName(value: unknown): string {
  const name = line(value, 60);
  return !name || LINK_RE.test(name) ? "daar" : name;
}

function cleanExtra(value: unknown): Record<string, string> {
  const out: Record<string, string> = {};
  if (!value || typeof value !== "object") return out;
  for (const [key, raw] of Object.entries(value as Record<string, unknown>).slice(0, 12)) {
    const text = line(raw, 160);
    if (text && !LINK_RE.test(text)) out[key] = text;
  }
  if (out.score !== undefined && !/^(100|[0-9]{1,2})$/.test(out.score)) delete out.score;
  return out;
}

function wrap(content: string): string {
  return `
<!DOCTYPE html>
<html lang="nl">
<head><meta charset="UTF-8" /></head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px; color: #1a1a1a; line-height: 1.6;">
  <div style="margin-bottom: 30px;">
    <span style="font-size: 20px; font-weight: 700; color: #1a1a1a;">Lead</span><span style="font-size: 20px; font-weight: 700; color: #7BA512;">velocity</span>
  </div>
  <div style="font-size: 16px; color: #333;">
    ${content}
  </div>
  <hr style="border: none; border-top: 1px solid #eee; margin: 40px 0 20px;" />
  <div style="font-size: 12px; color: #999; line-height: 1.6;">
    <p>Leadvelocity · Jouw AI operations partner · <a href="https://www.leadvelocity.nl" style="color: #999;">leadvelocity.nl</a> · +31 6 25 47 15 28</p>
    <p>Je ontvangt deze e-mail omdat je op leadvelocity.nl iets hebt aangevraagd. <a href="mailto:info@leadvelocity.nl?subject=Uitschrijven" style="color: #999;">Uitschrijven</a> kan altijd door te reageren op deze mail.</p>
  </div>
</body>
</html>`;
}

// ============================================================
// MAIN HANDLER
// ============================================================

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 405,
    });
  }

  try {
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    if (!resendApiKey) {
      return new Response(
        JSON.stringify({ error: "Email is not configured" }),
        {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
          status: 500,
        },
      );
    }

    let body: Record<string, unknown>;
    try { body = await req.json(); } catch { body = {}; }

    const email = line(body.email, 200).toLowerCase();
    const assetType = line(body.assetType, 60) as AssetType;
    if (!EMAIL_RE.test(email) || !assetType) {
      return new Response(
        JSON.stringify({ error: "Missing required fields: email, assetType" }),
        {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
          status: 400,
        },
      );
    }

    const template = Object.hasOwn(templates, assetType) ? templates[assetType] : undefined;
    if (!template) {
      return new Response(
        JSON.stringify({ error: "Unknown assetType" }),
        {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
          status: 400,
        },
      );
    }

    // Deze mail gaat naar een adres uit de aanvraag. Zonder geslaagde controle
    // versturen we niets, zodat de functie niet te misbruiken is om anderen te mailen.
    const verdict = await allow(serviceClient(), "auto-respond-asset", req, email, {
      perEmail: [3, 24],
      perIp: [8, 1],
      global: [150, 24],
    });
    if (verdict !== "ok") {
      return new Response(
        JSON.stringify({ error: verdict === "limited" ? "Too many requests" : "Temporarily unavailable" }),
        {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
          status: verdict === "limited" ? 429 : 503,
        },
      );
    }

    const { subject, html, text } = template({
      name: cleanName(body.name),
      email,
      extra: cleanExtra(body.extra),
    });

    const resend = new Resend(resendApiKey);
    const result = await resend.emails.send({
      from: "Leadvelocity <info@leadvelocity.nl>",
      to: [email],
      reply_to: "info@leadvelocity.nl",
      subject,
      html,
      text,
    });

    if (result.error) console.error("Resend-fout:", result.error.message);

    return new Response(
      JSON.stringify({ success: true, messageId: result.data?.id }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      },
    );
  } catch (err) {
    console.error("auto-respond-asset error:", err);
    return new Response(
      JSON.stringify({ error: "Failed to send" }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 500,
      },
    );
  }
});
