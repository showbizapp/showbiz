-- ============================================================
-- SHOWBIZ - Upload Helper Functions
-- ============================================================
-- Helper functions and triggers for media upload management

-- ============================================================
-- Media Upload Tracking Table
-- ============================================================

create table media_uploads (
  id uuid primary key default uuid_generate_v4(),
  tenant_id uuid references tenants(id) not null,
  bucket_name text not null,
  file_path text not null,
  file_size bigint,
  content_type text,
  upload_status text check (upload_status in ('pending', 'processing', 'completed', 'failed')) default 'pending',
  uploaded_by uuid references profiles(id),
  created_at timestamptz default now(),
  completed_at timestamptz,

  -- For video previews, store duration and thumbnail
  duration_seconds integer,
  thumbnail_path text,

  -- For audio, store artist DNA reference
  artist_dna_id uuid references artist_dna(id)
);

create index idx_media_uploads_tenant_id on media_uploads(tenant_id);
create index idx_media_uploads_artist_dna_id on media_uploads(artist_dna_id);
create index idx_media_uploads_status on media_uploads(upload_status);

-- ============================================================
-- Media Processing Status Table
-- ============================================================

create table media_processing (
  id uuid primary key default uuid_generate_v4(),
  media_upload_id uuid references media_uploads(id) on delete cascade,
  processing_type text check (processing_type in ('thumbnail', 'transcode', 'analyze', 'waveform') not null,
  status text check (status in ('pending', 'in_progress', 'completed', 'failed')) default 'pending',
  result jsonb,
  created_at timestamptz default now(),
  completed_at timestamptz
);

-- ============================================================
-- Functions for Media Management
-- ============================================================

-- Function to get public URL for a media file
create or replace function get_public_url(bucket text, path text)
returns text as $$
declare
  url text;
begin
  url := format('%s/storage/v1/object/public/%s/%s',
    (select current_setting('SUPABASE_URL') || ''::text),
    bucket,
    path
  );
  return url;
end;
$$ language plpgsql;

-- Function to get signed URL for private files
create or replace function get_signed_url(bucket text, path text, expiry integer default 3600)
returns text as $$
declare
  url text;
begin
  url := format('%s/storage/v1/object/sign/%s/%s?expires=%s',
    (select current_setting('SUPABASE_URL') || ''::text),
    bucket,
    path,
    expiry
  );
  return url;
end;
$$ language plpgsql;

-- Function to generate safe file path
create or replace function generate_file_path(
  p_tenant_id uuid,
  p_bucket text,
  p_filename text,
  p_artist_dna_id uuid default null
)
returns text as $$
declare
  safe_name text;
  path text;
begin
  -- Sanitize filename: remove path separators and special chars
  safe_name := regexp_replace(p_filename, '[^a-zA-Z0-9._-]', '_', 'g');

  -- Generate unique path with timestamp
  path := format('%s/%s/%s/%s',
    p_tenant_id::text,
    p_artist_dna_id::text,
    p_bucket,
    safe_name
  );

  return path;
end;
$$ language plpgsql;

-- ============================================================
-- Trigger for auto-setting upload metadata
-- ============================================================

create or replace function set_upload_metadata()
returns trigger as $$
begin
  if new.upload_status = 'completed' then
    new.completed_at := now();
  end if;
  return new;
end;
$$ language plpgsql;

create trigger trigger_set_upload_metadata
before update on media_uploads
for each row
execute function set_upload_metadata();

-- ============================================================
-- Function to cleanup orphaned media
-- ============================================================

create or replace function cleanup_orphaned_media()
returns void as $$
begin
  -- Delete media uploads with failed status older than 7 days
  delete from media_uploads
  where upload_status = 'failed'
  and created_at < now() - interval '7 days';

  -- Delete processing records for completed/deleted media
  delete from media_processing mp
  where not exists (select 1 from media_uploads mu where mu.id = mp.media_upload_id);
end;
$$ language plpgsql;

-- ============================================================
-- Views for Media Analytics
-- ============================================================

create view media_analytics as
select
  tenant_id,
  count(*) filter (where upload_status = 'completed') as total_files,
  count(*) filter (where upload_status = 'pending') as pending_files,
  count(*) filter (where upload_status = 'failed') as failed_files,
  sum(file_size) filter (where upload_status = 'completed') as total_bytes,
  array_agg(distinct bucket_name) filter (where upload_status = 'completed') as buckets_used
from media_uploads
group by tenant_id;

-- ============================================================
-- Storage Policies (must be set in Dashboard)
-- ============================================================
-- In Supabase Dashboard > Storage > Policies, add:

-- For artist-avatars bucket:
-- INSERT: auth.role() = 'authenticated'
-- SELECT: bucket_id = 'artist-avatars'

-- For artist_gallery bucket:
-- INSERT: auth.role() = 'authenticated' AND (SELECT role FROM tenant_members WHERE profile_id = auth.uid() AND tenant_id = (SELECT tenant_id FROM artist_dna WHERE id = NEW.artist_dna_id)) IN ('owner', 'manager')
-- SELECT: auth.role() = 'authenticated'

-- For audio_samples bucket:
-- Same as artist_gallery

-- For video_previews bucket:
-- Same as artist_gallery

-- For rider_documents bucket:
-- Same as artist_gallery
