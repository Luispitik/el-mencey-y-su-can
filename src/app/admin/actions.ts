'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { slugify } from '@/lib/utils';

async function requireUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    throw new Error('No autorizado');
  }
  return supabase;
}

export type ActionState = {
  ok: boolean;
  error?: string;
  message?: string;
};

export async function signIn(
  _prev: ActionState | undefined,
  formData: FormData
): Promise<ActionState> {
  const email = String(formData.get('email') ?? '').trim();
  const password = String(formData.get('password') ?? '');

  if (!email || !password) {
    return { ok: false, error: 'Introduce email y contraseña.' };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    return { ok: false, error: error.message };
  }

  redirect('/admin');
}

export async function signOut(): Promise<void> {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect('/admin/login');
}

export async function createPost(
  _prev: ActionState | undefined,
  formData: FormData
): Promise<ActionState> {
  const supabase = await requireUser();

  const title = String(formData.get('title') ?? '').trim();
  const slugInput = String(formData.get('slug') ?? '').trim();
  const excerpt = String(formData.get('excerpt') ?? '').trim() || null;
  const body_md = String(formData.get('body_md') ?? '');
  const cover_image = String(formData.get('cover_image') ?? '').trim() || null;
  const published = formData.get('published') === 'on';

  if (!title) {
    return { ok: false, error: 'El título es obligatorio.' };
  }

  const slug = slugify(slugInput || title);

  const { data, error } = await supabase
    .from('posts')
    .insert({
      title,
      slug,
      excerpt,
      body_md,
      cover_image,
      published,
      published_at: published ? new Date().toISOString() : null,
    })
    .select('id')
    .single();

  if (error) {
    return { ok: false, error: error.message };
  }

  revalidatePath('/blog');
  revalidatePath('/admin');
  redirect(`/admin/posts/${data.id}/edit?created=1`);
}

export async function updatePost(
  _prev: ActionState | undefined,
  formData: FormData
): Promise<ActionState> {
  const supabase = await requireUser();

  const id = String(formData.get('id') ?? '');
  if (!id) return { ok: false, error: 'Post id missing.' };

  const title = String(formData.get('title') ?? '').trim();
  const slugInput = String(formData.get('slug') ?? '').trim();
  const excerpt = String(formData.get('excerpt') ?? '').trim() || null;
  const body_md = String(formData.get('body_md') ?? '');
  const cover_image = String(formData.get('cover_image') ?? '').trim() || null;
  const published = formData.get('published') === 'on';

  const { data: existing } = await supabase
    .from('posts')
    .select('published, published_at')
    .eq('id', id)
    .single();

  const slug = slugify(slugInput || title);
  const published_at =
    published && !existing?.published_at
      ? new Date().toISOString()
      : existing?.published_at ?? null;

  const { error } = await supabase
    .from('posts')
    .update({
      title,
      slug,
      excerpt,
      body_md,
      cover_image,
      published,
      published_at,
    })
    .eq('id', id);

  if (error) {
    return { ok: false, error: error.message };
  }

  revalidatePath('/blog');
  revalidatePath(`/blog/${slug}`);
  revalidatePath('/admin');
  return { ok: true, message: 'Cambios guardados.' };
}

export async function deletePost(formData: FormData): Promise<void> {
  const supabase = await requireUser();
  const id = String(formData.get('id') ?? '');
  if (!id) return;
  await supabase.from('posts').delete().eq('id', id);
  revalidatePath('/blog');
  revalidatePath('/admin');
  redirect('/admin');
}

export async function togglePublish(formData: FormData): Promise<void> {
  const supabase = await requireUser();
  const id = String(formData.get('id') ?? '');
  if (!id) return;

  const { data } = await supabase
    .from('posts')
    .select('published, slug')
    .eq('id', id)
    .single();

  if (!data) return;

  const next = !data.published;
  await supabase
    .from('posts')
    .update({
      published: next,
      published_at: next ? new Date().toISOString() : null,
    })
    .eq('id', id);

  revalidatePath('/blog');
  revalidatePath(`/blog/${data.slug}`);
  revalidatePath('/admin');
}

export async function uploadGalleryImage(
  _prev: ActionState | undefined,
  formData: FormData
): Promise<ActionState> {
  const supabase = await requireUser();

  const file = formData.get('file');
  const slot = String(formData.get('slot') ?? '').trim() || 'default';
  const alt = String(formData.get('alt') ?? '').trim();

  if (!(file instanceof File) || file.size === 0) {
    return { ok: false, error: 'Selecciona una imagen.' };
  }
  if (file.size > 8 * 1024 * 1024) {
    return { ok: false, error: 'Máximo 8MB por imagen.' };
  }

  const ext = file.name.split('.').pop()?.toLowerCase() ?? 'jpg';
  const path = `gallery/${slot}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from('media')
    .upload(path, file, { contentType: file.type, upsert: false });

  if (uploadError) {
    return { ok: false, error: uploadError.message };
  }

  const { data: pub } = supabase.storage.from('media').getPublicUrl(path);

  const { error: insertError } = await supabase.from('gallery').insert({
    slot,
    image_url: pub.publicUrl,
    alt,
    active: true,
  });

  if (insertError) {
    return { ok: false, error: insertError.message };
  }

  revalidatePath('/admin/gallery');
  revalidatePath('/');
  return { ok: true, message: 'Imagen subida.' };
}

export async function deleteGalleryImage(formData: FormData): Promise<void> {
  const supabase = await requireUser();
  const id = String(formData.get('id') ?? '');
  if (!id) return;

  const { data } = await supabase
    .from('gallery')
    .select('image_url')
    .eq('id', id)
    .single();

  if (data?.image_url) {
    const marker = '/storage/v1/object/public/media/';
    const idx = data.image_url.indexOf(marker);
    if (idx >= 0) {
      const path = data.image_url.slice(idx + marker.length);
      await supabase.storage.from('media').remove([path]);
    }
  }

  await supabase.from('gallery').delete().eq('id', id);
  revalidatePath('/admin/gallery');
  revalidatePath('/');
}

export async function toggleGalleryActive(formData: FormData): Promise<void> {
  const supabase = await requireUser();
  const id = String(formData.get('id') ?? '');
  if (!id) return;

  const { data } = await supabase
    .from('gallery')
    .select('active')
    .eq('id', id)
    .single();

  if (!data) return;

  await supabase.from('gallery').update({ active: !data.active }).eq('id', id);
  revalidatePath('/admin/gallery');
  revalidatePath('/');
}
