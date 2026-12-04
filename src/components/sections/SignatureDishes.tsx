import Image from "next/image";
import Link from "next/link";
import { signatureDishes, findItem } from "@/data/menu";
import { photos } from "@/data/photos";
import { waLink, waMessages } from "@/config/site";
import { trackAttrs } from "@/lib/analytics";
import { SplitText } from "@/components/SplitText";
import { Asterisk, WhatsApp, ArrowRight } from "@/components/Icons";
import { TiltCard } from "@/components/client/TiltCard";

export function SignatureDishes() {
  return (
    <section className="signature" aria-labelledby="sig-title">
      <div className="section-head">
        <div>
          <p className="eyebrow">
            <Asterisk /> Signature dishes
          </p>
          <SplitText id="sig-title" className="section-title" lines={[{ text: "Start here if it's" }, { text: "your first time.", em: true }]} />
        </div>
        <div data-reveal className="head-side">
          <p>Not sure what to order? Start with these four. Together they show what pahadi food is all about.</p>
          <Link className="text-link" href="/menu">
            Browse the full menu <ArrowRight />
          </Link>
        </div>
      </div>

      <div className="sig-track">
        {signatureDishes.map((s, i) => {
          const item = findItem(s.id);
          if (!item) return null;
          const img = item.image ? photos[item.image] : null;
          return (
            <div key={s.id} className="sig-cell" data-reveal style={{ ["--d" as string]: `${i * 110}ms` }}>
              <TiltCard className="sig-card">
                <div className="sig-media">
                  {img && (
                    <Image
                      src={img}
                      alt={`${item.name}: ${item.description}`}
                      fill
                      sizes="(max-width: 900px) 78vw, (max-width: 1100px) 42vw, 21vw"
                      placeholder="blur" quality={85} />
                  )}
                  <span className="sig-badge">{s.badge}</span>
                  <span className="sig-price">₹{item.price}</span>
                </div>
                <div className="sig-body">
                  <h3>{item.name}</h3>
                  <p>{s.blurb}</p>
                  <a
                    className="button button-wa button-block"
                    href={waLink(waMessages.dish(item.name))}
                    target="_blank"
                    rel="noopener"
                    aria-label={`Order ${item.name} on WhatsApp`}
                    {...trackAttrs("whatsapp_click", `order_${item.id}`, "signature")}
                  >
                    Order on WhatsApp <WhatsApp />
                  </a>
                </div>
              </TiltCard>
            </div>
          );
        })}
      </div>
    </section>
  );
}
