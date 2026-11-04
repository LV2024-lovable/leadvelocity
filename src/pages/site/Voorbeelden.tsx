import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { branches, branchPage, branchPath } from "@/content/branches";
import { casePage, casePath, publishedCases } from "@/content/cases";
import { DEMO_CLOSING, demos, nicheDemoToExample } from "@/content/demos";
import { home, voorbeeldenPage as V } from "@/content/pages";
import type { DemoId, NicheDemoId } from "@/content/types";
import { track } from "@/lib/track";
import { SiteLayout, Seo, Section, SectionHead, DemoFlow, Reveal, ClosingCta, ObjectSlot, Card } from "@/components/site";

/** Titel en uitleg per voorbeeld: dezelfde als de bento-tegels op de homepage, die hierheen linken. */
const tileById = (id: DemoId) => home.build.tiles.find((t) => t.id === id)!;

/**
 * Vijf voorbeelden (spec 2026-11-04 §5): een springbalk en per voorbeeld de drie stappen naast elkaar (DemoFlow),
 * daarna de branches. `?demo=<id>` (bijv. vanaf /bedankt, ook een oud proces-id) scrollt naar dat voorbeeld; `#<id>` werkt via SiteLayout.
 */
export default function Voorbeelden() {
  const [params] = useSearchParams();
  const requested = params.get("demo");
  // Oude links (doelgroep-, campagnepagina's, /bedankt) gebruiken een proces-id: die wijzen naar het passende voorbeeld.
  const target = requested && Object.prototype.hasOwnProperty.call(nicheDemoToExample, requested) ? nicheDemoToExample[requested as NicheDemoId] : requested;
  const match = demos.find((d) => d.id === target);

  useEffect(() => {
    if (!match) return;
    track("demo_open", { demo_id: match.id });
    document.getElementById(match.id)?.scrollIntoView();
  }, [match]);

  return (
    <SiteLayout>
      <Seo title={V.seoTitle} description={V.seoDescription} path="/voorbeelden" />
      <Section tone="surface" className="pb-8 pt-14 md:pb-10 md:pt-20">
        <SectionHead as="h1" title={V.h1} intro={V.intro} />
      </Section>

      <div className="bg-lv-surface">
        {/* Springbalk: plakt onder de header zolang de voorbeelden in beeld zijn. Vaste volgorde, gelijk aan de bento. */}
        <nav data-jump-bar aria-label={V.jumpLabel} className="sticky top-[61px] z-30 border-y border-lv-line bg-white/85 px-5 py-3 backdrop-blur-xl sm:px-6">
          <div className="relative mx-auto max-w-6xl">
            <ul className="flex gap-2 overflow-x-auto pr-10 [scrollbar-width:none] sm:pr-0">
              {demos.map((d) => (
                <li key={d.id} className="shrink-0">
                  <a href={`#${d.id}`} className="inline-flex items-center rounded-full bg-white px-3.5 py-1.5 text-[14px] font-medium text-lv-ink ring-1 ring-inset ring-lv-line transition-colors hover:bg-lv-surface">
                    {V.jumpNames[d.id]}
                  </a>
                </li>
              ))}
            </ul>
            {/* Mobiel: zachte fade rechts, zodat zichtbaar is dat de balk scrolt. */}
            <span data-jump-fade aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-white to-white/0 sm:hidden" />
          </div>
        </nav>

        <div className="px-5 py-12 sm:px-6 md:py-16">
        <div className="mx-auto max-w-6xl space-y-14 md:space-y-20">
          {demos.map((d) => {
            const tile = tileById(d.id);
            return (
              <article key={d.id} id={d.id} data-example className="scroll-mt-36">
                <div className="mb-6 flex items-center gap-4 md:gap-5">
                  <ObjectSlot id={d.id} className="w-14 shrink-0 md:w-[72px]" />
                  <div className="min-w-0">
                    <h2 className="text-[clamp(1.5rem,2.6vw,2rem)] font-medium leading-[1.1] tracking-[-0.03em]">{tile.title}</h2>
                    <p className="mt-1.5 max-w-3xl text-[15.5px] leading-relaxed text-lv-body">{tile.body}</p>
                  </div>
                </div>
                <Reveal><DemoFlow demo={d} source="voorbeelden" /></Reveal>
              </article>
            );
          })}
          <p className="max-w-2xl text-[13.5px] text-lv-muted">{DEMO_CLOSING}</p>
        </div>
        </div>
      </div>

      {/* Echte cases, los van de gelabelde voorbeelden hierboven. */}
      <Section name="cases" className="pb-0 md:pb-0">
        <SectionHead title={casePage.overviewTitle} />
        <ul className="mt-8 grid gap-4">
          {publishedCases.map((c) => (
            <li key={c.slug}>
              <Link to={casePath(c.slug)} className="group block">
                <Card className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
                  <div>
                    <p className="text-[14px] font-medium text-lv-muted">{c.client} · {c.sector}</p>
                    <h3 className="mt-2 text-[clamp(1.4rem,2.4vw,1.9rem)] font-medium leading-[1.12] tracking-[-0.03em]">{c.title}</h3>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-[14.5px] font-medium">{casePage.overviewLink} <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" /></span>
                  </div>
                  <dl className="grid grid-cols-2 gap-4">
                    {c.metrics.map((m) => (
                      <div key={m.label} className="flex flex-col-reverse">
                        <dt className="mt-2 text-[14.5px] text-lv-body">{m.label}</dt>
                        <dd className="text-[clamp(2rem,3.4vw,2.8rem)] font-medium leading-none tracking-[-0.03em]">{m.value}</dd>
                      </div>
                    ))}
                  </dl>
                </Card>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* Branches: de verdieping per sector, elk op een eigen pagina; hier springt "Industrieën" in het menu heen. */}
      <Section id="branches" name="branches" className="scroll-mt-16">
        <div data-branches>
          <SectionHead title={branchPage.overview.title} intro={branchPage.overview.intro} />
          <ul className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {branches.map((b) => (
              <li key={b.id} className="h-full">
                <Link to={branchPath(b.id)} className="group block h-full">
                  <Card className="flex h-full flex-col p-6 sm:p-7">
                    <h3 className="text-[21px] font-semibold tracking-[-0.025em]">{b.name}</h3>
                    <p className="mt-2 flex-1 text-[15.5px] leading-relaxed text-lv-body">{b.card}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-[14.5px] font-medium">{branchPage.overview.link} <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" /></span>
                  </Card>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <ClosingCta source="voorbeelden-bottom" />
    </SiteLayout>
  );
}
