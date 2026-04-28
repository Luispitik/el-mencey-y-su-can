import {
  deleteGalleryImage,
  toggleGalleryActive,
} from '@/app/admin/actions';
import { ImageUploader } from '@/components/admin/ImageUploader';
import { createClient } from '@/lib/supabase/server';

type GalleryItem = {
  id: string;
  slot: string;
  image_url: string;
  alt: string;
  active: boolean;
};

export const dynamic = 'force-dynamic';

export default async function GalleryPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from('gallery')
    .select('id, slot, image_url, alt, active')
    .order('slot', { ascending: true })
    .order('sort_order', { ascending: true });

  const items = (data ?? []) as GalleryItem[];

  return (
    <>
      <h1 className="admin-page-title">Galería</h1>
      <p className="admin-page-lead">
        Sube imágenes que se asocian a una sección concreta del sitio o a una
        carpeta general. Si desactivas una, deja de aparecer en la web.
      </p>

      <div style={{ marginBottom: '40px' }}>
        <ImageUploader />
      </div>

      <h2
        style={{
          fontFamily: 'var(--font-display), Georgia, serif',
          fontSize: '22px',
          fontWeight: 600,
          color: 'var(--text)',
          marginBottom: '16px',
        }}
      >
        Imágenes ({items.length})
      </h2>

      {items.length === 0 ? (
        <div className="admin-empty">
          <p>Aún no has subido ninguna imagen.</p>
        </div>
      ) : (
        <div className="image-grid">
          {items.map((item) => (
            <div
              key={item.id}
              className="image-cell"
              style={{ opacity: item.active ? 1 : 0.45 }}
            >
              <span className="image-cell-slot">{item.slot}</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.image_url} alt={item.alt || 'imagen'} />
              <div className="image-cell-actions">
                <form action={toggleGalleryActive}>
                  <input type="hidden" name="id" value={item.id} />
                  <button type="submit">
                    {item.active ? 'Ocultar' : 'Mostrar'}
                  </button>
                </form>
                <form action={deleteGalleryImage}>
                  <input type="hidden" name="id" value={item.id} />
                  <button
                    type="submit"
                    style={{ background: 'rgba(185,28,28,0.85)' }}
                  >
                    Borrar
                  </button>
                </form>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
