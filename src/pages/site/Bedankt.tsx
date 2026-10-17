import { useLocation } from "react-router-dom";
import { Check, Phone } from "lucide-react";
import { bedanktPage } from "@/content/pages";
import { contact } from "@/content/site";
import type { DemoId } from "@/content/types";
import { demoHref } from "@/lib/cta";
import { SiteLayout, Seo, Section, SectionHead, CtaLink } from "@/components/site";

export default function Bedankt() {
  const demo = (useLocation().state as { demo?: DemoId } | null)?.demo;
  return (
    <SiteLayout>
      <Seo title={bedanktPage.seoTitle} path="/bedankt" noindex />
      <Section className="pt-20 md:pt-28">
        <SectionHead as="h1" title={bedanktPage.h1} intro={bedanktPage.body} />
        {/* C12: voorbereiding tegen no-shows, plus het telefoonnummer. Geen termijn en geen agenda. */}
        <div data-prepare className="mt-10 max-w-2xl rounded-[20px] bg-lv-card p-6 sm:p-8">
          <h2 className="font-display text-[24px] font-normal tracking-[-0.015em]">{bedanktPage.prepareTitle}</h2>
          <ul className="mt-4 space-y-2.5 text-[15.5px] text-lv-body">
            {bedanktPage.prepare.map((x) => <li key={x} className="flex gap-3"><Check aria-hidden className="mt-1 h-4 w-4 shrink-0" />{x}</li>)}
          </ul>
        </div>
        <p className="mt-6 text-[15px] text-lv-body">
          {bedanktPage.phoneLabel}{" "}
          <a href={contact.phoneHref} className="inline-flex items-center gap-1.5 font-medium text-lv-ink underline underline-offset-4">
            <Phone aria-hidden className="h-3.5 w-3.5" />{contact.phone}
          </a>
        </p>
        <CtaLink to={demoHref(demo, "bedankt")} ctaId="bedankt-demo" variant="secondary" className="mt-8">{bedanktPage.cta}</CtaLink>
      </Section>
    </SiteLayout>
  );
}
