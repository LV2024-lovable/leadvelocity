import React from "react";
import { cn } from "@/lib/utils";
import type { CategoryId } from "@/content/types";

export type ExposureTone = "ember" | "moss" | "dusk" | "sand";

/** Vaste tint per categorie, gedeeld door NumberedTabs en de homepage. */
export const CATEGORY_TONE: Record<CategoryId, ExposureTone> = {
  groothandels: "ember",
  "importeurs-distributeurs": "moss",
  "service-onderhoud": "dusk",
  "maatwerk-montage": "sand",
};

/**
 * [basis, lichtbaan 1, lichtbaan 2, onderglow] — sinds de stijl van 2026-11-04 monochroom: een ink-vlak met
 * zachte grijze lichtval, zonder kleur of paarse gloed. De tinten verschillen alleen subtiel in licht.
 */
const TONES: Record<ExposureTone, [string, string, string, string]> = {
  ember: ["#111414", "#2b3030", "#4b5251", "#1c2020"],
  moss: ["#111414", "#283030", "#46504e", "#1a2120"],
  dusk: ["#111414", "#2a2e31", "#4a4f54", "#1b1e21"],
  sand: ["#121413", "#2f3231", "#525655", "#1f2221"],
};

export function ExposureArt({ tone = "dusk", className, children }: { tone?: ExposureTone; className?: string; children?: React.ReactNode }) {
  const [base, a, b, c] = TONES[tone];
  return (
    <div data-exposure-art className={cn("relative isolate overflow-hidden rounded-[28px] shadow-float", className)} style={{ backgroundColor: base }}>
      <div
        aria-hidden
        className="absolute -inset-[10%]"
        style={{
          background: `radial-gradient(90% 16% at 30% 30%, ${a} 0%, transparent 100%), radial-gradient(85% 20% at 68% 52%, ${b} 0%, transparent 100%), radial-gradient(100% 18% at 40% 74%, ${a} 0%, transparent 100%), radial-gradient(90% 40% at 50% 120%, ${c} 0%, transparent 100%)`,
          filter: "blur(22px)",
        }}
      />
      <div
        aria-hidden
        className="absolute -inset-[10%] opacity-40 mix-blend-soft-light"
        style={{ background: "linear-gradient(104deg, transparent 30%, rgba(255,255,255,0.45) 48%, transparent 62%)", filter: "blur(28px)" }}
      />
      <div aria-hidden className="grain-overlay absolute inset-0 opacity-[0.08] mix-blend-overlay" />
      <div className="relative h-full">{children}</div>
    </div>
  );
}
