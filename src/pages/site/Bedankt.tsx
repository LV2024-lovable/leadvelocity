import { Link, useLocation } from "react-router-dom";
import { ArrowRight, Check, Phone } from "lucide-react";
import { bedanktPage } from "@/content/pages";
import { contact } from "@/content/site";
import type { CheckContext } from "@/lib/cta";
import { demoHref } from "@/lib/cta";
import { SiteLayout, Seo, Section, SectionHead, CtaLink, Card, ObjectSlot } from "@/components/site";

/** /bedankt: bestaande teksten in de nieuwe stijl, plus de verwijzing naar het voorbeeldplan. Geen termijn, geen agenda. */
export default function Bedankt() {
  const demo = (useLocation().state as { demo?: CheckContext["demo"] } | null)?.demo;
  return (
    <SiteLayout>
      <Seo title={bedanktPage.seoTitle} path="/bedankt" noindex />
      <Section tone="surface" className="pt-16 md:pt-24">
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <ObjectSlot id="check" priority className="mb-6 max-w-[96px]" />
            <SectionHead as="h1" compact title={bedanktPage.h1} intro={bedanktPage.body} />
            <p className="mt-6 text-[15px] text-lv-body">
              {bedanktPage.phoneLabel}{" "}
              <a href={contact.phoneHref} className="inline-flex items-center gap-1.5 font-medium text-lv-ink underline underline-offset-4">
                <Phone aria-hidden className="h-3.5 w-3.5" />{contact.phone}
              </a>
            </p>
            <CtaLink to={demoHref(demo, "bedankt")} ctaId="bedankt-demo" variant="secondary" className="mt-8">{bedanktPage.cta}</CtaLink>
          </div>
          <div className="space-y-5">
            {/* C12: voorbereiding tegen no-shows. */}
            <Card data-prepare float={false} className="p-6 shadow-float sm:p-8">
              <h2 className="text-[21px] font-semibold tracking-[-0.025em]">{bedanktPage.prepareTitle}</h2>
              <ul className="mt-4 space-y-3 text-[15.5px] text-lv-body">
                {bedanktPage.prepare.map((x) => (
                  <li key={x} className="flex gap-3">
                    <span aria-hidden className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lv-ink"><Check className="h-3 w-3 text-white" strokeWidth={3} /></span>{x}
                  </li>
                ))}
              </ul>
            </Card>
            <div data-plan-link className="rounded-card bg-lv-ink p-6 text-white shadow-float-lg sm:p-8">
              <h2 className="text-[21px] font-semibold tracking-[-0.025em]">{bedanktPage.planTitle}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-white/75">{bedanktPage.planBody}</p>
              <Link to="/aanpak#plan" className="group mt-5 inline-flex items-center gap-1.5 text-[15px] font-medium text-white underline-offset-4 hover:underline">
                {bedanktPage.planLink}
                <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </SiteLayout>
  );
}
