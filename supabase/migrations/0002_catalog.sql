-- =====================================================
-- Catálogo editable: problemas + productos + pivot
-- =====================================================
-- Tables: catalog_problems, catalog_products, catalog_product_problems
-- RLS: anon SELECT only when active=true (problems/products);
--      authenticated full CRUD on the three tables.
-- Storage: reuses existing "media" bucket (path products/...).
-- Helper public.set_updated_at() reused from 0001_init.sql.
-- =====================================================

-- ---------- table: catalog_problems ----------

create table if not exists public.catalog_problems (
  id          text primary key,
  label       text not null,
  sort_order  int not null default 0,
  active      boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists catalog_problems_sort_idx
  on public.catalog_problems (active, sort_order);

drop trigger if exists catalog_problems_set_updated_at on public.catalog_problems;
create trigger catalog_problems_set_updated_at
  before update on public.catalog_problems
  for each row execute function public.set_updated_at();

alter table public.catalog_problems enable row level security;

drop policy if exists "catalog_problems_public_select_active" on public.catalog_problems;
create policy "catalog_problems_public_select_active"
  on public.catalog_problems
  for select
  to anon
  using (active = true);

drop policy if exists "catalog_problems_auth_select_all" on public.catalog_problems;
create policy "catalog_problems_auth_select_all"
  on public.catalog_problems
  for select
  to authenticated
  using (true);

drop policy if exists "catalog_problems_auth_insert" on public.catalog_problems;
create policy "catalog_problems_auth_insert"
  on public.catalog_problems
  for insert
  to authenticated
  with check (true);

drop policy if exists "catalog_problems_auth_update" on public.catalog_problems;
create policy "catalog_problems_auth_update"
  on public.catalog_problems
  for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "catalog_problems_auth_delete" on public.catalog_problems;
create policy "catalog_problems_auth_delete"
  on public.catalog_problems
  for delete
  to authenticated
  using (true);

-- ---------- table: catalog_products ----------

create table if not exists public.catalog_products (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,
  name        text not null,
  family      text not null check (family in ('Ortomascotas', 'Su Can')),
  summary     text not null default '',
  features    text[] not null default '{}',
  image       text,
  image_alt   text not null default '',
  sort_order  int not null default 0,
  active      boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists catalog_products_active_sort_idx
  on public.catalog_products (active, sort_order);

drop trigger if exists catalog_products_set_updated_at on public.catalog_products;
create trigger catalog_products_set_updated_at
  before update on public.catalog_products
  for each row execute function public.set_updated_at();

alter table public.catalog_products enable row level security;

drop policy if exists "catalog_products_public_select_active" on public.catalog_products;
create policy "catalog_products_public_select_active"
  on public.catalog_products
  for select
  to anon
  using (active = true);

drop policy if exists "catalog_products_auth_select_all" on public.catalog_products;
create policy "catalog_products_auth_select_all"
  on public.catalog_products
  for select
  to authenticated
  using (true);

drop policy if exists "catalog_products_auth_insert" on public.catalog_products;
create policy "catalog_products_auth_insert"
  on public.catalog_products
  for insert
  to authenticated
  with check (true);

drop policy if exists "catalog_products_auth_update" on public.catalog_products;
create policy "catalog_products_auth_update"
  on public.catalog_products
  for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "catalog_products_auth_delete" on public.catalog_products;
create policy "catalog_products_auth_delete"
  on public.catalog_products
  for delete
  to authenticated
  using (true);

-- ---------- table: catalog_product_problems (pivot) ----------

create table if not exists public.catalog_product_problems (
  product_id  uuid not null references public.catalog_products(id) on delete cascade,
  problem_id  text not null references public.catalog_problems(id) on delete cascade,
  primary key (product_id, problem_id)
);

create index if not exists catalog_product_problems_problem_idx
  on public.catalog_product_problems (problem_id);

alter table public.catalog_product_problems enable row level security;

-- pivot is readable by everyone; the parent tables' RLS controls visibility
drop policy if exists "catalog_pp_public_select" on public.catalog_product_problems;
create policy "catalog_pp_public_select"
  on public.catalog_product_problems
  for select
  to anon, authenticated
  using (true);

drop policy if exists "catalog_pp_auth_insert" on public.catalog_product_problems;
create policy "catalog_pp_auth_insert"
  on public.catalog_product_problems
  for insert
  to authenticated
  with check (true);

drop policy if exists "catalog_pp_auth_delete" on public.catalog_product_problems;
create policy "catalog_pp_auth_delete"
  on public.catalog_product_problems
  for delete
  to authenticated
  using (true);

-- ---------- seed: problems ----------

insert into public.catalog_problems (id, label, sort_order, active) values
  ('displasia',           'Displasia de cadera o codo', 10, true),
  ('hernia-discal',       'Hernia discal',              20, true),
  ('amputacion',          'Amputación',                 30, true),
  ('paralisis-trasera',   'Parálisis trasera',          40, true),
  ('rotura-ligamento',    'Rotura de ligamento',        50, true),
  ('postoperatorio',      'Postoperatorio',             60, true),
  ('edad-avanzada',       'Edad avanzada / artrosis',   70, true),
  ('suelos-resbaladizos', 'Suelos resbaladizos',        80, true),
  ('heridas-arrastre',    'Heridas por arrastre',       90, true)
on conflict (id) do nothing;

-- ---------- seed: products ----------
-- Use deterministic UUIDs derived from slug so pivot inserts are referenceable
-- and the seed is idempotent.

insert into public.catalog_products (id, slug, name, family, summary, features, image, image_alt, sort_order, active) values
  (
    md5('silla-ruedas-trasera')::uuid,
    'silla-ruedas-trasera',
    'Silla de ruedas trasera',
    'Ortomascotas',
    'Para perros con pérdida de movilidad en el tren trasero. Marco ligero, ajuste milimétrico y ruedas adaptadas al peso real.',
    array[
      'Marco de aluminio aeronáutico',
      'Ajuste por modelo del cuerpo',
      'Ruedas adaptadas al peso real',
      'Seguimiento sin coste el primer año'
    ]::text[],
    '/imgs_videos/lateral.jpg',
    'Perro con silla de ruedas trasera fabricada por El Mencey',
    10,
    true
  ),
  (
    md5('protesis-pata')::uuid,
    'protesis-pata',
    'Prótesis de pata',
    'Ortomascotas',
    'Extremidad artificial a medida con materiales que imitan el movimiento natural y forrado interno antirozaduras.',
    array[
      'Termoplástico flexible certificado médico',
      'Forrado interno antirozaduras',
      'Reemplazos por crecimiento sin recompra',
      'Validación con tu veterinario'
    ]::text[],
    '/imgs_videos/IMG_20230422_124804.jpg',
    'Prótesis de pata con bota antideslizante azul',
    20,
    true
  ),
  (
    md5('ortesis-articulada')::uuid,
    'ortesis-articulada',
    'Órtesis / férula articulada',
    'Ortomascotas',
    'Férula a medida para estabilizar articulaciones lesionadas o postoperadas sin restar movilidad natural.',
    array[
      'Diseño anatómico por molde',
      'Articulación ajustable',
      'Ligera y transpirable',
      'Compatible con rehabilitación'
    ]::text[],
    '/imgs_videos/pla-gato4.jpg',
    'Órtesis articulada El Mencey para perros',
    30,
    true
  ),
  (
    md5('arnes-soporte')::uuid,
    'arnes-soporte',
    'Arnés de soporte',
    'Su Can',
    'Arnés con asas reforzadas para que tú puedas ayudarle a levantarse, subir escaleras o entrar al coche sin lesionarte.',
    array[
      'Asas ergonómicas reforzadas',
      'Distribución de peso anatómica',
      'Materiales transpirables',
      'Tallas a medida según peso y morfología'
    ]::text[],
    '/imgs_videos/20210707_200030.jpg',
    'Perro con arnés de soporte para ayuda al cuidador',
    40,
    true
  ),
  (
    md5('protectores-botas')::uuid,
    'protectores-botas',
    'Protectores y botas',
    'Su Can',
    'Suela antideslizante y cierre seguro. Evita heridas por arrastre y protege articulaciones durante la rehabilitación.',
    array[
      'Suela antideslizante para suelos lisos',
      'Cierre seguro que no se sale',
      'Recambios disponibles por unidad',
      'Envíos a todas las islas en 48-72h'
    ]::text[],
    '/imgs_videos/SAVE_20200328_090304.jpg',
    'Protectores y botas para perros El Mencey y Su Can',
    50,
    true
  ),
  (
    md5('protector-articular')::uuid,
    'protector-articular',
    'Protector articular',
    'Su Can',
    'Protector elástico para zonas con rozadura, postoperatorio leve o protección en paseos largos en monte.',
    array[
      'Tejido elástico de alta resistencia',
      'Cierre por velcro reforzado',
      'No restringe el movimiento',
      'Lavable y reutilizable'
    ]::text[],
    '/imgs_videos/20210508_183533.jpg',
    'Protector articular azul El Mencey',
    60,
    true
  )
on conflict (slug) do nothing;

-- ---------- seed: product↔problem relations ----------
-- 17 relations matching the static catalog.ts dataset.

insert into public.catalog_product_problems (product_id, problem_id) values
  -- silla-ruedas-trasera (5)
  (md5('silla-ruedas-trasera')::uuid, 'displasia'),
  (md5('silla-ruedas-trasera')::uuid, 'hernia-discal'),
  (md5('silla-ruedas-trasera')::uuid, 'paralisis-trasera'),
  (md5('silla-ruedas-trasera')::uuid, 'postoperatorio'),
  (md5('silla-ruedas-trasera')::uuid, 'edad-avanzada'),
  -- protesis-pata (1)
  (md5('protesis-pata')::uuid, 'amputacion'),
  -- ortesis-articulada (3)
  (md5('ortesis-articulada')::uuid, 'rotura-ligamento'),
  (md5('ortesis-articulada')::uuid, 'displasia'),
  (md5('ortesis-articulada')::uuid, 'postoperatorio'),
  -- arnes-soporte (2)
  (md5('arnes-soporte')::uuid, 'edad-avanzada'),
  (md5('arnes-soporte')::uuid, 'postoperatorio'),
  -- protectores-botas (3)
  (md5('protectores-botas')::uuid, 'suelos-resbaladizos'),
  (md5('protectores-botas')::uuid, 'heridas-arrastre'),
  (md5('protectores-botas')::uuid, 'postoperatorio'),
  -- protector-articular (3)
  (md5('protector-articular')::uuid, 'suelos-resbaladizos'),
  (md5('protector-articular')::uuid, 'heridas-arrastre'),
  (md5('protector-articular')::uuid, 'postoperatorio')
on conflict (product_id, problem_id) do nothing;
