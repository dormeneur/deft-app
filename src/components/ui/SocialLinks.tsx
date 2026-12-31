import { GithubIcon, InstagramIcon, LineIcon, WhatsappIcon } from "@/components/ui/BrandIcons";
import { LINE_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

// LINE first: it is how most Bangkok businesses will want to talk.
const SOCIALS = [
  { title: "LINE", href: LINE_URL, Icon: LineIcon },
  { title: "WhatsApp", href: "https://wa.me/66638232303", Icon: WhatsappIcon },
  { title: "Instagram", href: "https://instagram.com/ifnotadi", Icon: InstagramIcon },
  { title: "GitHub", href: "https://github.com/dormeneur", Icon: GithubIcon },
];

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-x-6", className)}>
      {SOCIALS.map(({ title, href, Icon }) => (
        <li key={title}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 text-[15px] font-medium text-brand-text hover:text-brand-accent transition-colors"
          >
            <Icon className="size-[18px] shrink-0" />
            {title}
          </a>
        </li>
      ))}
    </ul>
  );
}
