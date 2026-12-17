import { useEffect } from "react";
import Lenis from "lenis";
import { prefersReducedMotion } from "@/lib/motion";

let instance: Lenis | null = null;

/** De gedeelde Lenis-instantie (null bij "minder beweging" of vóór mount). */
export const getLenis = () => instance;

/**
 * Zachte scroll zoals op de referentie (Lenis). Niet bij "minder beweging" en niet op aanraakschermen: daar blijft
 * de native scroll, zodat er geen scroll-kaping ontstaat.
 */
export function useSmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    instance = new Lenis({ autoRaf: true, lerp: 0.1, smoothWheel: true, anchors: { offset: -96 } });
    document.documentElement.classList.add("lenis");
    return () => {
      instance?.destroy();
      instance = null;
    };
  }, []);
}

/** Naar boven of naar een anker, via Lenis als die draait. */
export function scrollToTarget(target: number | string | HTMLElement, immediate = false) {
  if (instance) instance.scrollTo(target, { immediate, offset: typeof target === "number" ? 0 : -96 });
  else if (typeof target === "number") window.scrollTo({ top: target, behavior: immediate ? "auto" : "smooth" });
  else {
    const el = typeof target === "string" ? document.querySelector(target) : target;
    el?.scrollIntoView({ behavior: immediate ? "auto" : "smooth" });
  }
}
