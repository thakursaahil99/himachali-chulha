/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH for every business detail on the site.
 *  Every WhatsApp link, phone link, map, hours table, JSON-LD block and the
 *  footer read from this file. Change it here once and it updates everywhere.
 *
 *  Any value still wrapped in [square brackets] is treated as "not filled in":
 *  optional items (rating, Zomato, Swiggy, Instagram, landmark, geo) are hidden
 *  automatically until you replace them. Run `npm run check` to list them.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type DayKey = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";

export type DayHours = {
  /** 24h "HH:MM". Leave `open` null for a closed day. */
  open: string | null;
  close: string | null;
};

export const site = {
  name: "Himachali Chulha",
  tagline: "Good food. Good people. Always.",
  /** TODO: switch to your custom domain once connected (no trailing slash). */
  url: "https://himachali-chulha.vercel.app",

  // TODO: your city, e.g. "Chandigarh" — shown in the hero, <title> and story.
  city: "[City]",
  // TODO: district the head cook learned Dham in, e.g. "Mandi".
  cookDistrict: "[district]",
  // TODO: head cook / owner name for the story caption.
  cookName: "[Name]",

  address: {
    // TODO: full street address exactly as on Google Maps.
    street: "[full address]",
    locality: "[City]", // TODO
    region: "[State]", // TODO e.g. "Punjab"
    postalCode: "[PIN]", // TODO
    country: "IN",
  },
  /** TODO: set real coordinates (right-click your pin on Google Maps → copy). */
  geo: { lat: "[lat]", lng: "[lng]" },
  /** TODO: short-form "Share → Copy link" URL from your Google Maps listing. */
  mapsLink: "[link]",
  /** TODO: distance hint shown in the hero trust strip, e.g. "2 min from Sector 17 Plaza". */
  landmark: "[X min from landmark]",

  // TODO: real numbers. Phone is shown as-is; WhatsApp must be digits only with country code.
  phoneDisplay: "+91 XXXXX XXXXX",
  phoneE164: "+91XXXXXXXXXX",
  whatsapp: "91XXXXXXXXXX",

  /** TODO: Google rating — leave as null until you have the real numbers. */
  rating: null as null | { value: number; count: number },
  // TODO: "Read all reviews" link (Google Maps → Reviews → Share).
  reviewsLink: "[link]",
  // TODO: "Write a review" link (Google Business Profile → Ask for reviews).
  writeReviewLink: "[link]",

  // TODO: delivery links. Leave the [link] text to hide the buttons.
  zomato: "[link]",
  swiggy: "[link]",
  // TODO: Instagram handle without the @.
  instagram: "[handle]",

  hours: {
    mon: { open: "11:00", close: "22:00" },
    tue: { open: "11:00", close: "22:00" },
    wed: { open: "11:00", close: "22:00" },
    thu: { open: "11:00", close: "22:00" },
    fri: { open: "11:00", close: "22:00" },
    sat: { open: "11:00", close: "22:00" },
    sun: { open: "11:00", close: "22:00" },
  } satisfies Record<DayKey, DayHours>,
  /** Dham is served only in this window every day. */
  dhamHours: { open: "12:00", close: "16:00" },
  timeZone: "Asia/Kolkata",

  offer: {
    code: "First Dham",
    item: "Mittha",
  },

  priceRange: "₹₹",
  cuisine: ["Himachali", "Pahadi", "North Indian", "Vegetarian"],
} as const;

/** Site pages, used by the header, mobile drawer, footer and sitemap. */
export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/order", label: "Build your Plate" },
  { href: "/about", label: "Our Story" },
  { href: "/gallery", label: "Gallery" },
  { href: "/catering", label: "Groups & Events" },
  { href: "/visit", label: "Visit & Book" },
] as const;

/* ───────────────────────── helpers ───────────────────────── */

/** True when a config value has been filled in (not empty, not a [placeholder]). */
export const isSet = (v: string | null | undefined): v is string =>
  !!v && !v.trim().startsWith("[");

export const fullAddress = () =>
  [site.address.street, site.address.locality, site.address.region, site.address.postalCode]
    .filter(isSet)
    .join(", ");

/** Address for display; shows the [placeholder] until filled so it is obvious. */
export const addressText = () => fullAddress() || site.address.street;

export const cityLabel = () => (isSet(site.city) ? site.city : "");

/** Prefilled WhatsApp messages — edit the wording here. */
export const waMessages = {
  book: "Hi Himachali Chulha! I'd like to book a table for __ people at __ pm today.",
  offer: `Hi! It's my first visit to Himachali Chulha — I'd like to claim the "${site.offer.code}" offer (free ${site.offer.item} on dine-in). I'd like a table for __ people at __ pm.`,
  dish: (dish: string) => `Hi! I'd like to order ${dish} from Himachali Chulha. Is it available right now?`,
  events: "Hi! I'm planning a function / group meal and would like to ask about full Dham catering. Date: __, guests: __.",
  general: "Hi Himachali Chulha! I have a question:",
};

export const waLink = (message: string = waMessages.book) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const telLink = () => `tel:${site.phoneE164}`;

/** Uses your Maps share link if set, otherwise a Google Maps search for the restaurant. */
export const directionsLink = () => {
  if (isSet(site.mapsLink)) return site.mapsLink;
  const dest =
    isSet(site.geo.lat) && isSet(site.geo.lng)
      ? `${site.geo.lat},${site.geo.lng}`
      : [site.name, fullAddress()].filter(Boolean).join(", ");
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(dest)}`;
};

export const mapEmbedSrc = () => {
  const q =
    isSet(site.geo.lat) && isSet(site.geo.lng)
      ? `${site.geo.lat},${site.geo.lng}`
      : [site.name, fullAddress()].filter(Boolean).join(", ");
  return `https://www.google.com/maps?q=${encodeURIComponent(q)}&z=16&output=embed`;
};

export const instagramLink = () =>
  isSet(site.instagram) ? `https://instagram.com/${site.instagram.replace(/^@/, "")}` : null;

export const reviewsLink = () =>
  isSet(site.reviewsLink)
    ? site.reviewsLink
    : `https://www.google.com/search?q=${encodeURIComponent(`${site.name} ${cityLabel()} reviews`.trim())}`;

export const dayOrder: DayKey[] = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
export const dayNames: Record<DayKey, string> = {
  mon: "Monday",
  tue: "Tuesday",
  wed: "Wednesday",
  thu: "Thursday",
  fri: "Friday",
  sat: "Saturday",
  sun: "Sunday",
};

/** "11:00" → "11 AM", "16:30" → "4:30 PM" */
export const fmtTime = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return m ? `${h12}:${String(m).padStart(2, "0")} ${suffix}` : `${h12} ${suffix}`;
};

/** One-line hours summary, e.g. "Mon–Sun 11 AM – 10 PM" when every day matches. */
export const hoursSummary = () => {
  const days = dayOrder.map((d) => site.hours[d]);
  const same = days.every((h) => h.open === days[0].open && h.close === days[0].close);
  if (same && days[0].open && days[0].close)
    return `Mon–Sun ${fmtTime(days[0].open)} – ${fmtTime(days[0].close)}`;
  return "See hours below";
};
