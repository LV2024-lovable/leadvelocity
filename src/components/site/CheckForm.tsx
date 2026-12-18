import { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link, useNavigate } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { makeSchema } from "../../../supabase/functions/werkstroomcheck/schema";
import { checkPage } from "@/content/pages";
import { frequencyOptions, contact } from "@/content/site";
import { packages } from "@/content/pricing";
import { services } from "@/content/services";
import type { CheckContext } from "@/lib/cta";
import { readUtm } from "@/lib/utm";
import { track } from "@/lib/track";
import { cn } from "@/lib/utils";

const schema = makeSchema(z);
type Values = z.input<typeof schema>;

const field = "w-full rounded-xl border border-lv-line bg-white px-4 py-3 text-[15.5px] shadow-[0_1px_2px_rgba(17,20,20,0.04)] outline-none transition-colors focus:border-lv-ink";
const label = "mb-1.5 block text-[14px] font-medium";

/** Vanaf een dienstpagina (source dienst_<slug>, ook _closing): de dienst als begin van het werkveld, om zelf af te maken. */
function servicePrefill(source?: string): string {
  const slug = source?.match(/^dienst_(.+?)(_closing)?$/)?.[1]?.replace(/_/g, "-");
  const s = slug ? services.find((x) => x.slug === slug) : undefined;
  return s ? checkPage.form.servicePrefill.replace("{dienst}", s.name) : "";
}

