"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { useLenis } from "lenis/react";
import { track, type BookingSource } from "@/lib/tracking";

/**
 * Every "book a call" button on the site routes through here, and there is
 * deliberately no popup path.
 *
 * This used to init the Cal.com embed API on mount and fall back to
 * `Cal.ns[...]("modal")` whenever a page had no inline calendar. That injected
 * Cal's modal into <body>, which survives client-side navigation — so a modal
 * opened on one page could reappear on the next one without a click. The embed
 * script is now loaded only by BookingCalendar, which renders the inline calendar.
 *
 * Home and /contact render <FinalCTA />, so there we scroll to the calendar.
 * Every other page renders <BookingBand /> and goes to /contact#book-calendar.
 */
export function useBooking() {
  const router = useRouter();
  const lenis = useLenis();

  const openBooking = useCallback(
    (source: BookingSource = "unknown") => {
      track.bookingOpen(source);

      const calendar = document.getElementById("book-calendar");
      if (calendar) {
        // Lenis owns the scroll position when it is running; a native smooth
        // scroll would fight it. It honours the calendar's
        // scroll-mt-24 itself, so no offset here.
        // It also fixes its target when it starts, so if a late font or image
        // changes the page height on the way, land again on the real position.
        if (lenis) {
          lenis.scrollTo(calendar, { onComplete: () => lenis.scrollTo(calendar) });
        }
        else calendar.scrollIntoView({ block: "start" });
        return;
      }

      router.push("/contact#book-calendar");
    },
    [router, lenis]
  );

  return { openBooking };
}
