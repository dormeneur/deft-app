"use client";

import { useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Container, Section } from "@/components/ui/layout-wrappers";
import { BookingButton } from "@/components/ui/BookingButton";
import { PRICING } from "@/data/pricing";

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
        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-[auto_auto_auto_1fr] overflow-hidden rounded-lg border border-brand-border bg-brand-surface">
          {PRICING.plans.map((plan) => {
            const p = plan.en;
            return (
              <article
                key={plan.id}
                className="p-6 lg:p-9 grid md:row-span-4 md:grid-rows-subgrid gap-y-6 border-t md:border-t-0 md:border-l border-brand-border first:border-t-0 md:first:border-l-0"
              >
                <div>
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

        <p className="mt-8 text-[17px] text-brand-muted max-w-[44rem] leading-relaxed">{labels.bookDemoLabel}</p>
      </Container>
    </Section>
  );
}
