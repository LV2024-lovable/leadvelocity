import { useEffect, useState, type RefObject } from "react";

/**
 * Hoe ver de lezer door een lijst stappen is gescrold (0–1). De voortgang begint als de lijst op 75% van het
 * scherm komt en is klaar als het laatste item op 35% staat. Bij "minder beweging" meteen 1.
 */
export function useScrollSteps(ref: RefObject<HTMLElement>) {
  // Start op 0, ook bij "minder beweging": de voorgerenderde HTML moet gelijk zijn aan de eerste render.
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }
    let frame = 0;
    const measure = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const { top, height } = el.getBoundingClientRect();
      const itemHeight = el.firstElementChild?.getBoundingClientRect().height ?? 0;
      const vh = window.innerHeight;
      const distance = 0.4 * vh + height - itemHeight;
      setProgress(Math.min(1, Math.max(0, (0.75 * vh - top) / distance)));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(measure); };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ref]);

  return progress;
}
