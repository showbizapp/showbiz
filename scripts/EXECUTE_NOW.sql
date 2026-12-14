-- ============================================================
-- EXECUTAR AGORA - ShowBiz Provisionamento Completo
-- Copie tudo e cole no SQL Editor do Supabase
-- https://wcmirswmbpaansusqcdo.supabase.co
-- ============================================================

-- ============================================
-- ETAPA 1: Extensions
-- ============================================
create extension if not exists "uuid-ossp";
create extension if not exists "postgis";
create extension if not exists "plpgsql";

-- ============================================
-- ETAPA 2: Enums (Angola-specific)
-- ============================================
create type tenant_role as enum ('owner', 'manager');
create type gender_type as enum ('masculino', 'feminino', 'outro', 'prefiro_nao_partilhar');
create type experience_level as enum ('iniciante', 'intermedio', 'avancado', 'profissional');
create type commercial_status as enum ('desconsiderado', 'considerado', 'profissional');
create type verification_status_enum as enum ('pending', 'verified', 'rejeitado', 'em_analise');
create type angola_id_type_enum as enum ('bilhete', 'passaporte', 'cidadania', 'outro');
create type vocal_type_enum as enum ('bass', 'baritone', 'tenor', 'alto', 'soprano', 'contralto');

-- ============================================
-- ETAPA 3: Base Tables
-- ============================================

-- Profiles table
create table profiles (
  id uuid primary key default uuid_generate_v4(),
  full_name text,
  avatar_url text,
  phone text,
  updated_at timestamptz default now()
);

-- Tenants (Artistas)
create table tenants (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text unique not null,
  created_at timestamptz default now()
);

-- Tenant Members
create table tenant_members (
  tenant_id uuid references tenants(id) on delete cascade,
  profile_id uuid references profiles(id) on delete cascade,
  role tenant_role default 'owner',
  created_at timestamptz default now(),
  primary key (tenant_id, profile_id)
);

