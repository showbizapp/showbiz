-- Migration: Create artist_dna table
-- Angola-specific: AOA currency, Africa/Luanda timezone, Portuguese language

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Artist DNA table - stores comprehensive artist profile information
create table artist_dna (
  id uuid primary key default uuid_generate_v4(),
  tenant_id uuid references tenants(id) not null,
  uuid uuid default uuid_generate_v4(),
  created_at timestamp with time zone default now() not null,
  updated_at timestamp with time zone default now() not null,

  -- Step 1: Basic Information
  stage_name text not null,
  real_name text,
  date_of_birth date,
  gender text check (gender in ('masculino', 'feminino', 'outro', 'prefiro_nao_partilhar')),

  -- Step 2: Music Segment/Genre
  primary_genre text not null,
  secondary_genres text[],
  subgenre text,
  music_style_tags text[],

  -- Step 3: Instruments & Skills
  instruments_played text[],
  instruments_proficient jsonb,
  vocal_type text check (vocal_type in ('bass', 'baritone', 'tenor', 'alto', 'soprano', 'contralto')),

  -- Step 4: Experience & Background
  years_active integer,
  previous_groups text[],
  music_background text,
  experience_level text check (experience_level in ('iniciante', 'intermedio', 'avancado', 'profissional')),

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
  commercial_status text check (commercial_status in ('desconsiderado', 'considerado', 'profissional')),
  hourly_rate decimal(12, 2),
  availability jsonb,
  contract_preferences jsonb,

  -- Angola-specific fields
  angola_id_type text check (angola_id_type in ('bilhete', 'passaporte', 'cidadania', 'outro')),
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
  last_active_at timestamp with time zone,
  verification_status text check (verification_status in ('pending', 'verified', 'rejeitado', 'em_analise')) default 'pending',
  featured boolean default false
);

-- Create indexes for performance
create index idx_artist_dna_tenant_id on artist_dna(tenant_id);
create index idx_artist_dna_uuid on artist_dna(uuid);
create index idx_artist_dna_stage_name on artist_dna(stage_name);
create index idx_artist_dna_primary_genre on artist_dna(primary_genre);
create index idx_artist_dna_featured on artist_dna(featured);
create index idx_artist_dna_verification_status on artist_dna(verification_status);
create index idx_artist_dna_commercial_status on artist_dna(commercial_status);

-- Create trigger to update updated_at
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

-- Create foreign key constraint for tenant isolation
alter table artist_dna
  add foreign key (tenant_id) references tenants(id) on delete cascade;

-- RLS Policy: Only tenant members can access their data
alter table artist_dna enable row level security;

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

-- Create view for public artist profiles (limited info)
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

-- Create materialized view for artist search
create table artist_search_index (
  id uuid primary key default uuid_generate_v4(),
  artist_dna_id uuid references artist_dna(id) not null,
  search_vector tsvector,
  created_at timestamp with time zone default now()
);

create index idx_artist_search_vector on artist_search_index using gin(search_vector);
create index idx_artist_search_artist_dna_id on artist_search_index(artist_dna_id);

-- Function to update search index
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

-- Trigger for search index update
create trigger trigger_update_artist_search
after insert or update on artist_dna
for each row
execute function update_artist_search_index();

-- Comments for Angola-specific context
comment on table artist_dna is 'Artist DNA - Comprehensive artist profile data for Angola market';
comment on column artist_dna.angola_id_type is 'Angola ID document type: bilhete (national ID), passaporte, cidadania (citizenship card)';
comment on column artist_dna.bank_account_number is 'Bank account for Angola Kwanza (AOA) payments';
comment on column artist_dna.hourly_rate is 'Hourly rate in Angola Kwanza (AOA)';
comment on column artist_dna.date_of_birth is 'Date of birth - Angola timezone: Africa/Luanda';