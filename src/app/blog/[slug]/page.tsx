import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Footer } from '@/components/site/Footer';
import { Header } from '@/components/site/Header';
import { WhatsappFab } from '@/components/site/WhatsappFab';
import { createClient } from '@/lib/supabase/server';
import { siteConfig } from '@/lib/site-config';
import { formatDate } from '@/lib/utils';

type Params = { slug: string };

type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  body_md: string;
  cover_image: string | null;
  published_at: string | null;
};

export const revalidate = 60;

async function getPost(slug: string): Promise<Post | null> {
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from('posts')
      .select('id, slug, title, excerpt, body_md, cover_image, published_at')
      .eq('slug', slug)
      .eq('published', true)
      .maybeSingle();
    return (data as Post | null) ?? null;
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: 'Artículo no encontrado' };
  return {
    title: post.title,
    description: post.excerpt ?? siteConfig.description,
    alternates: { canonical: `${siteConfig.url}/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt ?? siteConfig.description,
      type: 'article',
      images: post.cover_image ? [{ url: post.cover_image }] : undefined,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <>
      <WhatsappFab />
      <Header />
      <main>
        <article className="post-article">
          <Link href="/blog" className="post-back">
            ← Volver al blog
          </Link>
          {post.published_at ? (
            <p className="post-meta">{formatDate(post.published_at)}</p>
          ) : null}
          <h1 className="post-title">{post.title}</h1>
          {post.cover_image ? (
            <img src={post.cover_image} alt={post.title} className="post-cover" />
          ) : null}
          <div className="prose prose-lg max-w-none">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {post.body_md}
            </ReactMarkdown>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
