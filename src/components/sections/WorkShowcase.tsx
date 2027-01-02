"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionStyle } from "framer-motion";
import { Restaurants } from "@/components/sections/Restaurants";
import { CONTENT } from "@/data/content";

type Project = (typeof CONTENT.en.portfolio.projects)[number];

// Each panel takes its ground from the project itself. Local client first.
const PANELS = [
  { id: "emporium-tailors", bg: "#2C1A10", fg: "#F6E3C5" },
  { id: "jms", bg: "#1D4A45", fg: "#DFF5EE" },
  { id: "vhelp", bg: "#C9B8FF", fg: "#1C0B33" },
].map((p) => ({ ...p, project: CONTENT.en.portfolio.projects.find((x) => x.id === p.id)! }));

function Panel({ project, bg, fg, last }: { project: Project; bg: string; fg: string; last: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  // While the next panel slides over, this one sinks back.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0.13, 0.56], [1, 0.9]);
  // While it arrives, the second screenshot drifts up over the first.
  const { scrollYProgress: arriving } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const y = useTransform(arriving, [0, 1], [180, 0]);
  const [first, second] = project.images;
  const link = "mt-6 inline-flex min-h-13 items-center gap-2 rounded-full px-6 text-[16px] font-semibold transition-opacity hover:opacity-85";
  const style = { background: fg, color: bg };

  return (
    // The wrapper holds the scroll distance; the panel inside is what sticks.
    <article ref={ref} className="work-panel-track">
      <motion.div
        className="work-panel overflow-hidden rounded-t-[20px]"
        style={{ background: bg, color: fg, ...(reduce || last ? {} : { "--sink": scale }) } as MotionStyle}
      >
        <div className="mx-auto flex h-full w-full max-w-[1280px] flex-col gap-8 px-6 pt-10 md:px-10 lg:grid lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14 lg:pt-14">
          <div className="flex flex-col lg:pb-14">
            <h3 className="font-heading text-[clamp(2.5rem,4.3vw,3.9rem)] font-semibold leading-[0.95] tracking-[-0.04em]">{project.name}</h3>
            <div className="lg:mt-auto">
              <p className="mt-5 text-[16px] font-semibold">{project.category}</p>
              <p className="mt-2 max-w-[32rem] text-[17px] leading-relaxed">{project.desc}</p>
              {project.href ? (
                <a href={project.href} target="_blank" rel="noopener noreferrer" className={link} style={style}>
                  {project.cta}<ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              ) : (
                <Link href="/contact#book-calendar" className={link} style={style}>{project.cta}</Link>
              )}
            </div>
          </div>

          {/* Runs off the right edge on wide screens */}
          <div className="relative min-h-0 pb-10 lg:-mr-[max(2.5rem,calc((100vw-1280px)/2+2.5rem))] lg:pb-0">
            <Image src={first.src} alt={first.alt} width={1600} height={800} sizes="(max-width: 1024px) 100vw, 1000px"
              className="h-auto w-full rounded-lg shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] lg:w-[118%] lg:max-w-none" />
            <motion.div style={reduce ? undefined : { y }} className="absolute bottom-[-6%] left-[-4%] hidden w-[62%] lg:block">
              <Image src={second.src} alt={second.alt} width={1600} height={800} sizes="620px"
                className="h-auto w-full rounded-lg shadow-[0_40px_80px_-20px_rgba(0,0,0,0.85)]" />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </article>
  );
}

export function WorkShowcase() {
  return (
    <section id="work" className="tone-ink">
      <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-end justify-between gap-x-8 gap-y-3 px-6 pt-12 pb-10 md:px-10 md:pt-16 md:pb-12">
        <h2 className="section-headline">Real ones we have built.</h2>
        <Link href="/work" className="link inline-flex min-h-11 items-center text-[16px] font-semibold">See all work</Link>
      </div>
      <div>
        {PANELS.map(({ id, ...panel }, i) => <Panel key={id} {...panel} last={i === PANELS.length - 1} />)}
      </div>
      <Restaurants className="py-16 md:py-28" />
    </section>
  );
}
