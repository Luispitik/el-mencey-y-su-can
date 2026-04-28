-- =====================================================
-- Ortomascotas El Mencey y Su Can — initial schema
-- =====================================================
-- Tables: posts, gallery
-- RLS: enabled on both. Public sees only published/active.
-- Storage: public bucket "media" for cover images and gallery.
-- =====================================================

-- ---------- helpers ----------

create extension if not exists "pgcrypto";

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------- table: posts ----------

create table if not exists public.posts (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique,
  title         text not null,
  excerpt       text,
  body_md       text not null default '',
  cover_image   text,
  published     boolean not null default false,
  published_at  timestamptz,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index if not exists posts_published_idx
  on public.posts (published, published_at desc);

drop trigger if exists posts_set_updated_at on public.posts;
create trigger posts_set_updated_at
  before update on public.posts
  for each row execute function public.set_updated_at();

alter table public.posts enable row level security;

-- public can read only published posts
drop policy if exists "posts_public_select_published" on public.posts;
create policy "posts_public_select_published"
  on public.posts
  for select
  to anon
  using (published = true);

-- authenticated users (admin = Juan Antonio) can do everything
drop policy if exists "posts_auth_select_all" on public.posts;
create policy "posts_auth_select_all"
  on public.posts
  for select
  to authenticated
  using (true);

drop policy if exists "posts_auth_insert" on public.posts;
create policy "posts_auth_insert"
  on public.posts
  for insert
  to authenticated
  with check (true);

drop policy if exists "posts_auth_update" on public.posts;
create policy "posts_auth_update"
  on public.posts
  for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "posts_auth_delete" on public.posts;
create policy "posts_auth_delete"
  on public.posts
  for delete
  to authenticated
  using (true);

-- ---------- table: gallery ----------

create table if not exists public.gallery (
  id          uuid primary key default gen_random_uuid(),
  slot        text not null,
  image_url   text not null,
  alt         text not null default '',
  sort_order  int not null default 0,
  active      boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists gallery_slot_active_idx
  on public.gallery (slot, active, sort_order);

drop trigger if exists gallery_set_updated_at on public.gallery;
create trigger gallery_set_updated_at
  before update on public.gallery
  for each row execute function public.set_updated_at();

alter table public.gallery enable row level security;

drop policy if exists "gallery_public_select_active" on public.gallery;
create policy "gallery_public_select_active"
  on public.gallery
  for select
  to anon
  using (active = true);

drop policy if exists "gallery_auth_select_all" on public.gallery;
create policy "gallery_auth_select_all"
  on public.gallery
  for select
  to authenticated
  using (true);

drop policy if exists "gallery_auth_insert" on public.gallery;
create policy "gallery_auth_insert"
  on public.gallery
  for insert
  to authenticated
  with check (true);

drop policy if exists "gallery_auth_update" on public.gallery;
create policy "gallery_auth_update"
  on public.gallery
  for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "gallery_auth_delete" on public.gallery;
create policy "gallery_auth_delete"
  on public.gallery
  for delete
  to authenticated
  using (true);

-- ---------- storage: media bucket ----------

insert into storage.buckets (id, name, public)
  values ('media', 'media', true)
  on conflict (id) do update set public = excluded.public;

drop policy if exists "media_public_read" on storage.objects;
create policy "media_public_read"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'media');

drop policy if exists "media_auth_insert" on storage.objects;
create policy "media_auth_insert"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'media');

drop policy if exists "media_auth_update" on storage.objects;
create policy "media_auth_update"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'media')
  with check (bucket_id = 'media');

drop policy if exists "media_auth_delete" on storage.objects;
create policy "media_auth_delete"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'media');
