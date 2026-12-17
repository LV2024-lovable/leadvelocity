import { Link } from "react-router-dom";
import { publishedCases, casePath } from "@/content/cases";
import { cn } from "@/lib/utils";

/**
 * Strook onder de hero: draaiende ster met label, daarna een lopende band (40s per ronde) met de echte namen als
 * woordmerk. Geen logo's zonder akkoord; bij elke naam staat of het een klant of eigen werk is.
 */
export function TrustStrip({ label }: { label: string }) {
  const items = publishedCases;
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-[clamp(40px,5vw,80px)] pr-[clamp(40px,5vw,80px)]">
      {items.map((c) => (
        <li key={c.slug} className="flex items-baseline gap-3 whitespace-nowrap">
          {hidden ? (
            <span className="text-[clamp(22px,2vw,30px)] font-medium tracking-[-0.045em] text-nx-ink/80">{c.client}</span>
          ) : (
            <Link to={casePath(c.slug)} className="text-[clamp(22px,2vw,30px)] font-medium tracking-[-0.045em] text-nx-ink/80 transition-colors hover:text-nx-ink">{c.client}</Link>
          )}
          <span className="nx-label text-[10px] text-nx-faint">{c.kind === "Klant" ? "klant" : "eigen"}</span>
        </li>
      ))}
    </ul>
  );
  return (
    <section data-tone="light" aria-label={label} className="nx-gutter flex items-center gap-8 py-[clamp(36px,4vw,56px)]">
      <div className="hidden flex-none items-center gap-3 md:flex">
        <svg viewBox="0 0 24 24" aria-hidden className="h-6 w-6 text-nx-orange motion-safe:animate-[spin_12s_linear_infinite]"><path fill="currentColor" d="M12 0c.6 5.6 6.4 11.4 12 12-5.6.6-11.4 6.4-12 12-.6-5.6-6.4-11.4-12-12C5.6 11.4 11.4 5.6 12 0Z" /></svg>
        <span className="nx-label max-w-[120px] leading-[1.4] text-nx-body">{label}</span>
      </div>
      <div className={cn("group relative flex min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]")}>
        <div className="flex motion-safe:animate-[nx-marquee_40s_linear_infinite] group-hover:[animation-play-state:paused]">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  );
}
