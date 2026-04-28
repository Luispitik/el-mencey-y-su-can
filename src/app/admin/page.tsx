import Link from 'next/link';
import { togglePublish } from '@/app/admin/actions';
import { createClient } from '@/lib/supabase/server';
import { formatDate } from '@/lib/utils';

type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  published: boolean;
  published_at: string | null;
  updated_at: string;
};

export const dynamic = 'force-dynamic';

export default async function AdminHomePage() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('posts')
    .select('id, slug, title, excerpt, published, published_at, updated_at')
    .order('updated_at', { ascending: false });

  const posts = (data ?? []) as Post[];

  return (
    <>
      <h1 className="admin-page-title">Blog</h1>
      <p className="admin-page-lead">
        Gestiona los artículos publicados en{' '}
        <Link href="/blog" target="_blank" rel="noopener">
          /blog
        </Link>
        . Crear, editar, publicar o despublicar.
      </p>

      <div style={{ marginBottom: '24px' }}>
        <Link href="/admin/posts/new" className="btn-primary">
          + Nuevo post
        </Link>
      </div>

      {error ? (
        <div className="alert alert-error">
          No he podido leer Supabase: {error.message}
        </div>
      ) : null}

      {posts.length === 0 ? (
        <div className="admin-empty">
          <p
            style={{
              fontFamily: 'var(--font-display), Georgia, serif',
              fontStyle: 'italic',
              fontSize: '20px',
              color: 'var(--accent)',
              marginBottom: '8px',
            }}
          >
            Sin posts todavía
          </p>
          <p>Empieza creando el primer artículo del taller.</p>
        </div>
      ) : (
        <div>
          {posts.map((post) => (
            <div key={post.id} className="admin-card">
              <div className="admin-card-row">
                <h3>{post.title}</h3>
                <span
                  className={`badge ${post.published ? 'published' : 'draft'}`}
                >
                  {post.published ? 'Publicado' : 'Borrador'}
                </span>
                <Link
                  href={`/admin/posts/${post.id}/edit`}
                  className="btn-secondary"
                >
                  Editar
                </Link>
                <form action={togglePublish}>
                  <input type="hidden" name="id" value={post.id} />
                  <button type="submit" className="btn-secondary">
                    {post.published ? 'Despublicar' : 'Publicar'}
                  </button>
                </form>
              </div>
              {post.excerpt ? (
                <p
                  style={{
                    fontSize: '14px',
                    color: 'var(--text-soft)',
                    marginTop: '12px',
                  }}
                >
                  {post.excerpt}
                </p>
              ) : null}
              <p
                style={{
                  fontSize: '12px',
                  color: 'var(--text-muted)',
                  marginTop: '12px',
                  letterSpacing: '0.04em',
                }}
              >
                Actualizado {formatDate(post.updated_at)}
                {post.published && post.published_at
                  ? ` · publicado ${formatDate(post.published_at)}`
                  : ''}
              </p>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
