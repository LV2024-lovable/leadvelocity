import { samplePlan as P } from "@/content/sample-plan";
import { Pill } from "./Pill";
import { cn } from "@/lib/utils";

/**
 * Het voorbeeld van het korte AI-plan als zwevend document (spec 2026-11-04 §5.4), altijd gelabeld "Voorbeeld".
 * `compact`: minder binnenruimte en zonder voetnoot, voor gebruik naast andere inhoud.
 */
export function SamplePlan({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <article
      data-sample-plan
      aria-label={`${P.title} — ${P.label}`}
      className={cn("rounded-card bg-white shadow-float-lg ring-1 ring-black/[0.04]", compact ? "p-5 sm:p-6" : "p-6 sm:p-8", className)}
    >
      <header className="flex items-start justify-between gap-4">
        <div>
          <h3 className={cn("font-semibold tracking-[-0.025em]", compact ? "text-[19px]" : "text-[22px]")}>{P.title}</h3>
          <p className="mt-1 text-[13.5px] text-lv-muted">{P.company}</p>
        </div>
        <Pill dot className="shrink-0"><span data-sample-plan-label>{P.label}</span></Pill>
      </header>

      <div className={cn("hidden grid-cols-[1fr_1.25fr] gap-6 border-b border-lv-line pb-2 text-[12.5px] font-medium text-lv-muted sm:grid", compact ? "mt-5" : "mt-7")}>
        <p className="pl-10">{P.columns.werk}</p>
        <p>{P.columns.aanpak}</p>
      </div>
      <ol className="divide-y divide-lv-line">
        {P.items.map((item, i) => (
          <li key={item.werk} data-first={item.eerst || undefined} className={cn("grid gap-x-6 gap-y-1.5 sm:grid-cols-[1fr_1.25fr]", compact ? "py-4" : "py-5")}>
            <div className="flex gap-3">
              <span
                aria-hidden
                className={cn(
                  "mt-px flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold",
                  item.eerst ? "bg-lv-ink text-white shadow-button" : "bg-lv-surface text-lv-ink ring-1 ring-black/[0.05]",
                )}
              >
                {i + 1}
              </span>
              <div>
                <p className="text-[15px] font-medium leading-snug tracking-[-0.01em]">{item.werk}</p>
                {item.eerst && <span className="mt-1.5 inline-block rounded-full bg-lv-lime px-2.5 py-0.5 text-[12px] font-medium text-lv-ink">{P.firstLabel}</span>}
              </div>
            </div>
            <p className="pl-10 text-[14.5px] leading-relaxed text-lv-body sm:pl-0"><span className="sr-only">{P.columns.aanpak}: </span>{item.aanpak}</p>
          </li>
        ))}
      </ol>

      <div className={cn("rounded-2xl bg-lv-surface", compact ? "mt-2 p-4" : "mt-3 p-5")}>
        <p className="text-[12.5px] font-medium text-lv-muted">{P.nextStepLabel}</p>
        <p className="mt-1 text-[15px] leading-relaxed text-lv-ink">{P.nextStep}</p>
      </div>
      {!compact && <p className="mt-4 text-[12.5px] text-lv-muted">{P.footnote}</p>}
    </article>
  );
}
