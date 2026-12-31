import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Film } from "@/components/sections/Film";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Capabilities } from "@/components/sections/Capabilities";
import { FounderSnippet } from "@/components/sections/FounderSnippet";
import { Pricing } from "@/components/sections/Pricing";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { WorkShowcase } from "@/components/sections/WorkShowcase";
import { FloatingContact } from "@/components/ui/FloatingContact";

export default function Home() {
  return (
    <main className="flex-1 flex flex-col">
      <Navbar />
      <Hero />
      <WorkShowcase />
      <HowItWorks />
      <Film />
      <Capabilities />
      <Pricing />
      <FounderSnippet />
      <FAQ />
      <FinalCTA />
      <Footer />
      <FloatingContact />
    </main>
  );
}
