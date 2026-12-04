"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, m } from "motion/react";
import { photos } from "@/data/photos";

export type Shot = { image: string; alt: string; caption: string; group: string };

/** Filterable masonry gallery with an animated, keyboard-accessible lightbox. */
export function Lightbox({ shots }: { shots: Shot[] }) {
  const groups = ["All", ...Array.from(new Set(shots.map((s) => s.group)))];
  const [group, setGroup] = useState("All");
  const list = group === "All" ? shots : shots.filter((s) => s.group === group);
  const [open, setOpen] = useState<number | null>(null);
  const [dir, setDir] = useState(1);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const go = useCallback(
    (d: number) => {
      setDir(d);
      setOpen((i) => (i === null ? i : (i + d + list.length) % list.length));
    },
    [list.length],
  );

  useEffect(() => {
    if (open === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      lastFocus.current?.focus();
    };
  }, [open, go]);

  const shot = open !== null ? list[open] : null;

  return (
    <>
      <div className="filter-chips" role="group" aria-label="Filter photos">
        {groups.map((g) => (
          <button key={g} type="button" aria-pressed={g === group} onClick={() => setGroup(g)}>
            {g}
          </button>
        ))}
      </div>

      <ul className="masonry">
        {list.map((s, i) => (
          <li key={s.image + s.group} style={{ ["--i" as string]: i % 12 }}>
            <button
              type="button"
              onClick={(e) => {
                lastFocus.current = e.currentTarget;
                setDir(1);
                setOpen(i);
              }}
              aria-label={`Open photo: ${s.caption}`}
            >
              <Image
                src={photos[s.image]}
                alt={s.alt}
                sizes="(max-width: 600px) 50vw, (max-width: 1100px) 33vw, 25vw"
                placeholder="blur"
                style={{ width: "100%", height: "auto" }} quality={85} />
              <span>{s.caption}</span>
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {shot && (
          <m.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={shot.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => e.target === e.currentTarget && setOpen(null)}
          >
            <AnimatePresence mode="popLayout" custom={dir} initial={false}>
              <m.figure
                key={shot.image + group}
                custom={dir}
                initial={{ opacity: 0, x: dir * 80, rotate: dir * 3, scale: 0.94 }}
                animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, x: dir * -80, rotate: dir * -3, scale: 0.94 }}
                transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <Image src={photos[shot.image]} alt={shot.alt} sizes="90vw" placeholder="blur" style={{ width: "auto", height: "auto", maxWidth: "100%", maxHeight: "78vh" }} quality={85} />
                <figcaption>
                  {shot.caption} <span>{(open ?? 0) + 1} / {list.length}</span>
                </figcaption>
              </m.figure>
            </AnimatePresence>
            <button ref={closeRef} type="button" className="lb-close" onClick={() => setOpen(null)} aria-label="Close">
              ×
            </button>
            <button type="button" className="lb-nav lb-prev" onClick={() => go(-1)} aria-label="Previous photo">
              ←
            </button>
            <button type="button" className="lb-nav lb-next" onClick={() => go(1)} aria-label="Next photo">
              →
            </button>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
