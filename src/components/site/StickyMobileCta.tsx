import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { ctaLabels } from "@/content/site";
import { categoryById } from "@/content/categories";
import type { CategoryId } from "@/content/types";
import { checkHref, parseCheckContext, STRATEGY_PATH } from "@/lib/cta";
import { CtaLink } from "./CtaLink";
import { cn } from "@/lib/utils";

const SCROLL_THRESHOLD = 600;
const HIDDEN_ON = [STRATEGY_PATH, "/bedankt"];

/**
 * Vaste onderbalk op mobiel (C2): alleen onder `md`, na de hero, en weg zodra het slotblok
 * of de footer in beeld is, zodat hij die knoppen en links niet afdekt. Slank (≈64px): alleen de knop, de microregel staat al in de hero en het slotblok.
 */
export function StickyMobileCta() {
  const { pathname, search } = useLocation();
  const barRef = useRef<HTMLDivElement>(null);
  const hiddenRoute = HIDDEN_ON.includes(pathname) || pathname.startsWith("/campagnes");
  const [pastHero, setPastHero] = useState(false);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    if (hiddenRoute) return;
    const onScroll = () => setPastHero(window.scrollY > SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const targets = document.querySelectorAll("[data-closing-cta], footer");
    const inView = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) inView.add(e.target);
        else inView.delete(e.target);
      }
      setBlocked(inView.size > 0);
    });
    targets.forEach((el) => io.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, [hiddenRoute, pathname]);

  const visible = !hiddenRoute && pastHero && !blocked;

  // De header verbergt zijn eigen knop zolang de balk staat (zie `[data-header-cta]` in index.css): één CTA tegelijk.
  useEffect(() => {
    const root = document.documentElement;
    if (visible) root.dataset.mobileBar = "visible";
    else delete root.dataset.mobileBar;
    return () => { delete root.dataset.mobileBar; };
  }, [visible]);

  // WCAG 2.4.11: zolang de balk zichtbaar is (onder md), houdt de pagina bij scrollen naar een anker of focus rekening met zijn hoogte.
  useEffect(() => {
    const root = document.documentElement;
    const apply = () => {
      const narrow = window.matchMedia("(max-width: 767.98px)").matches;
      root.style.scrollPaddingBottom = visible && narrow && barRef.current ? `${barRef.current.offsetHeight}px` : "";
    };
    apply();
    window.addEventListener("resize", apply);
    return () => {
      window.removeEventListener("resize", apply);
      root.style.scrollPaddingBottom = "";
    };
  }, [visible]);

  if (hiddenRoute) return null;

  // Doelgroeppagina's: de doelgroep uit het pad. Home: de doelgroep uit ?category= (oude links via een redirect).
  const category = categoryById(pathname.slice(1) as CategoryId) ?? (pathname === "/" ? categoryById(parseCheckContext(search).category!) : undefined);

  return (
    <div
      ref={barRef}
      data-sticky-cta
      data-visible={visible}
      className={cn(
        "fixed inset-x-0 bottom-0 z-30 border-t border-lv-line/80 bg-white/90 px-4 pt-2 shadow-[0_-12px_32px_-20px_rgba(17,20,20,0.25)] backdrop-blur-xl md:hidden",
        "pb-[calc(0.5rem+env(safe-area-inset-bottom))] transition-[transform,visibility] duration-300 motion-reduce:transition-none",
        visible ? "visible translate-y-0" : "invisible translate-y-full",
      )}
    >
      <CtaLink
        to={checkHref({ source: "sticky-mobile", category: category?.id, process: category?.processKey })}
        ctaId="sticky-mobile"
        trackParams={category ? { category: category.id, process: category.processKey } : undefined}
        className="h-12 w-full py-0"
      >
        {ctaLabels.primary}
      </CtaLink>
    </div>
  );
}
