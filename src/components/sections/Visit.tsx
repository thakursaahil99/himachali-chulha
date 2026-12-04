import { site, isSet, addressText, directionsLink, mapEmbedSrc, telLink, waLink, waMessages, fmtTime } from "@/config/site";
import Link from "next/link";
import { trackAttrs } from "@/lib/analytics";
import { SplitText } from "@/components/SplitText";
import { Asterisk, Phone, Pin, WhatsApp, ArrowUpRight, ArrowRight } from "@/components/Icons";
import { HoursTable } from "@/components/client/HoursTable";

export function Visit() {
  const address = addressText();
  return (
    <section className="visit on-dark" id="visit" aria-labelledby="visit-title">
      <p className="eyebrow light-eyebrow">
        <Asterisk /> Visit &amp; book
      </p>
      <SplitText id="visit-title" className="section-title" lines={[{ text: "Your table" }, { text: "is waiting.", em: true }]} />

      <div className="visit-grid">
        <div className="visit-info">
          <div className="visit-block" data-reveal>
            <h3>Find us</h3>
            <address className="visit-address">{address}</address>
          </div>

          <div className="visit-actions" data-reveal style={{ ["--d" as string]: "100ms" }}>
            <a
              className="button button-light"
              href={directionsLink()}
              target="_blank"
              rel="noopener"
              {...trackAttrs("directions_click", "get_directions", "visit")}
            >
              <Pin /> Get directions
            </a>
            <a className="button button-wa" href={waLink(waMessages.book)} target="_blank" rel="noopener" {...trackAttrs("whatsapp_click", "book_table", "visit")}>
              <WhatsApp /> Book on WhatsApp
            </a>
            <a className="button button-ghost" href={telLink()} {...trackAttrs("call_click", "call", "visit")}>
              <Phone /> Call {site.phoneDisplay}
            </a>
            {isSet(site.zomato) && (
              <a className="button button-ghost" href={site.zomato} target="_blank" rel="noopener" {...trackAttrs("delivery_click", "zomato", "visit")}>
                Order on Zomato <ArrowUpRight />
              </a>
            )}
            {isSet(site.swiggy) && (
              <a className="button button-ghost" href={site.swiggy} target="_blank" rel="noopener" {...trackAttrs("delivery_click", "swiggy", "visit")}>
                Order on Swiggy <ArrowUpRight />
              </a>
            )}
          </div>

          <div className="visit-block" data-reveal style={{ ["--d" as string]: "180ms" }}>
            <h3>Opening hours</h3>
            <HoursTable />
            <p className="hours-note">
              🍃 Dham is served every day, {fmtTime(site.dhamHours.open)} – {fmtTime(site.dhamHours.close)}.
            </p>
          </div>
        </div>

        <div className="map-frame" data-reveal="right">
          <iframe
            src={mapEmbedSrc()}
            title={`Map showing ${site.name}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>

      <div className="events" data-reveal>
        <div>
          <h3>Groups &amp; events</h3>
          <p>
            Planning a family function, a group of 20+, or a corporate lunch? We cater full Dham. Ask us.
          </p>
        </div>
        <a
          className="button button-accent"
          href={waLink(waMessages.events)}
          target="_blank"
          rel="noopener"
          {...trackAttrs("whatsapp_click", "events_enquiry", "events")}
        >
          Ask about catering <WhatsApp />
        </a>
        <Link className="text-link events-link" href="/catering">
          See catering spreads <ArrowRight />
        </Link>
      </div>
    </section>
  );
}
