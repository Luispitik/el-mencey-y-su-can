import { ProductEditor } from '@/components/admin/ProductEditor';
import { createClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export default async function NewProductPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from('catalog_problems')
    .select('id, label')
    .order('sort_order', { ascending: true });

  return (
    <ProductEditor
      mode="new"
      problems={(data ?? []) as { id: string; label: string }[]}
    />
  );
}
