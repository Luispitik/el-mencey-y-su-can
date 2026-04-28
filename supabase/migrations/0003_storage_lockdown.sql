-- =====================================================
-- Storage lockdown — bucket "media"
-- =====================================================
-- Restringe INSERT/UPDATE/DELETE en el bucket "media" al admin
-- (Juan Antonio: Elmenceyysucan@gmail.com).
--
-- Antes: cualquier authenticated podia escribir/borrar (riesgo si se amplia
-- el panel a mas usuarios o si una cuenta compartida se compromete).
-- Despues: solo el email de admin puede escribir/borrar; el resto leer.
--
-- Reemplaza las policies de 0001_init.sql sobre storage.objects.
-- =====================================================

-- Allow-list de emails con permiso de escritura sobre el bucket media.
-- Si en el futuro hay mas admins, anadir aqui (en minusculas).
create or replace function public.is_media_admin()
returns boolean
language sql
stable
as $$
  select coalesce(
    lower((auth.jwt() ->> 'email')) in (
      'elmenceyysucan@gmail.com'
    ),
    false
  );
$$;

-- INSERT: solo admin
drop policy if exists "media_auth_insert" on storage.objects;
create policy "media_auth_insert"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'media' and public.is_media_admin());

-- UPDATE: solo admin
drop policy if exists "media_auth_update" on storage.objects;
create policy "media_auth_update"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'media' and public.is_media_admin())
  with check (bucket_id = 'media' and public.is_media_admin());

-- DELETE: solo admin
drop policy if exists "media_auth_delete" on storage.objects;
create policy "media_auth_delete"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'media' and public.is_media_admin());

-- SELECT publico (lectura) se mantiene como en 0001 — bucket es publico.
