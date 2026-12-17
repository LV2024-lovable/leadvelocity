import { useEffect, useRef, useState } from "react";

/**
 * Zet `data-inview="true"` (en de state) zodra het element in beeld komt; eenmalig.
 * CSS doet de animatie (zie .nx-reveal / .nx-lines in index.css). Zonder JS of bij prerender blijft de inhoud
 * zichtbaar: de verborgen begintoestand geldt alleen onder html.nx-js.
 */
export function useInView<T extends HTMLElement = HTMLDivElement>(options: { threshold?: number; rootMargin?: string } = {}) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  const { threshold = 0.15, rootMargin = "0px 0px -8% 0px" } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.dataset.inview = "true";
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.inview = "true";
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, rootMargin]);

  return { ref, inView };
}
