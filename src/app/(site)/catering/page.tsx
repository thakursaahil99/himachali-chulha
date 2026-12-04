import type { Metadata } from "next";
import Image from "next/image";
import { photos } from "@/data/photos";
import { waLink, waMessages, telLink, site, cityLabel } from "@/config/site";
import { trackAttrs } from "@/lib/analytics";
import { PageHero } from "@/components/PageHero";
import { SplitText } from "@/components/SplitText";
import { WhatsAppForm } from "@/components/client/WhatsAppForm";
import { Asterisk, Phone, WhatsApp } from "@/components/Icons";

const city = cityLabel();
export const metadata: Metadata = {
  title: `Himachali Dham Catering for Weddings, Functions & Corporate Lunches${city ? ` in ${city}` : ""} | Himachali Chulha`,
  description:
    "Full traditional Himachali Dham for family functions, weddings, pujas and corporate lunches. Tell us your date and guest count on WhatsApp for a quote.",
  alternates: { canonical: "/catering" },
};

const occasions = [
  { icon: "🏡", title: "Family functions", text: "Mundan, griha pravesh, birthdays: feed everyone the way the hills do." },
  { icon: "💍", title: "Weddings & engagements", text: "The original wedding feast. Dham is what a pahadi shaadi is remembered for." },
  { icon: "🪔", title: "Puja & religious functions", text: "Satvik, fully vegetarian Dham, served with the respect the occasion deserves." },
  { icon: "💼", title: "Corporate lunches", text: "Team lunches and office celebrations that people actually talk about." },
];

// TODO: confirm what's included in each package and add prices (or keep "on request").
const packages = [
  {
    name: "Classic Dham",
    tag: "Most booked",
    items: ["Rice & dal", "Chana Madra", "Kaddu ka Khatta", "Mittha", "Served on pattal"],
  },
  {
    name: "Grand Dham",
    tag: "For big celebrations",
    items: ["Everything in Classic", "Rajma Madra", "Sepu Badi", "Kale Chane ka Khatta", "Babru or Siddu on the side"],
  },
  {
    name: "Office Thali",
    tag: "For teams",
    items: ["Compact Dham thali", "Packed or served", "Kangra chai add-on", "Weekday lunch slots"],
  },
];

const steps = [
  { n: "1", title: "Tell us", text: "Date, guest count and occasion. Takes 30 seconds with the form below." },
  { n: "2", title: "Plan the menu", text: "We suggest a spread for your crowd and budget, and you tweak it." },
  { n: "3", title: "We cook, you host", text: "Slow-cooked the Dham way and served the way you want it." },
];

export default function CateringPage() {
  return (
    <>
      <PageHero
        crumb="Groups & Events"
        eyebrow="Groups, functions & catering"
        lines={[{ text: "A full Dham," }, { text: "for all your people.", em: true }]}
        intro="Planning a family function, a group of 20+, or a corporate lunch? We cater full Dham. Ask us."
        image="dham-pattal"
      >
        <a className="button button-light" href="#enquire">
          Get a quote <WhatsApp />
        </a>
        <a className="button button-ghost" href={telLink()} {...trackAttrs("call_click", "call", "catering_hero")}>
          <Phone /> Call {site.phoneDisplay}
        </a>
      </PageHero>

      <section className="occasions" aria-labelledby="occ-title">
        <div className="section-head">
          <div>
            <p className="eyebrow">
              <Asterisk /> Made for occasions
            </p>
            <SplitText id="occ-title" className="section-title" lines={[{ text: "Every celebration" }, { text: "deserves a Dham.", em: true }]} />
          </div>
        </div>
        <div className="occasion-grid">
          {occasions.map((o, i) => (
            <article key={o.title} className="why-card" data-reveal style={{ ["--d" as string]: `${i * 100}ms` }}>
              <div className="why-icon" aria-hidden="true">
                {o.icon}
              </div>
              <h3>{o.title}</h3>
              <p>{o.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="packages" aria-labelledby="pkg-title">
        <div className="section-head">
          <div>
            <p className="eyebrow">
              <Asterisk /> Spreads
            </p>
            <SplitText id="pkg-title" className="section-title" lines={[{ text: "Pick a spread." }, { text: "We'll tailor it.", em: true }]} />
          </div>
          <p data-reveal>Prices depend on guest count, venue and menu. Send us the details and we'll share a quote.</p>
        </div>
        <div className="package-grid">
          {packages.map((p, i) => (
            <article key={p.name} className={`package${i === 1 ? " is-featured" : ""}`} data-reveal style={{ ["--d" as string]: `${i * 120}ms` }}>
              <span className="package-tag">{p.tag}</span>
              <h3>{p.name}</h3>
              <ul>
                {p.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
              <a
                className={`button ${i === 1 ? "button-accent" : "button-dark"} button-block`}
                href={waLink(`Hi! I'd like a quote for the ${p.name} spread. Date: __, guests: __.`)}
                target="_blank"
                rel="noopener"
                {...trackAttrs("whatsapp_click", `package_${p.name}`, "catering")}
              >
                Ask for a quote <WhatsApp />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="enquire" id="enquire" aria-labelledby="enq-title">
        <div className="enquire-copy">
          <div className="enquire-img" data-reveal="left">
            <Image src={photos["rice-sal-leaf"]} alt="Rice served on a sal-leaf plate at a Dham" fill sizes="(max-width: 900px) 90vw, 40vw" placeholder="blur" quality={85} />
          </div>
          <ol className="steps">
            {steps.map((s) => (
              <li key={s.n} data-reveal>
                <span>{s.n}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="form-card" data-reveal="right">
          <p className="eyebrow">
            <Asterisk /> Get a quote
          </p>
          <h2 id="enq-title">Tell us about your event</h2>
          <WhatsAppForm kind="catering" />
          <p className="form-fine">
            Prefer to talk? <a href={waLink(waMessages.events)} target="_blank" rel="noopener" {...trackAttrs("whatsapp_click", "events_enquiry", "catering_form")}>Message us directly</a>.
          </p>
        </div>
      </section>
    </>
  );
}
