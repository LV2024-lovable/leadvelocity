/**
 * Bewegingssysteem (redesign 2026-12-10). Eén plek voor duur en curves; CSS leest dezelfde waarden als variabelen
 * (zie src/index.css, --ease-out en --dur-*). Alles respecteert prefers-reduced-motion.
 */
export const ease = {
  /** Uitloop voor onthullingen en kaarten. */
  out: "cubic-bezier(0.22, 1, 0.36, 1)",
  /** In en uit voor menu en accordeon. */
  inOut: "cubic-bezier(0.65, 0, 0.35, 1)",
};

export const duration = {
  fast: 200,
  base: 400,
  slow: 800,
  reveal: 900,
};

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
