import { Container, Section } from "@/components/ui/layout-wrappers";

// The studio, not the founder. FounderSnippet covers the person.
export function About() {
  return (
    <Section id="about" tone="paper">
      <Container className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
        <h2 className="section-headline max-w-[16ch]">A small studio that ships.</h2>

        <div className="space-y-5 text-[17px] md:text-[18px] text-brand-muted leading-relaxed max-w-[38rem]">
          <p>
            Deft builds websites, business software, AI features and
            automations for businesses in Bangkok. No account managers and no
            discovery retainer.
          </p>
          <p>
            We build a working demo of your site before you pay anything. If it
            isn&apos;t right, you walk away owing nothing. If it is, the full
            site goes live within a week and we keep it updated month to month.
          </p>
        </div>
      </Container>
    </Section>
  );
}
