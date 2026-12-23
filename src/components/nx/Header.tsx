import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, X, Menu, ArrowUpRight, BarChart3, Inbox, MessagesSquare, Radar } from "lucide-react";
import { mainNav, ctaLabels, contact } from "@/content/site";
import { solutions, solutionPath, solutionsPage, type SolutionId } from "@/content/solutions";
import { checkHref } from "@/lib/cta";
import { cn } from "@/lib/utils";
import { getLenis } from "@/hooks/useSmoothScroll";
import { Button } from "./Button";
import { Logo } from "./Logo";

export const solutionIcons: Record<SolutionId, typeof Radar> = { sales: Radar, operations: Inbox, agents: MessagesSquare, platforms: BarChart3 };

/** Toon van de sectie onder de header: `data-tone="dark"` op donkere panelen. */
function toneBehind(y: number, skip: HTMLElement): "dark" | "light" {
  for (const el of document.elementsFromPoint(window.innerWidth / 2, y)) {
    if (skip.contains(el)) continue;
    const t = (el as HTMLElement).closest?.("[data-tone]") as HTMLElement | null;
    if (t) return t.dataset.tone === "dark" ? "dark" : "light";
  }
  return "light";
}

/**
 * Header uit de referentie: bovenaan een transparante balk van 64px; na 40px scroll (terug onder 80px... hier 24px
 * hysterese) een zwevende pil van max 1180px, 14px van de bovenkant. De pil is het omgekeerde van de sectie eronder
 * (wit boven donker, inkt boven licht). Het logo draait één keer bij de overgang. Rechts het scrollpercentage.
 */
