import { Fragment, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { branches, branchPage, branchPath } from "@/content/branches";
import { demos, nicheDemoToExample } from "@/content/demos";
import { home, voorbeeldenPage as V } from "@/content/pages";
import { ctaLabels } from "@/content/site";
import type { DemoId, NicheDemoId } from "@/content/types";
import { checkHref } from "@/lib/cta";
import { track } from "@/lib/track";
import { cn } from "@/lib/utils";
import { SiteLayout, Seo, Section, SectionHead, DemoStepper, Reveal, ClosingCta, ObjectSlot, CtaLink, Card } from "@/components/site";

/** Titel en uitleg per voorbeeld: dezelfde als de bento-tegels op de homepage, die hierheen linken. */
const tileById = (id: DemoId) => home.build.tiles.find((t) => t.id === id)!;

/**
 * Vijf voorbeelden (spec 2026-11-04 §5): een springbalk, per voorbeeld uitleg met kleiobject naast de DemoStepper
 * (afwisselend links en rechts, op afwisselend wit en lichtgrijs), en halverwege een ink-paneel als rustpunt.
 * `?demo=<id>` (bijv. vanaf /bedankt, ook een oud proces-id) scrollt naar dat voorbeeld; `#<id>` werkt via SiteLayout.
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
      <Section tone="surface" className="pb-10 pt-14 md:pb-12 md:pt-20">
        <SectionHead as="h1" eyebrow={V.eyebrow} title={V.h1} intro={V.intro} />
        {/* Branches: de verdieping per sector, elk op een eigen pagina. */}
        <div data-branches className="mt-12 border-t border-lv-line pt-10">
          <h2 className="text-[clamp(1.4rem,2.4vw,1.8rem)] font-medium leading-tight tracking-[-0.03em]">{branchPage.overview.title}</h2>
          <p className="mt-2 max-w-2xl text-[16px] leading-relaxed text-lv-body">{branchPage.overview.intro}</p>
          <ul className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {branches.map((b) => (
              <li key={b.id} className="h-full">
                <Link to={branchPath(b.id)} className="group block h-full">
                  <Card className="flex h-full flex-col p-6 sm:p-7">
                    <h3 className="text-[21px] font-semibold tracking-[-0.025em]">{b.name}</h3>
                    <p className="mt-2 flex-1 text-[15.5px] leading-relaxed text-lv-body">{b.card}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-[14.5px] font-medium">{branchPage.overview.link} <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5" /></span>
                  </Card>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Springbalk: plakt onder de header zolang de voorbeelden in beeld zijn. Vaste volgorde, gelijk aan de bento. */}
      <div>
        <nav data-jump-bar aria-label={V.jumpLabel} className="sticky top-[61px] z-30 border-b border-lv-line bg-white/85 px-5 py-3 backdrop-blur-xl sm:px-6">
          <div className="relative mx-auto max-w-6xl">
            <ul className="flex gap-2 overflow-x-auto pr-10 [scrollbar-width:none] sm:pr-0">
              {demos.map((d) => (
                <li key={d.id} className="shrink-0">
                  <a href={`#${d.id}`} className="inline-flex items-center rounded-full bg-white px-3.5 py-1.5 text-[14px] font-medium text-lv-ink shadow-button-light ring-1 ring-black/[0.05] transition-colors hover:bg-lv-surface">
                    {V.jumpNames[d.id]}
                  </a>
                </li>
              ))}
            </ul>
            {/* Mobiel: zachte fade rechts, zodat zichtbaar is dat de balk scrolt. */}
            <span data-jump-fade aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-white to-white/0 sm:hidden" />
          </div>
        </nav>

        {demos.map((d, i) => {
          const tile = tileById(d.id);
          const flip = i % 2 === 1;
          return (
            <Fragment key={d.id}>
              {/* Rustpunt halverwege: ink-paneel met de vraag of jullie werk ertussen staat. */}
              {i === 3 && (
                <section data-section="anders" className="px-4 py-6 sm:px-6 md:py-10">
                  <Reveal className="mx-auto max-w-5xl">
                    <div className="flex flex-col gap-8 rounded-[32px] bg-lv-ink px-6 py-10 text-white shadow-float-lg sm:px-10 md:flex-row md:items-center md:justify-between md:px-14 md:py-12">
                      <div className="max-w-xl">
                        <h2 className="text-balance text-[clamp(1.6rem,3.2vw,2.4rem)] font-medium leading-[1.08] tracking-[-0.03em]">{V.other.title}</h2>
                        <p className="mt-3 text-[16px] leading-relaxed text-white/75">{V.other.body}</p>
                      </div>
                      <CtaLink to={checkHref({ source: "voorbeelden-anders" })} ctaId="voorbeelden-anders" variant="lime" className="shrink-0 self-start md:self-center">{ctaLabels.primary}</CtaLink>
                    </div>
                  </Reveal>
                </section>
              )}
              <Section tone={i % 2 === 0 ? "bg" : "surface"} className="py-14 md:py-20">
                <div id={d.id} data-example className={cn("grid scroll-mt-36 items-start gap-8 lg:gap-14", flip ? "lg:grid-cols-[1.2fr_0.8fr]" : "lg:grid-cols-[0.8fr_1.2fr]")}>
                  <div className={cn("min-w-0 lg:sticky lg:top-40", flip && "lg:order-2")}>
                    <ObjectSlot id={d.id} className="max-w-[112px] sm:max-w-[140px]" />
                    <p className="mt-5 text-[14px] font-medium text-lv-muted">{String(i + 1).padStart(2, "0")} / {String(demos.length).padStart(2, "0")}</p>
                    <h2 className="mt-1 text-[clamp(1.7rem,3vw,2.3rem)] font-medium leading-[1.08] tracking-[-0.03em]">{tile.title}</h2>
                    <p className="mt-3 max-w-md text-[16px] leading-relaxed text-lv-body">{tile.body}</p>
                  </div>
                  <Reveal className={cn("min-w-0", flip && "lg:order-1")}>
                    <DemoStepper demo={d} source="voorbeelden" />
                  </Reveal>
                </div>
              </Section>
            </Fragment>
          );
        })}
      </div>

      <ClosingCta source="voorbeelden-bottom" />
    </SiteLayout>
  );
}
