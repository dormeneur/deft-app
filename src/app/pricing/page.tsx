import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Pricing } from "@/components/sections/Pricing";
import { BookingBand } from "@/components/sections/FinalCTA";
import { FloatingContact } from "@/components/ui/FloatingContact";
import { FAQ } from "@/components/sections/FAQ";
import { PageHeader } from "@/components/ui/layout-wrappers";
import { PRICING } from "@/data/pricing";

export const metadata = {
  title: "Pricing",
  description: "Three plans from ฿2,000 upfront. See a free demo of your site before you choose.",
};

export default function PricingPage() {
  return (
    <main className="flex-1 flex flex-col">
      <Navbar />
      <PageHeader title={PRICING.en.title}>{PRICING.en.subtitle}</PageHeader>
      <Pricing heading={false} />
      <FAQ />
      <BookingBand />
      <Footer />
      <FloatingContact />
    </main>
  );
}
