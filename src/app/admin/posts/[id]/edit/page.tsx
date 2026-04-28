import { notFound } from 'next/navigation';
import { PostEditor } from '@/components/admin/PostEditor';
import { createClient } from '@/lib/supabase/server';

type Params = { id: string };

type SearchParams = { created?: string };

export default async function EditPostPage({
  params,
  searchParams,
}: {
  params: Promise<Params>;
  searchParams: Promise<SearchParams>;
}) {
  const { id } = await params;
  const { created } = await searchParams;

  const supabase = await createClient();
  const { data, error } = await supabase
    .from('posts')
    .select('id, slug, title, excerpt, body_md, cover_image, published')
    .eq('id', id)
    .maybeSingle();

  if (error || !data) notFound();

  return (
    <PostEditor
      mode="edit"
      post={data}
      flash={created ? 'Post creado correctamente.' : undefined}
    />
  );
}
