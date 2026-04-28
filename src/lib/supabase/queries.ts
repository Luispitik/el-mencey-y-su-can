import { createClient } from './server';

export type CatalogProblem = {
  id: string;
  label: string;
};

export type CatalogProductFamily = 'Ortomascotas' | 'Su Can';

export type CatalogProduct = {
  id: string;
  slug: string;
  name: string;
  family: CatalogProductFamily;
  summary: string;
  features: string[];
  image: string;
  imageAlt: string;
  problems: string[];
};

export type CatalogPayload = {
  problems: CatalogProblem[];
  products: CatalogProduct[];
};

export async function getCatalog(): Promise<CatalogPayload> {
  const supabase = await createClient();

  const [problemsRes, productsRes, pivotRes] = await Promise.all([
    supabase
      .from('catalog_problems')
      .select('id, label, sort_order')
      .eq('active', true)
      .order('sort_order', { ascending: true }),
    supabase
      .from('catalog_products')
      .select(
        'id, slug, name, family, summary, features, image, image_alt, sort_order'
      )
      .eq('active', true)
      .order('sort_order', { ascending: true }),
    supabase.from('catalog_product_problems').select('product_id, problem_id'),
  ]);

  if (problemsRes.error) throw problemsRes.error;
  if (productsRes.error) throw productsRes.error;
  if (pivotRes.error) throw pivotRes.error;

  const pivotByProduct = new Map<string, string[]>();
  for (const row of pivotRes.data ?? []) {
    const list = pivotByProduct.get(row.product_id) ?? [];
    list.push(row.problem_id);
    pivotByProduct.set(row.product_id, list);
  }

  const problems: CatalogProblem[] = (problemsRes.data ?? []).map((p) => ({
    id: p.id,
    label: p.label,
  }));

  const products: CatalogProduct[] = (productsRes.data ?? []).map((p) => ({
    id: p.id,
    slug: p.slug,
    name: p.name,
    family: p.family as CatalogProductFamily,
    summary: p.summary ?? '',
    features: Array.isArray(p.features) ? p.features : [],
    image: p.image ?? '',
    imageAlt: p.image_alt ?? '',
    problems: pivotByProduct.get(p.id) ?? [],
  }));

  return { problems, products };
}
