import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { photos } from "@/data/photos";
import { waLink, waMessages } from "@/config/site";
import { trackAttrs } from "@/lib/analytics";
import { PageHero } from "@/components/PageHero";
import { SplitText } from "@/components/SplitText";
import { Story } from "@/components/sections/Story";
import { WhyDifferent } from "@/components/sections/WhyDifferent";
import { Asterisk, ArrowRight, WhatsApp } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Our Story – Himachali Chulha | Dham cooked the slow pahadi way",
  description:
    "How a village Dham is cooked by botis over a slow fire and served on pattal, and why we brought that table to the city. The story behind Himachali Chulha.",
  alternates: { canonical: "/about" },
};

const courses = [
  { n: "01", title: "The pattal is laid", text: "Guests sit in rows and a fresh leaf plate is set in front of each. Water first, then the food comes to you.", image: "sal-leaves" },
  { n: "02", title: "Rice & dal", text: "Steamed rice is served first, followed by a ladle of dal. The base for everything that follows.", image: "rice-sal-leaf" },
  { n: "03", title: "The madra", text: "Chana or rajma, slow-cooked in curd with ghee and whole spices until it's rich and silky.", image: "chana-madra" },
  { n: "04", title: "Badi & khatta", text: "Sepu Badi in spinach gravy, then the sweet-sour khatta that cuts through the richness.", image: "sepu-badi" },
  { n: "05", title: "Mittha to finish", text: "Saffron sweet rice with dry fruits, the sweet that ends every Himachali feast.", image: "mittha" },
];

const glossary = [
  { word: "Dham", meaning: "The traditional Himachali feast, cooked for weddings, festivals and village functions." },
  { word: "Boti", meaning: "The hereditary cooks who prepare Dham, often through the night, over wood fire." },
  { word: "Chulha", meaning: "A traditional wood-fired clay stove. It gives the food its slow, smoky depth." },
  { word: "Pattal", meaning: "A plate stitched from leaves. Eco-friendly, and part of the ritual." },
  { word: "Madra", meaning: "Legumes slow-cooked in curd and ghee with whole spices. The heart of a Dham." },
  { word: "Siddu", meaning: "Steamed, stuffed wheat bread from the hills, eaten with a generous pool of ghee." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="Our Story"
        eyebrow="Our story"
        lines={[{ text: "Cooked for the" }, { text: "whole village.", em: true }]}
        intro="A Dham isn't just a meal. It's how the hills celebrate: a whole village fed together, from one kitchen, over one slow fire."
        image="dham-pattal"
      />

      <Story />

      <section className="courses" aria-labelledby="courses-title">
        <div className="section-head">
          <div>
            <p className="eyebrow">
              <Asterisk /> How a Dham is served
            </p>
            <SplitText id="courses-title" className="section-title" lines={[{ text: "One leaf plate." }, { text: "Five slow courses.", em: true }]} />
          </div>
          <p data-reveal>Dham comes to you in courses, one ladle at a time. Here's what to expect when you sit down with us.</p>
        </div>
        <ol className="course-list">
          {courses.map((c, i) => (
            <li key={c.n} className="course" data-reveal={i % 2 ? "right" : "left"}>
              <div className="course-img">
                <Image src={photos[c.image]} alt="" fill sizes="(max-width: 900px) 40vw, 220px" placeholder="blur" quality={85} />
              </div>
              <span className="course-n">{c.n}</span>
              <div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="quote-band on-dark" aria-label="Our promise">
        <blockquote data-reveal="zoom">
          “If you're here, <em>you're family.</em>”
        </blockquote>
        <p data-reveal>Our one rule, borrowed from every Dham in Himachal.</p>
      </section>

      <WhyDifferent />

      <section className="glossary" aria-labelledby="glossary-title">
        <div className="section-head">
          <div>
            <p className="eyebrow">
              <Asterisk /> Pahadi 101
            </p>
            <SplitText id="glossary-title" className="section-title" lines={[{ text: "Words you'll" }, { text: "hear at our table.", em: true }]} />
          </div>
        </div>
        <dl className="glossary-grid">
          {glossary.map((g, i) => (
            <div key={g.word} data-reveal style={{ ["--d" as string]: `${(i % 3) * 100}ms` }}>
              <dt>{g.word}</dt>
              <dd>{g.meaning}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="cta-band" aria-label="Book a table">
        <h2 data-reveal>
          Taste the story. <em>Book a table.</em>
        </h2>
        <div className="hero-ctas" data-reveal>
          <a className="button button-red" href={waLink(waMessages.book)} target="_blank" rel="noopener" {...trackAttrs("whatsapp_click", "book_table", "about_cta")}>
            <WhatsApp /> Book on WhatsApp
          </a>
          <Link className="button button-ghost" href="/menu">
            See the menu <ArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
}
