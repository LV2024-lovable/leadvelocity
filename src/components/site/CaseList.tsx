import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { casePage, casePath, publishedCases, type CaseStudy } from "@/content/cases";
import { cn } from "@/lib/utils";
import { Card } from "./Card";

/** Goedgekeurde cijfers uit de case, als één regel ("200+ campagnes · 40 landen bereikt"). */
const metricLine = (c: CaseStudy) =>
  c.metrics.filter((m) => m.value).map((m) => `${m.value} ${m.label}`).join(" · ");

/**
 * Alle gepubliceerde cases, in twee groepen: eerst klantcases als zwevende kaarten, daarna onze eigen
 * platformen kleiner en vlak, zodat eigen werk nooit als klantcase leest.
 */
export function CaseList({ className }: { className?: string }) {
  const clients = publishedCases.filter((c) => c.kind === "Klant");
  const own = publishedCases.filter((c) => c.kind !== "Klant");
  return (
    <div data-case-list className={className}>
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {clients.map((c) => {
          const metrics = metricLine(c);
          return (
            <li key={c.slug} className="h-full">
              <Link to={casePath(c.slug)} className="group block h-full">
                <Card className="flex h-full flex-col p-6 sm:p-7">
                  <p className="text-[13.5px] font-medium text-lv-muted">{c.kind} · {c.sector}</p>
                  <h3 className="mt-2 text-[24px] font-medium tracking-[-0.03em]">{c.client}</h3>
                  <p className="mt-2 flex-1 text-pretty text-[15.5px] leading-relaxed text-lv-body">{c.summary}</p>
                  {metrics && <p data-case-metrics className="mt-4 text-[15px] font-medium tabular-nums text-lv-ink">{metrics}</p>}
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-medium">{casePage.readLink} <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" /></span>
                </Card>
              </Link>
            </li>
          );
        })}
      </ul>
      {own.length > 0 && (
        <div className="mt-10">
          <h3 className="text-[15px] font-medium text-lv-muted">{casePage.ownTitle}</h3>
          <ul className="mt-3 grid gap-3 md:grid-cols-3">
            {own.map((c) => (
              <li key={c.slug}>
                <Link to={casePath(c.slug)} className={cn("group flex h-full items-start justify-between gap-4 rounded-button bg-lv-surface px-5 py-4 ring-1 ring-black/[0.04] transition-colors hover:bg-lv-card motion-reduce:transition-none")}>
                  <span>
                    <span className="block text-[17px] font-medium tracking-[-0.02em] text-lv-ink">{c.client}</span>
                    <span className="mt-1 block text-pretty text-[14px] leading-snug text-lv-body">{c.summary}</span>
                  </span>
                  <ArrowRight aria-hidden className="mt-1 h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
