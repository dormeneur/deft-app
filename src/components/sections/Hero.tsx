import type { CSSProperties } from "react";
import Link from "next/link";
import { BookingButton } from "@/components/ui/BookingButton";
import { Container } from "@/components/ui/layout-wrappers";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

// Claim on the left, pitch and actions on the right, kept short so the film
// (<Film />), which opens on a real client site, starts inside the first screen.
export function Hero() {
  return (
    <section id="hero" className="tone-ink pt-16">
      <Container className="pt-10 pb-10 md:pt-16 md:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-x-16 gap-y-7 lg:items-end">
          <h1 className="display-headline rise" style={step(0)}>
            See your new website before you pay for it.
          </h1>

          <div className="rise" style={step(1)}>
            <p className="max-w-[32rem] text-[17px] md:text-[18px] text-brand-muted leading-relaxed text-pretty">
              Deft is a small Bangkok studio. We build a working demo of your
              site first. If you like it, it goes live within a week. If you
              don&apos;t, you owe nothing.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <BookingButton source="hero" />
              <Link href="/pricing" className="btn-outline">See pricing</Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
