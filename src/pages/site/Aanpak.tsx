import { Check, X } from "lucide-react";
import { aanpakPage, home } from "@/content/pages";
import { managementIncludes } from "@/content/pricing";
import { ctaLabels } from "@/content/site";
import { checkHref } from "@/lib/cta";
import { Seo } from "@/components/site/Seo";
import { Layout, PageHero, Button, Reveal, SectionHead, Tag, ChatFaq, ClosingBurst, TextLink } from "@/components/nx";
import { PlanDoc } from "@/components/nx/PlanDoc";
import { cn } from "@/lib/utils";

/** /aanpak: vier fasen met wat wij en wat jullie doen, het voorbeeldplan, past-dit-bij-jullie, vergelijking, beheer. */
export default function Aanpak() {
  const p = aanpakPage;
  return (
    <Layout>
      <Seo title={p.seoTitle} description={p.seoDescription} path="/aanpak" />
      <PageHero eyebrow={p.eyebrow} title={p.h1} intro={p.intro}
        actions={<Button to={checkHref({ source: "aanpak_hero" })} ctaId="aanpak_hero" variant="blue">{ctaLabels.primary}</Button>} />

      <section data-tone="light" className="nx-section">
        <div className="nx-gutter">
          <SectionHead eyebrow="Vier stappen" title={p.phasesTitle} />
          <ol className="mt-[clamp(48px,5vw,80px)] border-t border-[var(--nx-line)]">
            {p.phases.map((ph, i) => (
              <Reveal as="li" key={ph.title} className="grid gap-8 border-b border-[var(--nx-line)] py-[clamp(32px,4vw,56px)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
                <div>
                  <span className="nx-display block text-nx-ink/15">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="nx-h3 mt-4 flex flex-wrap items-center gap-3">{ph.title}{ph.free && <span className="nx-label rounded-full bg-nx-blue px-2.5 py-1.5 text-white">{p.freeLabel}</span>}</h3>
                  {ph.steps && <p className="nx-label mt-4 text-nx-body">{ph.steps.join(" → ")}</p>}
                </div>
                <div>
                  <p className="nx-label text-nx-body">{p.weLabel}</p>
                  <p className="mt-3 text-[17px] leading-[1.6]">{ph.we}</p>
                </div>
                <div>
                  <p className="nx-label text-nx-body">{p.youLabel}</p>
                  <p className="mt-3 text-[17px] leading-[1.6]">{ph.you}</p>
                  <p className="mt-6 inline-flex rounded-full bg-nx-grey px-4 py-2.5 text-[15px]"><span className="mr-2 text-nx-body">{p.decisionLabel}:</span>{ph.decision}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section id="plan" data-tone="light" className="nx-panel nx-grey nx-section scroll-mt-20">
        <div className="nx-gutter grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <SectionHead eyebrow="Het plan" title={p.planTitle} intro={p.planIntro} className="lg:flex-col lg:items-start lg:gap-8" />
            <ul className="mt-10 space-y-[10px]">
              {p.planPoints.map((pt, i) => (
                <Reveal as="li" key={pt.title} delay={i * 0.05} className="rounded-tile bg-white p-6">
                  <p className="nx-h4">{pt.title}</p>
                  <p className="mt-2 text-[16px] text-nx-body">{pt.body}</p>
                </Reveal>
              ))}
            </ul>
            <Reveal><p className="mt-6 text-[15px] text-nx-body">{p.planNote}</p></Reveal>
          </div>
          <Reveal delay={0.1} className="lg:sticky lg:top-[110px] lg:self-start"><PlanDoc /></Reveal>
        </div>
      </section>

      <section data-tone="light" className="nx-section">
        <div className="nx-gutter">
          <SectionHead eyebrow="Eerlijk vooraf" title={p.fit.title} intro={p.fit.intro} />
          <div className="mt-12 grid gap-[10px] lg:grid-cols-3">
            {[{ label: p.fit.yesLabel, items: p.fit.yes, ok: true, dark: false }, { label: p.fit.noLabel, items: p.fit.no, ok: false, dark: false }, { label: p.fit.notDoLabel, items: p.fit.notDo, ok: false, dark: true }].map((col, i) => (
              <Reveal key={col.label} delay={i * 0.06} className={cn("rounded-tile p-8", col.dark ? "bg-nx-ink text-white" : "bg-nx-grey")} {...(col.dark ? { "data-tone": "dark" } : {})}>
                <p className={cn("nx-label", col.dark ? "text-white/60" : "text-nx-body")}>{col.label}</p>
                <ul className="mt-6 space-y-4">
                  {col.items.map((x) => (
                    <li key={x} className="flex gap-3 text-[16px]">
                      <span className={cn("mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full", col.ok ? "bg-nx-blue text-white" : col.dark ? "bg-white/15 text-white" : "bg-nx-ink/10 text-nx-ink")}>
                        {col.ok ? <Check aria-hidden className="h-3 w-3" strokeWidth={3} /> : <X aria-hidden className="h-3 w-3" strokeWidth={3} />}
                      </span>{x}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section data-tone="light" className="nx-gutter">
        <SectionHead eyebrow="Vergelijking" title={p.compare.title} intro={p.compare.intro} />
        <Reveal className="mt-12 overflow-x-auto rounded-tile bg-nx-grey">
          <table className="w-full min-w-[820px] border-collapse text-left text-[15px]">
            <caption className="sr-only">{p.compare.rowLabel}</caption>
            <thead>
              <tr>
                <th scope="col" className="p-5"><span className="sr-only">{p.compare.rowLabel}</span></th>
                {p.compare.columns.map((c, i) => <th key={c} scope="col" className={cn("p-5 font-medium", i === p.compare.columns.length - 1 && "bg-nx-ink text-white")}>{c}</th>)}
              </tr>
            </thead>
            <tbody>
              {p.compare.rows.map((r) => (
                <tr key={r.label} className="border-t border-[var(--nx-line)]">
                  <th scope="row" className="nx-label p-5 align-top font-normal text-nx-body">{r.label}</th>
                  {r.cells.map((cell, i) => <td key={i} className={cn("p-5 align-top", i === r.cells.length - 1 ? "bg-nx-ink text-white" : "text-nx-ink")}>{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </section>

      <section data-tone="light" className="nx-section">
        <div className="nx-gutter grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHead eyebrow="Beheer" title={p.managementTitle} intro={p.managementIntro} />
            <Reveal><p className="mt-6 text-[15px] font-medium">{p.managementStart}</p></Reveal>
          </div>
          <div>
            <Reveal as="ul" className="grid gap-[10px] sm:grid-cols-2">
              {managementIncludes.map((m) => <li key={m} className="rounded-tile bg-nx-grey p-5 text-[16px]"><Check aria-hidden className="mb-4 h-5 w-5 text-nx-blue" />{m}</li>)}
            </Reveal>
            <Reveal className="mt-10">
              <Tag>{p.expandTitle}</Tag>
              <p className="nx-lead mt-5 text-nx-body">{p.expandBody}</p>
              <TextLink to="/prijzen" className="mt-5">{p.pricingLink}</TextLink>
            </Reveal>
          </div>
        </div>
      </section>

      <ChatFaq eyebrow="Vragen" title={p.faqTitle} ids={p.faqIds} />
      <ClosingBurst title={home.closing.h2} body={home.closing.body} source="aanpak_closing" />
    </Layout>
  );
}
