import { useId, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Minus, Plus } from "lucide-react";
import { faqById } from "@/content/faq";
import type { FaqId } from "@/content/types";
import { cn } from "@/lib/utils";
import { Reveal, SplitHeading, Tag } from "./Reveal";
import { LogoMark } from "./Logo";
import { TextLink } from "./Button";

/**
 * FAQ als chat uit de referentie: vragen als rechts uitgelijnde bellen met een +/- knop, één antwoord tegelijk.
 * Het antwoord opent met grid-template-rows 0fr → 1fr (.6s); de antwoordbel komt na .12s omhoog en schaalt van .98.
 * Toegankelijk: echte knoppen met aria-expanded/aria-controls, antwoord als regio.
 */
export function ChatFaq({ eyebrow, title, intro, ids, extra = [], contactHref = "/contact" }: {
  eyebrow: string; title: string; intro?: string; ids: readonly FaqId[]; extra?: readonly { q: string; a: string }[]; contactHref?: string;
}) {
  const items = [...extra, ...ids.map(faqById)];
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  const schema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <section data-tone="light" className="nx-section">
      <Helmet><script type="application/ld+json">{JSON.stringify(schema)}</script></Helmet>
      <div className="nx-gutter grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div className="lg:sticky lg:top-[120px] lg:self-start">
          <Reveal><Tag>{eyebrow}</Tag></Reveal>
          <SplitHeading text={title} className="nx-h2 mt-6 max-w-[11ch]" />
          <Reveal delay={0.1}>
            <p className="nx-lead mt-7 max-w-[440px] text-nx-body">{intro ?? "Over kosten, werkwijze en wat er met jullie gegevens gebeurt."} <TextLink to={contactHref} className="text-[inherit]">Vraag het ons</TextLink></p>
          </Reveal>
        </div>
        <ul className="flex flex-col gap-3">
          {items.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal as="li" key={f.q} delay={Math.min(i, 6) * 0.04}>
                <h3 className="flex justify-end">
                  <button
                    type="button"
                    id={`${base}-q${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${base}-a${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex max-w-full items-center gap-3 text-left"
                  >
                    <span className={cn("flex h-[46px] w-[46px] flex-none items-center justify-center rounded-full transition-colors duration-500", isOpen ? "bg-nx-ink text-white" : "bg-white text-nx-ink ring-1 ring-[var(--nx-line)] group-hover:bg-nx-grey")}>
                      {isOpen ? <Minus aria-hidden className="h-5 w-5" /> : <Plus aria-hidden className="h-5 w-5" />}
                    </span>
                    <span className={cn("rounded-[26px] px-6 py-3.5 text-[16px] font-medium tracking-[-0.01em] transition-colors duration-500", isOpen ? "bg-nx-ink text-white" : "bg-nx-grey text-nx-ink group-hover:bg-[#ebebeb]")}>{f.q}</span>
                  </button>
                </h3>
                <div id={`${base}-a${i}`} role="region" aria-labelledby={`${base}-q${i}`} className={cn("grid transition-[grid-template-rows] duration-600 ease-nx", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")} aria-hidden={!isOpen}>
                  <div className="min-h-0 overflow-hidden">
                    <div className={cn("flex items-end gap-3 pt-3 transition-[opacity,transform] duration-600 ease-nx", isOpen ? "translate-y-0 scale-100 opacity-100 delay-120" : "translate-y-3 scale-[0.98] opacity-0")}>
                      <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-white shadow-[0_8px_20px_-8px_rgba(0,0,0,0.3)] [--logo-cut:#fff]"><LogoMark className="h-7 w-7" /></span>
                      <p className="max-w-[540px] rounded-[22px] rounded-bl-md bg-nx-grey px-5 py-4 text-[16px] leading-[1.6]">{f.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
