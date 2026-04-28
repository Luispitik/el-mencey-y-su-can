import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer } from '@/components/site/Footer';
import { Header } from '@/components/site/Header';
import { WhatsappFab } from '@/components/site/WhatsappFab';
import { createClient } from '@/lib/supabase/server';
import { siteConfig } from '@/lib/site-config';
import { formatDate } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Blog del taller',
  description:
    'Casos reales, consejos y artículos del taller de Ortomascotas El Mencey y Su Can en Tenerife.',
  alternates: { canonical: `${siteConfig.url}/blog` },
};

export const revalidate = 60;

type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  cover_image: string | null;
  published_at: string | null;
};

export default async function BlogIndexPage() {
  let posts: Post[] = [];
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from('posts')
      .select('id, slug, title, excerpt, cover_image, published_at')
      .eq('published', true)
      .order('published_at', { ascending: false });
    posts = (data ?? []) as Post[];
  } catch {
    posts = [];
  }

  return (
    <>
      <WhatsappFab />
      <Header />
      <main>
        <section className="blog-hero">
          <div className="container-x">
            <span className="chapter">— Diario del taller</span>
            <h1 className="h2">
              Lo que <em>aprendemos</em> con cada compañero que pasa por aquí.
            </h1>
            <p className="section-lead">
              Casos reales, pautas para cuidadores y reflexiones del taller de
              La Gallega. Sin marketing — solo lo que de verdad nos sirve a
              nosotros y a las familias que confían en nuestro trabajo.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container-x">
            {posts.length === 0 ? (
              <div
                style={{
                  padding: '60px 32px',
                  border: '1px dashed var(--line)',
                  borderRadius: 'var(--radius-lg)',
                  textAlign: 'center',
                  color: 'var(--text-soft)',
                }}
              >
                <p
                  style={{
                    fontFamily: 'var(--font-display), Georgia, serif',
                    fontStyle: 'italic',
                    fontSize: '22px',
                    color: 'var(--accent)',
                    marginBottom: '8px',
                  }}
                >
                  Próximamente
                </p>
                <p>
                  Estamos preparando los primeros artículos. Mientras tanto, si
                  quieres una recomendación específica para tu caso, escríbenos
                  por WhatsApp.
                </p>
              </div>
            ) : (
              <div className="blog-grid">
                {posts.map((post) => (
                  <Link
                    key={post.id}
                    href={`/blog/${post.slug}`}
                    className="blog-card"
                  >
                    <div className="blog-card-cover">
                      {post.cover_image ? (
                        <img src={post.cover_image} alt={post.title} />
                      ) : (
                        <span aria-hidden="true">·</span>
                      )}
                    </div>
                    <div className="blog-card-body">
                      {post.published_at ? (
                        <p className="blog-card-date">
                          {formatDate(post.published_at)}
                        </p>
                      ) : null}
                      <h3>{post.title}</h3>
                      {post.excerpt ? <p>{post.excerpt}</p> : null}
                      <span className="blog-card-cta">Leer artículo →</span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
