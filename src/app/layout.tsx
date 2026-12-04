import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { DM_Sans, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { site, cityLabel } from "@/config/site";
import { MotionProvider } from "@/components/client/MotionProvider";
import { AnalyticsListener } from "@/components/client/AnalyticsListener";
import { RevealObserver } from "@/components/client/RevealObserver";
import "./globals.css";

const body = DM_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-body", display: "swap" });
const display = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "700", "900"],
  variable: "--font-display",
  display: "swap",
});

const city = cityLabel();
const title = `Himachali Chulha – Authentic Himachali Dham & Pahadi Food${city ? ` in ${city}` : ""}`;
const description = `Real Himachali Dham, Siddu, Sepu Badi and Madra, slow-cooked on chulha and served on pattal${
  city ? ` in ${city}` : ""
}. Fully veg. Book a table on WhatsApp. First visit? Your Mittha is on us.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  alternates: { canonical: "/" },
  applicationName: site.name,
  keywords: ["Himachali food", "Himachali Dham", "pahadi food", "Siddu", "Sepu Badi", "Madra", "vegetarian restaurant", city].filter(Boolean),
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title,
    description,
    locale: "en_IN",
    images: [{ url: "/og-dham.jpg", width: 1200, height: 630, alt: "Himachali Dham thali served on a leaf plate" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-dham.jpg"],
  },
  formatDetection: { telephone: true, address: true },
};

export const viewport: Viewport = {
  themeColor: "#1f5a3d",
  width: "device-width",
  initialScale: 1,
};

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${body.variable} ${display.variable}`}>
      <head>
        <noscript>
          <style>{`[data-reveal],.split .w>span{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <MotionProvider>{children}</MotionProvider>
        <RevealObserver />
        <AnalyticsListener />
        <Analytics />
        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
            </Script>
          </>
        )}
        {GTM_ID && (
          <Script id="gtm" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
          </Script>
        )}
      </body>
    </html>
  );
}
