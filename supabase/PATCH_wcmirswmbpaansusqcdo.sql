-- SHOWBIZ PATCH (colar no Supabase SQL Editor) - project wcmirswmbpaansusqcdo
-- Objetivo: fechar o fluxo Auth -> Tenant -> Artist DNA neste projecto.
-- Seguro para re-execução (idempotente onde possível).

begin;

-- 1) Extensões / tipos base
create extension if not exists "uuid-ossp";
do $$ begin
  create type tenant_role as enum ('owner', 'manager');
exception when duplicate_object then null; end $$;

-- 2) Tabelas base em falta
create table if not exists public.tenants (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text unique not null,
  created_at timestamptz default now()
);

create table if not exists public.tenant_members (
  tenant_id uuid references public.tenants(id) on delete cascade,
  profile_id uuid references public.profiles(id) on delete cascade,
  role tenant_role default 'owner',
  created_at timestamptz default now(),
  primary key (tenant_id, profile_id)
);

create table if not exists public.plans (
  id uuid primary key default uuid_generate_v4(),
  code text unique not null,
  name text not null,
  price_aoa integer not null,
  interval text not null,
  limits jsonb not null,
  features jsonb not null,
  is_active boolean default true,
  sort_order integer default 0
);

create table if not exists public.subscriptions (
  id uuid primary key default uuid_generate_v4(),
  tenant_id uuid references public.tenants(id) on delete cascade,
  plan_id uuid references public.plans(id),
  status text not null,
  current_period_start timestamptz not null,
  current_period_end timestamptz not null,
  payment_provider text,
  provider_subscription_id text
);

-- 3) Ajuste artist_dna para FK tenant (já existe no projecto)
alter table public.artist_dna
  drop constraint if exists artist_dna_tenant_id_fkey;
alter table public.artist_dna
  add constraint artist_dna_tenant_id_fkey
  foreign key (tenant_id) references public.tenants(id) on delete cascade;

-- 4) Tabela de tracking de media (usada pelo upload; best-effort no app)
create table if not exists public.media_uploads (
  id uuid primary key default uuid_generate_v4(),
  tenant_id uuid references public.tenants(id) not null,
  bucket_name text not null,
  file_path text not null,
  file_size bigint,
  content_type text,
  upload_status text check (upload_status in ('pending', 'processing', 'completed', 'failed')) default 'pending',
  uploaded_by uuid references public.profiles(id),
  created_at timestamptz default now(),
  completed_at timestamptz,
  duration_seconds integer,
  thumbnail_path text,
  artist_dna_id uuid references public.artist_dna(id)
);
create index if not exists idx_media_uploads_tenant_id on public.media_uploads(tenant_id);
create index if not exists idx_media_uploads_artist_dna_id on public.media_uploads(artist_dna_id);

-- 5) Bootstrap profile + tenant + owner membership no signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_full_name text;
  v_artist_name text;
  v_tenant_name text;
  v_base_slug text;
  v_slug text;
  v_tenant_id uuid;
begin
  v_full_name := nullif(trim(coalesce(new.raw_user_meta_data ->> 'full_name', '')), '');
  v_artist_name := nullif(trim(coalesce(new.raw_user_meta_data ->> 'artist_name', '')), '');

  insert into public.profiles (id, full_name, phone, updated_at)
  values (new.id, v_full_name, new.phone, now())
  on conflict (id) do update
    set full_name = excluded.full_name,
        phone = coalesce(excluded.phone, public.profiles.phone),
        updated_at = now();

  v_tenant_name := coalesce(v_artist_name, v_full_name, split_part(new.email, '@', 1), 'Artista');
  v_base_slug := lower(regexp_replace(v_tenant_name, '[^a-zA-Z0-9]+', '-', 'g'));
  v_base_slug := regexp_replace(v_base_slug, '(^-+|-+$)', '', 'g');
  if v_base_slug is null or v_base_slug = '' then
    v_base_slug := 'artista';
  end if;
  v_slug := v_base_slug || '-' || substr(replace(new.id::text, '-', ''), 1, 8);

  insert into public.tenants (name, slug)
  values (v_tenant_name, v_slug)
  returning id into v_tenant_id;

  insert into public.tenant_members (tenant_id, profile_id, role)
  values (v_tenant_id, new.id, 'owner')
  on conflict (tenant_id, profile_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

-- 6) RLS
alter table public.profiles enable row level security;
alter table public.tenants enable row level security;
alter table public.tenant_members enable row level security;
alter table public.artist_dna enable row level security;
alter table public.media_uploads enable row level security;

