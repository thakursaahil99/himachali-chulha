import { Header } from "@/components/client/Header";
import { MobileBar } from "@/components/client/MobileBar";
import { Footer } from "@/components/sections/Footer";
import { JsonLd, restaurantSchema } from "@/lib/schema";

/** Shared chrome for every page: header, footer, mobile action bar, Restaurant schema. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={restaurantSchema()} />
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <MobileBar />
    </>
  );
}
