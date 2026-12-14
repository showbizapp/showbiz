-- ============================================================
-- SHOWBIZ - Supabase Schema for Angola Artist Career Management
-- ============================================================
-- Angola-specific: AOA currency, Africa/Luanda timezone, Portuguese language
-- Execute this script in Supabase SQL Editor or via `supabase db push`

-- ============================================================
-- 1. EXTENSIONS
-- ============================================================
create extension if not exists "uuid-ossp";
create extension if not exists "postgis";
create extension if not exists "plpgsql";

-- ============================================================
-- 2. ENUMS
-- ============================================================
create type tenant_role as enum ('owner', 'manager');
create type gender_type as enum ('masculino', 'feminino', 'outro', 'prefiro_nao_partilhar');
create type experience_level as enum ('iniciante', 'intermedio', 'avancado', 'profissional');
create type commercial_status as enum ('desconsiderado', 'considerado', 'profissional');
create type verification_status_enum as enum ('pending', 'verified', 'rejeitado', 'em_analise');
create type angola_id_type_enum as enum ('bilhete', 'passaporte', 'cidadania', 'outro');
create type vocal_type_enum as enum ('bass', 'baritone', 'tenor', 'alto', 'soprano', 'contralto');

-- ============================================================
-- 3. BASE TABLES
-- ============================================================

-- Profiles table (links to auth.users)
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

-- Plans e Assinaturas (conforme DEC-OPEN-004)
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
-- 4. ARTIST DNA - Main Artist Profile Table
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

  -- Step 7: Bio & Story (Portuguese text)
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

-- ============================================================
-- 5. SEARCH INDEX TABLE
-- ============================================================

create table artist_search_index (
  id uuid primary key default uuid_generate_v4(),
  artist_dna_id uuid references artist_dna(id) not null,
  search_vector tsvector,
  created_at timestamptz default now()
);

-- ============================================================
-- 6. INDEXES
-- ============================================================

-- Artist DNA indexes
create index idx_artist_dna_tenant_id on artist_dna(tenant_id);
create index idx_artist_dna_uuid on artist_dna(uuid);
create index idx_artist_dna_stage_name on artist_dna(stage_name);
create index idx_artist_dna_primary_genre on artist_dna(primary_genre);
create index idx_artist_dna_featured on artist_dna(featured);
create index idx_artist_dna_verification_status on artist_dna(verification_status);
create index idx_artist_dna_commercial_status on artist_dna(commercial_status);

-- Search index
create index idx_artist_search_vector on artist_search_index using gin(search_vector);
create index idx_artist_search_artist_dna_id on artist_search_index(artist_dna_id);

-- ============================================================
-- 7. TRIGGERS
-- ============================================================

-- Update timestamp trigger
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

-- ============================================================
-- 8. SEARCH INDEX FUNCTION
-- ============================================================

create or replace function update_artist_search_index()
returns trigger as $$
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
$$ language plpgsql;

create trigger trigger_update_artist_search
after insert or update on artist_dna
for each row
execute function update_artist_search_index();

-- ============================================================
-- 9. ROW LEVEL SECURITY (RLS)
-- ============================================================

-- Enable RLS on all sensitive tables
alter table profiles enable row level security;
alter table tenants enable row level security;
alter table tenant_members enable row level security;
alter table artist_dna enable row level security;

-- Tenants policies
create policy "Utilizadores só vêem os seus tenants" on tenants
  for select using (id in (select tenant_id from tenant_members where profile_id = auth.uid()));

-- Tenant members policies
create policy "Membros só vêem membros do seu tenant" on tenant_members
  for select using (tenant_id in (select tenant_id from tenant_members where profile_id = auth.uid()));

-- Artist DNA policies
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

-- ============================================================
-- 10. VIEWS (Public Artist Profiles)
-- ============================================================

create view public_artist_profiles as
select
  uuid,
  stage_name,
  primary_genre,
  bio,
  profile_picture_url,
  commercial_status,
  verification_status,
  created_at
from artist_dna
where is_public = true and verification_status = 'verified';

-- ============================================================
-- 11. COMMENTS
-- ============================================================

comment on table artist_dna is 'Artist DNA - Comprehensive artist profile data for Angola market';
comment on column artist_dna.angola_id_type is 'Angola ID document type: bilhete (national ID), passaporte, cidadania (citizenship card)';
comment on column artist_dna.bank_account_number is 'Bank account for Angola Kwanza (AOA) payments';
comment on column artist_dna.hourly_rate is 'Hourly rate in Angola Kwanza (AOA)';
comment on column artist_dna.date_of_birth is 'Date of birth - Angola timezone: Africa/Luanda';