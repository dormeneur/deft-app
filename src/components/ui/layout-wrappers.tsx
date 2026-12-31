import { cn } from "@/lib/utils";
import type { HTMLAttributes, ReactNode } from "react";

// `tone` picks the ground (see TONES in globals.css); everything inside reads
// its colours from it. `rule` draws a line on top, for two neighbouring
// sections that share a tone.
interface SectionProps extends HTMLAttributes<HTMLElement> {
  tone?: "ink" | "paper" | "green";
  rule?: boolean;
}

export function Section({ className, children, tone = "ink", rule, ...props }: SectionProps) {
  return (
    <section className={cn(`tone-${tone} py-16 md:py-28`, className)} {...props}>
      {rule ? (
        <Container className="-mt-16 md:-mt-28 mb-16 md:mb-28" aria-hidden="true">
          <div className="border-t border-brand-border" />
        </Container>
      ) : null}
      {children}
    </section>
  );
}

export function Container({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("mx-auto w-full max-w-[1280px] px-6 md:px-10", className)} {...props}>
      {children}
    </div>
  );
}

// The ink band every inner page opens with. It also gives the fixed navbar a
// dark ground to sit on, whatever tone the page body uses.
export function PageHeader({ title, children }: { title: ReactNode; children?: ReactNode }) {
  return (
    <header className="tone-ink pt-32 pb-14 md:pt-40 md:pb-20">
      <Container>
        <h1 className="display-headline">{title}</h1>
        {children ? (
          <p className="mt-6 max-w-[38rem] text-[17px] md:text-[19px] leading-relaxed text-brand-muted text-pretty">
            {children}
          </p>
        ) : null}
      </Container>
    </header>
  );
}
