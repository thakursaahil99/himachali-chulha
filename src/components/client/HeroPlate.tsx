"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { photos } from "@/data/photos";
import { findItem } from "@/data/menu";

/**
 * Hero "turntable": the plate spins slowly, rotates further as you scroll,
 * tilts toward the mouse, and every few seconds whirls out to show the next
 * signature dish. The orbiting thumbnails are buttons that jump to a dish.
 * Edit the line-up below (ids come from src/data/menu.ts).
 */
const DISHES = [
  { id: "dham", image: "dham", kicker: "The house favorite", sub: "Madra · rice · khatta · mittha" },
  { id: "siddu", image: "siddu", kicker: "Must try", sub: "Walnut & poppy seed · pool of ghee" },
  { id: "sepu-badi", image: "sepu-badi", kicker: "Mandi special", sub: "Handmade badi · spinach gravy" },
  { id: "mittha", image: "mittha", kicker: "The sweet ending", sub: "Saffron rice · dry fruits" },
].map((d) => ({ ...d, item: findItem(d.id)! }));

const PLATE_SIZES = "(max-width: 600px) 74vw, (max-width: 900px) 72vw, 39vw";
const RING_TEXT = "HIMACHALI DHAM · SIDDU · SEPU BADI · MADRA · MITTHA · BABRU · ";
const INTERVAL = 4500;

export function HeroPlate() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);

  // Scroll-linked extra rotation (the plate "turns" as you scroll away).
  const { scrollYProgress } = useScroll({ target: stageRef, offset: ["start start", "end start"] });
  const scrollRotate = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const scrollY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  useEffect(() => {
    if (reduce || paused) return;
    const id = window.setInterval(() => setIdx((i) => (i + 1) % DISHES.length), INTERVAL);
    return () => window.clearInterval(id);
  }, [reduce, paused]);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || reduce || !stageRef.current || !tiltRef.current) return;
    const r = stageRef.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    tiltRef.current.style.setProperty("--ry", `${px * 18}deg`);
    tiltRef.current.style.setProperty("--rx", `${-py * 18}deg`);
    tiltRef.current.style.setProperty("--sx", `${50 + px * 60}%`);
    tiltRef.current.style.setProperty("--sy", `${50 + py * 60}%`);
  };
  const onLeave = () => {
    setPaused(false);
    tiltRef.current?.style.setProperty("--rx", "0deg");
    tiltRef.current?.style.setProperty("--ry", "0deg");
  };

  const dish = DISHES[idx];

  return (
    <div
      className="plate-stage"
      ref={stageRef}
      onPointerMove={onMove}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={onLeave}
    >
      {/* rotating text ring */}
      <svg className="plate-ring" viewBox="0 0 400 400" aria-hidden="true">
        <defs>
          <path id="plate-ring-path" d="M200,200 m-186,0 a186,186 0 1,1 372,0 a186,186 0 1,1 -372,0" />
        </defs>
        <circle cx="200" cy="200" r="198" className="plate-ring-line" />
        <text>
          <textPath href="#plate-ring-path" textLength="1160">
            {RING_TEXT.repeat(2)}
          </textPath>
        </text>
      </svg>

      {/* orbiting dish picker */}
      <div className="orbit" onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
        {DISHES.map((d, i) => (
          <div className="orbit-item" key={d.id} style={{ ["--a" as string]: `${i * (360 / DISHES.length) - 45}deg` }}>
            <button
              type="button"
              className={`orbit-btn${i === idx ? " is-active" : ""}`}
              aria-label={`Show ${d.item.name}`}
              aria-pressed={i === idx}
              onClick={() => setIdx(i)}
            >
              <Image src={photos[d.image]} alt="" fill sizes="72px" />
            </button>
          </div>
        ))}
      </div>

      <m.div className="plate-scroll" style={{ rotate: scrollRotate, y: scrollY }}>
        <div className="plate-tilt" ref={tiltRef}>
          <div className="plate-image-wrap">
            <AnimatePresence initial={false}>
              <m.div
                key={dish.id}
                className="plate-dish"
                initial={{ rotate: -160, scale: 0.55, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={{ rotate: 160, scale: 0.55, opacity: 0 }}
                transition={{ duration: 1.05, ease: [0.65, 0, 0.2, 1] }}
              >
                <div className="plate-spin">
                  <Image
                    src={photos[dish.image]}
                    alt={`${dish.item.name}: ${dish.item.description}`}
                    fill
                    priority={idx === 0}
                    placeholder="blur"
                    sizes={PLATE_SIZES}
                    quality={85}
                  />
                </div>
              </m.div>
            </AnimatePresence>
            <div className="plate-shine" aria-hidden="true" />
            {/* Preload every plate photo (same sizes → same URL) so swaps never show an empty plate. */}
            <div className="plate-preload" aria-hidden="true">
              {DISHES.map((d) => (
                <Image key={d.id} src={photos[d.image]} alt="" width={8} height={8} sizes={PLATE_SIZES} quality={85} loading="eager" />
              ))}
            </div>
          </div>
        </div>
      </m.div>

      <div className="steam" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <div className="plate-stamp" aria-hidden="true">
        <svg viewBox="0 0 124 124">
          <defs>
            <path id="stamp-circle" d="M62,62 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" />
          </defs>
          <text>
            <textPath href="#stamp-circle">MADE WITH PYAAR · EVERY SINGLE DAY ·</textPath>
          </text>
        </svg>
        <strong>pyaar</strong>
      </div>

      <div className="plate-caption" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={dish.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.35 }}
          >
            <span>{dish.kicker.toUpperCase()}</span>
            <strong>
              {dish.item.name} <em>₹{dish.item.price}</em>
            </strong>
            <span>{dish.sub}</span>
          </m.div>
        </AnimatePresence>
        <div className="plate-dots" aria-hidden="true">
          {DISHES.map((d, i) => (
            <i key={d.id} className={i === idx ? "is-active" : undefined} />
          ))}
        </div>
      </div>
    </div>
  );
}
