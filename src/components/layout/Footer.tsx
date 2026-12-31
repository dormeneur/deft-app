import Link from "next/link";
import { Container } from "@/components/ui/layout-wrappers";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { NAV_LINKS, PHONE, PHONE_HREF } from "@/lib/site";

export function Footer() {
  return (
    <footer className="tone-ink border-t border-brand-border">
      {/* Bottom padding clears the floating LINE button on phones */}
      <Container className="pt-16 pb-24 md:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1.5fr)] gap-12">
          <div>
            <p className="font-heading text-[26px] md:text-[30px] font-semibold leading-[1.15] tracking-tight max-w-[18ch]">
              A small Bangkok studio that builds websites, software and AI.
            </p>
            <SocialLinks className="mt-6" />
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 md:grid-cols-1 md:-my-2.5">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link href={href} className="inline-flex min-h-11 items-center text-[16px] text-brand-muted hover:text-brand-text transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="text-[16px] md:-my-2.5">
            <CopyEmail />
            <a href={PHONE_HREF} className="inline-flex min-h-11 items-center hover:text-brand-accent transition-colors">{PHONE}</a>
            <p className="py-2.5 text-brand-muted">Bangkok, Thailand</p>
          </div>
        </div>

        <p className="mt-14 border-t border-brand-border pt-6 text-[15px] text-brand-muted">
          © {new Date().getFullYear()} Deft. Designed and built by Aditya Bharti.
        </p>
      </Container>
    </footer>
  );
}
