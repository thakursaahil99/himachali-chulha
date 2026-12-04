import Image from "next/image";
import Link from "next/link";
import { site, reviewsLink, isSet } from "@/config/site";
import { trackAttrs } from "@/lib/analytics";
import { reviews } from "@/data/reviews";
import { gallery } from "@/data/gallery";
import { photos } from "@/data/photos";
import { SplitText } from "@/components/SplitText";
import { Asterisk, ArrowUpRight, ArrowRight } from "@/components/Icons";

const Stars = ({ n }: { n: number }) => (
  <span className="stars" role="img" aria-label={`${n} out of 5 stars`}>
    {"★".repeat(n)}
    {"☆".repeat(5 - n)}
  </span>
);

export function Reviews() {
  const writeLink = isSet(site.writeReviewLink) ? site.writeReviewLink : reviewsLink();
  return (
    <section className="reviews" id="reviews" aria-labelledby="reviews-title">
      <div className="section-head">
        <div>
          <p className="eyebrow">
            <Asterisk /> Reviews
          </p>
          <SplitText id="reviews-title" className="section-title" lines={[{ text: "What our" }, { text: "guests say.", em: true }]} />
          {site.rating && (
            <p className="rating-pill" data-reveal>
              <strong>{site.rating.value.toFixed(1)}</strong>
              <span>
                <Stars n={Math.round(site.rating.value)} />
                <br />
                {site.rating.count.toLocaleString("en-IN")} Google reviews
              </span>
            </p>
          )}
        </div>
        <a
          className="text-link"
          href={reviewsLink()}
          target="_blank"
          rel="noopener"
          data-reveal
          {...trackAttrs("review_click", "read_all_reviews", "reviews")}
        >
          Read all reviews on Google <ArrowUpRight />
        </a>
      </div>

      <div className="review-grid">
        {reviews.map((r, i) => (
          <figure
            key={i}
            className={`review-card${r.placeholder ? " is-placeholder" : ""}`}
            data-reveal
            style={{ ["--d" as string]: `${i * 120}ms` }}
          >
            <Stars n={r.stars} />
            {r.placeholder ? (
              <blockquote>Your review could be here. Visit us, then tell Google what you loved.</blockquote>
            ) : (
              <blockquote>{r.text}</blockquote>
            )}
            <footer>
              <figcaption>{r.placeholder ? "Future guest" : r.name}</figcaption>
              <span>via {r.source}</span>
            </footer>
          </figure>
        ))}
      </div>

      <div className="reviews-foot" data-reveal>
        <p>
          Loved it?{" "}
          <a href={writeLink} target="_blank" rel="noopener" {...trackAttrs("review_click", "write_review", "reviews")}>
            Leave us a review
          </a>
          . Your next chai is on us.
        </p>
      </div>

      <div className="gallery" aria-label="Photos from our kitchen and table">
        {gallery.map((g, i) => (
          <figure key={g.image} data-reveal="zoom" style={{ ["--d" as string]: `${(i % 4) * 90}ms` }}>
            <Image src={photos[g.image]} alt={g.alt} fill sizes="(max-width: 900px) 50vw, 25vw" loading="lazy" placeholder="blur" quality={85} />
            <figcaption>{g.caption}</figcaption>
          </figure>
        ))}
      </div>
      <p className="center-link" data-reveal>
        <Link className="text-link" href="/gallery">
          See the full gallery <ArrowRight />
        </Link>
      </p>
    </section>
  );
}
