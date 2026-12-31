"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Container } from "@/components/ui/layout-wrappers";

// The ad, a 16:9 player that opens up to the full page width as it arrives.
// It plays only
// while on screen, never under reduced motion, and has a real pause control
// (an autoplaying loop longer than 5s needs one). If the file never loads the
// frame still reads as intentional: the poster frame shows, and behind it the
// wordmark on the surface colour, so there is no black hole and no layout jump.
//
// The files are cut to open on the first client site (the poster frame), because
// the film's title card repeats the hero headline. Don't seek instead: Cloudflare
// Pages ignores range requests, so setting currentTime has no effect there.
export function Film() {
  const ref = useRef<HTMLVideoElement>(null);
  const heldByUser = useRef(false);
  const [playing, setPlaying] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.62, 1]);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !heldByUser.current && !calm.matches) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) { heldByUser.current = false; v.play().catch(() => {}); }
    else { heldByUser.current = true; v.pause(); }
  };

  return (
    <section id="film" aria-label="Deft in 45 seconds" className="tone-ink overflow-x-clip pt-16 md:pt-28">
      <div ref={frame} className="md:px-4">
        <motion.div style={reduce ? undefined : { scale }} className="relative isolate mx-auto aspect-video max-h-[calc(100svh-5rem)] max-w-full overflow-hidden bg-black md:rounded-lg">
          <span
            aria-hidden="true"
            className="absolute inset-0 -z-10 flex items-center justify-center font-heading text-[clamp(3rem,10vw,7rem)] font-semibold tracking-tight text-brand-text/10"
          >
            Deft<span className="text-brand-accent/40">.</span>
          </span>

          <video
            ref={ref}
            className="absolute inset-0 h-full w-full object-cover"
            muted
            loop
            playsInline
            preload="metadata"
            poster="/film-poster.webp"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            aria-label="A 45-second film: questions about a business turn into live websites, software, AI features and automations."
          >
            <source src="/film-720.mp4" type="video/mp4" media="(max-width: 767px)" />
            <source src="/film-1080.mp4" type="video/mp4" />
          </video>

          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? "Pause film" : "Play film"}
            className="absolute right-3 bottom-3 md:right-5 md:bottom-5 inline-flex h-11 w-11 items-center justify-center rounded-full cursor-pointer bg-black/80 text-white transition-colors hover:bg-brand-accent hover:text-black"
          >
            {playing ? <Pause className="size-4" /> : <Play className="size-4 translate-x-px" />}
          </button>
        </motion.div>
      </div>
      <Container>
        <p className="mt-4 text-[15px] text-brand-muted">
          Deft in 45 seconds: a question, an answer, and the site it becomes.
        </p>
      </Container>
    </section>
  );
}
