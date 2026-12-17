import React from "react";
import { Layout } from "@/components/nx/Layout";

/**
 * Oude paginasjablonen (doelgroep-, campagne-, branche- en archiefpagina's) krijgen de nieuwe header en footer
 * (redesign 2026-12-10). Hun eerste sectie houdt ruimte vrij onder de zwevende header (.lv-under-header).
 */
export function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <Layout>
      <div className="lv-under-header">{children}</div>
    </Layout>
  );
}

/** Voor campagnepagina's met een eigen header: naar boven bij een routewissel en UTM bewaren. */
export { useScrollTopAndUtm } from "./useScrollTopAndUtm";
