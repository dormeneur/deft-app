import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Contact } from "@/components/sections/Contact";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { FloatingContact } from "@/components/ui/FloatingContact";
import { PageHeader } from "@/components/ui/layout-wrappers";

export const metadata = {
  title: "Contact",
  description: "Send Deft a message, book an intro call, or reach us on LINE or WhatsApp.",
};

export default function ContactPage() {
  return (
    <main className="flex-1 flex flex-col">
      <Navbar />
      <PageHeader title="Tell us what you need.">
        Send a message and we&apos;ll reply within a day, or{" "}
        <a href="#book-calendar" className="link text-brand-text">pick a time for a call</a>.
      </PageHeader>
      <Contact />
      <FinalCTA />
      <Footer />
      <FloatingContact />
    </main>
  );
}
