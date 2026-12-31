import { getPostBySlug, getPostSlugs } from '@/lib/mdx';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Container, Section } from '@/components/ui/layout-wrappers';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { BookingBand } from '@/components/sections/FinalCTA';
import { FloatingContact } from '@/components/ui/FloatingContact';

export async function generateStaticParams() {
  const slugs = getPostSlugs();
  return slugs.map((slug) => ({
    slug: slug.replace(/\.mdx$/, ''),
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const post = getPostBySlug(resolvedParams.slug);
  if (!post) return { title: 'Not Found' };
  
  return {
    title: post.meta.title,
    description: post.meta.excerpt,
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const post = getPostBySlug(resolvedParams.slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="flex-1 flex flex-col">
      <Navbar />

      <header className="tone-ink pt-32 pb-14 md:pt-40 md:pb-20">
        <Container className="max-w-[840px]">
          <Link href="/insights" className="inline-flex min-h-11 items-center gap-2 text-[16px] font-medium text-brand-muted hover:text-brand-text mb-4">
            <ArrowLeft className="size-4" aria-hidden="true" /> All insights
          </Link>
          <h1 className="section-headline">{post.meta.title}</h1>
          <time dateTime={post.meta.date} className="mt-6 block text-[16px] text-brand-muted">
            {new Date(post.meta.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
          </time>
        </Container>
      </header>

      <Section id="post" tone="paper" className="py-14 md:py-20">
        <Container className="max-w-[840px]">
          <article className="prose prose-lg prose-headings:font-semibold prose-headings:tracking-tight max-w-none">
            <MDXRemote source={post.content} />
          </article>
        </Container>
      </Section>

      <BookingBand />
      <Footer />
      <FloatingContact />
    </main>
  );
}
