import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { mainNav, brand, ctaLabels } from "@/content/site";
import { checkHref, STRATEGY_PATH } from "@/lib/cta";
import { CtaLink } from "./CtaLink";
import { cn } from "@/lib/utils";

/** Logo: lime stip + woordmerk in Inter Tight 600. */
export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 font-sans text-[19px] font-semibold tracking-[-0.03em] text-lv-ink" aria-label={`${brand.name} — home`}>
      <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-lv-lime ring-1 ring-black/10" />
      {brand.name}
    </Link>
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

  // Escape sluit het mobiele menu en zet de focus terug op de menuknop.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Haarlijn pas na het scrollen.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-scrolled={scrolled}
      className={cn(
        "sticky top-0 z-40 border-b bg-white/80 backdrop-blur-xl backdrop-saturate-150 transition-colors",
        scrolled || open ? "border-lv-line/80" : "border-transparent",
      )}
    >
      {/* Zelfde inzet als Section: padding buiten de max-w-6xl, zodat logo en sectie-inhoud gelijk beginnen. */}
      <div className="px-5 sm:px-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 py-3">
          <div className="lg:flex-1"><Logo /></div>
          <nav aria-label="Hoofdnavigatie" className="hidden text-[15px] text-lv-body lg:block">
            <ul className="flex items-center gap-8">
              {mainNav.map((l) => (
                <li key={l.href}>
                  <NavLink to={l.href} className={({ isActive }) => cn("transition-colors hover:text-lv-ink", isActive && "text-lv-ink")}>{l.label}</NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center justify-end gap-2 lg:flex-1">
            {!onCheckPage && (
              <CtaLink to={checkHref({ source: "header" })} ctaId="header" className="px-3.5 py-2 text-[13.5px] sm:px-4 sm:text-[14px]" arrow={false}>
                {ctaLabels.short}
              </CtaLink>
            )}
            <button ref={menuButton} type="button" className="rounded-button p-2 lg:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Menu sluiten" : "Menu openen"} onClick={() => setOpen((o) => !o)}>
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobiele navigatie" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-lv-line bg-white px-5 pb-5 lg:hidden">
          <ul className="flex flex-col py-2 text-[17px]">
            {mainNav.map((l) => (
              <li key={l.href}><Link to={l.href} className="block py-3" onClick={closeMobile}>{l.label}</Link></li>
            ))}
          </ul>
          {!onCheckPage && <CtaLink to={checkHref({ source: "header" })} ctaId="header-mobile" className="w-full">{ctaLabels.primary}</CtaLink>}
        </nav>
      )}
    </header>
  );
}
