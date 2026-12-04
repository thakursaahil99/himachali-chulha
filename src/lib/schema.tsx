import { site, isSet, dayOrder, instagramLink } from "@/config/site";
import { faqs } from "@/data/faq";

const DAY_SCHEMA: Record<string, string> = {
  mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday", sat: "Saturday", sun: "Sunday",
};

const realPhone = (p: string) => !/x/i.test(p);

export function restaurantSchema() {
  const a = site.address;
  const address: Record<string, string> = { "@type": "PostalAddress", addressCountry: a.country };
  if (isSet(a.street)) address.streetAddress = a.street;
  if (isSet(a.locality)) address.addressLocality = a.locality;
  if (isSet(a.region)) address.addressRegion = a.region;
  if (isSet(a.postalCode)) address.postalCode = a.postalCode;

  const sameAs = [instagramLink(), isSet(site.zomato) ? site.zomato : null, isSet(site.swiggy) ? site.swiggy : null].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${site.url}/#restaurant`,
    name: site.name,
    slogan: site.tagline,
    url: site.url,
    image: [`${site.url}/og-dham.jpg`],
    logo: `${site.url}/logo.png`,
    ...(realPhone(site.phoneE164) ? { telephone: site.phoneE164 } : {}),
    address,
    ...(isSet(site.geo.lat) && isSet(site.geo.lng)
      ? { geo: { "@type": "GeoCoordinates", latitude: Number(site.geo.lat), longitude: Number(site.geo.lng) } }
      : {}),
    ...(isSet(site.mapsLink) ? { hasMap: site.mapsLink } : {}),
    openingHoursSpecification: dayOrder
      .filter((d) => site.hours[d].open && site.hours[d].close)
      .map((d) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: DAY_SCHEMA[d],
        opens: site.hours[d].open,
        closes: site.hours[d].close,
      })),
    servesCuisine: site.cuisine,
    priceRange: site.priceRange,
    menu: `${site.url}/#menu`,
    hasMenu: `${site.url}/menu.pdf`,
    acceptsReservations: true,
    ...(sameAs.length ? { sameAs } : {}),
    // Only emitted when you've entered your real Google rating in config/site.ts.
    ...(site.rating
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: site.rating.value,
            reviewCount: site.rating.count,
            bestRating: 5,
          },
        }
      : {}),
  };
}

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Escape "<" so content can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
