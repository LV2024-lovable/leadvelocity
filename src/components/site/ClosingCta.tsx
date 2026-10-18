import React, { useId } from "react";
import { home } from "@/content/pages";
import { ctaLabels } from "@/content/site";
import type { CategoryId, CtaProcess } from "@/content/types";
import { checkHref } from "@/lib/cta";
import { CtaLink } from "./CtaLink";
import { ExposureArt, type ExposureTone } from "./ExposureArt";

/**
 * Vast slotblok onderaan de hoofdpagina's (D7): ExposureArt, H2, body, knop en microregel.
 * Geen `data-story`: het slot is geen stap in de rode draad. `children` komt onder de microregel
 * (op Home: de about-regel en de keuzeregel).
 */
export function ClosingCta({ tone = "dusk", source, title = home.closing.h2, body = home.closing.body, label = ctaLabels.primary, category, process, children }: {
  tone?: ExposureTone;
  source: string;
  title?: string;
  body?: string;
  label?: string;
  category?: CategoryId;
  process?: CtaProcess;
  children?: React.ReactNode;
}) {
  const headingId = useId();
  return (
    <section data-closing-cta aria-labelledby={headingId} className="px-4 pb-6 pt-6 sm:px-6 md:pt-8">
      <ExposureArt tone={tone} className="mx-auto max-w-6xl">
        {/* Scrim (WCAG AA): dempt de lichte kleurbanen (sand, ember) achter de tekst, zodat body en microregel ≥ 4.5:1 halen. */}
        <div
          aria-hidden
          data-closing-scrim
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(75% 70% at 50% 50%, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.42) 60%, rgba(0,0,0,0.25) 100%)" }}
        />
        <div className="relative px-6 py-20 text-center text-white sm:px-10 md:py-28">
          <h2 id={headingId} className="mx-auto max-w-3xl text-balance font-display text-[clamp(2rem,4.6vw,3.6rem)] font-normal leading-[1.04] tracking-[-0.015em]">{title}</h2>
          {body && <p className="mx-auto mt-5 max-w-lg text-[17px] leading-relaxed text-white/90">{body}</p>}
          <CtaLink to={checkHref({ source, category, process })} ctaId={source} trackParams={category ? { category, process } : undefined} variant="lime" className="mt-9">{label}</CtaLink>
          <p className="mt-4 text-[13px] text-white/85">{ctaLabels.micro}</p>
          {children}
        </div>
      </ExposureArt>
    </section>
  );
}
