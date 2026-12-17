import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { casePath, type CaseStudy } from "@/content/cases";
import { cn } from "@/lib/utils";
import { useRichMotion } from "@/hooks/useScrollProgress";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";
import { Scene, type SceneId } from "./Visuals";
import { ViewCursorTarget } from "./ViewCursor";
import { TextLink } from "./Button";

/**
 * Geselecteerd werk uit de referentie: de sectie zet zich vast (100px van boven) en de kaarten schuiven met de
 * pagina zijwaarts. Vanaf 761px; daaronder (en bij "minder beweging") staan de kaarten onder elkaar.
 * Kaarten: beeld zoomt naar 1.04 (1.1s), "Bekijk case"-cursor, label linksboven, titel en regel eronder.
 */
export function WorkRow({ eyebrow, title, intro, allLabel, items }: { eyebrow: string; title: string; intro: string; allLabel: string; items: CaseStudy[] }) {
  const rich = useRichMotion(761);
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    if (!rich) return;
    const measure = () => { if (track.current) setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth)); };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => { ro.disconnect(); window.removeEventListener("resize", measure); };
  }, [rich]);

  useEffect(() => {
    if (!rich || !distance) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = section.current, t = track.current;
      if (!el || !t) return;
      const top = el.getBoundingClientRect().top - 100;
      const p = Math.min(1, Math.max(0, -top / distance));
      t.style.transform = `translate3d(${-p * distance}px,0,0)`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [rich, distance]);

  return (
    <section data-tone="light" className={cn("nx-section", rich && "pb-[clamp(24px,3vw,48px)]")}>
      <div className="nx-gutter">
        <SectionHead eyebrow={eyebrow} title={title} intro={intro} action={<TextLink to="/cases">{allLabel}</TextLink>} />
      </div>
      {rich ? (
        <section ref={section} aria-label={title} className="relative mt-[clamp(48px,5vw,80px)]" style={{ height: `calc(100svh - 100px + ${distance}px)` }}>
          <div className="sticky top-[100px] flex h-[calc(100svh-100px)] items-start overflow-hidden">
            <div ref={track} className="flex gap-[22px] px-[var(--nx-gutter)] will-change-transform">
              {items.map((c, i) => <WorkCard key={c.slug} c={c} index={i} wide />)}
            </div>
          </div>
        </section>
      ) : (
        <div className="nx-gutter mt-12 grid gap-10 md:grid-cols-2">
          {items.map((c, i) => <Reveal key={c.slug} delay={(i % 2) * 0.06}><WorkCard c={c} index={i} /></Reveal>)}
        </div>
      )}
    </section>
  );
}

export function WorkCard({ c, index, wide }: { c: CaseStudy; index: number; wide?: boolean }) {
  return (
    <article className={cn("group relative flex-none", wide && "w-[min(62vw,calc((100svh-260px)*1.2))]")}>
      <ViewCursorTarget>
        <Link to={casePath(c.slug)} className="block" aria-label={`${c.client}: ${c.summary}`}>
          <div className={cn("relative overflow-hidden rounded-[18px] bg-nx-grey", wide ? "aspect-[6/5]" : "aspect-[6/5]")}>
            <div className="h-full w-full transition-transform duration-1100 ease-expo group-hover:scale-[1.04]"><Scene id={c.slug as SceneId} /></div>
            <span className="nx-label absolute left-4 top-4 z-10 flex items-center gap-2 rounded-full bg-white px-3 py-2 text-[11px]">
              <span className={cn("h-1.5 w-1.5 rounded-full", c.kind === "Klant" ? "bg-nx-blue" : "bg-nx-orange")} />
              {c.kind} · {c.sector}
            </span>
            <span className="absolute right-4 top-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-nx-ink transition-transform duration-700 ease-nx group-hover:rotate-45"><ArrowUpRight aria-hidden className="h-5 w-5" /></span>
          </div>
        </Link>
      </ViewCursorTarget>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <h3 className="nx-h4"><Link to={casePath(c.slug)} className="hover:text-nx-blue">{c.client}</Link></h3>
          <p className="mt-2 max-w-[560px] text-[16px] text-nx-body">{c.summary}</p>
        </div>
        <span className="nx-label pt-1.5 text-nx-faint">{String(index + 1).padStart(2, "0")}</span>
      </div>
    </article>
  );
}
