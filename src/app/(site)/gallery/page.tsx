import type { Metadata } from "next";
import { gallery } from "@/data/gallery";
import { menu } from "@/data/menu";
import { placeholderPhotos } from "@/data/photos";
import { instagramLink, waLink, waMessages } from "@/config/site";
import { trackAttrs } from "@/lib/analytics";
import { PageHero } from "@/components/PageHero";
import { Lightbox, type Shot } from "@/components/client/Lightbox";
import { Instagram, WhatsApp } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Gallery – Himachali Dham, Siddu & our kitchen | Himachali Chulha",
  description: "Photos of our Dham on pattal, Siddu, Madra, Sepu Badi, Mittha and the slow chulha kitchen behind them.",
  alternates: { canonical: "/gallery" },
};

const shots: Shot[] = [
  ...gallery.map((g) => ({ ...g, group: "Kitchen & table" })),
  ...menu.flatMap((c) =>
    c.items
      .filter((i) => i.image && i.image !== "dham" && !placeholderPhotos.has(i.image))
      .map((i) => ({ image: i.image!, alt: `${i.name}: ${i.description}`, caption: i.name, group: c.label })),
  ),
  { image: "dham", alt: "Himachali Dham thali on a leaf plate", caption: "Himachali Dham", group: "Himachali" },
  { image: "chulha", alt: "A pot cooking over a wood-fired chulha", caption: "Low and slow on the chulha", group: "Kitchen & table" },
];

export default function GalleryPage() {
  const ig = instagramLink();
  return (
    <>
      <PageHero
        crumb="Gallery"
        eyebrow="From our kitchen"
        lines={[{ text: "A feast" }, { text: "for the eyes, first.", em: true }]}
        intro="Leaf plates, brass pots, steam off the Siddu. Have a look around, then come taste it."
        image="restaurant"
      >
        <a className="button button-light" href={waLink(waMessages.book)} target="_blank" rel="noopener" {...trackAttrs("whatsapp_click", "book_table", "gallery_hero")}>
          <WhatsApp /> Book a table
        </a>
        {ig && (
          <a className="button button-ghost" href={ig} target="_blank" rel="noopener" {...trackAttrs("instagram_click", "instagram", "gallery_hero")}>
            <Instagram /> Follow on Instagram
          </a>
        )}
      </PageHero>
      <section className="gallery-page" aria-label="Photo gallery">
        <Lightbox shots={shots} />
      </section>
    </>
  );
}
