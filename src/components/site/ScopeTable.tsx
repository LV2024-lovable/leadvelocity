import React from "react";
import { Check, X } from "lucide-react";
import { packages, formatEuro, scopeTableLabels as L } from "@/content/pricing";
import type { Package } from "@/content/types";
import { cn } from "@/lib/utils";

function List({ items, icon: Icon }: { items: string[]; icon: typeof Check }) {
  return (
    <ul className="space-y-1.5">
      {items.map((x) => <li key={x} className="flex gap-2"><Icon aria-hidden className="mt-[3px] h-3.5 w-3.5 shrink-0" />{x}</li>)}
    </ul>
  );
}

const rows: { label: string; cell: (p: Package) => React.ReactNode }[] = [
  { label: L.setup, cell: (p) => formatEuro(p.setupFrom) },
  { label: L.monthly, cell: (p) => formatEuro(p.monthlyFrom) },
  { label: L.changes, cell: (p) => p.changeHoursPerMonth !== undefined ? `${String(p.changeHoursPerMonth).replace(".", ",")} ${L.hours}` : L.changesInProposal },
  { label: L.includes, cell: (p) => <List items={p.includes} icon={Check} /> },
  { label: L.notIncluded, cell: (p) => <List items={p.notIncluded} icon={X} /> },
];

function Badge({ children }: { children: React.ReactNode }) {
  return <span className="whitespace-nowrap rounded-full bg-lv-lime px-2.5 py-0.5 text-[12px] font-medium text-lv-ink">{children}</span>;
}

/** Vergelijking van de pakketten (D11): zwevende tabel vanaf md, gestapelde kaarten op mobiel. De aanbevolen start is licht gemarkeerd. */
export function ScopeTable() {
  return (
    <>
      <div className="hidden overflow-x-auto rounded-card bg-white shadow-float ring-1 ring-black/[0.04] md:block" role="region" aria-label={L.region} tabIndex={0}>
        <table className="w-full min-w-[700px] table-fixed text-left text-[14px]">
          <thead>
            <tr className="border-b border-lv-line">
              <th scope="col" className="w-[19%] p-5" />
              {packages.map((p) => (
                <th key={p.id} scope="col" className={cn("p-5 align-bottom text-[17px] font-semibold tracking-[-0.02em]", p.badge && "bg-lv-surface")}>
                  {p.badge && <span className="mb-2 block"><Badge>{p.badge}</Badge></span>}
                  {p.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-b border-lv-line align-top last:border-0">
                <th scope="row" className="p-5 font-medium">{r.label}</th>
                {packages.map((p) => <td key={p.id} className={cn("p-5 text-lv-body", p.badge && "bg-lv-surface")}>{r.cell(p)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="space-y-3 md:hidden" aria-label={L.region}>
        {packages.map((p) => (
          <li key={p.id} data-scope-card className={cn("rounded-card bg-white p-6 shadow-float", p.badge ? "ring-2 ring-lv-ink" : "ring-1 ring-black/[0.04]")}>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <h3 className="text-[20px] font-semibold tracking-[-0.025em]">{p.name}</h3>
              {p.badge && <Badge>{p.badge}</Badge>}
            </div>
            <dl className="mt-4 space-y-4 text-[14.5px]">
              {rows.map((r) => (
                <div key={r.label}>
                  <dt className="text-[12.5px] font-medium text-lv-muted">{r.label}</dt>
                  <dd className="mt-1 text-lv-body">{r.cell(p)}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </>
  );
}
