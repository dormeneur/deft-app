import { CONTENT } from "@/data/content";
import { Container, Section } from "@/components/ui/layout-wrappers";

// Everything we build, as one list to scan. The heading stays beside it on
// wide screens so the list never loses its title.
export function Capabilities() {
  const { title, sub, items } = CONTENT.en.capabilities;

  return (
    <Section id="capabilities">
      <Container className="grid grid-cols-1 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] gap-x-20 gap-y-12">
        <div className="lg:sticky lg:top-28 self-start">
          <h2 className="section-headline max-w-[14ch]">{title}</h2>
          <p className="mt-5 text-[17px] text-brand-muted max-w-[26rem] leading-relaxed">{sub}</p>
        </div>

        <dl className="border-b border-brand-border">
          {items.map((item) => (
            <div key={item.title} className="grid grid-cols-1 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-10 gap-y-1.5 border-t border-brand-border py-5 md:py-6">
              <dt className="font-heading text-[20px] md:text-[22px] font-semibold leading-tight tracking-tight">{item.title}</dt>
              <dd className="text-[16px] text-brand-muted leading-relaxed">{item.body}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  );
}
