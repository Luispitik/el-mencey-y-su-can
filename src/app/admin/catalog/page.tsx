import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';

type Product = {
  id: string;
  slug: string;
  name: string;
  family: string;
  active: boolean;
  sort_order: number;
  updated_at: string;
};

export const dynamic = 'force-dynamic';

export default async function AdminCatalogPage() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('catalog_products')
    .select('id, slug, name, family, active, sort_order, updated_at')
    .order('sort_order', { ascending: true });

  const products = (data ?? []) as Product[];

  return (
    <>
      <h1 className="admin-page-title">Catálogo</h1>
      <p className="admin-page-lead">
        Productos y problemas que se muestran en la sección{' '}
        <Link href="/#ortopedia" target="_blank" rel="noopener">
          /#ortopedia
        </Link>{' '}
        de la web. Los cambios se publican al guardar.
      </p>

      <div style={{ marginBottom: '24px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        <Link href="/admin/catalog/products/new" className="btn-primary">
          + Nuevo producto
        </Link>
        <Link href="/admin/catalog/problems" className="btn-secondary">
          Gestionar problemas
        </Link>
      </div>

      {error ? (
        <div className="alert alert-error">
          No he podido leer Supabase: {error.message}
        </div>
      ) : null}

      {products.length === 0 ? (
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
            Sin productos todavía
          </p>
          <p>Crea el primer producto del catálogo.</p>
        </div>
      ) : (
        <div>
          {products.map((p) => (
            <div key={p.id} className="admin-card">
              <div className="admin-card-row">
                <h3>{p.name}</h3>
                <span className={`badge ${p.active ? 'published' : 'draft'}`}>
                  {p.active ? 'Activo' : 'Oculto'}
                </span>
                <span
                  style={{
                    fontSize: '12px',
                    color: 'var(--text-muted)',
                    letterSpacing: '0.04em',
                  }}
                >
                  {p.family} · orden {p.sort_order}
                </span>
                <Link
                  href={`/admin/catalog/products/${p.id}/edit`}
                  className="btn-secondary"
                >
                  Editar
                </Link>
              </div>
              <p
                style={{
                  fontSize: '12px',
                  color: 'var(--text-muted)',
                  marginTop: '8px',
                  letterSpacing: '0.04em',
                }}
              >
                Slug: <code>{p.slug}</code>
              </p>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
