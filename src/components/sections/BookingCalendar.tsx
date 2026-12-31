"use client";

import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import Cal, { getCalApi } from "@calcom/embed-react";
import { useSketch } from "@/components/sketch/store";
import { track } from "@/lib/tracking";

const NAMESPACE = "project-discussion";
const LINK = "adityabharti/project-discussion";
const SLOW_AFTER_MS = 10_000;

// Cal.com's iframe is the heaviest thing on the site, so it is only requested
// once the visitor is getting close. The box keeps its height throughout, which
// lets "book a call" scroll here before the calendar exists.
export function BookingCalendar() {
  const ref = useRef<HTMLDivElement>(null);
  const { name, kind } = useSketch();
  // Carried over from the hero sketch, so nobody has to type it twice
  const notes = name.trim() ? `Business: ${name.trim()} (${kind})` : "";
  const [near, setNear] = useState(false);
  const [state, setState] = useState<"loading" | "ready" | "slow">("loading");

  // Arriving from another page's button. Next scrolls to the hash itself, but
  // that can lose a race with late content or a Lenis glide still in progress,
  // so land here explicitly. Once per visit: never pull a reader back later.
  const lenis = useLenis();
  const landed = useRef(false);
  useEffect(() => {
    if (landed.current || !lenis || !ref.current || window.location.hash !== "#book-calendar") return;
    landed.current = true;
    const el = ref.current;
    const land = () => { lenis.resize(); lenis.scrollTo(el, { immediate: true, force: true }); };
    land();
    document.fonts.ready.then(() => requestAnimationFrame(land));
  }, [lenis]);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } },
      { rootMargin: "800px" }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!near) return;
    const slow = setTimeout(() => setState((s) => (s === "ready" ? s : "slow")), SLOW_AFTER_MS);
    (async () => {
      try {
        const cal = await getCalApi({ namespace: NAMESPACE });
        cal("ui", {
          theme: "dark",
          layout: "month_view",
          hideEventTypeDetails: false,
          cssVarsPerTheme: {
            light: {},
            dark: { "cal-brand": "#4ADE80", "cal-brand-text": "#0A110D", "cal-bg": "#131C17", "cal-border": "#26332B" },
          },
        });
        cal("on", { action: "linkReady", callback: () => setState("ready") });
        cal("on", { action: "bookingSuccessful", callback: () => track.bookingComplete("final_cta") });
      } catch { /* the direct link below still works */ }
    })();
    return () => clearTimeout(slow);
  }, [near]);

  return (
    <div>
      <div
        id="book-calendar"
        ref={ref}
        className="relative scroll-mt-24 min-h-[600px] overflow-hidden rounded-lg border border-brand-border bg-brand-surface"
      >
        {state !== "ready" ? (
          <p role="status" className="absolute inset-x-0 top-10 px-6 text-center text-[16px] text-brand-muted">
            {state === "slow" ? "The calendar is taking a while. You can open it in a new tab below." : "Loading available times…"}
          </p>
        ) : null}
        {near ? (
          <Cal
            key={notes}
            namespace={NAMESPACE}
            calLink={LINK}
            style={{ width: "100%", minHeight: "600px", overflow: "auto" }}
            config={{ layout: "month_view", useSlotsViewOnSmallScreen: "true", theme: "dark", ...(notes && { notes }) }}
          />
        ) : null}
      </div>
      <a
        href={`https://cal.com/${LINK}`}
        target="_blank"
        rel="noopener noreferrer"
        className="link mt-3 inline-flex min-h-11 items-center text-[16px] font-semibold"
      >
        Open the calendar in a new tab
      </a>
    </div>
  );
}