-- Plans e Assinaturas
create table plans (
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

create table subscriptions (
  id uuid primary key default uuid_generate_v4(),
  tenant_id uuid references tenants(id) on delete cascade,
  plan_id uuid references plans(id),
  status text not null,
  current_period_start timestamptz not null,
  current_period_end timestamptz not null,
  payment_provider text,
  provider_subscription_id text
);

-- ============================================================
-- ETAPA 4: ARTIST DNA - Main Artist Profile Table
-- ============================================================

create table artist_dna (
  id uuid primary key default uuid_generate_v4(),
  tenant_id uuid references tenants(id) not null,
  uuid uuid default uuid_generate_v4(),
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null,

  -- Step 1: Basic Information
  stage_name text not null,
  real_name text,
  date_of_birth date,
  gender gender_type,

  -- Step 2: Music Segment/Genre
  primary_genre text not null,
  secondary_genres text[],
  subgenre text,
  music_style_tags text[],

  -- Step 3: Instruments & Skills
  instruments_played text[],
  instruments_proficient jsonb,
  vocal_type vocal_type_enum,

  -- Step 4: Experience & Background
  years_active integer,
  previous_groups text[],
  music_background text,
  experience_level experience_level,

  -- Step 5: Goals & Aspirations
  career_goals text[],
  short_term_goals text[],
  long_term_goals text[],
  target_markets text[],

  -- Step 6: Contact & Location
  location text,
  phone_number text,
  email text,
  website text,
  social_links jsonb,

  -- Step 7: Bio & Story
  bio text,
  artist_story text,
  unique_selling_point text,

  -- Step 8: Rider & Technical Requirements
  rider_requirements jsonb,
  preferred_bands jsonb,
  sound_engineer_preferences jsonb,

  -- Step 9: Media Assets
  profile_picture_url text,
  cover_image_url text,
  videos jsonb,
  audio_samples jsonb,
  gallery_images text[],

  -- Step 10: Commercial Data
  commercial_status commercial_status,
  hourly_rate decimal(12, 2),
  availability jsonb,
  contract_preferences jsonb,

  -- Angola-specific fields
  angola_id_type angola_id_type_enum,
  angola_id_number text,
  bank_account_number text,
  bank_name text,
  bank_branch text,

  -- Visibility & Privacy
  is_public boolean default false,
  show_contact_info boolean default true,
  allow_commercial_inquiries boolean default true,
  allow_media_sharing boolean default true,

  -- Metadata
  last_active_at timestamptz,
  verification_status verification_status_enum default 'pending',
  featured boolean default false
);

-- ============================================
-- ETAPA 5: Indexes
-- ============================================

create index idx_artist_dna_tenant_id on artist_dna(tenant_id);
create index idx_artist_dna_uuid on artist_dna(uuid);
create index idx_artist_dna_stage_name on artist_dna(stage_name);
create index idx_artist_dna_primary_genre on artist_dna(primary_genre);
create index idx_artist_dna_featured on artist_dna(featured);
create index idx_artist_dna_verification_status on artist_dna(verification_status);
create index idx_artist_dna_commercial_status on artist_dna(commercial_status);

-- ============================================
-- ETAPA 6: Triggers
-- ============================================

create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger update_artist_dna_updated_at
before update on artist_dna
for each row
execute function update_updated_at_column();

-- ============================================
-- ETAPA 7: Row Level Security (RLS)
-- ============================================

alter table profiles enable row level security;
alter table tenants enable row level security;
alter table tenant_members enable row level security;
alter table artist_dna enable row level security;

create policy "Utilizadores só vêem os seus tenants" on tenants
  for select using (id in (select tenant_id from tenant_members where profile_id = auth.uid()));

create policy "Membros só vêem membros do seu tenant" on tenant_members
  for select using (tenant_id in (select tenant_id from tenant_members where profile_id = auth.uid()));

create policy "Tenant members can read artist DNA"
  on artist_dna for select
  using (tenant_id in (
    select t.id from tenants t
    join tenant_members tm on t.id = tm.tenant_id
    where tm.profile_id in (select id from profiles where id = auth.uid())
  ));

create policy "Tenant owners can update artist DNA"
  on artist_dna for update
  using (tenant_id in (
    select t.id from tenants t
    join tenant_members tm on t.id = tm.tenant_id
    where tm.profile_id in (select id from profiles where id = auth.uid()) and tm.role in ('owner', 'manager')
  ));

create policy "Tenant owners can insert artist DNA"
  on artist_dna for insert
  with check (tenant_id in (
    select t.id from tenants t
    join tenant_members tm on t.id = tm.tenant_id
    where tm.profile_id in (select id from profiles where id = auth.uid()) and tm.role in ('owner', 'manager')
  ));

create policy "Tenant owners can delete artist DNA"
  on artist_dna for delete
  using (tenant_id in (
    select t.id from tenants t
    join tenant_members tm on t.id = tm.tenant_id
    where tm.profile_id in (select id from profiles where id = auth.uid()) and tm.role in ('owner', 'manager')
  ));

-- ============================================
-- ETAPA 8: Seed Data (Planos)
-- ============================================

insert into plans (code, name, price_aoa, interval, limits, features, sort_order) values
('free', 'Plano Gratuito', 0, 'monthly',
  '{"max_artists": 1, "storage_mb": 100, "projects": 1}',
  '{"features": ["profile_creation", "basic_search", "up_to_1_image"]}',
  0),
('basic', 'Plano Básico', 5000, 'monthly',
  '{"max_artists": 3, "storage_mb": 500, "projects": 3}',
  '{"features": ["profile_creation", "advanced_search", "up_to_5_images", "audio_upload", "contact_form"]}',
  1),
('pro', 'Plano Pro', 15000, 'monthly',
  '{"max_artists": 10, "storage_mb": 2000, "projects": 10}',
  '{"features": ["profile_creation", "advanced_search", "unlimited_images", "audio_upload", "video_previews", "contact_form", "analytics"]}',
  2),
('premium', 'Plano Premium', 35000, 'monthly',
  '{"max_artists": 50, "storage_mb": 10000, "projects": 50}',
  '{"features": ["profile_creation", "advanced_search", "unlimited_images", "audio_upload", "video_previews", "contact_form", "analytics", "priority_support"]}',
  3);

-- ============================================
-- ETAPA 9: Storage Buckets Configuration
-- ============================================

-- Buckets should be created via Dashboard or CLI
-- SQL for verification:
-- create bucket artist-avatars public;
-- create bucket artist-gallery private;
-- create bucket audio-samples private;

-- ============================================
-- FIM DO PROVISIONAMENTO
-- ============================================

-- Verificar com:
-- select table_name from information_schema.tables where table_schema = 'public';
-- select code, name from plans order by sort_order;