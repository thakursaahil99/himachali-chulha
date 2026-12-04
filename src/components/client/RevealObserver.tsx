"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const SELECTOR = "[data-reveal]:not(.is-visible), [data-split]:not(.is-visible)";

/**
 * One IntersectionObserver for the whole site. Any element with
 * `data-reveal` (fade/slide) or `data-split` (word-by-word heading) gets
 * `.is-visible` the first time it scrolls into view.
 *
 * Re-scans on every client-side navigation (usePathname) and watches the DOM
 * for content added later (tabs, filters, lazy sections), so nothing can stay
 * stuck invisible. Anything already above the fold is shown immediately.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const show = (el: Element) => el.classList.add("is-visible");

    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll(SELECTOR).forEach(show);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          // Reveal when in view OR when already scrolled past (fast scroll / jump links).
          if (e.isIntersecting || e.boundingClientRect.top < 0) {
            show(e.target);
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -4% 0px", threshold: 0 },
    );

    const scan = (root: ParentNode = document) => {
      root.querySelectorAll(SELECTOR).forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) show(el); // already on screen
        else io.observe(el);
      });
    };

    // Wait one frame so the new route's DOM is painted before measuring.
    const raf = requestAnimationFrame(() => scan());

    const mo = new MutationObserver((muts) => {
      for (const m of muts)
        m.addedNodes.forEach((n) => {
          if (n.nodeType !== 1) return;
          const el = n as Element;
          if (el.matches?.(SELECTOR)) io.observe(el);
          scan(el);
        });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}
