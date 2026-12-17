import { useId, useState } from "react";
import { Check, Compass, Layers, Rocket, Sparkles, Wrench } from "lucide-react";
import { costMicrocopy, customPackage, formatEuro, standardPackages } from "@/content/pricing";
import type { Package, PackageId } from "@/content/types";
import { checkHref } from "@/lib/cta";
import { ctaLabels } from "@/content/site";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";
import { Button, TextLink } from "./Button";

const icons: Record<PackageId, typeof Rocket> = { voorbereiden: Compass, werkstroom: Rocket, opschalen: Layers, custom: Wrench };

/**
 * Prijzen uit de referentie, op een lichtgrijs paneel: kop links, schakelaar rechts (knop schuift .5s), drie kaarten
 * die bij een wissel opnieuw inkomen (.7s, .06s na elkaar). Het aanbevolen pakket is de donkere kaart.
 * Bedragen en voorwaarden komen uit content/pricing.ts.
 */
export function Pricing({ eyebrow, title, freeLine, link, headingAs = "h2" }: { eyebrow: string; title: string; freeLine: string; link?: { label: string; href: string }; headingAs?: "h1" | "h2" }) {
  const [tab, setTab] = useState<"pakketten" | "maatwerk">("pakketten");
  const id = useId();
  const tabs = [{ id: "pakketten", label: "Pakketten" }, { id: "maatwerk", label: "Maatwerk" }] as const;
  return (
    <section data-tone="light" id="prijzen" className="nx-panel nx-grey nx-section">
      <div className="nx-gutter">
        <SectionHead as={headingAs} eyebrow={eyebrow} title={title}
          action={
            <div role="tablist" aria-label="Soort aanbod" className="relative inline-flex rounded-full bg-white p-1 shadow-[inset_0_0_0_1px_rgba(14,14,14,0.08)]">
              <span aria-hidden className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-nx-ink transition-transform duration-500 ease-nx" style={{ transform: tab === "maatwerk" ? "translateX(100%)" : "none" }} />
              {tabs.map((t) => (
                <button key={t.id} role="tab" id={`${id}-${t.id}`} aria-selected={tab === t.id} aria-controls={`${id}-panel`} onClick={() => setTab(t.id)}
                  className={cn("relative z-10 h-11 min-w-[128px] rounded-full px-5 text-[15px] font-medium transition-colors duration-500", tab === t.id ? "text-white" : "text-nx-ink/70 hover:text-nx-ink")}>
                  {t.label}
                </button>
              ))}
            </div>
          }
        />
        <Reveal><p className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[15px]"><Sparkles aria-hidden className="h-4 w-4 text-nx-blue" />{freeLine}</p></Reveal>

        <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-${tab}`} key={tab} className="mt-10 grid gap-[10px] lg:grid-cols-3">
          {tab === "pakketten"
            ? standardPackages.map((p, i) => <PlanCard key={p.id} p={p} i={i} />)
            : (
              <>
                <PlanCard p={customPackage} i={0} />
                <FreeCard i={1} />
              </>
            )}
        </div>
        <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <p className="max-w-[760px] text-[14px] leading-relaxed text-nx-body">{costMicrocopy}</p>
          {link && <TextLink to={link.href} className="flex-none">{link.label}</TextLink>}
        </div>
      </div>
    </section>
  );
}

function PlanCard({ p, i }: { p: Package; i: number }) {
  const dark = !!p.badge;
  const Icon = icons[p.id];
  return (
    <article className={cn("flex flex-col rounded-tile p-[clamp(24px,2.4vw,34px)] motion-safe:animate-[nx-pop_0.7s_var(--nx-ease)_both]", dark ? "bg-nx-ink text-white" : "bg-white")} style={{ animationDelay: `${i * 0.06}s` }}>
      <div className="flex items-start justify-between">
        <span className={cn("flex h-12 w-12 items-center justify-center rounded-icon", dark ? "bg-white/10 text-nx-orange" : "bg-nx-grey text-nx-orange")}><Icon aria-hidden className="h-5 w-5" /></span>
        {p.badge && <span className="nx-label rounded-full bg-nx-orange px-3 py-2 text-white">{p.badge}</span>}
      </div>
      <h3 className="nx-h3 mt-8">{p.name}</h3>
      <p className={cn("mt-3 min-h-[3.2em] text-[16px]", dark ? "text-nx-on-dark" : "text-nx-body")}>{p.promise}</p>
      <div className="mt-8">
        <p className="nx-label text-[11px] opacity-60">Inrichting vanaf</p>
        <p className="mt-2 flex items-baseline gap-2"><span className="text-[clamp(40px,3.6vw,56px)] font-medium leading-none tracking-[-0.05em]">{formatEuro(p.setupFrom)}</span><span className={dark ? "text-nx-on-dark" : "text-nx-body"}>eenmalig</span></p>
        <p className={cn("mt-3 text-[16px]", dark ? "text-white/85" : "text-nx-ink")}>+ {formatEuro(p.monthlyFrom)} per maand beheer</p>
      </div>
      <Button to={checkHref({ source: "pricing", package: p.id })} ctaId={`pricing_${p.id}`} trackParams={{ package_id: p.id }} variant={dark ? "blue" : "ink"} className="mt-8 w-full">{p.ctaLabel}</Button>
      <hr className={cn("my-8 border-0 border-t", dark ? "border-white/[0.12]" : "border-[var(--nx-line)]")} />
      <p className={cn("nx-label", dark ? "text-white/60" : "text-nx-body")}>Wat erin zit</p>
      <ul className="mt-5 space-y-3">
        {p.includes.map((x) => (
          <li key={x} className="flex gap-3 text-[15.5px]"><span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-nx-blue text-white"><Check aria-hidden className="h-3 w-3" strokeWidth={3} /></span>{x}</li>
        ))}
      </ul>
      {p.notIncluded.length > 0 && <p className={cn("mt-6 text-[14px]", dark ? "text-white/55" : "text-nx-faint")}>Niet inbegrepen: {p.notIncluded.join(", ")}</p>}
    </article>
  );
}

function FreeCard({ i }: { i: number }) {
  return (
    <article className="flex flex-col rounded-tile bg-white p-[clamp(24px,2.4vw,34px)] motion-safe:animate-[nx-pop_0.7s_var(--nx-ease)_both] lg:col-span-2" style={{ animationDelay: `${i * 0.06}s` }}>
      <span className="nx-label self-start rounded-full bg-nx-blue px-3 py-2 text-white">Gratis</span>
      <h3 className="nx-h3 mt-8 max-w-[18ch]">Niet zeker welk pakket past?</h3>
      <p className="mt-3 max-w-[560px] text-[16px] text-nx-body">In 20 minuten kijken we welk werk bij jullie steeds terugkomt. Daarna krijgen jullie een kort plan met wat we eerst aanpakken en welk pakket daarbij past.</p>
      <div className="mt-auto pt-8"><Button to={checkHref({ source: "pricing_free" })} ctaId="pricing_free" variant="blue">{ctaLabels.primary}</Button></div>
    </article>
  );
}
