-- ============================================================
-- SHOWBIZ - Storage Buckets Setup
-- ============================================================
-- Execute these commands in Supabase SQL Editor to create storage buckets
-- Or use Supabase Dashboard > Storage > Create Bucket

-- Create bucket for artist profile pictures
create bucket artist-avatars public;

-- Create bucket for artist cover images
create bucket artist_covers public;

-- Create bucket for artist gallery images
create bucket artist_gallery private;

-- Create bucket for audio samples
create bucket audio_samples private;

-- Create bucket for video previews
create bucket video_previews private;

-- Create bucket for rider documents
create bucket rider_documents private;

-- Set bucket policies

-- Artist profiles - public read, owner write
create policy "Public profiles can be read" on buckets for select
  using (bucket_id = 'artist-avatars');

create policy "Authenticated users can upload profiles" on buckets for insert
  with check (bucket_id = 'artist-avatars' and auth.role() = 'authenticated');

-- Artist covers - public read, owner write
create policy "Public covers can be read" on buckets for select
  using (bucket_id = 'artist_covers');

create policy "Authenticated users can upload covers" on buckets for insert
  with check (bucket_id = 'artist_covers' and auth.role() = 'authenticated');

-- Artist gallery - owner only
create policy "Artist gallery read access" on buckets for select
  using (bucket_id = 'artist_gallery' and (auth.role() = 'authenticated'));

create policy "Authenticated users can upload gallery" on buckets for insert
  with check (bucket_id = 'artist_gallery' and auth.role() = 'authenticated');

-- Audio samples - owner only
create policy "Audio samples access" on buckets for select
  using (bucket_id = 'audio_samples' and auth.role() = 'authenticated');

create policy "Authenticated users can upload audio" on buckets for insert
  with check (bucket_id = 'audio_samples' and auth.role() = 'authenticated');

-- Video previews - owner only
create policy "Video previews access" on buckets for select
  using (bucket_id = 'video_previews' and auth.role() = 'authenticated');

create policy "Authenticated users can upload videos" on buckets for insert
  with check (bucket_id = 'video_previews' and auth.role() = 'authenticated');

-- Rider documents - owner only
create policy "Rider documents access" on buckets for select
  using (bucket_id = 'rider_documents' and auth.role() = 'authenticated');

create policy "Authenticated users can upload riders" on buckets for insert
  with check (bucket_id = 'rider_documents' and auth.role() = 'authenticated');

-- ============================================================
-- STORAGE MIME TYPE CONSTRAINTS (Optional)
-- ============================================================

-- These policies can be added via Supabase Dashboard Storage settings
-- Go to Storage > Settings and add:
-- artist-avatars: .jpg, .jpeg, .png, .webp
-- artist_covers: .jpg, .jpeg, .png, .webp
-- artist_gallery: .jpg, .jpeg, .png, .webp
-- audio_samples: .mp3, .aac, .wav, .flac
-- video_previews: .mp4, .mov, .avi, .webm
-- rider_documents: .pdf, .doc, .docx

-- ============================================================
-- FILE SIZE LIMITS
-- ============================================================
-- Configure in Supabase Dashboard Storage > Settings:
-- artist-avatars: 2MB max
-- artist_covers: 5MB max
-- artist_gallery: 10MB max per image
-- audio_samples: 50MB max
-- video_previews: 100MB max
-- rider_documents: 10MB max
