"use client";

import { useBooking } from "@/components/providers/BookingProvider";
import { track, type BookingSource } from "@/lib/tracking";
import { cn } from "@/lib/utils";

// The one "book a call" button, so every section can stay a server component.
export function BookingButton({ source, className, children = "Book a call" }: {
  source: BookingSource;
  className?: string;
  children?: React.ReactNode;
}) {
  const { openBooking } = useBooking();
  return (
    <button
      type="button"
      onClick={() => { track.ctaClick(`${source}_book_demo`, source); openBooking(source); }}
      className={cn("btn-primary", className)}
    >
      {children}
    </button>
  );
}