export function CheckForm({ ctx }: { ctx: CheckContext }) {
  const navigate = useNavigate();
  const requestId = useMemo(() => crypto.randomUUID(), []);
  const started = useRef(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");

  const { register, handleSubmit, watch, setValue, clearErrors, formState: { errors } } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      request_id: requestId,
      category: ctx.category ?? "",
      process: ctx.process ?? "",
      // Vanuit een demo op de homepage: het voorbeeld als bewerkbare invulhulp.
      work: checkPage.form.demoPrefill[ctx.source?.replace(/^demo_/, "") ?? ""] ?? servicePrefill(ctx.source),
      contact_preference: "email",
      context: {},
    },
  });
  const pref = watch("contact_preference");
  const moreRef = useRef<HTMLDetailsElement>(null);

  // Telefoon is alleen zichtbaar bij "Bel mij": wis een oude waarde, zodat die niet onzichtbaar kan blokkeren of meegaan.
  useEffect(() => {
    if (pref !== "bel") { setValue("phone", ""); clearErrors("phone"); }
  }, [pref, setValue, clearErrors]);

  // Een fout in de ingeklapte extra context mag niet onzichtbaar blijven: open dan de <details>.
  const moreError = !!errors.software || !!errors.frequency || !!errors.phone;
  useEffect(() => {
    if (moreError && moreRef.current) moreRef.current.open = true;
  }, [moreError, errors]);

  const onFirstInput = () => {
    if (!started.current) { started.current = true; track("form_start", { category: ctx.category, process: ctx.process, campaign_id: ctx.campaign, package_id: ctx.package }); }
  };

  const onSubmit = async (v: Values) => {
    if (status === "submitting") return;
    setStatus("submitting");
    const utm = readUtm();
    const body = {
      ...v,
      context: {
        source: ctx.source, category: ctx.category, process: ctx.process, package: ctx.package, demo: ctx.demo, campaign: ctx.campaign,
        utm_source: utm.source, utm_medium: utm.medium, utm_campaign: utm.campaign, utm_content: utm.content,
        page: window.location.pathname,
      },
    };
    try {
      // Supabase-client pas laden bij versturen: houdt de hoofdbundel klein
      const { supabase } = await import("@/integrations/supabase/client");
      const { data, error } = await supabase.functions.invoke("werkstroomcheck", { body });
      if (error || !data?.ok) throw error ?? new Error("Niet geaccepteerd");
      track("form_submit_success", { category: ctx.category, process: ctx.process, campaign_id: ctx.campaign, package_id: ctx.package });
      navigate("/bedankt", { state: { demo: ctx.demo, preference: v.contact_preference } });
    } catch {
      track("form_submit_error", { category: ctx.category, process: ctx.process });
      setStatus("error");
    }
  };

  const err = (k: string) => (errors as Record<string, { message?: string } | undefined>)[k]?.message;
  const f = checkPage.form;
  const optional = <span className="font-normal text-lv-muted">{f.optional}</span>;
  const textField = (id: "name" | "company" | "email", autoComplete: string, type = "text") => (
    <div data-field>
      <label htmlFor={id} className={label}>{f[id]}</label>
      <input id={id} type={type} autoComplete={autoComplete} className={cn(field, err(id) && "border-red-600")} aria-invalid={!!err(id)} aria-describedby={err(id) ? `${id}-err` : undefined} {...register(id)} />
      {err(id) && <p id={`${id}-err`} className="mt-1 text-[13px] text-red-700">{err(id)}</p>}
    </div>
  );
  /** Keuzelijst met eigen chevron (D9). */
  const select = (id: "category" | "frequency", title: string, options: readonly { value: string; label: string }[], opts?: { setValueAs: (x: string) => string | undefined }, error?: string) => (
    <div data-field>
      <label htmlFor={id} className={label}>{title} {optional}</label>
      <div className="relative">
        <select id={id} className={cn(field, "appearance-none pr-10", error && "border-red-600")} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} {...register(id, opts)}>
          <option value="">{f.choose}</option>
          {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-lv-muted" />
      </div>
      {error && <p id={`${id}-err`} className="mt-1 text-[13px] text-red-700">{error}</p>}
    </div>
  );
  // Kort formulier (brief 2026-12-17): soort bedrijf alleen nog uit de link, als verborgen veld.
  // Pakket uit de link (bijv. een pakketknop op /prijzen): zichtbaar als keuze, meegestuurd in de context.
  const chosenPackage = ctx.package ? packages.find((p) => p.id === ctx.package) : undefined;

  return (
    <form onSubmit={handleSubmit(onSubmit)} onInput={onFirstInput} noValidate className="space-y-5" aria-describedby={status === "error" ? "form-error" : undefined}>
      <input type="hidden" {...register("request_id")} />
      <div className="absolute left-[-9999px]" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>
      <input type="hidden" id="category" {...register("category")} />
      {ctx.process && <input type="hidden" id="process" {...register("process")} />}

      {chosenPackage && (
        <p data-chosen-package className="inline-flex items-center gap-2 rounded-full bg-lv-surface px-3.5 py-1.5 text-[14px] text-lv-body ring-1 ring-lv-line">
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-lv-ink" />
          {f.packageChosen} <span className="font-medium text-lv-ink">{chosenPackage.name}</span>
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        {textField("name", "name")}
        {textField("company", "organization")}
      </div>

      {textField("email", "email", "email")}

      <div data-field>
        <label htmlFor="work" className={label}>{f.work}</label>
        <textarea id="work" rows={4} placeholder={f.workPlaceholder} className={cn(field, "placeholder:text-lv-muted", err("work") && "border-red-600")} aria-invalid={!!err("work")} aria-describedby={cn("work-help", err("work") && "work-err")} {...register("work")} />
        <p id="work-help" className="mt-1.5 text-[13px] text-lv-muted">{f.workHelp}</p>
        {err("work") && <p id="work-err" className="mt-1 text-[13px] text-red-700">{err("work")}</p>}
      </div>

      <details ref={moreRef} className="group rounded-xl border border-lv-line bg-lv-surface">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-3 text-[14.5px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lv-ink [&::-webkit-details-marker]:hidden">
          {f.more}
          <ChevronDown aria-hidden className="h-4 w-4 text-lv-muted transition-transform group-open:rotate-180" />
        </summary>
        <div className="space-y-5 px-4 pb-4 pt-1">
        {/* Segmentpillen (D9): echte radio's over de pil heen, onzichtbaar; focus en keuze via peer-klassen. */}
        <fieldset data-field>
          <legend className={label}>{f.preference}</legend>
          <div className="inline-flex gap-1 rounded-button bg-lv-surface p-1 ring-1 ring-lv-line">
            {(["email", "bel"] as const).map((p) => (
              <label key={p} className="relative cursor-pointer">
                <input type="radio" value={p} className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0" {...register("contact_preference")} />
                <span className="block rounded-[10px] px-4 py-2 text-[15px] text-lv-body transition-colors peer-checked:bg-lv-ink peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-lv-ink peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-lv-surface">
                  {p === "email" ? f.preferenceEmail : f.preferenceCall}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        {pref === "bel" && (
          <div data-field>
            <label htmlFor="phone" className={label}>{f.phone}</label>
            <input id="phone" type="tel" autoComplete="tel" className={cn(field, err("phone") && "border-red-600")} aria-invalid={!!err("phone")} aria-describedby={err("phone") ? "phone-err" : undefined} {...register("phone")} />
            {err("phone") && <p id="phone-err" className="mt-1 text-[13px] text-red-700">{err("phone")}</p>}
          </div>
        )}
        </div>
        <div className="grid gap-5 px-4 pb-4 sm:grid-cols-2">
          {select("frequency", f.frequency, frequencyOptions, { setValueAs: (x) => x || undefined }, errors.frequency ? f.frequencyError : undefined)}
          <div data-field>
            <label htmlFor="software" className={label}>{f.software} {optional}</label>
            <input id="software" className={cn(field, errors.software && "border-red-600")} aria-invalid={!!errors.software} aria-describedby={errors.software ? "software-err" : undefined} {...register("software")} />
            {errors.software && <p id="software-err" className="mt-1 text-[13px] text-red-700">{f.softwareError}</p>}
          </div>
        </div>
      </details>

      <p className="text-[13.5px] text-lv-muted">{checkPage.privacy} <Link to="/privacy" className="underline underline-offset-4">{checkPage.privacyLink}</Link></p>

      {status === "error" && (
        <p id="form-error" role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-[14.5px] text-red-800">
          {checkPage.error} <a className="underline" href={`mailto:${contact.email}`}>{contact.email}</a>
        </p>
      )}

      <button type="submit" disabled={status === "submitting"} className="inline-flex w-full items-center justify-center rounded-button bg-lv-ink px-6 py-3.5 text-[15.5px] font-medium text-white shadow-button transition-[transform,background-color] hover:-translate-y-px hover:bg-black disabled:opacity-60 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:w-auto">
        {status === "submitting" ? checkPage.submitting : checkPage.submit}
      </button>
      <p className="text-[13.5px] text-lv-muted">{checkPage.submitReassure}</p>
    </form>
  );
}
