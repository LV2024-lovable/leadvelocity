// Gedeelde bescherming voor de openbare formulierfuncties.
// De functies draaien zonder login (verify_jwt = false), dus iedereen kan ze
// aanroepen. Deze helper begrenst het aantal aanroepen per afzender, per
// ontvanger en in totaal, via de tabel public.mail_events (alleen service role).
// Er worden geen IP-adressen of e-mailadressen opgeslagen, alleen hashes.

import { createClient, type SupabaseClient } from "npm:@supabase/supabase-js@2";

/** [maximum aantal, venster in uren] */
export type Limit = [number, number];
export type Limits = { perIp?: Limit; perEmail?: Limit; global: Limit };
export type Verdict = "ok" | "limited" | "error";

export function serviceClient(): SupabaseClient | null {
  const url = Deno.env.get("SUPABASE_URL");
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  return url && key ? createClient(url, key) : null;
}

export function clientIp(req: Request): string {
  const xff = req.headers.get("x-forwarded-for");
  return xff?.split(",")[0]?.trim() || "unknown";
}

async function hash(value: string): Promise<string> {
  const salt = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
  const bytes = new TextEncoder().encode(`${salt}:${value}`);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

const since = (hours: number) => new Date(Date.now() - hours * 3_600_000).toISOString();

async function count(
  db: SupabaseClient, fn: string, hours: number, column?: "ip_hash" | "email_hash", value?: string,
): Promise<number> {
  let q = db.from("mail_events").select("id", { count: "exact", head: true })
    .eq("fn", fn).gte("created_at", since(hours));
  if (column && value) q = q.eq(column, value);
  const { count: n, error } = await q;
  if (error) throw new Error(error.message);
  return n ?? 0;
}

/**
 * Telt eerdere aanroepen en legt deze aanroep vast als hij binnen de grenzen valt.
 * "error" betekent dat de controle zelf niet lukte; de aanroeper kiest dan of hij
 * doorgaat (melding naar ons eigen postvak) of stopt (mail naar een derde).
 */
export async function allow(
  db: SupabaseClient | null, fn: string, req: Request, email: string | null, limits: Limits,
): Promise<Verdict> {
  if (!db) return "error";
  try {
    const ipHash = await hash(clientIp(req));
    const emailHash = email ? await hash(email.trim().toLowerCase()) : null;

    if (await count(db, fn, limits.global[1]) >= limits.global[0]) return "limited";
    if (limits.perIp && await count(db, fn, limits.perIp[1], "ip_hash", ipHash) >= limits.perIp[0]) return "limited";
    if (limits.perEmail && emailHash &&
      await count(db, fn, limits.perEmail[1], "email_hash", emailHash) >= limits.perEmail[0]) return "limited";

    const { error } = await db.from("mail_events").insert({ fn, ip_hash: ipHash, email_hash: emailHash });
    if (error) throw new Error(error.message);

    // Af en toe opruimen: regels ouder dan een week zijn voor geen enkele grens nodig.
    if (Math.random() < 0.02) await db.from("mail_events").delete().lt("created_at", since(24 * 7));
    return "ok";
  } catch (e) {
    console.error(`Limietcontrole mislukt (${fn})`, (e as Error).message);
    return "error";
  }
}

export const EMAIL_RE = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[a-z]{2,}$/i;

/** Eén regel platte tekst van beperkte lengte; zonder regeleinden of stuurtekens. */
export function line(value: unknown, max: number): string {
  // deno-lint-ignore no-control-regex
  return String(value ?? "").replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, max);
}

export function esc(value: unknown): string {
  return String(value ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
}
