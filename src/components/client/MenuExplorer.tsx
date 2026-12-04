"use client";

import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { AnimatePresence, m } from "motion/react";
import { menu } from "@/data/menu";
import { DishTags as Tags } from "@/components/DishTags";
import { photos } from "@/data/photos";

export function MenuExplorer() {
  const [catIdx, setCatIdx] = useState(0);
  const cat = menu[catIdx];
  const [activeId, setActiveId] = useState(cat.items[0].id);
  const active = cat.items.find((i) => i.id === activeId) ?? cat.items[0];
  const photoKey = active.image && photos[active.image] ? active.image : "dham";

  const tabsRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [indicator, setIndicator] = useState({ x: 0, w: 0 });

  useLayoutEffect(() => {
    const measure = () => {
      const b = btnRefs.current[catIdx];
      if (b) setIndicator({ x: b.offsetLeft, w: b.offsetWidth });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [catIdx]);

  const select = (i: number, focus = false) => {
    setCatIdx(i);
    setActiveId(menu[i].items[0].id);
    if (focus) btnRefs.current[i]?.focus();
    btnRefs.current[i]?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  };

  const onKey = (e: KeyboardEvent) => {
    const last = menu.length - 1;
    if (e.key === "ArrowRight") select(catIdx === last ? 0 : catIdx + 1, true);
    else if (e.key === "ArrowLeft") select(catIdx === 0 ? last : catIdx - 1, true);
    else if (e.key === "Home") select(0, true);
    else if (e.key === "End") select(last, true);
    else return;
    e.preventDefault();
  };

  return (
    <div className="menu-layout">
      <div className="menu-photo" data-reveal="left">
        <AnimatePresence initial={false}>
          <m.div
            key={photoKey}
            className="menu-photo-frame"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <Image
              src={photos[photoKey]}
              alt={active.name}
              fill
              sizes="(max-width: 900px) 88vw, 40vw"
              placeholder="blur" quality={85} />
          </m.div>
        </AnimatePresence>
        <div className="menu-photo-label" aria-hidden="true">
          <strong>{active.name}</strong>
          <span>₹{active.price}</span>
        </div>
      </div>

      <div className="menu-content">
        <div className="menu-tabs" role="tablist" aria-label="Menu categories" ref={tabsRef} onKeyDown={onKey}>
          {menu.map((c, i) => (
            <button
              key={c.id}
              ref={(el) => {
                btnRefs.current[i] = el;
              }}
              role="tab"
              id={`tab-${c.id}`}
              aria-selected={i === catIdx}
              aria-controls="menu-panel"
              tabIndex={i === catIdx ? 0 : -1}
              onClick={() => select(i)}
            >
              {c.label}
            </button>
          ))}
          <span
            className="tab-indicator"
            aria-hidden="true"
            style={{ width: indicator.w, transform: `translateX(${indicator.x}px)` }}
          />
        </div>

        <div role="tabpanel" id="menu-panel" aria-labelledby={`tab-${cat.id}`} tabIndex={0}>
          <p className="menu-blurb">{cat.blurb}</p>
          <ul className="menu-list" key={cat.id}>
            {cat.items.map((item, i) => (
              <li
                key={item.id}
                className={`menu-item${item.id === activeId ? " is-active" : ""}`}
                style={{ ["--i" as string]: i }}
                onPointerEnter={() => setActiveId(item.id)}
                onClick={() => setActiveId(item.id)}
              >
                <div className="menu-thumb">
                  {item.image && photos[item.image] && (
                    <Image src={photos[item.image]} alt="" fill sizes="58px" loading="lazy" />
                  )}
                </div>
                <div>
                  <h3>
                    {item.name} <Tags item={item} />
                  </h3>
                  <p>{item.description}</p>
                  {item.options && <p className="menu-options">Choose: {item.options.join(" · ")}</p>}
                  {item.note && <p className="menu-options">{item.note}</p>}
                </div>
                <span className="menu-price">₹{item.price}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
