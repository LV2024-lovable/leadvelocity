import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { track, type TrackParams } from "@/lib/track";

export type ButtonVariant = "ink" | "blue" | "light" | "outline" | "outline-dark";

/**
 * Knop uit de referentie: bij hover rolt het label omhoog en komt een kopie van onder, de pijl schuift (2px, -2px)
 * en de knop komt 2px omhoog (.55s). Schaduw in de knopkleur. Interne links via de router, de rest als <a>.
 */
export function Button({ to, children, variant = "ink", size, ctaId, trackParams, arrow = true, className, onClick, type, newTab, ...rest }: {
  to?: string;
  /** Externe link in een nieuw tabblad (bijv. de agenda). */
  newTab?: boolean;
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: "sm";
  ctaId?: string;
  trackParams?: TrackParams;
  arrow?: boolean;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
} & Omit<React.AriaAttributes, never>) {
  const label = typeof children === "string" ? children : null;
  const inner = (
    <>
      {label ? (
        <span className="nx-btn-roll">
          <span>{label}</span>
          <span aria-hidden>{label}</span>
        </span>
      ) : children}
      {arrow && <ArrowUpRight aria-hidden className="nx-btn-arrow h-[18px] w-[18px]" strokeWidth={2} />}
    </>
  );
  const props = {
    className: cn("nx-btn", className),
    "data-variant": variant === "ink" ? undefined : variant,
    "data-size": size,
    onClick: () => {
      if (ctaId) track("cta_click", { cta_id: ctaId, ...trackParams });
      onClick?.();
    },
    ...rest,
  };
  if (!to) return <button type={type ?? "button"} {...props}>{inner}</button>;
  if (/^(https?:|mailto:|tel:|#)/.test(to)) return <a href={to} {...(newTab && { target: "_blank", rel: "noopener" })} {...props}>{inner}</a>;
  return <Link to={to} {...props}>{inner}</Link>;
}

/** Tekstlink met oranje onderstreping. */
export function TextLink({ to, children, className, dark }: { to: string; children: React.ReactNode; className?: string; dark?: boolean }) {
  const cls = cn("nx-link text-[16px]", dark ? "text-white" : "text-nx-ink", className);
  if (/^(https?:|mailto:|tel:)/.test(to)) return <a href={to} className={cls}>{children}</a>;
  return <Link to={to} className={cls}>{children}</Link>;
}
