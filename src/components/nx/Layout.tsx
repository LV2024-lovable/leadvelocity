import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { captureUtm } from "@/lib/utm";
import { useSmoothScroll, scrollToTarget } from "@/hooks/useSmoothScroll";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { ViewCursorProvider } from "./ViewCursor";

/** Pagina-opbouw: header, inhoud, footer. Bij een routewissel naar boven (of naar het anker), zonder overgangsscherm. */
export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname, search, hash } = useLocation();
  useSmoothScroll();
  useEffect(() => { captureUtm(search); }, [search]);
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => { const el = document.getElementById(hash.slice(1)); if (el) scrollToTarget(el, true); }, 50);
      return () => clearTimeout(t);
    }
    scrollToTarget(0, true);
  }, [pathname, hash]);
  return (
    <ViewCursorProvider>
    <div className="min-h-screen bg-white text-nx-ink">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-white focus:px-4 focus:py-2">Naar inhoud</a>
      <Header />
      <main id="main" tabIndex={-1} className="pt-2 focus:outline-none">{children}</main>
      <Footer />
    </div>
    </ViewCursorProvider>
  );
}
