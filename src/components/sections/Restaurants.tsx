"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/layout-wrappers";
import { cn } from "@/lib/utils";
import { CONTENT } from "@/data/content";

const { restaurants: RESTAURANTS } = CONTENT.en.portfolio;

// One collection for the restaurant sites, used on the home page and /work.
// Sits on whatever tone its parent sets. Layout and motion: .trio in globals.css.
export function Restaurants({ className }: { className?: string }) {
  const [open, setOpen] = useState(RESTAURANTS[0].id);

  return (
    <div className={cn("reveal", className)}>
      <Container className="mb-8 md:mb-12">
        <h2 className="section-headline">Three restaurants, three flavours.</h2>
        <p className="mt-4 max-w-[36rem] text-[17px] leading-relaxed text-brand-muted">
          A restaurant site should make you hungry and never look like the one next door. Here are three from Bangkok.
        </p>
      </Container>

      <ul className="trio mx-auto max-w-[1280px]">
        {RESTAURANTS.map(({ id, name, category, desc, href, bg, fg, wide, tall }) => (
          <li key={id} className="trio-item" data-open={id === open || undefined} style={{ background: bg, color: fg }}>
            <div className="trio-view">
              <Image className="trio-tall h-full w-full object-cover" src={`/portfolio/${id}-2.webp`} alt={tall} width={720} height={1558} sizes="320px" />
              <Image className="trio-wide" src={`/portfolio/${id}-1.webp`} alt={wide} width={1600} height={1000} sizes="760px" />
            </div>
            <div className="trio-copy">
              <h3 className="font-heading text-[26px] font-semibold leading-none tracking-[-0.03em]">{name}</h3>
              <div className="trio-more mt-2 lg:flex lg:items-end lg:justify-between lg:gap-8">
                <div>
                  <p className="text-[15px] font-semibold">{category}</p>
                  <p className="mt-1.5 max-w-[30rem] text-[16px] leading-snug">{desc}</p>
                </div>
                <a href={href} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 shrink-0 items-center gap-1.5 text-[16px] font-semibold">
                  Visit the site<ArrowUpRight className="size-4" aria-hidden="true" />
                  <span className="sr-only">: {name}, opens in a new tab</span>
                </a>
              </div>
              <span className="trio-hint link text-[15px] font-semibold" aria-hidden="true">Show this one</span>
            </div>
            <button type="button" className="trio-pick" onClick={() => setOpen(id)} aria-label={`Show ${name}`} />
          </li>
        ))}
      </ul>
    </div>
  );
}
