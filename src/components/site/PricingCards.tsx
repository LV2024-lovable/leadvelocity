import type { CategoryId } from "@/content/types";
import { Check } from "lucide-react";
import { standardPackages, customPackage, formatEuro, costMicrocopy } from "@/content/pricing";
import { checkHref } from "@/lib/cta";
import { CtaLink } from "./CtaLink";
import { Card } from "./Card";
import { cn } from "@/lib/utils";

/** De vier pakketten: drie zwevende kaarten (de aanbevolen start in ink; lime alleen op de knop) plus Maatwerk. */
/** `category`: op een doelgroeppagina gaat de doelgroep mee als context naar het formulier. */
export function PricingCards({ source, category, showIncludes = false }: { source: string; category?: CategoryId; showIncludes?: boolean }) {
  return (
    <div>
      <div className="grid gap-5 lg:grid-cols-3">
        {standardPackages.map((p) => {
          const featured = !!p.badge;
          return (
            <Card key={p.id} data-package={p.id} className={cn("relative flex flex-col p-7", featured && "bg-lv-ink text-white ring-0")}>
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-[21px] font-semibold tracking-[-0.025em]">{p.name}</h3>
                {p.badge && <span className={cn("whitespace-nowrap rounded-full px-2.5 py-1 text-[12.5px] font-medium", featured ? "bg-white/10 text-white ring-1 ring-white/20" : "bg-lv-lime-soft text-lv-lime-ink")}>{p.badge}</span>}
              </div>
              <p className={cn("mt-2 text-[15px] leading-relaxed", featured ? "text-white/75" : "text-lv-body")}>{p.promise}</p>
              <dl className="mt-6 space-y-1">
                <div><dt className="sr-only">Inrichting vanaf</dt><dd className="flex items-baseline gap-2"><span className="text-[34px] font-medium tracking-[-0.035em]">{formatEuro(p.setupFrom)}</span><span className={cn("text-[13px]", featured ? "text-white/70" : "text-lv-muted")}>inrichting vanaf</span></dd></div>
                <div><dt className="sr-only">Beheer per maand vanaf</dt><dd className="flex items-baseline gap-2"><span className="text-[20px] font-medium tracking-[-0.02em]">{formatEuro(p.monthlyFrom)}</span><span className={cn("text-[13px]", featured ? "text-white/70" : "text-lv-muted")}>per maand vanaf</span></dd></div>
              </dl>
              {showIncludes && (
                <ul className="mt-6 space-y-2 text-[14px]">
                  {p.includes.map((x) => <li key={x} className="flex gap-2"><Check aria-hidden className={cn("mt-0.5 h-4 w-4 shrink-0", featured && "text-white/70")} />{x}</li>)}
                </ul>
              )}
              <div className="mt-auto pt-7">
                <CtaLink to={checkHref({ source, category, package: p.id })} ctaId={`package-${p.id}`} trackParams={{ package_id: p.id }} variant={featured ? "lime" : "secondary"} className="w-full">{p.ctaLabel}</CtaLink>
              </div>
            </Card>
          );
        })}
      </div>
      <Card data-package={customPackage.id} className="mt-5 flex flex-col items-start justify-between gap-5 p-7 md:flex-row md:items-center">
        <div>
          <h3 className="text-[19px] font-semibold tracking-[-0.025em]">{customPackage.name}</h3>
          <p className="mt-1 text-[15px] text-lv-body">{customPackage.promise}</p>
          <p className="mt-1 text-[13.5px] text-lv-muted">{formatEuro(customPackage.setupFrom)} inrichting vanaf · {formatEuro(customPackage.monthlyFrom)} per maand vanaf</p>
        </div>
        <CtaLink to={checkHref({ source, category, package: "custom" })} ctaId="package-custom" trackParams={{ package_id: "custom" }} variant="secondary">{customPackage.ctaLabel}</CtaLink>
      </Card>
      <p className="mt-5 max-w-[70ch] text-pretty text-[13.5px] leading-relaxed text-lv-muted">{costMicrocopy}</p>
    </div>
  );
}
