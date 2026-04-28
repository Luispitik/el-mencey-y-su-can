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

const FAMILIES = ['Ortomascotas', 'Su Can'] as const;
type Family = (typeof FAMILIES)[number];

function parseFeatures(raw: string): string[] {
  return raw
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

function bumpRevalidate() {
  revalidatePath('/');
  revalidatePath('/admin/catalog');
}

// ---------- Products ----------

export async function createProduct(
  _prev: ActionState | undefined,
  formData: FormData
): Promise<ActionState> {
  const supabase = await requireUser();

  const name = String(formData.get('name') ?? '').trim();
  const slugInput = String(formData.get('slug') ?? '').trim();
  const familyRaw = String(formData.get('family') ?? '').trim();
  const summary = String(formData.get('summary') ?? '').trim();
  const featuresRaw = String(formData.get('features') ?? '');
  const image = String(formData.get('image') ?? '').trim() || null;
  const image_alt = String(formData.get('image_alt') ?? '').trim();
  const sort_order = Number(formData.get('sort_order') ?? 0) || 0;
  const active = formData.get('active') === 'on';
  const problemsList = formData.getAll('problems').map((p) => String(p));

  if (!name) {
    return { ok: false, error: 'El nombre es obligatorio.' };
  }
  if (!FAMILIES.includes(familyRaw as Family)) {
    return { ok: false, error: 'Familia inválida.' };
  }

  const slug = slugify(slugInput || name);

  const { data, error } = await supabase
    .from('catalog_products')
    .insert({
      slug,
      name,
      family: familyRaw,
      summary,
      features: parseFeatures(featuresRaw),
      image,
      image_alt,
      sort_order,
      active,
    })
    .select('id')
    .single();

  if (error) {
    return { ok: false, error: error.message };
  }

  if (problemsList.length > 0) {
    const rows = problemsList.map((problem_id) => ({
      product_id: data.id,
      problem_id,
    }));
    const { error: pivotErr } = await supabase
      .from('catalog_product_problems')
      .insert(rows);
    if (pivotErr) {
      return { ok: false, error: `Producto creado pero falló pivot: ${pivotErr.message}` };
    }
  }

  bumpRevalidate();
  redirect(`/admin/catalog/products/${data.id}/edit?created=1`);
}

export async function updateProduct(
  _prev: ActionState | undefined,
  formData: FormData
): Promise<ActionState> {
  const supabase = await requireUser();

  const id = String(formData.get('id') ?? '');
  if (!id) return { ok: false, error: 'Product id missing.' };

  const name = String(formData.get('name') ?? '').trim();
  const slugInput = String(formData.get('slug') ?? '').trim();
  const familyRaw = String(formData.get('family') ?? '').trim();
  const summary = String(formData.get('summary') ?? '').trim();
  const featuresRaw = String(formData.get('features') ?? '');
  const image = String(formData.get('image') ?? '').trim() || null;
  const image_alt = String(formData.get('image_alt') ?? '').trim();
  const sort_order = Number(formData.get('sort_order') ?? 0) || 0;
  const active = formData.get('active') === 'on';
  const problemsList = formData.getAll('problems').map((p) => String(p));

  if (!name) {
    return { ok: false, error: 'El nombre es obligatorio.' };
  }
  if (!FAMILIES.includes(familyRaw as Family)) {
    return { ok: false, error: 'Familia inválida.' };
  }

  const slug = slugify(slugInput || name);

  const { error } = await supabase
    .from('catalog_products')
    .update({
      slug,
      name,
      family: familyRaw,
      summary,
      features: parseFeatures(featuresRaw),
      image,
      image_alt,
      sort_order,
      active,
    })
    .eq('id', id);

  if (error) {
    return { ok: false, error: error.message };
  }

  // Replace pivot wholesale: simpler than diff.
  const { error: delErr } = await supabase
    .from('catalog_product_problems')
    .delete()
    .eq('product_id', id);
  if (delErr) {
    return { ok: false, error: `Pivot delete falló: ${delErr.message}` };
  }
  if (problemsList.length > 0) {
    const rows = problemsList.map((problem_id) => ({
      product_id: id,
      problem_id,
    }));
    const { error: insErr } = await supabase
      .from('catalog_product_problems')
      .insert(rows);
    if (insErr) {
      return { ok: false, error: `Pivot insert falló: ${insErr.message}` };
    }
  }

  bumpRevalidate();
  return { ok: true, message: 'Cambios guardados.' };
}

export async function deleteProduct(formData: FormData): Promise<void> {
  const supabase = await requireUser();
  const id = String(formData.get('id') ?? '');
  if (!id) return;

  // Try to remove the storage object if it lives in our bucket.
  const { data } = await supabase
    .from('catalog_products')
    .select('image')
    .eq('id', id)
    .single();

  if (data?.image) {
    const marker = '/storage/v1/object/public/media/';
    const idx = data.image.indexOf(marker);
    if (idx >= 0) {
      const path = data.image.slice(idx + marker.length);
      await supabase.storage.from('media').remove([path]);
    }
  }

  await supabase.from('catalog_products').delete().eq('id', id);
  bumpRevalidate();
  redirect('/admin/catalog');
}

export async function uploadProductImage(
  _prev: ActionState | undefined,
  formData: FormData
): Promise<ActionState & { url?: string }> {
  const supabase = await requireUser();

  const file = formData.get('file');
  if (!(file instanceof File) || file.size === 0) {
    return { ok: false, error: 'Selecciona una imagen.' };
  }
  if (file.size > 8 * 1024 * 1024) {
    return { ok: false, error: 'Máximo 8MB por imagen.' };
  }

  const ext = file.name.split('.').pop()?.toLowerCase() ?? 'jpg';
  const path = `products/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from('media')
    .upload(path, file, { contentType: file.type, upsert: false });

  if (uploadError) {
    return { ok: false, error: uploadError.message };
  }

  const { data: pub } = supabase.storage.from('media').getPublicUrl(path);
  return { ok: true, message: 'Imagen subida.', url: pub.publicUrl };
}

// ---------- Problems ----------

export async function createProblem(
  _prev: ActionState | undefined,
  formData: FormData
): Promise<ActionState> {
  const supabase = await requireUser();

  const idInput = String(formData.get('id') ?? '').trim();
  const label = String(formData.get('label') ?? '').trim();
  const sort_order = Number(formData.get('sort_order') ?? 0) || 0;
  const active = formData.get('active') === 'on';

  if (!label) return { ok: false, error: 'El label es obligatorio.' };

  const id = slugify(idInput || label);

  const { error } = await supabase
    .from('catalog_problems')
    .insert({ id, label, sort_order, active });

  if (error) {
    return { ok: false, error: error.message };
  }

  bumpRevalidate();
  return { ok: true, message: 'Problema creado.' };
}

export async function updateProblem(
  _prev: ActionState | undefined,
  formData: FormData
): Promise<ActionState> {
  const supabase = await requireUser();

  const id = String(formData.get('id') ?? '').trim();
  if (!id) return { ok: false, error: 'Problem id missing.' };

  const label = String(formData.get('label') ?? '').trim();
  const sort_order = Number(formData.get('sort_order') ?? 0) || 0;
  const active = formData.get('active') === 'on';

  if (!label) return { ok: false, error: 'El label es obligatorio.' };

  const { error } = await supabase
    .from('catalog_problems')
    .update({ label, sort_order, active })
    .eq('id', id);

  if (error) {
    return { ok: false, error: error.message };
  }

  bumpRevalidate();
  return { ok: true, message: 'Cambios guardados.' };
}

export async function deleteProblem(formData: FormData): Promise<void> {
  const supabase = await requireUser();
  const id = String(formData.get('id') ?? '').trim();
  if (!id) return;
  await supabase.from('catalog_problems').delete().eq('id', id);
  bumpRevalidate();
  redirect('/admin/catalog/problems');
}

// Single-arg adapters for direct <form action={...}> use in server components.
// They discard the ActionState result and rely on revalidatePath for feedback.

export async function createProblemForm(formData: FormData): Promise<void> {
  await createProblem(undefined, formData);
}

export async function updateProblemForm(formData: FormData): Promise<void> {
  await updateProblem(undefined, formData);
}
