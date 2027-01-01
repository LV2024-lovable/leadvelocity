// Kern van de Edge Function niche-intake (build brief §8). Zonder Deno- of npm-imports: database, limieten en mail
// worden ingevoerd, zodat deze logica met nepdiensten te testen is (core.test.ts) en index.ts alleen bedrading is.
//
// Flow: valideer → honeypot → limiet per afzender → aanbevelingen opnieuw berekenen → opslaan (uniek op request_id)
// → mailtaken aanmaken → alleen in live-modus versturen. 201 pas na een echte opslag; een mailfout maakt de aanvraag
// niet ongedaan. Een dubbele aanvraag verstuurt niets opnieuw.
//
// Terugbelverzoek (intent "callback", restaurantlanding 2027-01-01): geen checkantwoorden en geen e-mailadres, wel
// naam, bedrijf, telefoon en een optioneel klusje. Geen aanbevelingen en geen mail naar de aanvrager; alleen de
// interne melding.
import { recommend, type ManifestNiche } from "./recommend.ts";
import { makeNicheSchema, type Intent } from "./schema.ts";

export type NicheMeta = { name: string; guidePath: string; guideTitle: string; useCaseTitles: Record<string, string> };
export type Manifest = { niches: ManifestNiche[]; meta: Record<string, NicheMeta> };

export type JobKind = "internal_notify" | "guide_email" | "session_confirm";
export type JobStatus = "pending" | "sent" | "failed" | "uncertain" | "skipped_testmode" | "skipped_limit";
export type MailMode = "off" | "live";
export type Verdict = "ok" | "limited" | "error";
export type Mail = { to: string; replyTo?: string; subject: string; text: string; html: string };

export type Deps = {
  mailMode: MailMode;
  siteUrl: string;
  calendarUrl: string | null;
  notifyTo: string;
  now: () => Date;
  /** Limiet per afzender (IP) voor de functie zelf. */
  gateRequest: () => Promise<Verdict>;
  /** Limiet per ontvanger voor mail naar een adres uit de aanvraag. Moet "ok" zijn om te mogen versturen. */
  gateRecipient: (email: string) => Promise<Verdict>;
  insertRequest: (row: Record<string, unknown>) => Promise<"inserted" | "duplicate" | "error">;
  insertJobs: (jobs: { request_id: string; kind: JobKind; idempotency_key: string }[]) => Promise<boolean>;
  updateJob: (key: string, patch: { status: JobStatus; attempts?: number; last_safe_error?: string | null; provider_id?: string | null }) => Promise<void>;
  sendMail: (m: Mail) => Promise<{ id: string | null }>;
  log: (msg: string) => void;
};

export type Response = { status: number; body: Record<string, unknown> };

const esc = (s: unknown) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
// deno-lint-ignore no-control-regex
// eslint-disable-next-line no-control-regex
const oneLine = (s: unknown, max: number) => String(s ?? "").replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, max);
const firstName = (name?: string) => oneLine(name, 120).split(/\s+/)[0]?.slice(0, 40) ?? "";

