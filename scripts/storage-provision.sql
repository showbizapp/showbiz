-- ============================================================
-- SHOWBIZ - Storage Buckets Creation
-- Execute in Supabase SQL Editor or Dashboard
-- ============================================================

-- Create storage buckets
create bucket if not exists "artist-avatars" with (public = true, file_size_limit = '2MB', allowed_mime_types = ARRAY['image/jpeg', 'image/png', 'image/webp']);
create bucket if not exists "artist-gallery" with (public = false, file_size_limit = '10MB', allowed_mime_types = ARRAY['image/jpeg', 'image/png', 'image/webp']);
create bucket if not exists "audio-samples" with (public = false, file_size_limit = '50MB', allowed_mime_types = ARRAY['audio/mpeg', 'audio/wav', 'audio/ogg']);
create bucket if not exists "video-previews" with (public = false, file_size_limit = '100MB', allowed_mime_types = ARRAY['video/mp4', 'video/webm', 'video/ogg']);
create bucket if not exists "rider-documents" with (public = false, file_size_limit = '10MB', allowed_mime_types = ARRAY['application/pdf', 'image/jpeg', 'image/png']);

-- Verify buckets created:
-- select id, name, public, avi_amount, file_size_limit from storage.buckets;