import Link from 'next/link';
import { getAllPosts } from '@/lib/mdx';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Container, PageHeader, Section } from '@/components/ui/layout-wrappers';
import { BookingBand } from '@/components/sections/FinalCTA';
import { FloatingContact } from '@/components/ui/FloatingContact';

export const metadata = {
  title: 'Insights',
  description: 'Notes on web design, local search and running a business online in Bangkok.',
};

export default function InsightsPage() {
  const posts = getAllPosts();

  return (
    <main className="flex-1 flex flex-col">
      <Navbar />

      <PageHeader title="Insights">{metadata.description}</PageHeader>

      <Section id="insights" tone="paper" className="py-14 md:py-20">
        <Container>
          {posts.length === 0 ? <p className="text-[17px] text-brand-muted">Nothing published yet.</p> : null}
          <ul>
            {posts.map((post) => (
              <li key={post.slug} className="border-b border-brand-border pb-10 mb-10 last:border-0 last:mb-0 last:pb-0">
                <Link href={`/insights/${post.slug}`} className="group grid grid-cols-1 md:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] gap-x-10 gap-y-3">
                  <time dateTime={post.meta.date} className="text-[16px] text-brand-muted md:pt-2">
                    {new Date(post.meta.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </time>
                  <div>
                    <h2 className="font-heading text-[28px] md:text-[38px] font-semibold tracking-tight leading-[1.1] text-balance group-hover:text-brand-accent transition-colors">
                      {post.meta.title}
                    </h2>
                    <p className="mt-4 text-[17px] text-brand-muted leading-relaxed max-w-[38rem]">{post.meta.excerpt}</p>
                    <span className="link mt-4 inline-block text-[16px] font-semibold">Read the article</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <BookingBand />
      <Footer />
      <FloatingContact />
    </main>
  );
}
