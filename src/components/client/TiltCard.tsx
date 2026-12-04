"use client";

import { useRef } from "react";

/**
 * Subtle 3D tilt that follows the pointer (mouse/pen only, never touch).
 * Writes CSS variables so the transform stays on the compositor.
 */
export function TiltCard({ children, className = "", max = 6 }: { children: React.ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLElement>(null);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.setProperty("--ry", `${px * max * 2}deg`);
    ref.current.style.setProperty("--rx", `${-py * max * 2}deg`);
  };
  const reset = () => {
    ref.current?.style.setProperty("--rx", "0deg");
    ref.current?.style.setProperty("--ry", "0deg");
  };

  return (
    <article ref={ref} className={className} onPointerMove={onMove} onPointerLeave={reset}>
      {children}
    </article>
  );
}
