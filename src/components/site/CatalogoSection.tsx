import { getCatalog } from '@/lib/supabase/queries';
import { problems as fallbackProblems, products as fallbackProducts } from '@/lib/catalog';
import { CatalogoSectionClient } from './CatalogoSectionClient';

export async function CatalogoSection() {
  let payload;
  try {
    payload = await getCatalog();
    if (payload.problems.length === 0 || payload.products.length === 0) {
      throw new Error('Catálogo Supabase vacío, usando fallback');
    }
  } catch (err) {
    console.error('[CatalogoSection] Supabase fallback:', err);
    payload = {
      problems: fallbackProblems.map((p) => ({ id: p.id, label: p.label })),
      products: fallbackProducts.map((p) => ({
        id: p.id,
        name: p.name,
        family: p.family,
        summary: p.summary,
        features: p.features,
        image: p.image,
        imageAlt: p.imageAlt,
        problems: p.problems as string[],
      })),
    };
  }

  return (
    <CatalogoSectionClient
      problems={payload.problems}
      products={payload.products}
    />
  );
}
