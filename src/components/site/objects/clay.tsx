import React from "react";
import { cn } from "@/lib/utils";
import "./objects.css";

/** Wortel van een CSS/SVG-object: vult het slot en is de maatstaf voor alle cqw-maten. */
export function ObjectStage({ children }: { children: React.ReactNode }) {
  return <div data-object-fallback="" className="obj">{children}</div>;
}

const cqw = (n: number) => `${n}cqw`;

/** Absoluut geplaatst vlak; x/y/w/h/r in cqw (1 = 1% van de slotbreedte). `r="50%"` voor een cirkel. */
export function Box({ x, y, w, h, r = 0, className, style, children }: {
  x: number; y: number; w: number; h: number; r?: number | string;
  className?: string; style?: React.CSSProperties; children?: React.ReactNode;
}) {
  return (
    <div
      className={cn("absolute", className)}
      style={{ left: cqw(x), top: cqw(y), width: cqw(w), height: cqw(h), borderRadius: typeof r === "number" ? cqw(r) : r, ...style }}
    >
      {children}
    </div>
  );
}

/** Contactschaduw op de ondergrond onder een object. */
export function Ground({ x = 22, y = 82, w = 56, h = 7 }: { x?: number; y?: number; w?: number; h?: number }) {
  return <Box x={x} y={y} w={w} h={h} className="obj-ground" />;
}

/** Vinkje als lijn, voor op een ink- of lime-vlak. */
export function CheckGlyph({ color = "#fff", stroke = 3.2 }: { color?: string; stroke?: number }) {
  return (
    <svg viewBox="0 0 24 24" className="absolute inset-[22%] h-[56%] w-[56%]" fill="none" aria-hidden="true">
      <path d="M5 12.5l4.2 4.2L19 7" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Envelop als lijn, voor in een kuil of op een kaart. */
export function MailGlyph({ color = "#5B6362" }: { color?: string }) {
  return (
    <svg viewBox="0 0 24 24" className="absolute inset-[24%] h-[52%] w-[52%]" fill="none" aria-hidden="true">
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" stroke={color} strokeWidth="2" />
      <path d="M4 7l8 6 8-6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
