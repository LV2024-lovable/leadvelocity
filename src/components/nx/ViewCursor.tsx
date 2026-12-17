import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * "Bekijk case"-cursor uit de referentie: boven project- en galerijbeelden verdwijnt de muiswijzer en volgt een
 * glazen pil met blauwe pijl de muis met vertraging (.55s). Verschijnt met overshoot. Alleen met muis en zonder
 * "minder beweging"; op touch en met toetsenbord blijft het gewone link-gedrag.
 */
const Ctx = createContext<{ show: (label: string) => void; hide: () => void } | null>(null);

export function ViewCursorProvider({ children }: { children: React.ReactNode }) {
  const el = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("Bekijk case");
  const [on, setOn] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    setEnabled(mq.matches);
    if (!mq.matches) return;
    let tx = -200, ty = -200, x = -200, y = -200, raf = 0;
    const move = (e: PointerEvent) => { tx = e.clientX; ty = e.clientY; };
    const tick = () => {
      // ~.55s naloop
      x += (tx - x) * 0.14; y += (ty - y) * 0.14;
      if (el.current) el.current.style.transform = `translate3d(${x}px,${y}px,0)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => { window.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);

  const api = { show: (l: string) => { setLabel(l); setOn(true); }, hide: () => setOn(false) };
  return (
    <Ctx.Provider value={enabled ? api : null}>
      {children}
      {enabled && (
        <div ref={el} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[80]">
          <div className={cn(
            "flex h-[58px] -translate-x-1/2 -translate-y-1/2 items-center gap-3 rounded-full bg-white/30 py-1.5 pl-1.5 pr-6 text-[16px] font-medium text-white shadow-[0_10px_30px_-10px_rgba(0,0,0,0.4)] ring-1 ring-white/40 backdrop-blur-xl transition-[transform,opacity] duration-500",
            on ? "scale-100 opacity-100 ease-spring" : "scale-50 opacity-0 ease-out",
          )} style={{ textShadow: "0 1px 8px rgba(0,0,0,0.35)" }}>
            <span className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-nx-blue text-white"><ArrowUpRight className="h-5 w-5" /></span>
            {label}
          </div>
        </div>
      )}
    </Ctx.Provider>
  );
}

/** Wikkel om een klikbaar beeld; verbergt de muiswijzer en toont de pil zolang de muis erboven is. */
export function ViewCursorTarget({ children, label = "Bekijk case" }: { children: React.ReactElement; label?: string }) {
  const ctx = useContext(Ctx);
  if (!ctx) return children;
  return (
    <div className="contents [&>*]:cursor-none" onPointerEnter={() => ctx.show(label)} onPointerLeave={ctx.hide}>
      {children}
    </div>
  );
}
