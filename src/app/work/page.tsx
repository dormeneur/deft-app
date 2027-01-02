import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Portfolio } from "@/components/sections/Portfolio";
import { Restaurants } from "@/components/sections/Restaurants";
import { BookingBand } from "@/components/sections/FinalCTA";
import { FloatingContact } from "@/components/ui/FloatingContact";
import { PageHeader } from "@/components/ui/layout-wrappers";
import { CONTENT } from "@/data/content";

export const metadata = {
  title: "Work",
  description: "Client websites, business software and products built by Deft in Bangkok.",
};

export default function WorkPage() {
  return (
    <main className="flex-1 flex flex-col">
      <Navbar />
      <PageHeader title={CONTENT.en.portfolio.title}>{CONTENT.en.portfolio.sub}</PageHeader>
      <div id="restaurants" className="tone-ink"><Restaurants className="pb-16 md:pb-24" /></div>
      <Portfolio />
      <BookingBand />
      <Footer />
      <FloatingContact />
    </main>
  );
}
