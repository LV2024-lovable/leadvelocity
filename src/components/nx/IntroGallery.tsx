import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { casePath, publishedCases } from "@/content/cases";
import { Reveal, SplitHeading, Tag } from "./Reveal";
import { Scene, type SceneId } from "./Visuals";
import { ViewCursorTarget } from "./ViewCursor";

/**
 * "Wie we zijn" uit de referentie: grote kop links, alinea rechts, daarna een galerij die vanzelf opschuift
 * (~73 px/s), pauzeert bij hover en versnelt met scrollen. Kaarten linken naar de cases.
 */
export function IntroGallery({ eyebrow, title, body, points }: { eyebrow: string; title: string; body: string; points: string[] }) {
  return (
    <section data-tone="light" className="nx-section">
      <div className="nx-gutter grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
        <div>
          <Reveal><Tag>{eyebrow}</Tag></Reveal>
          <SplitHeading text={title} className="nx-h2 mt-6 max-w-[14ch]" />
        </div>
        <div className="lg:pt-14">
          <Reveal><p className="nx-lead text-nx-body">{body}</p></Reveal>
          {points.length > 0 && <Reveal delay={0.1} as="ul" className="mt-8 divide-y divide-[var(--nx-line)] border-y border-[var(--nx-line)]">
            {points.map((p, i) => (
              <li key={p} className="flex gap-5 py-4 text-[16px] tracking-[-0.01em]">
                <span className="nx-label pt-1 text-nx-faint">{String(i + 1).padStart(2, "0")}</span>{p}
              </li>
            ))}
          </Reveal>}
        </div>
      </div>
      <DriftGallery />
    </section>
  );
}

function DriftGallery() {
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = track.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = 0, last = performance.now(), raf = 0, boost = 0, lastY = window.scrollY, paused = false;
    const onScroll = () => { boost = Math.min(900, boost + Math.abs(window.scrollY - lastY) * 6); lastY = window.scrollY; };
    const tick = (t: number) => {
      const dt = Math.min(64, t - last) / 1000; last = t;
      boost *= 0.92;
      if (!paused) x -= (73 + boost) * dt;
      const half = el.scrollWidth / 2;
      if (half > 0 && -x >= half) x += half;
      el.style.transform = `translate3d(${x}px,0,0)`;
      raf = requestAnimationFrame(tick);
    };
    const enter = () => { paused = true; }, leave = () => { paused = false; };
    el.addEventListener("mouseenter", enter); el.addEventListener("mouseleave", leave);
    el.addEventListener("focusin", enter); el.addEventListener("focusout", leave);
    window.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); el.removeEventListener("mouseenter", enter); el.removeEventListener("mouseleave", leave); el.removeEventListener("focusin", enter); el.removeEventListener("focusout", leave); };
  }, []);
  const cards = publishedCases;
  const set = (hidden: boolean) => cards.map((c, i) => (
    <ViewCursorTarget key={`${hidden}-${c.slug}`} label="Bekijk case">
      <Link
        to={casePath(c.slug)}
        tabIndex={hidden ? -1 : undefined}
        aria-hidden={hidden || undefined}
        className="group block w-[clamp(260px,26vw,400px)] flex-none"
      >
        <div className={i % 2 ? "aspect-square overflow-hidden rounded-[18px]" : "aspect-[6/5] overflow-hidden rounded-[18px]"}>
          <div className="h-full w-full transition-transform duration-1100 ease-expo group-hover:scale-[1.04]"><Scene id={c.slug as SceneId} /></div>
        </div>
        <p className="mt-3 flex items-baseline justify-between gap-3"><span className="text-[17px] font-medium tracking-[-0.03em]">{c.client}</span><span className="nx-label text-[10px] text-nx-faint">{c.kind === "Klant" ? c.sector : c.kind}</span></p>
      </Link>
    </ViewCursorTarget>
  ));
  return (
    <Reveal className="mt-[clamp(56px,6vw,96px)] overflow-hidden">
      <div ref={track} className="flex w-max items-end gap-[10px] pl-[var(--nx-gutter)] will-change-transform">
        {set(false)}
        {set(true)}
      </div>
    </Reveal>
  );
}
