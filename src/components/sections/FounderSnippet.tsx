import Image from "next/image";
import Link from "next/link";
import { Container, Section } from "@/components/ui/layout-wrappers";
import { SocialLinks } from "@/components/ui/SocialLinks";

// Home uses the default (h2, links on to /about); /about passes headingAs="h1"
// and gets the socials instead of a link to itself.
export function FounderSnippet({ headingAs: Heading = "h2" }: { headingAs?: "h1" | "h2" }) {
  const isPage = Heading === "h1";

  return (
    <Section id="founder" tone={isPage ? "ink" : "paper"} rule={!isPage} className={isPage ? "pt-32 md:pt-40" : undefined}>
      <Container className="grid grid-cols-1 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] gap-x-20 gap-y-10 items-start">
        <Image
          src="/pfp.webp"
          alt="Aditya Bharti, founder of Deft"
          width={720}
          height={813}
          priority={isPage}
          className="w-full max-w-[260px] lg:max-w-[400px] h-auto rounded-lg reveal"
        />

        <div className="max-w-[40rem]">
          <Heading className={isPage ? "display-headline" : "section-headline"}>
            {isPage ? "Aditya Bharti" : "You talk to the person writing the code."}
          </Heading>
          <p className="mt-4 text-[17px] font-semibold text-brand-accent">
            {isPage ? "Founder and developer, Bangkok" : "Aditya Bharti, founder and developer"}
          </p>

          <div className="mt-7 space-y-4 text-[17px] md:text-[18px] text-brand-muted leading-relaxed">
            <p>
              Thai national, raised in India, studying Computer Science at VIT
              Chennai. That is why Deft builds for Bangkok businesses in both
              English and Thai without either feeling like a translation.
            </p>
            <p>
              Sole engineer on a full ERP and CRM for a Bangkok jewellery
              company, and before that a QA and AI engineer at a Bangkok
              software studio. Also built VHELP, a campus app used by 1,260+
              students daily. Deft started with Emporium Tailors on Sukhumvit
              Road.
            </p>
          </div>

          <div className="mt-6">
            {isPage
              ? <SocialLinks />
              : <Link href="/about" className="link inline-flex min-h-11 items-center text-[16px] font-semibold">More about Deft</Link>}
          </div>
        </div>
      </Container>
    </Section>
  );
}
