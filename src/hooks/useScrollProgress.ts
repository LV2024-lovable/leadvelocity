import { useEffect, useRef, useState } from "react";

/**
 * Schrijft de scrollvoortgang van een element als CSS-variabele `--p` (0 tot 1) op dat element, zonder React-render.
 * 0 = bovenkant element raakt `start` (fractie van de viewport vanaf boven), 1 = onderkant element raakt `end`.
 * Optionele callback voor wie de waarde zelf nodig heeft.
 */
export function useScrollProgress<T extends HTMLElement>(opts: { start?: number; end?: number; onProgress?: (p: number) => void; enabled?: boolean } = {}) {
  const ref = useRef<T>(null);
  const { start = 0, end = 1, onProgress, enabled = true } = opts;
  const cb = useRef(onProgress);
  cb.current = onProgress;

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    let raf = 0;
    const measure = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Afstand die het element aflegt tussen "top bij start" en "bottom bij end".
      const from = r.top - vh * start;
      const total = r.height - vh * (end - start);
      const p = total <= 0 ? (from <= 0 ? 1 : 0) : Math.min(1, Math.max(0, -from / total));
      el.style.setProperty("--p", p.toFixed(4));
      cb.current?.(p);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(measure); };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [start, end, enabled]);

  return ref;
}

/** Waar op dit apparaat: muis met hover, breed genoeg, en geen "minder beweging". Na mount (hydratie-veilig). */
export function useRichMotion(minWidth = 761) {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${minWidth}px) and (hover: hover) and (prefers-reduced-motion: no-preference)`);
    const set = () => setOk(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, [minWidth]);
  return ok;
}
