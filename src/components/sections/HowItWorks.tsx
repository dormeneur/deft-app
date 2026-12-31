import { CONTENT } from "@/data/content";
import { Container, Section } from "@/components/ui/layout-wrappers";

// The offer, laid out as a bill: what happens on the left, what it has cost
// you by then on the right. The only green section on the page.
export function HowItWorks() {
  const { title, sub, payLabel, steps } = CONTENT.en.how;

  return (
    <Section id="how" tone="green">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-8 md:pb-10">
          <h2 className="display-headline max-w-[14ch]">{title}</h2>
          <p className="text-[17px] text-brand-muted max-w-[24rem] leading-relaxed">{sub}</p>
        </div>

        <ol>
          {steps.map((step) => (
            <li
              key={step.title}
              className="reveal grid grid-cols-[minmax(0,1fr)_auto] md:grid-cols-[minmax(0,3fr)_minmax(0,4fr)_minmax(0,5fr)] gap-x-6 md:gap-x-10 gap-y-4 border-t-2 border-brand-text py-6 md:py-9"
            >
              <h3 className="font-heading text-[24px] md:text-[28px] font-semibold leading-[1.1]">{step.title}</h3>
              {/* On phones the price sits beside the title and the text runs below both */}
              <p className="row-start-2 col-span-2 md:row-start-1 md:col-start-2 md:col-span-1 text-[17px] leading-relaxed text-brand-muted max-w-[30rem]">
                {step.body}
              </p>
              <p className="row-start-1 col-start-2 md:col-start-3 text-right">
                <span className="block text-[15px] font-medium text-brand-muted">{payLabel}</span>
                <span className="block mt-1 font-heading text-[clamp(3.25rem,9.5vw,8.5rem)] font-semibold leading-[0.9] tracking-[-0.05em] tabular-nums">
                  {step.pay}
                </span>
                {step.payNote ? <span className="block mt-2 text-[15px] text-brand-muted">{step.payNote}</span> : null}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
