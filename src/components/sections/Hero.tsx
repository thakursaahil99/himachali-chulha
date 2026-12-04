import Image from "next/image";
import { site, cityLabel, isSet, waLink, waMessages, reviewsLink, fmtTime } from "@/config/site";
import { trackAttrs } from "@/lib/analytics";
import { photos } from "@/data/photos";
import { SplitText } from "@/components/SplitText";
import { Asterisk, ArrowDown, ArrowRight, WhatsApp } from "@/components/Icons";
import { OpenStatus } from "@/components/client/OpenStatus";
import { Parallax } from "@/components/client/Parallax";
import { HeroPlate } from "@/components/client/HeroPlate";

export function Hero() {
  const city = cityLabel();
  return (
    <section className="hero on-dark" aria-labelledby="hero-title">
      <Parallax className="hero-bg" strength={18}>
        <Image src={photos.mountains} alt="" fill priority sizes="100vw" quality={85} />
      </Parallax>

      <div className="hero-topline">
        <span>GOOD FOOD. GOOD PEOPLE.</span>
        <span>
          FULLY VEG · COOKED ON CHULHA <Asterisk size={14} />
        </span>
      </div>

      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow light-eyebrow load-in" style={{ ["--d" as string]: "0ms" }}>
            <Asterisk /> Authentic Himachali kitchen{city ? ` · ${city}` : ""}
          </p>

          <SplitText
            as="h1"
            id="hero-title"
            mode="load"
            lines={[{ text: "Real Himachali Dham," }, { text: "cooked the slow pahadi way.", em: true }]}
          />

          <p className="hero-description load-in" style={{ ["--d" as string]: "650ms" }}>
            Madra simmered in curd, Sepu Badi made by hand, Siddu fresh from the steamer. The food you only got at
            weddings and village functions, now on your plate every day.
          </p>

          <div className="hero-ctas load-in" style={{ ["--d" as string]: "800ms" }}>
            <a
              className="button button-light"
              href={waLink(waMessages.book)}
              target="_blank"
              rel="noopener"
              {...trackAttrs("whatsapp_click", "book_table", "hero")}
            >
              <WhatsApp /> Book a table on WhatsApp <ArrowRight />
            </a>
            <a className="button button-ghost" href="#menu">
              See the full menu <ArrowDown />
            </a>
          </div>

          <ul className="trust-strip load-in" style={{ ["--d" as string]: "950ms" }} aria-label="Why guests trust us">
            {site.rating ? (
              <li>
                <span aria-hidden="true">⭐</span>
                <a href={reviewsLink()} target="_blank" rel="noopener" {...trackAttrs("review_click", "rating", "hero")}>
                  {site.rating.value.toFixed(1)} on Google · {site.rating.count.toLocaleString("en-IN")} reviews
                </a>
              </li>
            ) : (
              <li>
                <span aria-hidden="true">⭐</span>
                <a href={reviewsLink()} target="_blank" rel="noopener" {...trackAttrs("review_click", "rating", "hero")}>
                  Read our Google reviews
                </a>
              </li>
            )}
            <li>
              <span aria-hidden="true">🥬</span> Fully veg Dham
            </li>
            <li>
              <OpenStatus />
            </li>
            {isSet(site.landmark) && (
              <li>
                <span aria-hidden="true">📍</span> {site.landmark}
              </li>
            )}
          </ul>
        </div>

        <HeroPlate />
      </div>

      <div className="hero-bottom">
        <span>SCROLL FOR THE GOOD STUFF</span>
        <a href="#offer" aria-label="Scroll to the first-visit offer">
          <ArrowDown />
        </a>
        <span>
          DHAM SERVED DAILY {fmtTime(site.dhamHours.open)}–{fmtTime(site.dhamHours.close)}
        </span>
      </div>
    </section>
  );
}
