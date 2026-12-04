import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { photos } from "@/data/photos";
import { cityLabel } from "@/config/site";
import { PlateBuilder } from "@/components/client/PlateBuilder";
import "./order.css";

const city = cityLabel();
export const metadata: Metadata = {
  title: `Build your Himachali Plate${city ? ` in ${city}` : ""} | Himachali Chulha`,
  description:
    "Pick your occasion, fill a green leaf pattal with Madra, Siddu, Sepu Badi and Mittha, and send your plate to us on WhatsApp for a quote.",
  alternates: { canonical: "/order" },
};

export default function OrderPage() {
  return (
    <>
      <section className="order-hero on-dark" aria-labelledby="order-title">
        <div className="order-hero-bg" aria-hidden="true">
          <Image src={photos["sal-leaves"]} alt="" fill priority sizes="100vw" quality={85} placeholder="blur" />
        </div>
        <nav className="crumbs load-in" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page">Build your Plate</span>
        </nav>
        <h1 id="order-title" className="load-in" style={{ ["--d" as string]: "80ms" }}>
          Build your own <em>pahadi pattal.</em>
        </h1>
        <p className="load-in" style={{ ["--d" as string]: "200ms" }}>
          Choose the occasion, drop the dishes onto a green leaf plate, and send it to us on WhatsApp. Takes a minute.
        </p>
      </section>
      <div className="order-wrap">
        <PlateBuilder />
      </div>
    </>
  );
}
