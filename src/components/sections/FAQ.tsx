import { Container, Section } from "@/components/ui/layout-wrappers";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const FAQS = [
    { q: "Do I pay anything to see my demo?", a: "No. We build a working homepage demo for your business free of charge. You only pay if you like it and want to launch." },
    { q: "How long does the full website take?", a: "Once you approve the demo, the full site goes live within 7 days. We can move that fast because we ask the right questions up front." },
    { q: "What kind of businesses do you work with?", a: "Restaurants, salons, tailors, repair shops, clinics, and any Bangkok business that wants more customers online. For growing companies we also build ERP systems, dashboards, inventory and booking platforms, and other internal tools." },
    { q: "What if I want something changed?", a: "Tell us and we change it. If you don't like something, we redo it the way you ask, as many times as you need. Every plan has unlimited changes, covered by the monthly fee. We work on one request at a time, and we'll quote separately for new pages or features." },
    { q: "What does the monthly fee cover?", a: "Unlimited changes, maintenance, and keeping your site up and running. You don't get a separate bill each time you want something updated." },
    { q: "Can you manage my domain too?", a: "Yes. Tell us which domains you have and we'll look after them for you, including setup, renewals and SEO. If you don't have one yet, we'll help you choose it." },
    { q: "How do ads work, and who pays for them?", a: "We set up and run the ads; you pay for the ad spend separately, at cost. Facebook and Instagram ads are part of Run It All. On their own, they are ฿4,500 a month for up to ฿20,000 of ad spend, then 15% of anything above that. Google ads cost the same. The ad account is in your own name, so you keep it." },
    { q: "Can I start small and move up later?", a: "Yes. Upgrade whenever you like, and what you've already paid is credited toward the higher plan." },
    { q: "Do you build bilingual English and Thai websites?", a: "Yes, bilingual is our default. Emporium Tailors is a live example." },
    { q: "What if I already have a website?", a: "We can redesign it or start fresh, whichever suits you. Either way you see the result before you pay a baht." },
];

export function FAQ() {
    return (
        <Section id="faq" tone="paper" rule>
            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] gap-x-20 gap-y-10">
                    <h2 className="section-headline">Questions, answered.</h2>

                    <Accordion defaultValue={[0]} className="border-t border-brand-border">
                        {FAQS.map((item, idx) => (
                            <AccordionItem key={item.q} value={idx}>
                                <AccordionTrigger>{item.q}</AccordionTrigger>
                                <AccordionContent>
                                    <p className="text-[17px] text-brand-muted leading-relaxed max-w-[40rem]">
                                        {item.a}
                                    </p>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </Container>
        </Section>
    );
}
