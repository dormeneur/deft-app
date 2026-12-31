import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FounderSnippet } from "@/components/sections/FounderSnippet";
import { About } from "@/components/sections/About";
import { BookingBand } from "@/components/sections/FinalCTA";
import { FloatingContact } from "@/components/ui/FloatingContact";

export const metadata = {
  title: "About",
  description: "Who is behind Deft and how the studio works: a small Bangkok team, and you talk to the person writing the code.",
};

export default function AboutPage() {
  return (
    <main className="flex-1 flex flex-col">
      <Navbar />
      <FounderSnippet headingAs="h1" />
      <About />
      <BookingBand />
      <Footer />
      <FloatingContact />
    </main>
  );
}
