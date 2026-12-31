import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container, PageHeader, Section } from "@/components/ui/layout-wrappers";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="flex-1 flex flex-col">
      <Navbar />
      <PageHeader title="That page isn't here.">
        The link may be old or mistyped. These will get you back on track.
      </PageHeader>
      <Section tone="paper" className="flex-1 py-14 md:py-20">
        <Container className="flex flex-col sm:flex-row gap-3">
          <Link href="/" className="btn-primary">Go to the home page</Link>
          <Link href="/work" className="btn-outline">See our work</Link>
        </Container>
      </Section>
      <Footer />
    </main>
  );
}
