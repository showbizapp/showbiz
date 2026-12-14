-- SHOWBIZ SETUP FROM SCRATCH (projecto novo Supabase)
-- Colar no SQL Editor do projecto: kqjbuugdyhegpbatgijd
-- Seguro para re-execução (idempotente onde possível).

begin;

-- 1) Extensões / tipos
create extension if not exists "uuid-ossp";
do $$ begin
  create type tenant_role as enum ('owner', 'manager');
exception when duplicate_object then null; end $$;

-- 2) Profiles (ligado ao auth.users)
create table if not exists public.profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  full_name text,
  avatar_url text,
  phone text,
  updated_at timestamptz default now()
);

-- 3) Tenants + membros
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

-- 4) Planos e assinaturas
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

-- 5) Artist DNA
create table if not exists public.artist_dna (
  id uuid primary key default uuid_generate_v4(),
  tenant_id uuid references public.tenants(id) on delete cascade not null,
  uuid uuid default uuid_generate_v4(),
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null,

  stage_name text not null,
  real_name text,
  date_of_birth date,
  gender text check (gender in ('masculino', 'feminino', 'outro', 'prefiro_nao_partilhar')),

  primary_genre text not null,
  secondary_genres text[],
  subgenre text,
  music_style_tags text[],

  instruments_played text[],
  instruments_proficient jsonb,
  vocal_type text check (vocal_type in ('bass', 'baritone', 'tenor', 'alto', 'soprano', 'contralto')),

  years_active integer,
  previous_groups text[],
  music_background text,
  experience_level text check (experience_level in ('iniciante', 'intermedio', 'avancado', 'profissional')),

  career_goals text[],
  short_term_goals text[],
  long_term_goals text[],
  target_markets text[],

  location text,
  phone_number text,
  email text,
  website text,
  social_links jsonb,

  bio text,
  artist_story text,
  unique_selling_point text,

  rider_requirements jsonb,
  preferred_bands jsonb,
  sound_engineer_preferences jsonb,

  profile_picture_url text,
  cover_image_url text,
  videos jsonb,
  audio_samples jsonb,
  gallery_images text[],

  commercial_status text check (commercial_status in ('desconsiderado', 'considerado', 'profissional')),
  hourly_rate decimal(12, 2),
  availability jsonb,
  contract_preferences jsonb,

  angola_id_type text check (angola_id_type in ('bilhete', 'passaporte', 'cidadania', 'outro')),
  angola_id_number text,
  bank_account_number text,
  bank_name text,
  bank_branch text,

  is_public boolean default false,
  show_contact_info boolean default true,
  allow_commercial_inquiries boolean default true,
  allow_media_sharing boolean default true,

  last_active_at timestamptz,
  verification_status text check (verification_status in ('pending', 'verified', 'rejeitado', 'em_analise')) default 'pending',
  featured boolean default false
);

create index if not exists idx_artist_dna_tenant_id on public.artist_dna(tenant_id);
create index if not exists idx_artist_dna_uuid on public.artist_dna(uuid);
create index if not exists idx_artist_dna_stage_name on public.artist_dna(stage_name);
create index if not exists idx_artist_dna_primary_genre on public.artist_dna(primary_genre);

-- updated_at trigger
create or replace function public.update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists update_artist_dna_updated_at on public.artist_dna;
create trigger update_artist_dna_updated_at
before update on public.artist_dna
for each row execute function public.update_updated_at_column();

-- 6) Media uploads
create table if not exists public.media_uploads (
  id uuid primary key default uuid_generate_v4(),
  tenant_id uuid references public.tenants(id) on delete cascade not null,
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
  artist_dna_id uuid references public.artist_dna(id) on delete set null
);
create index if not exists idx_media_uploads_tenant_id on public.media_uploads(tenant_id);
create index if not exists idx_media_uploads_artist_dna_id on public.media_uploads(artist_dna_id);

-- 7) Bootstrap: profile + tenant + owner no signup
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

-- 8) RLS
alter table public.profiles enable row level security;
alter table public.tenants enable row level security;
alter table public.tenant_members enable row level security;
alter table public.plans enable row level security;
alter table public.subscriptions enable row level security;
alter table public.artist_dna enable row level security;
alter table public.media_uploads enable row level security;

-- profiles
drop policy if exists "Users can read own profile" on public.profiles;
create policy "Users can read own profile" on public.profiles for select using (id = auth.uid());
drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());
drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile" on public.profiles for insert with check (id = auth.uid());

