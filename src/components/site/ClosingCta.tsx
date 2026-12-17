import React, { useId } from "react";
import { home } from "@/content/pages";
import { ctaLabels } from "@/content/site";
import type { CampaignId, CategoryId, CtaProcess } from "@/content/types";
import { checkHref } from "@/lib/cta";
import { CtaLink } from "./CtaLink";

/**
 * Groot afsluitend blok onderaan de hoofdpagina's: een zwevend ink-vlak met H2, body, de lime knop
 * (het highlight van dit scherm) en de microregel. `children` komt onder de microregel.
 */
export function ClosingCta({ source, title = home.closing.h2, body = home.closing.body, label = ctaLabels.primary, category, process, campaign, children }: {
  source: string;
  title?: string;
  body?: string;
  label?: string;
  category?: CategoryId;
  process?: CtaProcess;
  /** Campagnepagina: de campagne gaat mee als context naar het formulier. */
  campaign?: CampaignId;
  children?: React.ReactNode;
}) {
  const headingId = useId();
  return (
    <section data-closing-cta aria-labelledby={headingId} className="px-4 pb-10 pt-6 sm:px-6 md:pb-16 md:pt-8">
      <div className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-[32px] bg-lv-ink shadow-float-lg">
        {/* Zachte, neutrale lichtval: geen kleur, geen gradient-lijnen. */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10" style={{ background: "radial-gradient(60% 80% at 50% 0%, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0) 70%)" }} />
        <div className="px-6 py-20 text-center text-white sm:px-10 md:py-28">
          <h2 id={headingId} className="mx-auto max-w-3xl text-balance font-display text-[clamp(2rem,4.6vw,3.6rem)] font-medium leading-[1.04] tracking-[-0.035em]">{title}</h2>
          {body && <p className="mx-auto mt-5 max-w-lg text-[17px] leading-relaxed text-white/80">{body}</p>}
          <CtaLink to={checkHref({ source, category, process, campaign })} ctaId={source} trackParams={campaign ? { campaign_id: campaign } : category ? { category, process } : undefined} variant="lime" className="mt-9">{label}</CtaLink>
          <p className="mt-4 text-[13px] text-white/70">{ctaLabels.micro}</p>
          <p className="mx-auto mt-6 max-w-md text-pretty border-t border-white/15 pt-6 text-[14px] leading-relaxed text-white/70">{ctaLabels.next}</p>
          {children}
        </div>
      </div>
    </section>
  );
}
