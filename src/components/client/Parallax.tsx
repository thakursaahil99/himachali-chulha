"use client";

import { useRef } from "react";
import { m, useScroll, useTransform } from "motion/react";

/**
 * Moves its children vertically as the parent section scrolls past,
 * creating depth. `strength` is the total travel in % of the element height.
 * Disabled automatically for prefers-reduced-motion (MotionConfig).
 */
export function Parallax({
  children,
  className,
  strength = 14,
  rotate = 0,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  rotate?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength / 2}%`, `${strength / 2}%`]);
  const r = useTransform(scrollYProgress, [0, 1], [-rotate, rotate]);
  return (
    <m.div ref={ref} className={className} style={{ y, rotate: rotate ? r : undefined }}>
      {children}
    </m.div>
  );
}