-- tenant_members (sem auto-referência / remove policies antigas recursivas)
drop policy if exists "Users can read own memberships" on public.tenant_members;
drop policy if exists "Membros só vêem membros do seu tenant" on public.tenant_members;
DO $$
DECLARE r record;
BEGIN
  FOR r IN SELECT policyname FROM pg_policies WHERE schemaname='public' AND tablename='tenant_members' AND cmd='SELECT' AND policyname <> 'Users can read own memberships'
  LOOP EXECUTE format('drop policy if exists %I on public.tenant_members', r.policyname); END LOOP;
END $$;
create policy "Users can read own memberships" on public.tenant_members for select using (profile_id = auth.uid());

-- tenants
drop policy if exists "Users can read own tenants" on public.tenants;
create policy "Users can read own tenants" on public.tenants for select using (
  exists (select 1 from public.tenant_members tm where tm.tenant_id = tenants.id and tm.profile_id = auth.uid())
);

-- plans (leitura pública de planos activos)
drop policy if exists "Public can read active plans" on public.plans;
create policy "Public can read active plans" on public.plans for select using (is_active = true);

-- subscriptions
drop policy if exists "Tenant members can read subscriptions" on public.subscriptions;
create policy "Tenant members can read subscriptions" on public.subscriptions for select using (
  tenant_id in (select tenant_id from public.tenant_members where profile_id = auth.uid())
);

-- artist_dna
drop policy if exists "Tenant members can read artist DNA" on public.artist_dna;
create policy "Tenant members can read artist DNA" on public.artist_dna for select using (
  tenant_id in (select tenant_id from public.tenant_members where profile_id = auth.uid())
);
drop policy if exists "Tenant owners can insert artist DNA" on public.artist_dna;
create policy "Tenant owners can insert artist DNA" on public.artist_dna for insert with check (
  tenant_id in (select tenant_id from public.tenant_members where profile_id = auth.uid() and role in ('owner','manager'))
);
drop policy if exists "Tenant owners can update artist DNA" on public.artist_dna;
create policy "Tenant owners can update artist DNA" on public.artist_dna for update using (
  tenant_id in (select tenant_id from public.tenant_members where profile_id = auth.uid() and role in ('owner','manager'))
);
drop policy if exists "Tenant owners can delete artist DNA" on public.artist_dna;
create policy "Tenant owners can delete artist DNA" on public.artist_dna for delete using (
  tenant_id in (select tenant_id from public.tenant_members where profile_id = auth.uid() and role in ('owner','manager'))
);

drop policy if exists "Public can read public artist dna" on public.artist_dna;
create policy "Public can read public artist dna" on public.artist_dna for select using (is_public = true);

-- media_uploads
drop policy if exists "Tenant members can read media uploads" on public.media_uploads;
create policy "Tenant members can read media uploads" on public.media_uploads for select using (
  tenant_id in (select tenant_id from public.tenant_members where profile_id = auth.uid())
);
drop policy if exists "Tenant members can insert media uploads" on public.media_uploads;
create policy "Tenant members can insert media uploads" on public.media_uploads for insert with check (
  tenant_id in (select tenant_id from public.tenant_members where profile_id = auth.uid() and role in ('owner','manager'))
);

-- 9) Search index (mínimo)
create table if not exists public.artist_search_index (
  id uuid primary key default uuid_generate_v4(),
  artist_dna_id uuid references public.artist_dna(id) on delete cascade not null,
  search_vector tsvector,
  created_at timestamptz default now()
);
create unique index if not exists uq_artist_search_artist_dna_id on public.artist_search_index(artist_dna_id);
create index if not exists idx_artist_search_vector on public.artist_search_index using gin(search_vector);
alter table public.artist_search_index enable row level security;
drop policy if exists "Tenant members can read search index" on public.artist_search_index;
create policy "Tenant members can read search index" on public.artist_search_index for select using (
  artist_dna_id in (select id from public.artist_dna where tenant_id in (select tenant_id from public.tenant_members where profile_id = auth.uid()))
);

-- trigger search index (SECURITY DEFINER para não falhar com RLS)
create or replace function public.update_artist_search_index()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  other_genres_text text;
begin
  other_genres_text := coalesce(new.secondary_genres::text, '') || ',' || coalesce(new.target_markets::text, '');
  insert into artist_search_index (artist_dna_id, search_vector)
  values (
    new.id,
    setweight(to_tsvector('portuguese', coalesce(new.stage_name, '')), 'A') ||
    setweight(to_tsvector('portuguese', coalesce(new.real_name, '')), 'B') ||
    setweight(to_tsvector('portuguese', coalesce(new.bio, '')), 'C') ||
    setweight(to_tsvector('portuguese', coalesce(new.primary_genre, '')), 'D') ||
    setweight(to_tsvector('portuguese', coalesce(new.subgenre, '')), 'D') ||
    setweight(to_tsvector('portuguese', coalesce(other_genres_text, '')), 'D')
  )
  on conflict (artist_dna_id)
  do update set
    search_vector = setweight(to_tsvector('portuguese', coalesce(new.stage_name, '')), 'A') ||
      setweight(to_tsvector('portuguese', coalesce(new.real_name, '')), 'B') ||
      setweight(to_tsvector('portuguese', coalesce(new.bio, '')), 'C') ||
      setweight(to_tsvector('portuguese', coalesce(new.primary_genre, '')), 'D') ||
      setweight(to_tsvector('portuguese', coalesce(new.subgenre, '')), 'D') ||
      setweight(to_tsvector('portuguese', coalesce(other_genres_text, '')), 'D'),
    created_at = now();
  return new;
