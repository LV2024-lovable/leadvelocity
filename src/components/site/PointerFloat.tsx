import React, { useEffect, useRef } from "react";

/**
 * Laat een beeld rustig zweven en een klein beetje meebewegen met de muis binnen `areaRef`.
 * Alleen op apparaten met een muis; bij "minder beweging" staat het stil.
 */
export function PointerFloat({ areaRef, className, children }: { areaRef: React.RefObject<HTMLElement>; className?: string; children: React.ReactNode }) {
  const follow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const area = areaRef.current;
    const el = follow.current;
    if (!area || !el || !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const r = area.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `translate3d(${x * 18}px, ${y * 12}px, 0) rotate(${x * 1.6}deg)`;
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      el.style.transform = "";
    };
    area.addEventListener("pointermove", onMove);
    area.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
    };
  }, [areaRef]);

  return (
    <div className={className}>
      <div ref={follow} className="transition-transform duration-700 ease-out will-change-transform motion-reduce:transition-none">
        <div className="motion-safe:animate-float">{children}</div>
      </div>
    </div>
  );
}
