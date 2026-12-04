import Image from "next/image";
import Link from "next/link";
import { site, cityLabel, isSet } from "@/config/site";
import { photos } from "@/data/photos";
import { SplitText } from "@/components/SplitText";
import { Asterisk, ArrowRight } from "@/components/Icons";
import { Parallax } from "@/components/client/Parallax";

export function Story({ teaser = false }: { teaser?: boolean }) {
  const city = cityLabel() || "the city";
  // TODO: replace `photos.chulha` with a real photo of your head cook / owner.
  const caption =
    isSet(site.cookName) && isSet(site.cookDistrict)
      ? `${site.cookName}, our head cook, learned Dham at his nani's village in ${site.cookDistrict}.`
      : "Our head cook learned Dham in a Himachali village kitchen.";

  return (
    <section className="story" id="story" aria-labelledby="story-title">
      <figure className="story-image">
        <Parallax className="story-image-inner" strength={16}>
          <Image src={photos.chulha} alt="A pot cooking slowly over a traditional wood-fired chulha" fill sizes="(max-width: 900px) 100vw, 50vw" placeholder="blur" quality={85} />
        </Parallax>
        <figcaption data-reveal>
          <small>The hands behind the Dham</small>
          {caption}
        </figcaption>
      </figure>

      <div className="story-copy">
        <p className="eyebrow">
          <Asterisk /> Our story
        </p>
        <SplitText id="story-title" className="section-title" lines={[{ text: "Come hungry." }, { text: "Leave happy.", em: true }]} />
        <p data-reveal>
          In Himachal, Dham is cooked by botis through the night and served to the whole village, seated in rows on the
          floor. Nobody leaves hungry, and nobody eats alone.
        </p>
        <p data-reveal style={{ ["--d" as string]: "120ms" }}>
          We started Himachali Chulha to bring that table to {city}, with the same recipes, the same slow fire, and the
          same rule: <strong>if you're here, you're family.</strong>
        </p>
        <p className="story-sign" data-reveal style={{ ["--d" as string]: "220ms" }}>
          Aao, baitho, khao.
        </p>
        <div className="story-links" data-reveal style={{ ["--d" as string]: "300ms" }}>
          <Link className="text-link" href="/visit">
            A seat is waiting <ArrowRight />
          </Link>
          {teaser && (
            <Link className="text-link" href="/about">
              Our full story <ArrowRight />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
