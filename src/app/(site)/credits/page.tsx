import type { Metadata } from "next";
import { photoCredits } from "@/data/photos";
import { Asterisk } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Photo credits – Himachali Chulha",
  robots: { index: false },
  alternates: { canonical: "/credits" },
};

const licenseUrl = (l: string) => {
  const m = l.match(/CC (BY(?:-SA)?) (\d\.\d)/);
  if (m) return `https://creativecommons.org/licenses/${m[1].toLowerCase()}/${m[2]}/`;
  if (l === "CC0") return "https://creativecommons.org/publicdomain/zero/1.0/";
  return null;
};

export default function Credits() {
  const entries = Object.entries(photoCredits);
  return (
    <main id="main" className="credits">
      <h1>Photo credits</h1>
      <p className="eyebrow">
        <Asterisk /> With thanks to the photographers of Wikimedia Commons
      </p>
      {entries.length === 0 ? (
        <p style={{ marginTop: 24 }}>All photos on this site are our own.</p>
      ) : (
        <ul style={{ marginTop: 24 }}>
          {entries.map(([key, c]) => {
            const lu = licenseUrl(c.license);
            return (
              <li key={key}>
                <a href={c.source} target="_blank" rel="noopener">
                  {c.title}
                </a>{" "}
                by {c.author || "unknown"}, {lu ? <a href={lu} target="_blank" rel="noopener">{c.license}</a> : c.license}. Resized
                and converted to WebP{key === "mittha" ? ", cropped" : ""}.
              </li>
            );
          })}
        </ul>
      )}
      <p style={{ marginTop: 30 }}>
        <a href="/">← Back to Himachali Chulha</a>
      </p>
    </main>
  );
}
