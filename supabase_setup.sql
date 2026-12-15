-- Run this entire script in Supabase: SQL Editor -> New query

create table if not exists public.products (
  id text primary key,
  name text not null,
  model text,
  storage text,
  price text,
  category text not null,
  status text not null default 'In Stock',
  battery text,
  variant text,
  color text,
  images jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.appointments (
  id text primary key,
  name text not null,
  phone text not null,
  model text not null,
  date text not null,
  time text not null,
  issue text,
  status text not null default 'Pending',
  created_at timestamptz not null default now()
);

create table if not exists public.settings (
  key text primary key,
  value text not null,
  updated_at timestamptz not null default now()
);

grant usage on schema public to anon, authenticated;
grant all on table public.products to anon, authenticated;
grant all on table public.appointments to anon, authenticated;
grant all on table public.settings to anon, authenticated;

alter table public.products enable row level security;
alter table public.appointments enable row level security;
alter table public.settings enable row level security;

drop policy if exists "Public can read products" on public.products;
drop policy if exists "Anyone can submit appointments" on public.appointments;
drop policy if exists "Public can read settings" on public.settings;
drop policy if exists "Public can manage products" on public.products;
drop policy if exists "Public can manage appointments" on public.appointments;
drop policy if exists "Public can manage settings" on public.settings;
drop policy if exists "Public can view IPHONFY images" on storage.objects;

create policy "Public can read products"
  on public.products for select
  using (true);

create policy "Anyone can submit appointments"
  on public.appointments for insert
  with check (true);

create policy "Public can read settings"
  on public.settings for select
  using (true);

create policy "Authenticated users can manage products"
  on public.products for all
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated users can manage appointments"
  on public.appointments for all
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated users can manage settings"
  on public.settings for all
  to authenticated
  using (true)
  with check (true);

create policy "Public can manage products"
  on public.products for all
  using (true)
  with check (true);

create policy "Public can manage appointments"
  on public.appointments for all
  using (true)
  with check (true);

create policy "Public can manage settings"
  on public.settings for all
  using (true)
  with check (true);

insert into storage.buckets (id, name, public)
values ('iphonfy-images', 'iphonfy-images', true)
on conflict (id) do update set public = true;

create policy "Public can view IPHONFY images"
  on storage.objects for select
  using (bucket_id = 'iphonfy-images');

drop policy if exists "Authenticated users can upload IPHONFY images" on storage.objects;
drop policy if exists "Authenticated users can delete IPHONFY images" on storage.objects;

create policy "Browser admin can upload IPHONFY images"
  on storage.objects for insert
  with check (bucket_id = 'iphonfy-images');

create policy "Browser admin can delete IPHONFY images"
  on storage.objects for delete
  using (bucket_id = 'iphonfy-images');

notify pgrst, 'reload schema';
