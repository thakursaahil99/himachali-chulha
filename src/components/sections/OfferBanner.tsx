import Image from "next/image";
import { site, waLink, waMessages } from "@/config/site";
import { trackAttrs } from "@/lib/analytics";
import { photos } from "@/data/photos";
import { Asterisk, WhatsApp } from "@/components/Icons";

export function OfferBanner() {
  return (
    <section className="offer on-dark" id="offer" aria-labelledby="offer-title">
      <div className="offer-card" data-reveal="zoom">
        <div className="offer-img" aria-hidden="true">
          <Image src={photos.mittha} alt="" fill sizes="128px" />
        </div>
        <div>
          <p className="eyebrow light-eyebrow">
            <Asterisk /> First-visit offer
          </p>
          <h2 id="offer-title">
            First time at <em>Himachali Chulha?</em>
          </h2>
          <p>
            Tell us <span className="offer-code">‘{site.offer.code}’</span> when you order. The {site.offer.item} (sweet
            saffron rice that ends every Himachali feast) is on us.
          </p>
        </div>
        <div className="offer-side">
          <a
            className="button button-accent"
            href={waLink(waMessages.offer)}
            target="_blank"
            rel="noopener"
            {...trackAttrs("whatsapp_click", "claim_offer", "offer_banner")}
          >
            Claim on WhatsApp <WhatsApp />
          </a>
          <span className="offer-fine">First visit · dine-in only</span>
        </div>
      </div>
    </section>
  );
}
