"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

/** Forwards clicks on any [data-track] element to analytics (event delegation). */
export function AnalyticsListener() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-track]");
      if (!el) return;
      track(el.dataset.track!, {
        label: el.dataset.trackLabel,
        location: el.dataset.trackLocation,
        link_url: el instanceof HTMLAnchorElement ? el.href : undefined,
      });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
