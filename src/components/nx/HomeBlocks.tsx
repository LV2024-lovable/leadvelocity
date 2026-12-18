import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Check, CircleHelp, Inbox, Sparkles, UserCheck } from "lucide-react";
import { services, servicePath, servicesPage } from "@/content/services";
import { home } from "@/content/pages";
import { cases, casePath } from "@/content/cases";
import { solutionPath } from "@/content/solutions";
import { formatEuro, priceAnchor } from "@/content/pricing";
import { ctaLabels } from "@/content/site";
import { checkHref } from "@/lib/cta";
import { track } from "@/lib/track";
import { cn } from "@/lib/utils";
import { Button, TextLink } from "./Button";
import { Reveal, SplitHeading, Tag } from "./Reveal";
import { SectionHead } from "./SectionHead";
import { Scene, type SceneId } from "./Visuals";
import { WorkCard } from "./WorkRow";

const bySlug = (slug: string) => cases.find((c) => c.slug === slug && c.published);

/** Direct bewijs onder de hero: één klantcase in drie stappen, met de cijfers uit cases.ts als bereik. */
export function ProofBlock() {
  const p = home.proof;
  const c = bySlug(p.slug);
  if (!c) return null;
  const stats = c.metrics.filter((m) => m.value);
  return (
    <section data-tone="light" className="nx-section">
      <div className="nx-gutter grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <Reveal><Tag>{p.eyebrow}</Tag></Reveal>
          <SplitHeading as="h2" text={c.title} className="nx-h2 mt-6" />
          <ol className="mt-10 border-t border-[var(--nx-line)]">
            {p.steps.map((s, i) => (
              <Reveal as="li" key={s.label} delay={i * 0.06} className="grid gap-2 border-b border-[var(--nx-line)] py-5 md:grid-cols-[180px_1fr] md:gap-6">
                <span className="nx-label pt-1 text-nx-body">{s.label}</span>
                <p className="text-[16.5px] leading-[1.55]">{s.text}</p>
              </Reveal>
            ))}
          </ol>
          {stats.length > 0 && (
            <Reveal className="mt-8">
              <dl className="flex flex-wrap gap-x-12 gap-y-4">
                {stats.map((m) => (
                  <div key={m.label}>
                    <dd className="nx-display tabular-nums">{m.value}</dd>
                    <dt className="nx-label mt-2 text-nx-body">{m.label}</dt>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-[14px] text-nx-body">{p.statsNote}</p>
            </Reveal>
          )}
          <Reveal className="mt-8"><TextLink to={casePath(c.slug)}>{p.link} <ArrowUpRight aria-hidden className="h-4 w-4" /></TextLink></Reveal>
        </div>
        <Reveal delay={0.1} className="lg:sticky lg:top-[110px] lg:self-start">
          <Link to={casePath(c.slug)} className="group block overflow-hidden rounded-panel bg-nx-grey" aria-label={`${c.client}: ${c.summary}`}>
            <div className="aspect-[5/4] transition-transform duration-1100 ease-expo group-hover:scale-[1.03]"><Scene id={c.slug as SceneId} /></div>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/** Vier korte kaarten onder de namenstrook (volgorde naar nexus-ai.nl): drie groepen diensten en het gratis plan. */
export function Highlights() {
  const h = home.highlights;
  return (
    <section data-tone="light" aria-labelledby="highlights-title" className="nx-section pt-0">
      <h2 id="highlights-title" className="sr-only">{h.srTitle}</h2>
      <div className="nx-gutter grid gap-[10px] sm:grid-cols-2 xl:grid-cols-4">
        {h.items.map((it, i) => {
          const last = i === h.items.length - 1;
          return (
            <Reveal key={it.title} delay={i * 0.06} className={cn("flex flex-col rounded-tile p-[clamp(24px,2.4vw,32px)]", last ? "bg-nx-ink text-white" : "bg-nx-grey")}>
              <span className={cn("nx-label", last ? "text-white/60" : "text-nx-orange")}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className="nx-h4 mt-4">{it.title}</h3>
              <p className={cn("mt-3 text-[15.5px] leading-[1.55]", last ? "text-white/75" : "text-nx-body")}>{it.body}</p>
              {last && (
                <div className="mt-auto pt-8">
                  <Button to={checkHref({ source: "home_highlights" })} ctaId="home_highlights" variant="light" size="sm">{ctaLabels.primary}</Button>
                </div>
              )}
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/** "Waarom bedrijven voor ons kiezen" (opbouw nexus-ai.nl): vier redenen in een raster, rechts een donker paneel met wat je altijd krijgt. */
export function WhyChoose() {
  const w = home.why;
  return (
    <section data-tone="light" className="nx-panel nx-grey nx-section">
      <div className="nx-gutter">
        <SectionHead eyebrow={w.eyebrow} title={w.h2} intro={w.intro} />
        <div className="mt-[clamp(48px,5vw,80px)] grid gap-[10px] lg:grid-cols-3">
          <div className="grid gap-[10px] sm:grid-cols-2 lg:col-span-2">
            {w.points.map((pt, i) => (
              <Reveal key={pt.title} delay={i * 0.06} className="flex flex-col rounded-tile bg-white p-[clamp(24px,2.6vw,36px)]">
                <span className="nx-label text-nx-orange">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="nx-h4 mt-6">{pt.title}</h3>
                <p className="mt-3 text-[16px] text-nx-body">{pt.body}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2} className="flex flex-col rounded-tile bg-nx-ink p-[clamp(24px,2.6vw,36px)] text-white">
            <h3 className="nx-h3">{w.always.title}</h3>
            <ul className="mt-8 border-t border-white/10">
              {w.always.items.map((it) => (
                <li key={it} className="flex gap-3 border-b border-white/10 py-4 text-[16px]"><Check aria-hidden className="mt-1 h-4 w-4 flex-none text-nx-blue" />{it}</li>
              ))}
            </ul>
            <div className="mt-auto pt-10">
              <Button to={checkHref({ source: "home_why" })} ctaId="home_why" variant="light" size="sm">{ctaLabels.primary}</Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** "Wat we voor je doen": vier pijlers in een 2x2-raster, elk met de diensten als compacte links naar de dienstpagina. */
export function ServicesGrid() {
  const h = home.services;
  return (
    <section id="diensten" data-tone="dark" className="nx-panel nx-dark nx-section scroll-mt-24">
      <div className="nx-gutter">
        <SectionHead dark eyebrow={h.eyebrow} title={h.h2} intro={h.intro} action={<TextLink dark to="/diensten">{h.link}</TextLink>} />
        <div className="mt-[clamp(48px,5vw,80px)] grid gap-[10px] md:grid-cols-2">
          {servicesPage.groups.map((g, gi) => (
            <Reveal key={g.id} delay={gi * 0.06} className="flex flex-col rounded-tile bg-white/[0.05] p-[clamp(24px,3vw,44px)] ring-1 ring-white/10">
              <span className="nx-label text-nx-orange">{String(gi + 1).padStart(2, "0")}</span>
              <h3 className="nx-h3 mt-5">{g.label}</h3>
              <p className="nx-lead mt-3 text-white/70">{g.intro}</p>
              <ul className="mt-auto flex flex-wrap gap-2 pt-10">
                {services.filter((s) => s.group === g.id).map((s) => (
                  <li key={s.slug}>
                    <Link to={servicePath(s.slug)} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-2 text-[14px] transition-colors hover:bg-white/20">
                      {s.name}<ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Pillars() {
  const p = home.pillars;
  return (
    <section data-tone="dark" className="nx-panel nx-dark nx-section">
      <div className="nx-gutter">
        <SectionHead dark eyebrow={p.eyebrow} title={p.h2} intro={p.intro} action={<TextLink dark to="/oplossingen">{p.allLink}</TextLink>} />
        <div className="mt-[clamp(48px,5vw,80px)] grid gap-[10px] lg:grid-cols-2">
          {p.items.map((it, i) => (
            <Reveal key={it.id} delay={i * 0.08} className="flex flex-col rounded-tile bg-white/[0.05] p-[clamp(24px,3vw,44px)] ring-1 ring-white/10">
              <span className="nx-label text-nx-orange">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="nx-h3 mt-5">{it.title}</h3>
              <p className="nx-lead mt-4 text-white/75">{it.body}</p>
              <ul className="mt-8 space-y-3">
                {it.examples.map((e) => (
                  <li key={e} className="flex gap-3 text-[16px] text-white/85"><Check aria-hidden className="mt-1 h-4 w-4 flex-none text-nx-blue" />{e}</li>
                ))}
              </ul>
              <div className="mt-auto pt-10">
                <p className="nx-label text-white/50">{it.proofLabel}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {it.caseSlugs.map((s) => bySlug(s)).filter(Boolean).map((c) => (
                    <Link key={c!.slug} to={casePath(c!.slug)} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-2 text-[14px] transition-colors hover:bg-white/20">
                      {c!.client}<ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
                    </Link>
                  ))}
                  {it.demoLink && (
                    <a href="#demo" className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-2 text-[14px] transition-colors hover:bg-white/20">{it.demoLink}</a>
                  )}
                </div>
                <TextLink dark to={solutionPath(it.solution)} className="mt-8">{it.link}</TextLink>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal><p className="mt-8 max-w-[720px] text-[15px] text-white/60">{p.footnote}</p></Reveal>
      </div>
    </section>
  );
}

/** Interactieve demonstratie met drie voorbeelden: invoer, voorbereiding, wat open blijft, de beslissing. Geen API. */
export function WorkDemo() {
  const d = home.demo;
  const [active, setActive] = useState(d.items[0].id);
  const id = useId();
  const it = d.items.find((x) => x.id === active)!;
  const choose = (x: typeof active) => { setActive(x); track("demo_open", { demo_id: x, page_type: "home" }); };
  return (
    <section id="demo" data-tone="light" className="nx-panel nx-grey nx-section scroll-mt-20">
      <div className="nx-gutter">
        <SectionHead eyebrow={d.eyebrow} title={d.h2} intro={d.intro} />
        <div role="tablist" aria-label={d.h2} className="mt-10 inline-flex flex-wrap gap-1 rounded-full bg-white p-1 shadow-[inset_0_0_0_1px_rgba(14,14,14,0.08)]">
          {d.items.map((x) => (
            <button key={x.id} type="button" role="tab" id={`${id}-${x.id}`} aria-selected={active === x.id} aria-controls={`${id}-panel`}
              onClick={() => choose(x.id)}
              className={cn("h-11 rounded-full px-5 text-[15px] font-medium transition-colors duration-300", active === x.id ? "bg-nx-ink text-white" : "text-nx-ink/70 hover:text-nx-ink")}>
              {x.tab}
            </button>
          ))}
        </div>
        <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-${active}`} key={active} className="mt-6 animate-[nx-pop_.6s_var(--nx-expo)_both] motion-reduce:animate-none">
          <div className="grid gap-[10px] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)_minmax(0,0.9fr)]">
            <div className="rounded-tile bg-white p-6">
              <p className="nx-label flex items-center gap-2 text-nx-body"><Inbox aria-hidden className="h-4 w-4" />{d.steps.input}</p>
              <ul className="mt-5 space-y-3">{it.input.map((l) => <li key={l} className="rounded-xl bg-nx-grey px-4 py-3 text-[15px]">{l}</li>)}</ul>
            </div>
            <div className="rounded-tile bg-white p-6 shadow-[0_40px_80px_-50px_rgba(14,14,14,0.35)]">
              <p className="nx-label flex items-center gap-2 text-nx-blue"><Sparkles aria-hidden className="h-4 w-4" />{d.steps.prep}</p>
              <ul className="mt-5 space-y-3">{it.prep.map((l) => <li key={l} className="flex gap-3 text-[15.5px]"><Check aria-hidden className="mt-1 h-4 w-4 flex-none text-nx-blue" />{l}</li>)}</ul>
            </div>
            <div className="flex flex-col gap-[10px]">
              <div className="rounded-tile bg-white p-6">
                <p className="nx-label flex items-center gap-2 text-nx-orange"><CircleHelp aria-hidden className="h-4 w-4" />{d.steps.check}</p>
                <p className="mt-4 text-[15.5px]">{it.check}</p>
              </div>
              <div className="rounded-tile bg-nx-ink p-6 text-white">
                <p className="nx-label flex items-center gap-2 text-white/60"><UserCheck aria-hidden className="h-4 w-4" />{d.steps.decide}</p>
                <p className="mt-4 text-[15.5px]">{it.decide}</p>
              </div>
            </div>
          </div>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="nx-label text-nx-body">{d.label} · {it.note}</p>
            <Button to={checkHref({ source: `demo_${it.id}` })} ctaId={`home_demo_${it.id}`} size="sm">{d.cta}</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Eigen ondernemingen als onderscheid: we gebruiken het zelf. */
export function Ventures() {
  const v = home.ventures;
  const items = v.slugs.map(bySlug).filter((c): c is NonNullable<typeof c> => !!c);
  return (
    <section data-tone="light" className="nx-section">
      <div className="nx-gutter grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div>
          <SectionHead eyebrow={v.eyebrow} title={v.h2} className="lg:flex-col lg:items-start" />
          <Reveal><p className="nx-lead mt-6 max-w-[520px] text-nx-body">{v.body}</p></Reveal>
        </div>
        <div className="grid gap-x-[10px] gap-y-10 sm:grid-cols-2">
          {items.map((c, i) => <Reveal key={c.slug} delay={i * 0.08}><WorkCard c={c} index={i} /></Reveal>)}
        </div>
      </div>
    </section>
  );
}

/** Twee vormen van samenwerken met één vanaf-anker uit pricing.ts. */
export function Offer({ source = "home", link = true }: { source?: string; link?: boolean }) {
  const o = home.offerPrice;
  return (
    <section data-tone="light" id="prijzen" className="nx-panel nx-grey nx-section">
      <div className="nx-gutter">
        <SectionHead eyebrow={home.pricing.eyebrow} title={home.pricing.h2} action={link ? <TextLink to="/prijzen">{home.pricing.link}</TextLink> : undefined} />
        <Reveal><p className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[14px]"><Sparkles aria-hidden className="h-4 w-4 text-nx-blue" />{home.pricing.freeLine}</p></Reveal>
        <div className="mt-8 grid gap-[10px] lg:grid-cols-2">
          {home.offer.map((card, i) => {
            const anchor = card.priceKind === "anchor";
            return (
              <Reveal key={card.id} delay={i * 0.08} className={cn("flex flex-col rounded-tile p-[clamp(24px,3vw,44px)]", anchor ? "bg-white" : "bg-nx-ink text-white")}>
                <h3 className="nx-h3">{card.title}</h3>
                <p className={cn("mt-4 text-[16.5px] leading-[1.55]", anchor ? "text-nx-body" : "text-white/75")}>{card.body}</p>
                <div className="mt-auto pt-10">
                  <p className="nx-h4">{anchor ? o.anchorFrom(formatEuro(priceAnchor.setupFrom)) : o.custom}</p>
                  <p className={cn("mt-2 text-[15px]", anchor ? "text-nx-body" : "text-white/70")}>{anchor ? o.anchorMonthly(formatEuro(priceAnchor.monthlyFrom)) : o.customSub}</p>
                  <Button to={checkHref({ source: `${source}_offer_${card.id}` })} ctaId={`${source}_offer_${card.id}`} variant={anchor ? "ink" : "light"} size="sm" className="mt-8">{ctaLabels.primary}</Button>
                </div>
              </Reveal>
            );
          })}
        </div>
        <Reveal><p className="mt-6 max-w-[820px] text-[14px] text-nx-body">{o.note}</p></Reveal>
      </div>
    </section>
  );
}
