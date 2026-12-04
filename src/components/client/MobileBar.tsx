"use client";

import { useEffect, useState } from "react";
import { telLink, waLink, waMessages, directionsLink } from "@/config/site";
import { trackAttrs } from "@/lib/analytics";

/**
 * Mobile-only sticky action bar (hidden ≥900px via CSS). Slides in once the
 * visitor scrolls past the hero CTAs so it never doubles up with them.
 * <body> gets matching bottom padding so the footer is never covered.
 */
export function MobileBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`mobile-bar on-dark${visible ? " is-visible" : ""}`} aria-label="Quick actions">
      <a href={telLink()} {...trackAttrs("call_click", "call", "mobile_bar")}>
        <span aria-hidden="true">📞</span>Call
      </a>
      <a
        className="is-primary"
        href={waLink(waMessages.book)}
        target="_blank"
        rel="noopener"
        {...trackAttrs("whatsapp_click", "book_table", "mobile_bar")}
      >
        <span aria-hidden="true">💬</span>Book
      </a>
      <a href={directionsLink()} target="_blank" rel="noopener" {...trackAttrs("directions_click", "directions", "mobile_bar")}>
        <span aria-hidden="true">📍</span>Directions
      </a>
    </nav>
  );
}
