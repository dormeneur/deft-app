import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container, Section } from "@/components/ui/layout-wrappers";
import { cn } from "@/lib/utils";
import { CONTENT } from "@/data/content";

type Project = (typeof CONTENT.en.portfolio.projects)[number];

const { title, projects: PROJECTS } = CONTENT.en.portfolio;

// The screenshots differ slightly in shape. They are fitted, not cropped, so no
// client's headline loses a letter; the black behind matches their own ground.
function Shot({ project, index = 0, className, priority }: { project: Project; index?: number; className?: string; priority?: boolean }) {
  return (
    <div className={cn("relative aspect-[2.078] overflow-hidden rounded-lg bg-black", className)}>
      <Image
        src={project.images[index].src}
        alt={project.images[index].alt}
        fill
        priority={priority}
        sizes="(max-width: 1024px) 100vw, 800px"
        className="object-contain object-left"
      />
    </div>
  );
}

// Private client systems have no public URL, so those lead to a call instead.
// Always visible as a link: no hover needed to learn what a project is.
function ProjectLink({ project }: { project: Project }) {
  const className = "link inline-flex min-h-11 items-center gap-1.5 text-[16px] font-semibold";
  return project.href ? (
    <a href={project.href} target="_blank" rel="noopener noreferrer" className={className}>
      {project.cta}
      <ArrowUpRight className="size-4" aria-hidden="true" />
      <span className="sr-only">: {project.name}, opens in a new tab</span>
    </a>
  ) : (
    <Link href="/contact#book-calendar" className={className}>{project.cta}</Link>
  );
}

function Facts({ project, as: Heading = "h3", large }: { project: Project; as?: "h2" | "h3"; large?: boolean }) {
  return (
    <>
      <p className="text-[15px] text-brand-muted">{project.category}</p>
      <Heading className={cn("mt-1 font-heading font-semibold tracking-tight", large ? "text-[30px] md:text-[38px]" : "text-[24px] md:text-[28px]", "leading-[1.1]")}>
        {project.name}
      </Heading>
    </>
  );
}

// Home: the local client leads, because that is who the page is talking to.
export function WorkShowcase() {
  const [lead, ...rest] = ["emporium-tailors", "jms", "vhelp"].map((id) => PROJECTS.find((p) => p.id === id)!);

  return (
    <Section id="work" tone="paper">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3 mb-10 md:mb-14">
          <h2 className="section-headline">{title}</h2>
          <Link href="/work" className="link inline-flex min-h-11 items-center text-[16px] font-semibold">See all work</Link>
        </div>

        <article className="grid grid-cols-1 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] gap-x-10 gap-y-6 lg:items-end">
          <Shot project={lead} />
          <div>
            <Facts project={lead} large />
            <p className="mt-4 text-[17px] text-brand-muted leading-relaxed">{lead.desc}</p>
            <div className="mt-3"><ProjectLink project={lead} /></div>
          </div>
        </article>

        <div className="mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
          {rest.map((project) => (
            <article key={project.id}>
              <Shot project={project} className="mb-6" />
              <Facts project={project} />
              <p className="mt-3 text-[17px] text-brand-muted leading-relaxed max-w-[34rem]">{project.desc}</p>
              <div className="mt-2"><ProjectLink project={project} /></div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}

// /work: every project with both screenshots on show.
export function Portfolio() {
  return (
    <Section id="portfolio" tone="paper" className="py-14 md:py-20">
      <Container className="space-y-20 md:space-y-28">
        {PROJECTS.map((project, i) => (
          <article key={project.id}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 gap-y-4 mb-8">
              <div><Facts project={project} as="h2" large /></div>
              <div>
                <p className="text-[17px] text-brand-muted leading-relaxed max-w-[36rem]">{project.desc}</p>
                <p className="mt-3 text-[15px] font-medium">{project.stats.join(", ")}</p>
                <div className="mt-1"><ProjectLink project={project} /></div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <Shot project={project} priority={i === 0} />
              <Shot project={project} index={1} />
            </div>
          </article>
        ))}
      </Container>
    </Section>
  );
}
