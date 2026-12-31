"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { BookingButton } from "@/components/ui/BookingButton";
import { SketchSite, Wireframe } from "@/components/sketch/SketchSite";
import { KINDS, setSketch, useSketch, type Kind, type Lang } from "@/components/sketch/store";
import { cn } from "@/lib/utils";

const step = (i: number) => ({ "--i": i }) as CSSProperties;
const LABELS: Record<Kind, string> = { restaurant: "Restaurant", salon: "Salon", clinic: "Clinic", garage: "Garage" };
const CYCLE_MS = 4200;

// On phones the sketch sits above the field, so it stays in view while typing.
// The offer, performed: type a name and your website is painted in front of
// you. Until someone touches it, it cycles through the four kinds by itself.
export function Hero() {
  const sketch = useSketch();
  const reduce = useReducedMotion();
  const [touched, setTouched] = useState(false);
  const [paused, setPaused] = useState(false);
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    if (touched || paused || reduce) return;
    let kind = 0;
    const id = setInterval(() => {
      if (document.hidden || window.scrollY > window.innerHeight) return;
      kind = (kind + 1) % KINDS.length;
      setSketch({ kind: KINDS[kind] });
    }, CYCLE_MS);
    return () => clearInterval(id);
  }, [touched, paused, reduce]);

  const change = (patch: Parameters<typeof setSketch>[0]) => { setTouched(true); setSketch(patch); };

  // The stage leans toward the pointer and squares up as you scroll away
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 18 });
  const sy = useSpring(py, { stiffness: 60, damping: 18 });
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  const rotateY = useTransform(() => (-16 + sx.get() * 9) * (1 - scrollYProgress.get()));
  const rotateX = useTransform(() => (7 - sy.get() * 7) * (1 - scrollYProgress.get()));
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || reduce) return;
    px.set(e.clientX / window.innerWidth - 0.5);
    py.set(e.clientY / window.innerHeight - 0.5);
  };

  const paintKey = `${sketch.kind}-${sketch.lang}`;
  const chip = "min-h-11 cursor-pointer rounded-full border px-3 text-[16px] font-medium sm:px-4 transition-colors";

  return (
    <section
      id="hero"
      ref={section}
      onPointerMove={onMove}
      data-still={paused || undefined}
      className="tone-ink relative overflow-x-clip pt-16"
    >
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-x-10 gap-y-7 px-6 pt-6 pb-16 md:px-10 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:content-center lg:gap-y-7 lg:py-10">
        <div className="relative z-10">
          <h1 className="hero-headline rise" style={step(0)}>See your new website before you pay for it.</h1>
          <p className="rise mt-5 max-w-[30rem] text-[17px] leading-relaxed text-brand-muted text-pretty md:text-[18px]" style={step(1)}>
            Type your business name and watch a first sketch. Then we build
            the real demo by hand, free. Pay only if you want it live, then
            ask for as many changes as you like.
          </p>
        </div>

        {/* On wide screens the laptop runs off the right edge of the page */}
        <div
          role="img"
          aria-label={`Sketch of a ${LABELS[sketch.kind].toLowerCase()} website for ${sketch.name.trim() || "your business"}, on a laptop and a phone`}
          className="rise relative pb-6 pl-6 md:pb-14 md:pl-14 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:self-center [perspective:1800px] lg:-mr-[max(5rem,calc((100vw-1280px)/2+2.5rem))] lg:pb-14 lg:pl-14"
          style={step(2)}
        >
          <motion.div style={reduce ? undefined : { rotateX, rotateY }} className="relative [transform-style:preserve-3d] max-lg:!transform-none">
            <div className="overflow-hidden rounded-lg border border-[#3A4A40] bg-[#1B2620] shadow-[0_50px_90px_-30px_rgba(0,0,0,0.9)]">
              <div className="flex h-7 items-center justify-center md:h-9">
                <span className="max-w-[60%] truncate text-[13px] text-brand-muted md:text-[14px]">
                  {`${sketch.name.trim().toLowerCase().replace(/[\s'".,&]+/g, "") || "yourbusiness"}.com`}
                </span>
              </div>
              <div className="@container relative aspect-[16/10] overflow-hidden">
                <Wireframe />
                <div key={paintKey} className="sketch-paint absolute inset-0"><SketchSite sketch={sketch} /></div>
                <span key={`${paintKey}-line`} className="sketch-line" />
              </div>
            </div>

            <motion.div
              style={reduce ? undefined : { y: phoneY, z: 90 }}
              className="absolute -bottom-6 -left-6 w-[23%] md:-bottom-14 md:-left-14 md:w-[20%] overflow-hidden rounded-[9%/4.5%] border-[3px] border-[#3A4A40] bg-black shadow-[0_30px_60px_-15px_rgba(0,0,0,0.9)] md:border-[5px] lg:w-[21%] 2xl:-left-20"
            >
              <div className="@container relative aspect-[9/19] overflow-hidden">
                <Wireframe phone />
                <div key={paintKey} className="sketch-paint sketch-paint-late absolute inset-0"><SketchSite sketch={sketch} phone /></div>
                <span key={`${paintKey}-line`} className="sketch-line sketch-paint-late" />
              </div>
            </motion.div>
          </motion.div>
        </div>

        <div className="relative z-10">
          <div className="rise max-w-[30rem]" style={step(2)}>
            <label htmlFor="sketch-name" className="mb-2 block text-[16px] font-medium">Your business name</label>
            <input
              id="sketch-name"
              value={sketch.name}
              onChange={(e) => change({ name: e.target.value })}
              maxLength={28}
              autoComplete="organization"
              placeholder="Type it here"
              className="h-14 w-full rounded-lg border-2 border-brand-accent bg-brand-surface px-4 text-[20px] font-medium outline-offset-4 placeholder:text-brand-muted"
            />

            <div className="mt-3 flex flex-wrap gap-1.5 sm:gap-2" role="group" aria-label="Kind of business">
              {KINDS.map((k) => (
                <button
                  key={k}
                  type="button"
                  aria-pressed={sketch.kind === k}
                  onClick={() => change({ kind: k })}
                  className={cn(chip, sketch.kind === k ? "border-brand-text bg-brand-text text-brand-bg" : "border-brand-muted/60 hover:border-brand-text")}
                >
                  {LABELS[k]}
                </button>
              ))}
            </div>
            <div className="mt-2 flex gap-2" role="group" aria-label="Language of the sketch">
              {([["en", "English"], ["th", "ไทย"]] as [Lang, string][]).map(([l, label]) => (
                <button
                  key={l}
                  type="button"
                  lang={l}
                  aria-pressed={sketch.lang === l}
                  onClick={() => change({ lang: l })}
                  className={cn(chip, sketch.lang === l ? "border-brand-text bg-brand-text text-brand-bg" : "border-brand-muted/60 hover:border-brand-text")}
                >
                  {label}
                </button>
              ))}
              {!reduce ? (
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? "Play sketch animation" : "Pause sketch animation"}
                  className="flex size-11 cursor-pointer items-center justify-center text-brand-muted hover:text-brand-text"
                >
                  {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
                </button>
              ) : null}
            </div>
          </div>

          <div className="rise mt-7 flex flex-col gap-3 sm:flex-row" style={step(3)}>
            <BookingButton source="hero">Book a call for the real one</BookingButton>
            <Link href="/work" className="btn-outline">See our work</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
