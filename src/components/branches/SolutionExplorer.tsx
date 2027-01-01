import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { branchPage as L } from "@/content/branches";
import { packages } from "@/content/pricing";
import { servicePath } from "@/content/services";
import type { Branch, BranchDomain } from "@/content/types";
import { checkHref } from "@/lib/cta";
import { track } from "@/lib/track";
import { cn } from "@/lib/utils";

const MOBILE_FIRST = 4;
const ORDER: BranchDomain[] = ["verkoop", "aanvragen", "klantcontact", "operatie", "inzicht", "kennis"];

/**
 * Toepassingen van een branche, te filteren op het onderdeel van het bedrijf. Zonder JavaScript en in de prerender
 * staan alle toepassingen er; de filter verbergt alleen. Details (bronnen, beslissing, meting) klappen per kaart uit.
 */
export function SolutionExplorer({ branch, source }: { branch: Branch; source: string }) {
  const [active, setActive] = useState<BranchDomain | null>(null);
  // Mobiel: eerst vier kaarten, de rest achter een knop (de HTML bevat ze altijd). Een anker naar een kaart klapt alles uit.
  const [expanded, setExpanded] = useState(false);
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id && branch.solutions.some((s) => s.id === id)) {
      setExpanded(true);
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    }
  }, [branch]);
  const domains = ORDER.filter((d) => branch.solutions.some((s) => s.domain === d));
  const ctx = { category: branch.categoryId, process: branch.process };

  const pick = (d: BranchDomain | null) => {
    setActive(d);
    track("cta_click", { cta_id: `${source}-filter`, variant: d ?? "alles" });
  };

  const chip = (selected: boolean) => cn(
    "inline-flex min-h-[44px] items-center rounded-full px-4 text-[15px] font-medium transition-colors",
    selected ? "bg-nx-ink text-white" : "bg-white text-nx-ink hover:bg-[#e9e9e9]",
  );

  return (
    <div>
      <div role="group" aria-label={L.filterLabel} className="flex flex-wrap gap-2">
        <button type="button" aria-pressed={active === null} onClick={() => pick(null)} className={chip(active === null)}>{L.filterAll}</button>
        {domains.map((d) => (
          <button key={d} type="button" aria-pressed={active === d} onClick={() => pick(d)} className={chip(active === d)}>
            {L.domains[d]}
            <span className={cn("ml-2 text-[13px]", active === d ? "text-white/60" : "text-nx-faint")}>{branch.solutions.filter((s) => s.domain === d).length}</span>
          </button>
        ))}
      </div>

      <ul data-branch-solutions className="mt-8 grid gap-[10px] lg:grid-cols-2">
        {branch.solutions.map((s, i) => (
          <li key={s.id} id={s.id} data-branch-solution data-domain={s.domain} hidden={active !== null && s.domain !== active} className={cn("scroll-mt-28", !expanded && active === null && i >= MOBILE_FIRST && "max-md:hidden")}>
            <article className="flex h-full flex-col rounded-tile bg-white p-[clamp(24px,2.4vw,34px)]">
              <p className="nx-label text-nx-orange">{L.domains[s.domain]}</p>
              <h3 className="nx-h4 mt-4">{s.title}</h3>
              <p className="mt-4 text-[16px] leading-[1.55] text-nx-body"><span className="font-medium text-nx-ink">{L.problemLabel}: </span>{s.problem}</p>
              <p className="mt-3 text-[16px] leading-[1.55] text-nx-body"><span className="font-medium text-nx-ink">{L.buildLabel}: </span>{s.build}</p>

              <details className="group mt-5 border-t border-[var(--nx-line)] pt-4">
                <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-medium [&::-webkit-details-marker]:hidden">
                  {L.detailsLabel}
                  <ChevronDown aria-hidden className="h-4 w-4 flex-none transition-transform group-open:rotate-180 motion-reduce:transition-none" />
                </summary>
                <dl className="mt-3 space-y-3 text-[15px] leading-[1.55]">
                  <div><dt className="font-medium">{L.decidesLabel}</dt><dd className="text-nx-body">{s.decides}</dd></div>
                  <div><dt className="font-medium">{L.sourcesLabel}</dt><dd className="text-nx-body">{s.sources.join(" · ")}</dd></div>
                  <div><dt className="font-medium">{L.measuresLabel}</dt><dd className="text-nx-body">{s.measures.join(" · ")}</dd></div>
                  <div><dt className="font-medium">{L.packagesLabel}</dt><dd className="text-nx-body">{s.packageIds.map((id) => packages.find((p) => p.id === id)!.name).join(" of ")}</dd></div>
                </dl>
              </details>

              <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-5 text-[15px] font-medium">
                <Link to={checkHref({ ...ctx, source: `${source}-${s.id}` })} onClick={() => track("cta_click", { cta_id: `${source}-toepassing`, usecase_id: s.id })} className="inline-flex min-h-[44px] items-center gap-1.5 underline decoration-nx-orange decoration-2 underline-offset-[6px]">
                  {L.discussLink}<ArrowUpRight aria-hidden className="h-4 w-4" />
                </Link>
                {s.service && (
                  <Link to={servicePath(s.service)} className="inline-flex min-h-[44px] items-center gap-1.5 text-nx-body hover:text-nx-ink">
                    {L.serviceLink}<ArrowUpRight aria-hidden className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </article>
          </li>
        ))}
      </ul>
      {!expanded && active === null && branch.solutions.length > MOBILE_FIRST && (
        <button type="button" onClick={() => setExpanded(true)} className="mt-[10px] flex min-h-[52px] w-full items-center justify-center gap-2 rounded-tile bg-white text-[15.5px] font-medium md:hidden">
          {L.showAll(branch.solutions.length)}<ChevronDown aria-hidden className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
