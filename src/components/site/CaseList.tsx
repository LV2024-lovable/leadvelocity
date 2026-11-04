import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { casePage, casePath, publishedCases } from "@/content/cases";
import { cn } from "@/lib/utils";
import { Card } from "./Card";

/** Alle gepubliceerde cases als kaarten: wie, wat we bouwden en of het een klant of eigen werk is. */
export function CaseList({ className }: { className?: string }) {
  return (
    <ul data-case-list className={cn("grid gap-4 md:grid-cols-2 lg:grid-cols-3", className)}>
      {publishedCases.map((c) => (
        <li key={c.slug} className="h-full">
          <Link to={casePath(c.slug)} className="group block h-full">
            <Card className="flex h-full flex-col p-6 sm:p-7">
              <p className="text-[13.5px] font-medium text-lv-muted">{c.kind} · {c.sector}</p>
              <h3 className="mt-2 text-[24px] font-semibold tracking-[-0.03em]">{c.client}</h3>
              <p className="mt-2 flex-1 text-[15.5px] leading-relaxed text-lv-body">{c.summary}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-[14.5px] font-medium">{casePage.readLink} <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" /></span>
            </Card>
          </Link>
        </li>
      ))}
    </ul>
  );
}
