import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { mainNav, brand, ctaLabels } from "@/content/site";
import { checkHref, STRATEGY_PATH } from "@/lib/cta";
import { CtaLink } from "./CtaLink";
import { cn } from "@/lib/utils";

/** Logo: lime stip + woordmerk in Inter Tight 600. */
export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" className={cn("flex items-center gap-2 font-sans text-[19px] font-semibold tracking-[-0.03em] text-lv-ink", className)} aria-label={`${brand.name} — home`}>
      <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-lv-lime ring-1 ring-black/10" />
      {brand.name}
    </Link>
  );
}

/** Ligt er onder dit punt (buiten de header) een donker, dekkend vlak? Eerste achtergrond met ≥50% dekking beslist. */
function isDarkBehind(x: number, y: number, skip: HTMLElement) {
  for (const el of document.elementsFromPoint(x, y)) {
    if (skip.contains(el)) continue;
    const m = getComputedStyle(el).backgroundColor.match(/[\d.]+/g);
    if (!m) continue;
    const [r, g, b, a = "1"] = m;
    if (Number(a) < 0.5) continue;
    return 0.2126 * Number(r) + 0.7152 * Number(g) + 0.0722 * Number(b) < 90;
  }
  return false;
}

/** Links in een glazen vlak; een wit vlakje schuift mee met muis of focus en rust op de huidige pagina. */
function DesktopNav() {
  const list = useRef<HTMLUListElement>(null);
  const chip = useRef<HTMLSpanElement>(null);

  const place = useCallback((el: HTMLElement | null | undefined, slide = true) => {
    const c = chip.current;
    if (!c) return;
    if (!el) { c.style.opacity = "0"; return; }
    // Uit het niets verschijnen, daarna pas schuiven.
    c.dataset.slide = String(slide && c.style.opacity === "1");
    c.style.width = `${el.offsetWidth}px`;
    c.style.transform = `translateX(${el.offsetLeft}px)`;
    c.style.opacity = "1";
  }, []);
  const placeOnCurrent = useCallback((slide = true) => {
    place(list.current?.querySelector<HTMLElement>("a[aria-current='page']"), slide);
  }, [place]);

  // Goed zodra de pagina er staat, en opnieuw als het lettertype of de breedte verandert.
  useLayoutEffect(() => {
    placeOnCurrent(false);
    const replace = () => placeOnCurrent(false);
    document.fonts?.ready.then(replace);
    window.addEventListener("resize", replace);
    return () => window.removeEventListener("resize", replace);
  }, [placeOnCurrent]);

  return (
    <nav aria-label="Hoofdnavigatie" className="lv-glass hidden rounded-2xl p-1.5 lg:block">
      <ul
        ref={list}
        className="relative flex items-center gap-0.5 text-[15px] font-medium"
        onMouseLeave={() => placeOnCurrent()}
        onBlur={() => placeOnCurrent()}
      >
        <span ref={chip} aria-hidden className="lv-nav-chip absolute left-0 top-0 h-full rounded-[10px] bg-white/90 opacity-0 shadow-button-light ring-1 ring-black/[0.05]" />
        {mainNav.map((l) => (
          <li key={l.href}>
            <NavLink
              to={l.href}
              end={l.href === "/"}
              onMouseEnter={(e) => place(e.currentTarget)}
              onFocus={(e) => place(e.currentTarget)}
              className={({ isActive }) => cn("relative block rounded-[10px] px-3.5 py-2 transition-colors hover:text-lv-ink", isActive ? "text-lv-ink" : "text-lv-ink/80")}
            >
              {l.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function SiteHeader() {
  const { pathname } = useLocation();
  /** Op het formulier zelf zou de knop naar dezelfde pagina linken. */
  const onCheckPage = pathname === STRATEGY_PATH;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeMobile = () => setOpen(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  // Escape sluit het mobiele menu en zet de focus terug op de menuknop; klikken buiten de header sluit het ook.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  // Iets diepere schaduw na het scrollen.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Donker glas boven ink-vlakken: per glaspaneel kijken wat eronder ligt (rAF-gedempt), zonder React-render.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      header.current?.querySelectorAll<HTMLElement>(".lv-glass").forEach((panel) => {
        const r = panel.getBoundingClientRect();
        if (!r.width) return;
        const dark = isDarkBehind(r.left + r.width / 2, r.top + r.height / 2, header.current!);
        if (dark) panel.dataset.glass = "dark";
        else delete panel.dataset.glass;
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  return (
    // Zweeft boven de pagina: neemt geen ruimte in (zie `.lv-under-header`) en vangt alleen klikken op de glazen delen.
    <header ref={header} data-scrolled={scrolled} className="pointer-events-none sticky top-0 z-40 -mb-[72px] h-[72px] px-5 pt-3 sm:px-6">
      {/* Zelfde breedte als Section, zodat logo en sectie-inhoud gelijk beginnen. */}
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-4">
        <div className="lv-glass pointer-events-auto justify-self-start rounded-2xl">
          <Logo className="h-11 px-3 text-[17px] sm:px-4 sm:text-[19px] lg:h-[50px]" />
        </div>
        <div className="pointer-events-auto hidden lg:block"><DesktopNav /></div>
        <div className="pointer-events-auto flex items-center justify-end gap-2">
          {!onCheckPage && (
            <div data-header-cta className="flex">
              <CtaLink to={checkHref({ source: "header" })} ctaId="header" className="h-11 px-3 text-[13.5px] ring-1 ring-white/20 max-[339px]:hidden sm:px-4 sm:text-[14px]" arrow={false}>
                <span aria-hidden className="hidden h-1.5 w-1.5 rounded-full bg-lv-lime min-[400px]:block" />
                {ctaLabels.short}
              </CtaLink>
            </div>
          )}
          <button ref={menuButton} type="button" className="lv-glass flex h-11 w-11 items-center justify-center rounded-2xl lg:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Menu sluiten" : "Menu openen"} onClick={() => setOpen((o) => !o)}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobiele navigatie" className="lv-glass-strong pointer-events-auto mx-auto mt-2 max-h-[calc(100dvh-5.5rem)] max-w-6xl origin-top overflow-y-auto rounded-card p-3 motion-safe:animate-menu-in lg:hidden">
          <ul className="flex flex-col text-[17px] font-medium">
            {mainNav.map((l) => (
              <li key={l.href}>
                <NavLink to={l.href} end={l.href === "/"} onClick={closeMobile} className={({ isActive }) => cn("block rounded-xl px-3 py-3 transition-colors active:bg-white", isActive && "bg-white shadow-button-light")}>{l.label}</NavLink>
              </li>
            ))}
          </ul>
          {!onCheckPage && <CtaLink to={checkHref({ source: "header" })} ctaId="header-mobile" className="mt-3 w-full">{ctaLabels.primary}</CtaLink>}
        </nav>
      )}
    </header>
  );
}
