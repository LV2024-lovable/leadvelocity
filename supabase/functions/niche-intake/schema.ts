// Validatieschema van de nichecheck (build brief §8). Zod wordt door de aanroeper meegegeven (Deno: npm:zod,
// Vite/Node: zod), net als in werkstroomcheck/schema.ts. Alle keuzes worden getoetst tegen de allowlists uit het
// manifest; vrije tekst heeft een maximale lengte. Geen inloggegevens, geen onnodige persoonsgegevens.
import type { ManifestNiche } from "./recommend.ts";

export const INTENTS = ["guide_email", "session_request", "callback"] as const;
export type Intent = (typeof INTENTS)[number];

// deno-lint-ignore no-explicit-any
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function makeNicheSchema(z: any, manifest: ManifestNiche[]) {
  const bySlug = new Map(manifest.map((n) => [n.slug, n]));
  const opt = (max: number) => z.preprocess((x: unknown) => (x === "" || x === null ? undefined : x), z.string().trim().max(max).optional());
  const token = (max: number) => z.string().trim().max(max).regex(/^[a-z0-9_+-]*$/, "Ongeldige waarde");

  return z
    .object({
      request_id: z.string().uuid(),
      schema_version: z.literal(1),
      niche_slug: token(40),
      usecase_id: z.preprocess((x: unknown) => (x === "" ? undefined : x), token(60).optional()),
      intent: z.enum(INTENTS),
      // Bij een terugbelverzoek (callback) zijn er geen checkantwoorden; bij de andere twee zijn ze verplicht.
      answers: z.object({
        channels: z.array(token(40)).max(8),
        // Meerdere keuzes; een losse string (versie van vóór 2026-12-23) wordt omgezet naar een lijst.
        pain: z.preprocess((x: unknown) => (typeof x === "string" ? [x] : x), z.array(token(60)).min(1, "Kies minstens één taak").max(8)),
        frequency: token(20),
        system: token(40),
        system_name: opt(80),
        access: token(20),
        goals: z.array(token(40)).max(2, "Kies er maximaal twee"),
      }).optional(),
      contact: z.object({
        email: z.preprocess((x: unknown) => (x === "" || x === null ? undefined : x), z.string().trim().email("Vul een geldig e-mailadres in").max(200).optional()),
        name: opt(120),
        company: opt(160),
        phone: opt(40),
      }),
      contact_preference: z.enum(["email", "bel"]).default("email"),
      // Vrije tekst bij een terugbelverzoek: "welk klusje zou je het liefst nooit meer doen?"
      note: opt(300),
      marketing_opt_in: z.boolean().default(false),
      privacy_version: z.string().trim().max(20),
      offer_version: z.string().trim().max(40),
      context: z
        .object({
          utm_source: opt(100), utm_medium: opt(100), utm_campaign: opt(100), utm_content: opt(100),
          page: opt(200),
        })
        .default({}),
      honeypot: opt(200),
    })
    .strict()
    .superRefine((v: {
      niche_slug: string; usecase_id?: string; intent: Intent; contact_preference: string;
      answers?: { channels: string[]; pain: string[]; frequency: string; system: string; access: string; goals: string[] };
      contact: { email?: string; name?: string; company?: string; phone?: string };
    }, ctx: { addIssue: (i: unknown) => void }) => {
      const n = bySlug.get(v.niche_slug);
      if (!n) { ctx.addIssue({ code: "custom", path: ["niche_slug"], message: "Onbekende branche" }); return; }
      const ids = new Set(n.useCases.map((u) => u.id));
      const bad = (path: (string | number)[]) => ctx.addIssue({ code: "custom", path, message: "Onbekende keuze" });
      if (v.usecase_id && !ids.has(v.usecase_id)) bad(["usecase_id"]);
      const needName = () => { if (!v.contact.name || v.contact.name.length < 2) ctx.addIssue({ code: "custom", path: ["contact", "name"], message: "Vul je naam in" }); };
      const needCompany = () => { if (!v.contact.company || v.contact.company.length < 2) ctx.addIssue({ code: "custom", path: ["contact", "company"], message: "Vul je bedrijfsnaam in" }); };
      const hasPhone = !!(v.contact.phone && v.contact.phone.replace(/\D/g, "").length >= 8);

      if (v.intent === "callback") {
        needName(); needCompany();
        if (!hasPhone) ctx.addIssue({ code: "custom", path: ["contact", "phone"], message: "Vul je telefoonnummer in" });
        return;
      }

      if (!v.contact.email) ctx.addIssue({ code: "custom", path: ["contact", "email"], message: "Vul een geldig e-mailadres in" });
      const a = v.answers;
      if (!a) { ctx.addIssue({ code: "custom", path: ["answers"], message: "Antwoorden ontbreken" }); return; }
      a.channels.forEach((c, i) => { if (!n.options.channels.includes(c)) bad(["answers", "channels", i]); });
      a.pain.forEach((p, i) => { if (p !== "unknown" && !ids.has(p)) bad(["answers", "pain", i]); });
      if (!n.options.frequency.includes(a.frequency)) bad(["answers", "frequency"]);
      if (!n.options.system.includes(a.system)) bad(["answers", "system"]);
      if (!n.options.access.includes(a.access)) bad(["answers", "access"]);
      a.goals.forEach((g, i) => { if (!n.options.goals.includes(g)) bad(["answers", "goals", i]); });

      if (v.intent === "session_request") {
        needName(); needCompany();
        if (v.contact_preference === "bel" && !hasPhone) {
          ctx.addIssue({ code: "custom", path: ["contact", "phone"], message: "Vul een telefoonnummer in als we je mogen bellen" });
        }
      }
    });
}
