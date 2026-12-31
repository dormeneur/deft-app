"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_LINKS } from "@/lib/site";
import { BookingButton } from "@/components/ui/BookingButton";

function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} aria-label="Deft, home" className="font-heading text-[24px] font-bold tracking-tight">
      Deft<span className="text-brand-accent">.</span>
    </Link>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn, { passive: true });
    fn();
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const openMenu = () => {
    menu.current?.showModal();
    document.documentElement.style.overflow = "hidden";
  };
  const closeMenu = () => menu.current?.close();
  // Fires for Escape and for close() alike
  const onClose = () => { document.documentElement.style.overflow = ""; };
  useEffect(() => onClose, []);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav
      aria-label="Main"
      className={cn(
        "tone-ink fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200",
        scrolled ? "border-brand-border" : "border-transparent"
      )}
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-10 h-16 flex items-center justify-between gap-8">
        <Wordmark />

        <div className="flex items-center gap-3 lg:gap-9">
          <ul className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={isActive(href) ? "page" : undefined}
                  className={cn(
                    "inline-flex h-11 items-center text-[16px] font-medium transition-colors",
                    isActive(href)
                      ? "underline decoration-2 decoration-brand-accent underline-offset-8"
                      : "text-brand-muted hover:text-brand-text"
                  )}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <BookingButton source="navbar" className="btn-sm" />

          <button
            type="button"
            onClick={openMenu}
            aria-label="Open menu"
            aria-haspopup="dialog"
            className="lg:hidden size-11 -mr-2.5 flex items-center justify-center"
          >
            <Menu className="size-6" />
          </button>
        </div>
      </div>

      <dialog ref={menu} onClose={onClose} aria-label="Menu" data-lenis-prevent className="menu-dialog tone-ink">
        <div className="flex min-h-full flex-col">
          <div className="h-16 px-6 md:px-10 flex shrink-0 justify-between items-center">
            <Wordmark onClick={closeMenu} />
            <button type="button" onClick={closeMenu} aria-label="Close menu" className="size-11 -mr-2.5 flex items-center justify-center">
              <X className="size-6" />
            </button>
          </div>

          <ul className="px-6 md:px-10 pt-4">
            {[{ label: "Home", href: "/" }, ...NAV_LINKS].map(({ label, href }) => (
              <li key={href} className="border-b border-brand-border">
                <Link
                  href={href}
                  onClick={closeMenu}
                  aria-current={pathname === href ? "page" : undefined}
                  className={cn(
                    "block py-3.5 font-heading text-[30px] leading-tight font-semibold tracking-tight",
                    pathname === href && "text-brand-accent"
                  )}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-auto p-6 md:px-10" onClick={closeMenu}>
            <BookingButton source="navbar" className="w-full" />
          </div>
        </div>
      </dialog>
    </nav>
  );
}
