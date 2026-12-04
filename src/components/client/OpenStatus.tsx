"use client";

import { useEffect, useState } from "react";
import { getOpenStatus, type OpenStatus as Status } from "@/lib/hours";
import { hoursSummary } from "@/config/site";

/**
 * Live "Open now / Closed · opens at X" badge computed in Asia/Kolkata time,
 * so it's correct no matter where the visitor's phone is set. Renders the
 * static hours on the server, then swaps in the live status after hydration
 * (same width, no layout shift). Re-checks every minute.
 */
export function OpenStatus() {
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    const tick = () => setStatus(getOpenStatus());
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="open-badge" aria-live="polite">
      <span className={`open-dot ${status ? (status.open ? "is-open" : "is-closed") : ""}`} aria-hidden="true" />
      {status ? (
        <span>
          <strong>{status.label}</strong>
          {status.detail ? ` · ${status.detail}` : ""}
        </span>
      ) : (
        <span>{hoursSummary()}</span>
      )}
    </span>
  );
}
