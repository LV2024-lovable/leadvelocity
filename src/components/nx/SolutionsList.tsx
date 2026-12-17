import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { solutions, solutionPath } from "@/content/solutions";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";
import { Scene } from "./Visuals";
import { TextLink } from "./Button";

/**
 * Dienstenlijst uit de referentie, op een donker paneel. De rij die 55% van het scherm passeert wordt actief
 * (hover gaat voor): naam wordt wit en schuift op terwijl een oranje pijl ingroeit (.7s). Rechts een plakkend
 * voorbeeld dat bij elke wissel opent van clip-path inset(12%) naar inset(0) (.8s). Onder 1024px: gestapelde kaarten.
 */
export function SolutionsList({ eyebrow, title, intro, linkLabel, allLabel }: { eyebrow: string; title: string; intro: string; linkLabel: string; allLabel: string }) {
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const rows = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const line = window.innerHeight * 0.55;
      let idx = 0;
      rows.current.forEach((r, i) => { if (r && r.getBoundingClientRect().top < line) idx = i; });
      setActive(idx);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(measure); };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  const current = hover ?? active;
  const s = solutions[current];

  return (
    <section data-tone="dark" id="oplossingen" className="nx-panel nx-dark nx-section">
      <div className="nx-gutter">
        <SectionHead dark eyebrow={eyebrow} title={title} intro={intro} action={<TextLink to="/oplossingen" dark>{allLabel}</TextLink>} />

        {/* Desktop: lijst + plakkend voorbeeld */}
        <div className="mt-[clamp(56px,6vw,96px)] hidden gap-14 lg:grid lg:grid-cols-[minmax(0,1fr)_360px] xl:grid-cols-[minmax(0,1fr)_400px]">
          <ul className="border-t border-dashed border-white/15" onMouseLeave={() => setHover(null)}>
            {solutions.map((item, i) => (
              <li key={item.id} ref={(el) => (rows.current[i] = el)} className="border-b border-dashed border-white/15" onMouseEnter={() => setHover(i)}>
                <Link to={solutionPath(item.slug)} onFocus={() => setHover(i)} onBlur={() => setHover(null)} className="flex items-center py-[clamp(26px,2.6vw,40px)] pl-4">
                  <span className={cn("flex w-0 items-center overflow-hidden text-nx-orange transition-[width] duration-700 ease-nx", current === i && "w-[68px]")}>
                    <ArrowRight aria-hidden className="h-9 w-9 flex-none" strokeWidth={1.75} />
                  </span>
                  <span className={cn("nx-h2 transition-colors duration-700 ease-nx", current === i ? "text-white" : "text-white/35")}>{item.name}</span>
                  <sup className={cn("ml-4 self-start pt-3 text-[18px] tracking-normal transition-colors duration-700", current === i ? "text-nx-orange" : "text-white/70")}>[{item.index}]</sup>
                </Link>
              </li>
            ))}
          </ul>
          <div className="relative">
            <div className="sticky top-[120px]">
              <div key={s.id} className="aspect-[4/3] overflow-hidden rounded-tile motion-safe:animate-[nx-clip_0.8s_var(--nx-ease)_both]">
                <Scene id={s.visual} />
              </div>
              <p className="nx-label mt-6 text-white/85"><span className="text-nx-orange">+</span> {s.name}</p>
              <p className="mt-4 text-[17px] leading-[1.6] text-white/80">{s.short}</p>
              <ul className="mt-4 space-y-1.5 text-[15px] text-nx-on-dark">
                {s.examples.slice(0, 3).map((e) => <li key={e}>— {e}</li>)}
              </ul>
              <Link to={solutionPath(s.slug)} className="nx-link mt-6 text-white">{linkLabel}<ArrowUpRight aria-hidden className="h-4 w-4" /></Link>
            </div>
          </div>
        </div>

        {/* Mobiel en tablet: kaarten */}
        <ul className="mt-12 grid gap-[10px] md:grid-cols-2 lg:hidden">
          {solutions.map((item, i) => (
            <Reveal as="li" key={item.id} delay={i * 0.06}>
              <Link to={solutionPath(item.slug)} className="block overflow-hidden rounded-tile bg-white/[0.06]">
                <div className="aspect-[4/3]"><Scene id={item.visual} /></div>
                <div className="p-5">
                  <p className="nx-label text-nx-orange">[{item.index}]</p>
                  <p className="nx-h4 mt-3">{item.name}</p>
                  <p className="mt-2 text-[15px] text-nx-on-dark">{item.short}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
