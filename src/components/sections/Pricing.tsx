"use client";

import { useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Container, Section } from "@/components/ui/layout-wrappers";
import { BookingButton } from "@/components/ui/BookingButton";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { COMPARE, PRICING, SERVICES } from "@/data/pricing";

function PaymentSuccessToast() {
  const searchParams = useSearchParams();
  useEffect(() => {
    if (searchParams.get("status") === "success") {
      toast.success("Payment received. We'll be in touch within 24 hours.");
      window.history.replaceState({}, "", "/pricing");
    }
  }, [searchParams]);
  return null;
}

// On a phone each row becomes its name above three cells, so nothing scrolls
// sideways. The roles keep it a table for screen readers once display changes.
function ComparePlans() {
  const row = "grid grid-cols-3 gap-x-3 border-t border-brand-border py-3 md:table-row md:py-0";
  return (
    <div id="compare" className="scroll-mt-24 mt-16 md:mt-24">
      <h2 className="section-headline">Compare the plans.</h2>
      <p className="mt-5 text-[17px] text-brand-muted max-w-[38rem] leading-relaxed">
        Where a plan leaves something out, you can see what it costs to add.
      </p>
      <table role="table" aria-label="Plan comparison" className="mt-10 block w-full text-left text-[16px] md:table md:table-fixed">
        <thead role="rowgroup" className="block md:table-header-group">
          <tr role="row" className="grid grid-cols-3 gap-x-3 pb-3 md:table-row">
            <th role="columnheader" scope="col" className="sr-only md:not-sr-only md:w-[31%]"><span className="sr-only">Feature</span></th>
            {PRICING.plans.map((plan) => (
              <th key={plan.id} role="columnheader" scope="col" className="font-heading text-[18px] md:text-[20px] font-semibold tracking-tight md:pb-4 md:pr-6">{plan.en.name}</th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="block md:table-row-group">
          {COMPARE.map((r) => (
            <tr key={r.name} role="row" className={row}>
              <th role="rowheader" scope="row" className="col-span-3 pb-1 font-semibold md:border-t md:border-brand-border md:py-3 md:pr-6">{r.name}</th>
              {r.cells.map((c, i) => (
                <td key={PRICING.plans[i].id} role="cell" className={cn("align-top tabular-nums md:border-t md:border-brand-border md:py-3 md:pr-6", /^(Add|Not)/.test(c) && "text-brand-muted")}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// `heading` is off on /pricing, where the page header already carries it.
export function Pricing({ heading = true }: { heading?: boolean }) {
  const labels = PRICING.en;

  return (
    <Section id="pricing" tone="paper" className={heading ? undefined : "py-14 md:py-20"}>
      <Suspense fallback={null}><PaymentSuccessToast /></Suspense>
      <Container>
        {heading ? (
          <div className="mb-10 md:mb-14">
            <h2 className="section-headline">{labels.title}</h2>
            <p className="mt-5 text-[17px] text-brand-muted max-w-[34rem] leading-relaxed">{labels.subtitle}</p>
          </div>
        ) : <h2 className="sr-only">Plans</h2>}

        {/* Subgrid keeps price, button and features level across the plans
            however long each description runs. */}
        <div className="reveal grid grid-cols-1 md:grid-cols-3 md:grid-rows-[auto_auto_auto_1fr] overflow-hidden rounded-lg border border-brand-border bg-brand-surface">
          {PRICING.plans.map((plan) => {
            const p = plan.en;
            return (
              <article
                key={plan.id}
                className={cn(
                  "p-6 lg:p-9 grid md:row-span-4 md:grid-rows-subgrid gap-y-6 border-t md:border-t-0 md:border-l border-brand-border first:border-t-0 md:first:border-l-0",
                  plan.featured && "tone-ink"
                )}
              >
                <div>
                  {plan.featured ? <p className="mb-3 text-[16px] font-semibold text-brand-accent">{labels.popularBadge}</p> : null}
                  <h3 className="font-heading text-[24px] font-semibold leading-[1.1] tracking-tight">{p.name}</h3>
                  <p className="mt-2 text-[16px] text-brand-muted leading-relaxed">{p.tagline}</p>
                </div>

                <p>
                  <span className="font-heading text-[46px] lg:text-[54px] font-semibold leading-none tracking-tight tabular-nums">{p.upfront}</span>
                  <span className="block mt-2 text-[16px] text-brand-muted tabular-nums">
                    to launch, then {p.monthly} a month
                  </span>
                </p>

                <BookingButton source="pricing" className="w-full px-4">
                  {p.cta}<span className="sr-only"> for {p.name}</span>
                </BookingButton>

                <ul>
                  {p.features.map((feat) => (
                    <li key={feat} className="border-t border-brand-border py-2.5 text-[16px]">{feat}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <dl className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-8">
          {labels.promises.map((p) => (
            <div key={p.title}>
              <dt className="font-heading text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold leading-[1.1] tracking-tight">{p.title}</dt>
              <dd className="mt-3 text-[17px] text-brand-muted leading-relaxed max-w-[34rem]">{p.body}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-10 border-t border-brand-border pt-6 text-[17px] text-brand-muted max-w-[44rem] leading-relaxed">{labels.bookDemoLabel}</p>
        {heading ? (
          <Link href="/pricing#services" className="link mt-4 inline-flex min-h-11 items-center text-[16px] font-semibold">See every service and its price</Link>
        ) : (
          <>
          <ComparePlans />
          <div id="services" className="scroll-mt-24 mt-16 md:mt-24">
            <h2 className="section-headline">Need just one thing?</h2>
            <p className="mt-5 text-[17px] text-brand-muted max-w-[38rem] leading-relaxed">
              Buy it on its own or add it to a plan. If it isn&apos;t listed, ask. We&apos;ll quote it at ฿4,000 a day.
            </p>
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-12">
              {SERVICES.map((g) => (
                <div key={g.group}>
                  <h3 className="font-heading text-[24px] font-semibold tracking-tight pb-4">{g.group}</h3>
                  <ul>
                    {g.items.map((s) => (
                      <li key={s.name} className="flex justify-between gap-6 border-t border-brand-border py-3 text-[17px]">
                        <span>{s.name}{s.note ? <span className="block text-[16px] text-brand-muted">{s.note}</span> : null}</span>
                        <span className="shrink-0 font-semibold tabular-nums">{s.price}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <BookingButton source="pricing" className="mt-10">Book a call</BookingButton>
          </div>
          </>
        )}
      </Container>
    </Section>
  );
}
