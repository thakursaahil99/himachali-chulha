import type { Metadata } from "next";
import Image from "next/image";
import { menu } from "@/data/menu";
import { photos } from "@/data/photos";
import { site, waLink, waMessages, fmtTime, cityLabel } from "@/config/site";
import { trackAttrs } from "@/lib/analytics";
import { JsonLd } from "@/lib/schema";
import { PageHero } from "@/components/PageHero";
import { DishTags } from "@/components/DishTags";
import { OfferBanner } from "@/components/sections/OfferBanner";
import { Download, WhatsApp } from "@/components/Icons";

const city = cityLabel();
export const metadata: Metadata = {
  title: `Menu – Himachali Dham, Siddu, Madra & more | Himachali Chulha${city ? ` ${city}` : ""}`,
  description:
    "The full Himachali Chulha menu: Dham, Chana & Rajma Madra, Sepu Badi, Siddu, Babru, Patrode, Mittha, Kangra chai and more. All vegetarian.",
  alternates: { canonical: "/menu" },
};

function menuSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: `${site.name} menu`,
    url: `${site.url}/menu`,
    inLanguage: "en-IN",
    hasMenuSection: menu.map((c) => ({
      "@type": "MenuSection",
      name: c.label,
      description: c.blurb,
      hasMenuItem: c.items.map((i) => ({
        "@type": "MenuItem",
        name: i.name,
        description: i.description,
        suitableForDiet: "https://schema.org/VegetarianDiet",
        offers: { "@type": "Offer", price: i.price, priceCurrency: "INR" },
      })),
    })),
  };
}

export default function MenuPage() {
  return (
    <>
      <JsonLd data={menuSchema()} />
      <PageHero
        crumb="Menu"
        eyebrow="All vegetarian · made from scratch"
        lines={[{ text: "The whole" }, { text: "pahadi table.", em: true }]}
        intro={`From a full wedding-style Dham (served ${fmtTime(site.dhamHours.open)}–${fmtTime(
          site.dhamHours.close,
        )}) to Siddu fresh from the steamer and a cup of Kangra chai. Tap any dish to order it on WhatsApp.`}
        image="dham-thali"
      >
        <a className="button button-light" href={waLink(waMessages.book)} target="_blank" rel="noopener" {...trackAttrs("whatsapp_click", "book_table", "menu_hero")}>
          <WhatsApp /> Book a table
        </a>
        <a className="button button-ghost" href="/menu.pdf" download {...trackAttrs("menu_download", "menu_pdf", "menu_hero")}>
          Download PDF <Download />
        </a>
      </PageHero>

      <nav className="cat-nav" aria-label="Menu sections">
        {menu.map((c) => (
          <a key={c.id} href={`#${c.id}`}>
            {c.label} <span>{c.items.length}</span>
          </a>
        ))}
      </nav>

      <div className="menu-book">
        {menu.map((c, ci) => (
          <section key={c.id} id={c.id} className="menu-cat" aria-labelledby={`${c.id}-title`}>
            <header className="menu-cat-head" data-reveal>
              <span className="menu-cat-num">0{ci + 1}</span>
              <div>
                <h2 id={`${c.id}-title`}>{c.label}</h2>
                <p>{c.blurb}</p>
              </div>
            </header>
            <div className="dish-grid">
              {c.items.map((item, i) => (
                <article key={item.id} className="dish-card" data-reveal style={{ ["--d" as string]: `${(i % 3) * 90}ms` }}>
                  <div className="dish-media">
                    {item.image && photos[item.image] && (
                      <Image src={photos[item.image]} alt={`${item.name}: ${item.description}`} fill sizes="(max-width: 600px) 92vw, (max-width: 1100px) 45vw, 30vw" placeholder="blur" quality={85} />
                    )}
                    <span className="dish-price">₹{item.price}</span>
                  </div>
                  <div className="dish-body">
                    <h3>{item.name}</h3>
                    <DishTags item={item} />
                    <p>{item.description}</p>
                    {item.options && <p className="menu-options">Choose: {item.options.join(" · ")}</p>}
                    {item.note && <p className="menu-options">{item.note}</p>}
                    <a
                      className="dish-order"
                      href={waLink(waMessages.dish(item.name))}
                      target="_blank"
                      rel="noopener"
                      aria-label={`Order ${item.name} on WhatsApp`}
                      {...trackAttrs("whatsapp_click", `order_${item.id}`, "menu_page")}
                    >
                      <WhatsApp size={15} /> Order this
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>

      <OfferBanner />
    </>
  );
}