end;
$$;
drop trigger if exists trigger_update_artist_search on public.artist_dna;
create trigger trigger_update_artist_search
after insert or update on public.artist_dna
for each row execute function public.update_artist_search_index();
-- 10) Storage bucket para fotos (artist-avatars)
insert into storage.buckets (id, name, public)
values ('artist-avatars', 'artist-avatars', true)
on conflict (id) do update set public = true;

drop policy if exists "Public read artist avatars" on storage.objects;
create policy "Public read artist avatars" on storage.objects for select using (bucket_id = 'artist-avatars');
drop policy if exists "Auth upload artist avatars" on storage.objects;
create policy "Auth upload artist avatars" on storage.objects for insert to authenticated with check (bucket_id = 'artist-avatars');
drop policy if exists "Auth update artist avatars" on storage.objects;
create policy "Auth update artist avatars" on storage.objects for update to authenticated using (bucket_id = 'artist-avatars');
drop policy if exists "Auth delete artist avatars" on storage.objects;
create policy "Auth delete artist avatars" on storage.objects for delete to authenticated using (bucket_id = 'artist-avatars');

insert into storage.buckets (id, name, public) values
  ('artist-gallery','artist-gallery', true),
  ('audio-samples','audio-samples', true),
  ('video-previews','video-previews', true)
on conflict (id) do update set public = excluded.public;

