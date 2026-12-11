import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { track, type TrackParams } from "@/lib/track";

/**
 * Knoppen met diepte (spec 2026-11-04 §4):
 * - `primary`: zwart met zachte schaduw;
 * - `secondary`: licht, zwevend;
 * - `lime`: lime vlak met ink-tekst — alleen op een donkere ondergrond of als enige highlight;
 * - `text`: tekstlink.
 */
type Variant = "primary" | "secondary" | "lime" | "text";

export function CtaLink({ to, children, variant = "primary", ctaId, trackParams, className, arrow = variant !== "secondary" }: {
  to: string; children: React.ReactNode; variant?: Variant; ctaId: string; trackParams?: TrackParams; className?: string; arrow?: boolean;
}) {
  const isHash = to.startsWith("#");
  const cls = cn(
    "group inline-flex items-center justify-center gap-2 text-[15px] font-medium transition-[transform,background-color,box-shadow] duration-200 motion-reduce:transition-none",
    variant !== "text" && "rounded-button px-5 py-3 hover:-translate-y-px active:translate-y-0 active:scale-[0.98] motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100",
    variant === "primary" && "bg-lv-ink text-white shadow-button hover:bg-black",
    variant === "secondary" && "bg-white text-lv-ink shadow-button-light ring-1 ring-black/[0.06] hover:bg-lv-surface",
    variant === "lime" && "bg-lv-lime text-lv-ink shadow-button hover:brightness-[0.97]",
    // Tekstlink: op touch ≥44px tikvlak via padding met negatieve marge, zodat de opmaak niet verspringt.
    variant === "text" && "text-lv-ink underline-offset-4 hover:underline [@media(pointer:coarse)]:-my-3 [@media(pointer:coarse)]:min-h-11 [@media(pointer:coarse)]:py-3",
    className,
  );
  const onClick = () => track("cta_click", { cta_id: ctaId, ...trackParams });
  const inner = (<>{children}{arrow && <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />}</>);
  return isHash
    ? <a href={to} className={cls} onClick={onClick}>{inner}</a>
    : <Link to={to} className={cls} onClick={onClick}>{inner}</Link>;
}