/** Vaste sjablonen; geen vrije tekst uit de aanvraag behalve een geëscapete voornaam (brief §8, §9). */
export function guideMail(meta: NicheMeta, siteUrl: string, calendarUrl: string | null, name?: string): Omit<Mail, "to"> {
  const first = firstName(name);
  const link = `${siteUrl}${meta.guidePath}`;
  const greeting = first ? `Hoi ${first},` : "Hoi,";
  const text = [
    greeting, "",
    `Hierbij de gids met zeven processen voor ${meta.name.toLowerCase()}. Je kunt de gids hier downloaden: ${link}`, "",
    ...(calendarUrl ? [`Als je wilt bespreken welke oplossing bij je bedrijf past, kun je hier een gesprek plannen: ${calendarUrl}`, ""] : []),
    "Lead Velocity · leadvelocity.nl",
  ].join("\n");
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#0e0e0e;max-width:560px">
<p>${esc(greeting)}</p>
<p>Hierbij de gids met zeven processen voor ${esc(meta.name.toLowerCase())}.</p>
<p><a href="${esc(link)}" style="display:inline-block;background:#3a7af2;color:#ffffff;text-decoration:none;padding:12px 20px;border-radius:999px;font-weight:600">Download de gids</a></p>
${calendarUrl ? `<p>Als je wilt bespreken welke oplossing bij je bedrijf past, kun je <a href="${esc(calendarUrl)}" style="color:#0e0e0e">hier een gesprek plannen</a>.</p>` : ""}
<p>Lead Velocity · <a href="https://leadvelocity.nl" style="color:#0e0e0e">leadvelocity.nl</a></p>
</div>`;
  return { subject: `Je gids voor ${meta.name.toLowerCase()}`, text, html };
}

export function sessionMail(meta: NicheMeta, calendarUrl: string | null, preference: "email" | "bel", name?: string): Omit<Mail, "to"> {
  const first = firstName(name);
  const greeting = first ? `Hoi ${first},` : "Hoi,";
  const via = preference === "bel" ? "telefonisch" : "per mail";
  const text = [
    greeting, "",
    "Bedankt voor je aanvraag voor een gratis gesprek. We hebben hem goed ontvangen.", "",
    ...(calendarUrl ? [`Kies direct een moment in onze agenda: ${calendarUrl}`, `Doe je dat niet, dan nemen we ${via} contact met je op.`] : [`We nemen ${via} contact met je op om een moment af te spreken.`]), "",
    `In het gesprek van 20 minuten kijken we naar je drie aanbevelingen uit de check voor ${meta.name.toLowerCase()}. Het gesprek en het korte plan zijn gratis.`, "",
    "Lead Velocity · leadvelocity.nl",
  ].join("\n");
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#0e0e0e;max-width:560px">
<p>${esc(greeting)}</p>
<p>Bedankt voor je aanvraag voor een gratis gesprek. We hebben hem goed ontvangen.</p>
${calendarUrl ? `<p><a href="${esc(calendarUrl)}" style="display:inline-block;background:#3a7af2;color:#ffffff;text-decoration:none;padding:12px 20px;border-radius:999px;font-weight:600">Kies direct een moment</a></p><p>Doe je dat niet, dan nemen we ${via} contact met je op.</p>` : `<p>We nemen ${via} contact met je op om een moment af te spreken.</p>`}
<p>In het gesprek van 20 minuten kijken we naar je drie aanbevelingen uit de check voor ${esc(meta.name.toLowerCase())}. Het gesprek en het korte plan zijn gratis.</p>
<p>Lead Velocity · <a href="https://leadvelocity.nl" style="color:#0e0e0e">leadvelocity.nl</a></p>
</div>`;
  return { subject: "Je aanvraag voor een gratis gesprek", text, html };
}

