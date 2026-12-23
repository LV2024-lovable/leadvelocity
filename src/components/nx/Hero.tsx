import React from "react";
import { Breadcrumbs } from "./Breadcrumbs";
import type { Crumb } from "@/content/breadcrumbs";
import { Check, Mail, Paperclip, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { Reveal, SplitHeading, Tag } from "./Reveal";

/**
 * Donker hero-paneel uit de referentie: 8px van de rand, radius 24px, schermhoog. Linksboven label + H1 die per
 * woord opkomt, alinea eronder; rechtsonder een korte regel met knoppen; linksonder mono-labels.
 * Het beeld rechts beweegt mee met scroll (parallax via --p).
 */
export function HomeHero({ eyebrow, lines, sub, aside, actions, labels, note }: {
  eyebrow: string; lines: string[]; sub: string; aside: string; actions: React.ReactNode; labels: string[]; note?: string;
}) {
  const ref = useScrollProgress<HTMLElement>({ start: 0, end: 0 });
  return (
    <section ref={ref} data-tone="dark" className="nx-hero nx-panel nx-dark relative isolate flex min-h-[640px] flex-col lg:min-h-[max(640px,calc(100svh-16px))]">
      <HeroBackdrop />
      <div className="nx-gutter relative z-10 flex flex-1 flex-col pb-10 pt-[clamp(130px,20svh,190px)] lg:pb-12">
        <Reveal><Tag tone="light">{eyebrow}</Tag></Reveal>
        <SplitHeading as="h1" lines={lines} className="nx-h1 mt-7 max-w-[8em] sm:max-w-[8.75em] lg:max-w-none" delay={0.15} />
        <Reveal delay={0.55}><p className="nx-lead mt-8 max-w-[520px] text-white/80">{sub}</p></Reveal>
        <div className="mt-auto flex flex-col gap-10 pt-14 lg:flex-row lg:items-end lg:justify-between">
          <Reveal delay={0.8} margin="0px" className="hidden gap-[clamp(40px,10vw,170px)] lg:flex">
            {labels.map((l) => <span key={l} className="nx-label text-white/55">+ {l}</span>)}
          </Reveal>
          <Reveal delay={0.7} margin="0px" className="lg:max-w-[560px]">
            <p className="max-w-[380px] text-[clamp(20px,1.7vw,25px)] leading-[1.25] tracking-[-0.03em] text-white">{aside}</p>
            <div className="mt-6 flex flex-wrap gap-2.5">{actions}</div>
            {note && <p className="nx-label mt-4 text-white/55">{note}</p>}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Achtergrond: zacht licht en korrel, plus het systeem in drie lagen (binnen → voorbereid → akkoord). */
function HeroBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(60%_70%_at_78%_40%,rgba(58,122,242,0.30),transparent_70%),radial-gradient(40%_45%_at_88%_78%,rgba(240,75,24,0.20),transparent_70%)]" />
      <div className="nx-grain absolute inset-0" />
      <div className="absolute right-[3%] top-[17%] hidden h-[46%] w-[31%] [perspective:1400px] xl:block">
        <div className="relative h-full w-full [transform-style:preserve-3d] [transform:rotateY(-16deg)_rotateX(8deg)] motion-safe:[transform:rotateY(-16deg)_rotateX(8deg)_translateY(calc(var(--p,0)*-90px))]">
          <Layer className="left-[2%] top-[4%] w-[62%] motion-safe:animate-[nx-float_9s_ease-in-out_infinite]">
            <div className="flex items-center gap-2 text-[12px] text-white/80"><Mail className="h-3.5 w-3.5 text-nx-blue" />Nieuwe aanvraag</div>
            <div className="mt-3 space-y-2"><i className="block h-2 w-[90%] rounded-full bg-white/15" /><i className="block h-2 w-[70%] rounded-full bg-white/15" /></div>
            <div className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-white/10 px-2 py-1 text-[11px] text-white/70"><Paperclip className="h-3 w-3" />bijlage.pdf</div>
          </Layer>
          <Layer className="left-[26%] top-[34%] w-[66%] motion-safe:animate-[nx-float_10s_ease-in-out_-3s_infinite]">
            <div className="flex items-center justify-between text-[12px] text-white/80"><span className="flex items-center gap-2"><Sparkles className="h-3.5 w-3.5 text-nx-orange" />Voorbereid</span><span className="rounded-full bg-nx-orange/20 px-2 py-0.5 text-[10.5px] text-nx-orange">concept</span></div>
            <div className="mt-3 grid grid-cols-2 gap-2">{["Klant", "Artikelen", "Prijs", "Leverdatum"].map((f, i) => <span key={f} className="rounded-lg bg-white/[0.07] px-2.5 py-2 text-[10.5px] text-white/60">{f}<i className={cn("mt-1.5 block h-1.5 rounded-full", i === 3 ? "w-1/3 bg-nx-orange/60" : "w-2/3 bg-white/25")} /></span>)}</div>
          </Layer>
          <Layer className="left-[8%] top-[70%] w-[54%] motion-safe:animate-[nx-float_11s_ease-in-out_-6s_infinite]">
            <div className="flex items-center justify-between text-[12px]"><span className="text-white/80">Medewerker beslist</span><span className="flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-nx-ink"><Check className="h-3 w-3" />Akkoord</span></div>
          </Layer>
        </div>
      </div>
    </div>
  );
}

function Layer({ children, className, style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={cn("absolute rounded-2xl border border-white/10 bg-white/[0.06] p-4 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md", className)} style={style}>
      {children}
    </div>
  );
}

/** Kop voor binnenpagina's: donker paneel, label, H1, intro en optionele knoppen/beeld. */
export function PageHero({ eyebrow, title, intro, actions, aside, compact, crumbs }: {
  crumbs?: Crumb[]; eyebrow: string; title: string; intro?: React.ReactNode; actions?: React.ReactNode; aside?: React.ReactNode; compact?: boolean;
}) {
  return (
    <section data-tone="dark" className={cn("nx-hero nx-panel nx-dark relative isolate", compact ? "min-h-[clamp(460px,62svh,640px)]" : "min-h-[clamp(520px,78svh,760px)]")}>
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_70%_at_85%_20%,rgba(58,122,242,0.22),transparent_70%)]" />
      <div className="nx-gutter relative flex h-full min-h-[inherit] flex-col justify-end gap-12 pb-[clamp(40px,5vw,64px)] pt-[150px] lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-[900px]">
          {crumbs && <Breadcrumbs crumbs={crumbs} />}
          <Reveal><Tag tone="light">{eyebrow}</Tag></Reveal>
          <SplitHeading as="h1" text={title} className="nx-h1 mt-7" delay={0.1} />
          {intro && <Reveal delay={0.4}><div className="nx-lead mt-7 max-w-[620px] text-white/75">{intro}</div></Reveal>}
          {actions && <Reveal delay={0.55}><div className="mt-9 flex flex-wrap gap-2.5">{actions}</div></Reveal>}
        </div>
        {aside && <Reveal delay={0.5} className="lg:max-w-[380px]">{aside}</Reveal>}
      </div>
    </section>
  );
}
