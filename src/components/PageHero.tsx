import Image from "next/image";
import Link from "next/link";
import { photos } from "@/data/photos";
import { SplitText } from "@/components/SplitText";
import { Asterisk } from "@/components/Icons";
import { Parallax } from "@/components/client/Parallax";

/** Big dark banner used at the top of every inner page. */
export function PageHero({
  eyebrow,
  lines,
  intro,
  image,
  crumb,
  children,
}: {
  eyebrow: string;
  lines: { text: string; em?: boolean }[];
  intro: string;
  image: string;
  crumb: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="page-hero on-dark" aria-labelledby="page-title">
      <Parallax className="page-hero-bg" strength={20}>
        <Image src={photos[image]} alt="" fill priority sizes="100vw" quality={85} placeholder="blur" />
      </Parallax>
      <nav className="crumbs load-in" aria-label="Breadcrumb">
        <Link href="/">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page">{crumb}</span>
      </nav>
      <p className="eyebrow light-eyebrow load-in" style={{ ["--d" as string]: "80ms" }}>
        <Asterisk /> {eyebrow}
      </p>
      <SplitText as="h1" id="page-title" mode="load" className="page-title" lines={lines} />
      <p className="page-intro load-in" style={{ ["--d" as string]: "600ms" }}>
        {intro}
      </p>
      {children && (
        <div className="hero-ctas load-in" style={{ ["--d" as string]: "750ms" }}>
          {children}
        </div>
      )}
    </section>
  );
}
