"use client";

import { useEffect, useState } from "react";
import { LineIcon } from "@/components/ui/BrandIcons";
import { LINE_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

// ponytail: one channel only. Steps aside while the calendar is on screen,
// where on a phone it would sit on top of the bookable days.
export function FloatingContact() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const calendar = document.getElementById("book-calendar");
    if (!calendar) return;
    const io = new IntersectionObserver(([e]) => setHidden(e.isIntersecting));
    io.observe(calendar);
    return () => io.disconnect();
  }, []);

  return (
    <a
      href={LINE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message us on LINE"
      title="Message us on LINE"
      className={cn(
        "fixed bottom-5 right-5 z-40 size-12 rounded-full bg-[#06C755] text-white flex items-center justify-center ring-2 ring-[#0A110D] transition-[opacity,visibility] duration-200",
        hidden && "invisible opacity-0"
      )}
    >
      <LineIcon className="size-6" />
    </a>
  );
}
