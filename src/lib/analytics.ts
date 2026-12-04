/**
 * Conversion tracking.
 *
 * Every WhatsApp / call / directions / menu-download link carries
 *   data-track="<event>"  data-track-label="<what>"  data-track-location="<section>"
 * and <AnalyticsListener/> forwards each click here. Events go to:
 *   • window.dataLayer  (Google Tag Manager)
 *   • window.gtag       (GA4, loaded when NEXT_PUBLIC_GA_ID is set)
 *
 * Event names: whatsapp_click, call_click, directions_click, menu_download,
 *              delivery_click, review_click, instagram_click
 */

type Params = Record<string, string | number | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
  window.gtag?.("event", event, params);
  if (process.env.NODE_ENV !== "production") console.info("[track]", event, params);
}

/** Spread onto any <a> to make it tracked. */
export const trackAttrs = (event: string, label: string, location: string) => ({
  "data-track": event,
  "data-track-label": label,
  "data-track-location": location,
});
