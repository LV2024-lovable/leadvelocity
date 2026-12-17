import { Link } from "react-router-dom";
import { brand } from "@/content/site";
import { cn } from "@/lib/utils";

/** Beeldmerk: twee vooruitwijzende hoeken (velocity) in een rondje. Volgt `currentColor`. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn("h-6 w-6", className)}>
      <circle cx="12" cy="12" r="12" fill="currentColor" />
      <path d="M7.2 7.6 11.6 12l-4.4 4.4M12.4 7.6 16.8 12l-4.4 4.4" fill="none" stroke="var(--logo-cut, #fff)" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ className, spin }: { className?: string; spin?: number }) {
  return (
    <Link to="/" aria-label={`${brand.name}, naar de homepage`} className={cn("flex items-center gap-2.5 text-[19px] font-medium tracking-[-0.04em]", className)}>
      <span className="inline-flex transition-transform duration-900 ease-nx motion-reduce:transition-none" style={{ transform: `rotate(${spin ?? 0}deg)` }}>
        <LogoMark />
      </span>
      {brand.name}
    </Link>
  );
}