export function Header() {
  const ref = useRef<HTMLElement>(null);
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [tone, setTone] = useState<"dark" | "light">("dark");
  const [pct, setPct] = useState(0);
  const [spin, setSpin] = useState(0);
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);
  const megaId = useId();
  const closeTimer = useRef<number>();

  const update = useCallback(() => {
    const y = window.scrollY;
    setScrolled((s) => (s ? y > 24 : y > 40));
    const max = document.documentElement.scrollHeight - window.innerHeight;
    setPct(max > 0 ? Math.round((y / max) * 100) : 0);
    if (ref.current) setTone(toneBehind(44, ref.current));
  }, []);

  useEffect(() => {
    update();
    let raf = 0;
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [update]);

  // Na een routewissel: nieuwe toon bepalen en menu's sluiten.
  useEffect(() => { setMega(false); setMobile(false); const t = setTimeout(update, 60); return () => clearTimeout(t); }, [pathname, update]);

  const prevScrolled = useRef(scrolled);
  useEffect(() => { if (prevScrolled.current !== scrolled) setSpin((s) => s + 360); prevScrolled.current = scrolled; }, [scrolled]);

  // Esc sluit menu's; mobiel menu: scroll stil en focus naar de sluitknop.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setMega(false); setMobile(false); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    const lenis = getLenis();
    if (mobile) { lenis?.stop(); document.body.style.overflow = "hidden"; }
    else { lenis?.start(); document.body.style.overflow = ""; }
    return () => { document.body.style.overflow = ""; };
  }, [mobile]);

  const pill = scrolled || mega;
  // In de pil: omgekeerd aan de sectie eronder. Bovenaan transparant: tekst in de kleur die op de sectie past.
  const inkPill = pill && tone === "light";
  const whiteText = pill ? inkPill : tone === "dark";

  const hoverOpenedAt = useRef(0);
  const openMega = () => { window.clearTimeout(closeTimer.current); if (!mega) hoverOpenedAt.current = Date.now(); setMega(true); };
  // Een klik vlak na het openen door hover laat het menu open (anders sluit de klik het meteen weer).
  const toggleMega = () => setMega((m) => (m && Date.now() - hoverOpenedAt.current < 500 ? true : !m));
  const closeMegaSoon = () => { closeTimer.current = window.setTimeout(() => setMega(false), 140); };

  return (
    <>
      <header ref={ref} className="pointer-events-none fixed inset-x-0 top-0 z-50" data-scrolled={pill}>
        <div
          className={cn(
            "pointer-events-auto relative mx-auto flex items-center justify-between transition-[max-width,margin,height,padding,background-color,box-shadow,border-radius,color] duration-600 ease-nx motion-reduce:transition-none",
            pill
              ? "mt-[14px] h-[60px] w-[calc(100%-2*var(--nx-gutter))] max-w-[1180px] rounded-full pl-5 pr-[7px]"
              : "mt-2 h-[80px] w-full max-w-full rounded-none px-[calc(var(--nx-gutter)+8px)]",
            pill && (inkPill ? "bg-nx-ink shadow-[0_20px_40px_-20px_rgba(0,0,0,0.5)]" : "bg-white shadow-[0_20px_40px_-20px_rgba(0,0,0,0.35)]"),
            whiteText ? "text-white [--logo-cut:#0e0e0e]" : "text-nx-ink [--logo-cut:#fff]",
          )}
          onMouseLeave={closeMegaSoon}
        >
          <Logo spin={spin} />

          <nav aria-label="Hoofdmenu" className="absolute left-1/2 hidden -translate-x-1/2 xl:block">
            <ul className="flex items-center gap-1">
              {mainNav.filter((l) => l.href !== "/" && l.href !== "/contact").map((l) => {
                if (l.href === "/oplossingen") {
                  return (
                    <li key={l.href} onMouseEnter={openMega}>
                      <button
                        type="button"
                        aria-expanded={mega}
                        aria-controls={megaId}
                        onClick={toggleMega}
                        className={cn("flex h-10 items-center gap-1.5 rounded-full px-4 text-[15px] transition-colors duration-300",
                          whiteText ? "text-white/75 hover:text-white" : "text-nx-ink/70 hover:text-nx-ink",
                          mega && (whiteText ? "bg-white/10 text-white" : "bg-nx-grey text-nx-ink"),
                          pathname.startsWith("/oplossingen") && (whiteText ? "text-white" : "text-nx-ink"))}
                      >
                        {l.label}
                        <ChevronDown aria-hidden className={cn("h-3.5 w-3.5 transition-transform duration-500 ease-nx", mega && "rotate-180")} />
                      </button>
                    </li>
                  );
                }
                return (
                  <li key={l.href} onMouseEnter={closeMegaSoon}>
                    <NavLink
                      to={l.href}
                      className={({ isActive }) => cn("group relative flex h-10 items-center overflow-hidden rounded-full px-4 text-[15px] transition-colors duration-300",
                        whiteText ? "text-white/75 hover:text-white" : "text-nx-ink/70 hover:text-nx-ink",
                        isActive && (whiteText ? "text-white" : "text-nx-ink"))}
                    >
                      <span className="nx-btn-roll"><span>{l.label}</span><span aria-hidden>{l.label}</span></span>
                    </NavLink>
                  </li>
                );
              })}
              <li onMouseEnter={closeMegaSoon}>
                <NavLink to="/contact" className={({ isActive }) => cn("group flex h-10 items-center rounded-full px-4 text-[15px] transition-colors duration-300", whiteText ? "text-white/75 hover:text-white" : "text-nx-ink/70 hover:text-nx-ink", isActive && (whiteText ? "text-white" : "text-nx-ink"))}>
                  <span className="nx-btn-roll"><span>Contact</span><span aria-hidden>Contact</span></span>
                </NavLink>
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <span aria-hidden className={cn("nx-label hidden tabular-nums transition-opacity duration-500 xl:inline", pill ? "opacity-60" : "opacity-0")}>{pct}%</span>
            <span aria-hidden className={cn("hidden h-6 w-px xl:block", pill ? (whiteText ? "bg-white/15" : "bg-nx-ink/10") : "bg-transparent")} />
            <Button
              to={checkHref({ source: "header" })}
              ctaId="header"
              data-contact-menu
              size="sm"
              arrow={false}
              variant={whiteText ? "light" : "ink"}
              className="hidden sm:inline-flex"
            >
              {ctaLabels.short}
            </Button>
            <button
              type="button"
              onClick={() => setMobile(true)}
              aria-label="Menu openen"
              aria-expanded={mobile}
              className={cn("flex h-11 items-center gap-2 rounded-full px-4 text-[15px] font-medium xl:hidden", whiteText ? "bg-white/10 text-white" : "bg-nx-grey text-nx-ink")}
            >
              <Menu aria-hidden className="h-4 w-4" /> Menu
            </button>
          </div>

          {/* Uitklapmenu Oplossingen */}
          <div
            id={megaId}
            onMouseEnter={openMega}
            className={cn(
              "absolute left-0 right-0 top-[calc(100%+10px)] hidden origin-top rounded-menu bg-white p-9 text-nx-ink shadow-[0_40px_80px_-30px_rgba(0,0,0,0.45)] transition-[opacity,transform,visibility] duration-500 ease-nx xl:block",
              mega ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
              !pill && "mx-[calc(var(--nx-gutter)+8px)]",
            )}
          >
            <div className="flex items-center justify-between">
              <span className="nx-label text-nx-body">{solutionsPage.eyebrow}</span>
              <span className="nx-label text-nx-body">04 · één werkwijze</span>
            </div>
            <ul className="mt-8 grid grid-cols-2 gap-x-10 gap-y-7">
              {solutions.map((s) => {
                const Icon = solutionIcons[s.id];
                return (
                  <li key={s.id}>
                    <Link to={solutionPath(s.slug)} tabIndex={mega ? 0 : -1} className="group flex gap-4">
                      <span className="flex h-11 w-11 flex-none items-center justify-center rounded-icon bg-nx-grey text-nx-blue transition-colors duration-500 group-hover:bg-nx-blue group-hover:text-white">
                        <Icon aria-hidden className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="flex items-center gap-1.5 text-[16px] font-medium tracking-[-0.02em]">
                          {s.name}
                          <ArrowUpRight aria-hidden className="h-3.5 w-3.5 transition-transform duration-500 ease-nx group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </span>
                        <span className="mt-1 block text-[14.5px] leading-snug text-nx-body">{s.short}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-8 flex items-center justify-between border-t border-[var(--nx-line)] pt-6">
              <p className="text-[15px] text-nx-body">{solutionsPage.intro}</p>
              <div className="flex gap-2">
                <Button to="/oplossingen" size="sm" arrow={false}>Alle oplossingen</Button>
                <Button to={checkHref({ source: "menu" })} ctaId="menu" data-contact-menu size="sm" arrow={false} variant="blue">{ctaLabels.short}</Button>
              </div>
            </div>
          </div>
        </div>
      </header>
      <MobileMenu open={mobile} onClose={() => setMobile(false)} pathname={pathname} />
    </>
  );
}

/** Mobiel menu: wit vel onder een pil, links met nummer rechts, rijen schuiven gestaffeld in. */
function MobileMenu({ open, onClose, pathname }: { open: boolean; onClose: () => void; pathname: string }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const trap = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !panelRef.current) return;
      const f = panelRef.current.querySelectorAll<HTMLElement>("a, button");
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", trap);
    return () => document.removeEventListener("keydown", trap);
  }, [open]);
  const year = new Date().getFullYear();
  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className={cn("fixed inset-0 z-[60] bg-black/40 backdrop-blur-[2px] duration-500 ease-nx xl:hidden", open ? "visible opacity-100 transition-opacity" : "invisible opacity-0 transition-[opacity,visibility]")}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="mx-3 mt-3 flex h-[60px] items-center justify-between rounded-full bg-white pl-5 pr-2 text-nx-ink [--logo-cut:#fff]">
        <Logo />
        <button ref={closeRef} type="button" onClick={onClose} className="flex h-11 items-center gap-2 rounded-full bg-nx-grey px-4 text-[15px] font-medium">
          <X aria-hidden className="h-4 w-4" /> Sluiten
        </button>
      </div>
      <div className={cn("mx-3 mt-2 max-h-[calc(100svh-96px)] overflow-y-auto rounded-panel bg-white px-6 pb-6 pt-6 text-nx-ink transition-transform duration-700 ease-nx", open ? "translate-y-0" : "-translate-y-4")}>
        <div className="flex justify-between"><span className="nx-label text-nx-body">Menu</span><span className="nx-label text-nx-body">Lead Velocity · {year}</span></div>
        <nav aria-label="Mobiel menu" className="mt-3">
          <ul>
            {mainNav.map((l, i) => {
              const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
              return (
                <li key={l.href} className={cn("border-b border-[var(--nx-line)] transition-[opacity,transform] duration-700 ease-expo", open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0")} style={{ transitionDelay: open ? `${80 + i * 45}ms` : "0ms" }}>
                  <Link to={l.href} onClick={onClose} className="flex items-center gap-3 py-3.5 text-[26px] font-medium tracking-[-0.04em]">
                    <span aria-hidden className={cn("h-1.5 w-1.5 rounded-full", active ? "bg-nx-orange" : "bg-nx-ink/40")} />
                    {l.label}
                    <span aria-hidden className="nx-label ml-auto text-nx-body">{String(i).padStart(2, "0")}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <p className="mt-6 text-[14px] text-nx-body">{contact.email} · {contact.phone}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button to={checkHref({ source: "mobile_menu" })} ctaId="mobile_menu" data-contact-menu arrow={false} onClick={onClose}>{ctaLabels.short}</Button>
          <Button to={contact.phoneHref} variant="blue" arrow={false}>Bellen</Button>
        </div>
      </div>
    </div>
  );
}
