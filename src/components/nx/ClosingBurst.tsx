import { useEffect, useRef } from "react";
import { ctaLabels } from "@/content/site";
import { checkHref } from "@/lib/cta";
import { useRichMotion } from "@/hooks/useScrollProgress";
import { Button } from "./Button";
import { SplitHeading, Reveal, Tag } from "./Reveal";
import { Scene, type SceneId } from "./Visuals";

/** Waar de beelden heen vliegen: richting (x, y in vw/vh) en draaiing. */
const FLY: { id: SceneId; x: number; y: number; r: number }[] = [
  { id: "dome-auctions", x: -44, y: -34, r: -8 },
  { id: "upply-jobs", x: 44, y: -36, r: 7 },
  { id: "hey-nilo", x: -50, y: 8, r: 5 },
  { id: "dashboard", x: 50, y: 6, r: -6 },
  { id: "de-fotomeiden", x: -36, y: 42, r: -4 },
  { id: "oozy", x: 38, y: 44, r: 6 },
  { id: "inbox", x: -10, y: -52, r: 3 },
  { id: "tourdex", x: 8, y: 56, r: -3 },
];

/**
 * Slot-CTA uit de referentie: donker paneel dat blijft staan over een scrollspoor van 230% schermhoogte; acht beelden
 * beginnen klein achter de kop en schuiven naar buiten tot 1.42x, met een masker zodat ze de tekst niet raken.
 * Op mobiel en bij "minder beweging": een gewoon paneel zonder vliegende beelden.
 */
export function ClosingBurst({ title, body, source = "closing", eyebrow = "Gratis strategiegesprek" }: { title: string; body: string; source?: string; eyebrow?: string }) {
  const rich = useRichMotion(1024);
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rich) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = track.current, st = stage.current;
      if (!el || !st) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / total));
      st.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [rich]);

  const content = (
    <div className="relative z-10 mx-auto flex max-w-[980px] flex-col items-center px-[var(--nx-gutter)] text-center">
      <Reveal><Tag tone="glass">{eyebrow}</Tag></Reveal>
      <SplitHeading text={title} className="nx-display mt-7" />
      <Reveal delay={0.15}><p className="nx-lead mt-7 max-w-[560px] text-white/75">{body}</p></Reveal>
      <Reveal delay={0.25} className="mt-10 flex flex-wrap justify-center gap-2.5">
        <Button to={checkHref({ source })} ctaId={source} variant="blue">{ctaLabels.primary}</Button>
        <Button to="/contact" variant="outline-dark" arrow={false}>Liever eerst bellen</Button>
      </Reveal>
      <Reveal delay={0.3}><p className="nx-label mt-6 text-white/50">{ctaLabels.micro}</p></Reveal>
    </div>
  );

  if (!rich) {
    return (
      <section data-closing-cta data-tone="dark" className="nx-panel nx-dark relative mt-[var(--nx-section)] overflow-hidden py-[clamp(90px,12vw,160px)]">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_100%,rgba(58,122,242,0.35),transparent_70%)]" />
        {content}
      </section>
    );
  }

  return (
    <section ref={track} data-closing-cta className="relative mt-[var(--nx-section)] h-[230svh]">
      <div ref={stage} data-tone="dark" className="nx-panel nx-dark sticky top-2 flex h-[calc(100svh-16px)] items-center justify-center overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_50%_at_50%_50%,rgba(58,122,242,0.28),transparent_70%)]" />
        <div aria-hidden className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(closest-side_at_50%_50%,transparent_42%,#000_62%)]">
          {FLY.map((f, i) => (
            <div
              key={i}
              className="absolute left-1/2 top-1/2 aspect-[6/5] w-[clamp(200px,19vw,300px)] overflow-hidden rounded-[18px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)]"
              style={{
                transform: `translate(-50%,-50%) translate(calc(var(--p,0) * ${f.x}vw), calc(var(--p,0) * ${f.y}vh)) rotate(calc(var(--p,0) * ${f.r}deg)) scale(calc(0.4 + var(--p,0) * 1.02))`,
                opacity: `calc(0.15 + var(--p,0) * 3)`,
              }}
            >
              <Scene id={f.id} label={false} />
            </div>
          ))}
        </div>
        {content}
      </div>
    </section>
  );
}