/** Interne melding: minimale persoonsgegevens, alle waarden geëscapet. */
export function internalMail(meta: NicheMeta, intent: Intent, row: Record<string, unknown>, recs: { useCaseId: string; fit: string }[]): Omit<Mail, "to"> {
  const label = intent === "session_request" ? "Gesprek aangevraagd" : intent === "callback" ? "Terugbelverzoek" : "Gids per mail";
  const lines: [string, unknown][] = [
    ["Soort", label], ["Branche", meta.name], ["Bedrijf", row.company], ["Naam", row.name], ["E-mail", row.email],
    ["Contactvoorkeur", row.contact_preference], ["Telefoon", row.phone], ["Klusje", row.note],
    ["Top 3", recs.map((r, i) => `${i + 1}. ${meta.useCaseTitles[r.useCaseId] ?? r.useCaseId} (${r.fit})`).join(" · ")],
    ["Marketing", row.marketing_opt_in ? "ja" : "nee"], ["Request-ID", row.request_id],
    ["Pagina", (row.context as { page?: string } | undefined)?.page],
    ["Volgende actie", intent === "session_request" ? "Contact opnemen en gesprek plannen" : intent === "callback" ? "Terugbellen" : "Geen actie nodig"],
  ];
  const company = oneLine(row.company, 80);
  return {
    subject: `Nichecheck ${meta.name}: ${label}${company ? ` · ${company}` : ""}`,
    text: lines.filter(([, v]) => v).map(([k, v]) => `${k}: ${oneLine(v, 300)}`).join("\n"),
    html: `<h2>${esc(label)} · ${esc(meta.name)}</h2><table>${lines.filter(([, v]) => v).map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(oneLine(v, 300))}</td></tr>`).join("")}</table>`,
  };
}

export function makeHandler(manifest: Manifest, z: unknown) {
  const schema = makeNicheSchema(z, manifest.niches);
  const bySlug = new Map(manifest.niches.map((n) => [n.slug, n]));

  return async function handle(raw: unknown, deps: Deps): Promise<Response> {
    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      return { status: 400, body: { ok: false, errors: parsed.error.issues.map((i: { path: unknown; message: string }) => ({ path: i.path, message: i.message })) } };
    }
    const v = parsed.data;
    // Honeypot: stil negeren, niets opslaan, niets versturen.
    if (v.honeypot) return { status: 200, body: { ok: true, status: "request_received", duplicate: false, mail: "queued" } };

    const gate = await deps.gateRequest();
    if (gate === "limited") return { status: 429, body: { ok: false } };
    // Bij een storing in de limietcontrole slaan we wel op (liever een aanvraag te veel dan een gemiste klant),
    // maar mail naar het opgegeven adres gaat dan niet uit (fail-closed hieronder).

    const niche = bySlug.get(v.niche_slug)!;
    const meta = manifest.meta[v.niche_slug];
    const callback = v.intent === "callback";
    const rec = callback ? null : recommend(niche, v.answers!);
    const now = deps.now();
    const row: Record<string, unknown> = {
      request_id: v.request_id,
      niche_slug: v.niche_slug,
      usecase_id: v.usecase_id ?? null,
      schema_version: v.schema_version,
      content_version: niche.contentVersion,
      intent: v.intent,
      answers: callback ? {} : v.answers,
      recommendations: rec,
      email: v.contact.email ? v.contact.email.toLowerCase() : null,
      name: v.contact.name ?? null,
      company: v.contact.company ?? null,
      phone: callback || (v.intent === "session_request" && v.contact_preference === "bel") ? v.contact.phone ?? null : null,
      contact_preference: callback ? "bel" : v.intent === "session_request" ? v.contact_preference : "email",
      note: callback ? v.note ?? null : null,
      privacy_version: v.privacy_version,
      marketing_opt_in: v.marketing_opt_in,
      marketing_opt_in_at: v.marketing_opt_in ? now.toISOString() : null,
      offer_version: v.offer_version,
      context: v.context,
      next_action: v.intent === "session_request" ? "Contact opnemen en gesprek plannen" : callback ? "Terugbellen" : null,
      next_action_date: v.intent !== "guide_email" ? new Date(now.getTime() + 86_400_000).toISOString().slice(0, 10) : null,
    };

    const inserted = await deps.insertRequest(row);
    if (inserted === "duplicate") return { status: 200, body: { ok: true, status: "request_received", duplicate: true, mail: "queued" } };
    if (inserted === "error") return { status: 503, body: { ok: false } };

    const userKind: JobKind = v.intent === "guide_email" ? "guide_email" : "session_confirm";
    const kinds: JobKind[] = callback ? ["internal_notify"] : ["internal_notify", userKind];
    const jobs = kinds.map((kind) => ({ request_id: v.request_id, kind, idempotency_key: `${v.request_id}:${kind}` }));
    const jobsOk = await deps.insertJobs(jobs);
    if (!jobsOk) {
      // Aanvraag staat er; zonder jobregels versturen we niets (geen onbewaakte mail).
      deps.log("Jobs aanmaken mislukt");
      return { status: 201, body: { ok: true, status: "request_received", duplicate: false, mail: "failed" } };
    }

    if (deps.mailMode !== "live") {
      for (const j of jobs) await deps.updateJob(j.idempotency_key, { status: "skipped_testmode" });
      return { status: 201, body: { ok: true, status: "request_received", duplicate: false, mail: "testmode" } };
    }

    const send = async (key: string, mail: Mail): Promise<boolean> => {
      try {
        const { id } = await deps.sendMail(mail);
        await deps.updateJob(key, { status: "sent", attempts: 1, provider_id: id, last_safe_error: null });
        return true;
      } catch (e) {
        // Onzeker of de mail is aangekomen: niet automatisch opnieuw proberen.
        const msg = oneLine((e as Error).message, 160);
        await deps.updateJob(key, { status: /timeout|network|fetch/i.test(msg) ? "uncertain" : "failed", attempts: 1, last_safe_error: msg });
        deps.log(`Mail ${key} mislukt`);
        return false;
      }
    };

    const internalSent = await send(jobs[0].idempotency_key, { to: deps.notifyTo, replyTo: (row.email as string | null) ?? undefined, ...internalMail(meta, v.intent, row, rec?.items ?? []) });
    // Terugbelverzoek: er is geen adres om een bevestiging naar te sturen. De status gaat over de interne melding.
    if (callback) return { status: 201, body: { ok: true, status: "request_received", duplicate: false, mail: internalSent ? "sent" : "failed" } };

    let userSent = false;
    const recipientGate = gate === "ok" ? await deps.gateRecipient(row.email as string) : "error";
    if (recipientGate !== "ok") {
      await deps.updateJob(jobs[1].idempotency_key, { status: "skipped_limit", last_safe_error: `guard: ${recipientGate}` });
    } else {
      const mail = v.intent === "guide_email"
        ? guideMail(meta, deps.siteUrl, deps.calendarUrl, v.contact.name)
        : sessionMail(meta, deps.calendarUrl, v.contact_preference as "email" | "bel", v.contact.name);
      userSent = await send(jobs[1].idempotency_key, { to: row.email as string, replyTo: deps.notifyTo, ...mail });
    }

    return { status: 201, body: { ok: true, status: "request_received", duplicate: false, mail: userSent ? "sent" : "failed" } };
  };
}
