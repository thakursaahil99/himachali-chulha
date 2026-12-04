import type { Metadata } from "next";
import { site, telLink, addressText, directionsLink, cityLabel } from "@/config/site";
import { trackAttrs } from "@/lib/analytics";
import { JsonLd, faqSchema } from "@/lib/schema";
import { PageHero } from "@/components/PageHero";
import { Visit } from "@/components/sections/Visit";
import { Faq } from "@/components/sections/Faq";
import { WhatsAppForm } from "@/components/client/WhatsAppForm";
import { OpenStatus } from "@/components/client/OpenStatus";
import { Asterisk, Phone, Pin } from "@/components/Icons";

const city = cityLabel();
export const metadata: Metadata = {
  title: `Visit & Book a Table – Himachali Chulha${city ? `, ${city}` : ""}`,
  description: "Book a table at Himachali Chulha on WhatsApp in seconds. Address, directions, opening hours and Dham timings.",
  alternates: { canonical: "/visit" },
};

export default function VisitPage() {
  return (
    <>
      <JsonLd data={faqSchema()} />
      <PageHero
        crumb="Visit & Book"
        eyebrow="Reserve in 30 seconds"
        lines={[{ text: "Pull up a chair." }, { text: "We'll set the pattal.", em: true }]}
        intro="Fill in the form and WhatsApp opens with your booking ready to send. We reply to confirm."
        image="restaurant"
      />

      <section className="booking" aria-labelledby="book-title">
        <div className="form-card" data-reveal="left">
          <p className="eyebrow">
            <Asterisk /> Book a table
          </p>
          <h2 id="book-title">Reserve on WhatsApp</h2>
          <WhatsAppForm kind="booking" />
        </div>
        <aside className="booking-aside" data-reveal="right">
          <div className="aside-block">
            <h3>Right now</h3>
            <p className="aside-status">
              <OpenStatus />
            </p>
          </div>
          <div className="aside-block">
            <h3>Find us</h3>
            <p>{addressText()}</p>
            <a className="text-link" href={directionsLink()} target="_blank" rel="noopener" {...trackAttrs("directions_click", "get_directions", "booking_aside")}>
              <Pin size={16} /> Get directions
            </a>
          </div>
          <div className="aside-block">
            <h3>Rather call?</h3>
            <a className="aside-phone" href={telLink()} {...trackAttrs("call_click", "call", "booking_aside")}>
              <Phone /> {site.phoneDisplay}
            </a>
          </div>
          <div className="aside-block aside-offer">
            <h3>First visit?</h3>
            <p>
              Tick the box in the form, or just say “{site.offer.code}”. Your {site.offer.item} is on us (dine-in).
            </p>
          </div>
        </aside>
      </section>

      <Visit />
      <Faq />
    </>
  );
}
