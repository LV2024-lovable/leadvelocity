import React from "react";
import { cn } from "@/lib/utils";

/**
 * Kaart in de OrbAI-stijl (spec 2026-11-04 §4): wit, ronde hoeken, net boven de pagina.
 * `float` (standaard aan) geeft de zachte, diepe schaduw en een kleine lift bij hover.
 */
export function Card({ float = true, className, children, ...rest }: { float?: boolean; className?: string; children?: React.ReactNode } & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...rest}
      className={cn(
        "rounded-card bg-white ring-1 ring-black/[0.04]",
        float && "shadow-float transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-float-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        className,
      )}
    >
      {children}
    </div>
  );
}
