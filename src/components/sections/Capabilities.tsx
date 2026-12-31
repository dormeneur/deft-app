import { Children, type CSSProperties, type ReactElement, type ReactNode } from "react";
import { CONTENT } from "@/data/content";
import { BookingButton } from "@/components/ui/BookingButton";
import { LitText } from "@/components/ui/LitText";
import { Container, Section } from "@/components/ui/layout-wrappers";
import { ServicePath } from "./ServicePath";
import { ART } from "./service-art";

const TITLE = "font-heading text-[clamp(1.75rem,3vw,2.6rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-balance";

// Everything we build, as stops along one line. The line sets off under the
// heading, draws each service as it passes, and ends around the booking button.
export function Capabilities() {
  const { statement, title, sub, items, ask } = CONTENT.en.capabilities;
  const row = (i: number) => ({ "--row": i + 1 }) as CSSProperties;

  return (
    <Section id="capabilities" className="overflow-x-clip">
      <Container>
        <LitText
          text={statement}
          className="font-heading text-[clamp(2.1rem,5.4vw,4.75rem)] font-semibold leading-[1.04] tracking-[-0.035em] mb-20 md:mb-32"
        />
        <ServicePath>
          <div className="path-stop" style={row(0)}>
            <div data-start>
              <h2 className="section-headline max-w-[14ch]">{title}</h2>
              <p className="mt-5 max-w-[26rem] text-[17px] leading-relaxed text-brand-muted">{sub}</p>
            </div>
          </div>
          {items.map((item, i) => (
            <div key={item.title} data-stop data-side={i % 2 ? "left" : "right"} className="path-stop" style={row(i + 1)}>
              <div data-target aria-hidden="true" className="art">
                <svg viewBox="0 0 400 300">{Children.toArray((ART[i].fill as ReactElement<{ children: ReactNode }>).props.children)}</svg>
              </div>
              <div className="copy">
                <h3 className={`${TITLE} mt-7`}>{item.title}</h3>
                <p className="mt-3 max-w-[27rem] text-[17px] leading-relaxed text-brand-muted">{item.body}</p>
              </div>
            </div>
          ))}
          <div data-stop data-side="left" className="path-stop path-end" style={row(items.length + 1)}>
            <h3 className={TITLE}>{ask.title}</h3>
            <p className="mt-3 max-w-[27rem] text-[17px] leading-relaxed text-brand-muted">{ask.body}</p>
            <div data-target className="mt-10 ml-3 inline-block"><BookingButton source="services" /></div>
          </div>
        </ServicePath>
      </Container>
    </Section>
  );
}
