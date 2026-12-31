"use client";

import { useSketch } from "@/components/sketch/store";
import { Container, Section } from "@/components/ui/layout-wrappers";
import { BookingButton } from "@/components/ui/BookingButton";
import { BookingCalendar } from "@/components/sections/BookingCalendar";
import { EMAIL, LINE_URL, PHONE, PHONE_HREF } from "@/lib/site";

// Home and /contact: the live calendar. Owns #book-calendar, which is where
// every "book a call" button leads.
export function FinalCTA() {
  const name = useSketch().name.trim();
  return (
    <Section id="book">
      <Container>
        <div className="mb-10 md:mb-12">
          <h2 className="display-headline [overflow-wrap:anywhere]">{name ? `Let's build ${name}.` : "Pick a time that suits you."}</h2>
          <p className="mt-5 text-[17px] md:text-[18px] text-brand-muted leading-relaxed max-w-[36rem]">
            A free 30-minute call. Pick a slot, tell us what you need, and we
            start on your demo.
          </p>
        </div>

        <BookingCalendar />

        <p className="mt-8 text-[17px] text-brand-muted leading-relaxed">
          Prefer not to book a slot?{" "}
          <a href={`mailto:${EMAIL}`} className="link text-brand-text">Email us</a>,{" "}
          <a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="link text-brand-text">message on LINE</a>{" "}
          or call <a href={PHONE_HREF} className="link text-brand-text whitespace-nowrap">{PHONE}</a>.
        </p>
      </Container>
    </Section>
  );
}

// Every other page: one line and one button, no third-party embed to wait for.
export function BookingBand() {
  const name = useSketch().name.trim();
  return (
    <Section id="book" tone="green" className="py-14 md:py-20">
      <Container className="flex flex-col md:flex-row md:items-center md:justify-between gap-7">
        <h2 className="section-headline max-w-[18ch] [overflow-wrap:anywhere]">{name ? `See ${name} before you pay for it.` : "See yours before you pay for it."}</h2>
        <BookingButton source="final_cta" className="self-start md:self-auto shrink-0">Book a free intro call</BookingButton>
      </Container>
    </Section>
  );
}
