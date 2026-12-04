import { Hero } from "@/components/sections/Hero";
import { Ticker } from "@/components/sections/Ticker";
import { OfferBanner } from "@/components/sections/OfferBanner";
import { WhyDifferent } from "@/components/sections/WhyDifferent";
import { SignatureDishes } from "@/components/sections/SignatureDishes";
import { Menu } from "@/components/sections/Menu";
import { Reviews } from "@/components/sections/Reviews";
import { Story } from "@/components/sections/Story";
import { Visit } from "@/components/sections/Visit";
import { Faq } from "@/components/sections/Faq";
import { JsonLd, faqSchema } from "@/lib/schema";

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema()} />
      <Hero />
      <Ticker />
      <OfferBanner />
      <WhyDifferent />
      <SignatureDishes />
      <Menu />
      <Reviews />
      <Story teaser />
      <Visit />
      <Faq />
    </>
  );
}
