import { notFound } from 'next/navigation';
import { ProductEditor } from '@/components/admin/ProductEditor';
import { createClient } from '@/lib/supabase/server';

type Params = { id: string };
type SearchParams = { created?: string };

export const dynamic = 'force-dynamic';

export default async function EditProductPage({
  params,
  searchParams,
}: {
  params: Promise<Params>;
  searchParams: Promise<SearchParams>;
}) {
  const { id } = await params;
  const { created } = await searchParams;

  const supabase = await createClient();

  const [productRes, problemsRes, pivotRes] = await Promise.all([
    supabase
      .from('catalog_products')
      .select('id, slug, name, family, summary, features, image, image_alt, sort_order, active')
      .eq('id', id)
      .maybeSingle(),
    supabase
      .from('catalog_problems')
      .select('id, label')
      .order('sort_order', { ascending: true }),
    supabase
      .from('catalog_product_problems')
      .select('problem_id')
      .eq('product_id', id),
  ]);

  if (productRes.error || !productRes.data) notFound();

  const product = {
    id: productRes.data.id as string,
    slug: productRes.data.slug as string,
    name: productRes.data.name as string,
    family: productRes.data.family as 'Ortomascotas' | 'Su Can',
    summary: (productRes.data.summary ?? '') as string,
    features: (productRes.data.features ?? []) as string[],
    image: (productRes.data.image ?? null) as string | null,
    image_alt: (productRes.data.image_alt ?? '') as string,
    sort_order: (productRes.data.sort_order ?? 0) as number,
    active: Boolean(productRes.data.active),
  };

  const selected = (pivotRes.data ?? []).map((row) => row.problem_id as string);

  return (
    <ProductEditor
      mode="edit"
      problems={(problemsRes.data ?? []) as { id: string; label: string }[]}
      product={product}
      selected={selected}
      flash={created ? 'Producto creado correctamente.' : undefined}
    />
  );
}