drop policy if exists \"Public read media buckets\" on storage.objects;
create policy \"Public read media buckets\" on storage.objects for select using (bucket_id in ('artist-gallery','audio-samples','video-previews'));
drop policy if exists \"Auth upload media buckets\" on storage.objects;
create policy \"Auth upload media buckets\" on storage.objects for insert to authenticated with check (bucket_id in ('artist-gallery','audio-samples','video-previews'));
drop policy if exists \"Auth update media buckets\" on storage.objects;
create policy \"Auth update media buckets\" on storage.objects for update to authenticated using (bucket_id in ('artist-gallery','audio-samples','video-previews'));
drop policy if exists \"Auth delete media buckets\" on storage.objects;
create policy \"Auth delete media buckets\" on storage.objects for delete to authenticated using (bucket_id in ('artist-gallery','audio-samples','video-previews'));
-- Leads / oportunidades (booking)
create table if not exists public.leads (
  id uuid primary key default uuid_generate_v4(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  artist_dna_id uuid references public.artist_dna(id) on delete set null,
  contact_name text not null,
  contact_email text,
  contact_phone text,
  source text,
  message text,
  status text not null default 'novo' check (status in ('novo','contactado','fechado','perdido')),
  value_aoa numeric(12,2),
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);
create index if not exists idx_leads_tenant_id on public.leads(tenant_id);
create index if not exists idx_leads_artist_dna_id on public.leads(artist_dna_id);
create index if not exists idx_leads_status on public.leads(status);
alter table public.leads enable row level security;
drop policy if exists \"Tenant members can read leads\" on public.leads;
create policy \"Tenant members can read leads\" on public.leads for select using (tenant_id in (select tenant_id from public.tenant_members where profile_id = auth.uid()));
drop policy if exists \"Tenant members can insert leads\" on public.leads;
create policy \"Tenant members can insert leads\" on public.leads for insert with check (tenant_id in (select tenant_id from public.tenant_members where profile_id = auth.uid() and role in ('owner','manager')));
drop policy if exists \"Tenant members can update leads\" on public.leads;
create policy \"Tenant members can update leads\" on public.leads for update using (tenant_id in (select tenant_id from public.tenant_members where profile_id = auth.uid() and role in ('owner','manager')));
drop policy if exists \"Tenant members can delete leads\" on public.leads;
create policy \"Tenant members can delete leads\" on public.leads for delete using (tenant_id in (select tenant_id from public.tenant_members where profile_id = auth.uid() and role in ('owner','manager')));
-- RPC: criar lead a partir do perfil público
create or replace function public.create_public_booking(
  p_artist_uuid uuid,
  p_contact_name text,
  p_contact_email text default null,
  p_contact_phone text default null,
  p_message text default null,
  p_source text default 'perfil_publico'
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_artist record;
  v_lead_id uuid;
begin
  select id, tenant_id, is_public, allow_commercial_inquiries
    into v_artist from public.artist_dna where uuid = p_artist_uuid limit 1;
  if not found or v_artist.is_public is not true then
    raise exception 'Perfil não encontrado ou não público';
  end if;
  if v_artist.allow_commercial_inquiries is not true then
    raise exception 'Este artista não está a aceitar pedidos comerciais';
  end if;
  if coalesce(trim(p_contact_name), '') = '' then
    raise exception 'Nome de contacto é obrigatório';
  end if;
  insert into public.leads (tenant_id, artist_dna_id, contact_name, contact_email, contact_phone, source, message, status)
  values (v_artist.tenant_id, v_artist.id, trim(p_contact_name), nullif(trim(coalesce(p_contact_email,'')),''), nullif(trim(coalesce(p_contact_phone,'')),''), coalesce(nullif(trim(coalesce(p_source,'')),''), 'perfil_publico'), nullif(trim(coalesce(p_message,'')),''), 'novo')
  returning id into v_lead_id;
  return v_lead_id;
end;
$$;
grant execute on function public.create_public_booking(uuid,text,text,text,text,text) to anon, authenticated;
-- Bookings / agenda
create table if not exists public.bookings (
  id uuid primary key default uuid_generate_v4(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  artist_dna_id uuid references public.artist_dna(id) on delete set null,
  lead_id uuid references public.leads(id) on delete set null,
  title text not null,
  event_date date not null,
  start_time time,
  end_time time,
  location text,
  status text not null default 'pendente' check (status in ('pendente','confirmado','concluido','cancelado')),
  payment_status text not null default 'nao_pago' check (payment_status in ('nao_pago','parcial','pago','reembolsado')),
  amount_aoa numeric(12,2),
  payment_reference text,
  notes text,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);
create index if not exists idx_bookings_tenant_id on public.bookings(tenant_id);
create index if not exists idx_bookings_event_date on public.bookings(event_date);
alter table public.bookings enable row level security;
drop policy if exists \"Tenant members can read bookings\" on public.bookings;
create policy \"Tenant members can read bookings\" on public.bookings for select using (tenant_id in (select tenant_id from public.tenant_members where profile_id = auth.uid()));
drop policy if exists \"Tenant members can insert bookings\" on public.bookings;
create policy \"Tenant members can insert bookings\" on public.bookings for insert with check (tenant_id in (select tenant_id from public.tenant_members where profile_id = auth.uid() and role in ('owner','manager')));
drop policy if exists \"Tenant members can update bookings\" on public.bookings;
create policy \"Tenant members can update bookings\" on public.bookings for update using (tenant_id in (select tenant_id from public.tenant_members where profile_id = auth.uid() and role in ('owner','manager')));
drop policy if exists \"Tenant members can delete bookings\" on public.bookings;
create policy \"Tenant members can delete bookings\" on public.bookings for delete using (tenant_id in (select tenant_id from public.tenant_members where profile_id = auth.uid() and role in ('owner','manager')));
-- Payments (manual now; gateway-ready)
create table if not exists public.payments (
  id uuid primary key default uuid_generate_v4(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  booking_id uuid not null references public.bookings(id) on delete cascade,
  provider text not null default 'manual' check (provider in ('manual','multicaixa_express','bank_transfer','stripe','other')),
  method text,
  status text not null default 'pending' check (status in ('pending','processing','paid','failed','cancelled','refunded')),
  amount_aoa numeric(12,2) not null,
  currency text not null default 'AOA',
  reference text,
  external_id text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);
create index if not exists idx_payments_tenant_id on public.payments(tenant_id);
create index if not exists idx_payments_booking_id on public.payments(booking_id);
create index if not exists idx_payments_status on public.payments(status);
alter table public.payments enable row level security;
drop policy if exists \"Tenant members can read payments\" on public.payments;
create policy \"Tenant members can read payments\" on public.payments for select using (tenant_id in (select tenant_id from public.tenant_members where profile_id = auth.uid()));
drop policy if exists \"Tenant members can insert payments\" on public.payments;
create policy \"Tenant members can insert payments\" on public.payments for insert with check (tenant_id in (select tenant_id from public.tenant_members where profile_id = auth.uid() and role in ('owner','manager')));
drop policy if exists \"Tenant members can update payments\" on public.payments;
create policy \"Tenant members can update payments\" on public.payments for update using (tenant_id in (select tenant_id from public.tenant_members where profile_id = auth.uid() and role in ('owner','manager')));
commit;