-- profiles
drop policy if exists "Users can read own profile" on public.profiles;
create policy "Users can read own profile" on public.profiles
  for select using (id = auth.uid());
drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile" on public.profiles
  for update using (id = auth.uid()) with check (id = auth.uid());
drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile" on public.profiles
  for insert with check (id = auth.uid());

-- tenant_members (sem auto-referência)
drop policy if exists "Membros sǜo vǦem membros do seu tenant" on public.tenant_members;
drop policy if exists "Users can read own memberships" on public.tenant_members;
create policy "Users can read own memberships" on public.tenant_members
  for select using (profile_id = auth.uid());

-- tenants
drop policy if exists "Utilizadores sǜo vǦem os seus tenants" on public.tenants;
drop policy if exists "Users can read own tenants" on public.tenants;
create policy "Users can read own tenants" on public.tenants
  for select using (
    exists (
      select 1 from public.tenant_members tm
      where tm.tenant_id = tenants.id and tm.profile_id = auth.uid()
    )
  );

-- artist_dna
drop policy if exists "Tenant members can read artist DNA" on public.artist_dna;
create policy "Tenant members can read artist DNA" on public.artist_dna
  for select using (tenant_id in (select tenant_id from public.tenant_members where profile_id = auth.uid()));
drop policy if exists "Tenant owners can update artist DNA" on public.artist_dna;
create policy "Tenant owners can update artist DNA" on public.artist_dna
  for update using (tenant_id in (select tenant_id from public.tenant_members where profile_id = auth.uid() and role in ('owner','manager')));
drop policy if exists "Tenant owners can insert artist DNA" on public.artist_dna;
create policy "Tenant owners can insert artist DNA" on public.artist_dna
  for insert with check (tenant_id in (select tenant_id from public.tenant_members where profile_id = auth.uid() and role in ('owner','manager')));
drop policy if exists "Tenant owners can delete artist DNA" on public.artist_dna;
create policy "Tenant owners can delete artist DNA" on public.artist_dna
  for delete using (tenant_id in (select tenant_id from public.tenant_members where profile_id = auth.uid() and role in ('owner','manager')));

-- media_uploads
drop policy if exists "Tenant members can read media uploads" on public.media_uploads;
create policy "Tenant members can read media uploads" on public.media_uploads
  for select using (tenant_id in (select tenant_id from public.tenant_members where profile_id = auth.uid()));
drop policy if exists "Tenant members can insert media uploads" on public.media_uploads;
create policy "Tenant members can insert media uploads" on public.media_uploads
  for insert with check (tenant_id in (select tenant_id from public.tenant_members where profile_id = auth.uid() and role in ('owner','manager')));

-- 7) Search index (criar apenas se ainda não existir) + unicidade para ON CONFLICT
create table if not exists public.artist_search_index (
  id uuid primary key default uuid_generate_v4(),
  artist_dna_id uuid references public.artist_dna(id) not null,
  search_vector tsvector,
  created_at timestamptz default now()
);
create unique index if not exists uq_artist_search_artist_dna_id on public.artist_search_index(artist_dna_id);
create index if not exists idx_artist_search_vector on public.artist_search_index using gin(search_vector);

-- 8) Storage bucket/policies (artist-avatars, público para leitura)
insert into storage.buckets (id, name, public)
values ('artist-avatars', 'artist-avatars', true)
on conflict (id) do update set public = true;

drop policy if exists "Public read artist avatars" on storage.objects;
create policy "Public read artist avatars" on storage.objects
  for select using (bucket_id = 'artist-avatars');

drop policy if exists "Auth upload artist avatars" on storage.objects;
create policy "Auth upload artist avatars" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'artist-avatars');

drop policy if exists "Auth update artist avatars" on storage.objects;
create policy "Auth update artist avatars" on storage.objects
  for update to authenticated
  using (bucket_id = 'artist-avatars');

drop policy if exists "Auth delete artist avatars" on storage.objects;
create policy "Auth delete artist avatars" on storage.objects
  for delete to authenticated
  using (bucket_id = 'artist-avatars');

commit;
