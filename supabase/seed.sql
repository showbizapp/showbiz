-- ============================================================
-- SHOWBIZ - Seed Data
-- ============================================================
-- Initial data for development and testing
-- Execute after migrations

-- Insert default plans (conforme DEC-OPEN-004 - PayPay + MULTICAIXA)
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

-- Create a development tenant
insert into tenants (name, slug) values ('ShowBiz Dev', 'showbiz-dev');

-- Create admin profile (for development testing)
-- Note: profiles.id references auth.users(id). Create the auth user first, then insert a matching profile.
-- Skipped in local seed to avoid FK violations on fresh databases.

-- ============================================================
-- Media Upload Tracking Sample
-- ============================================================

-- This would be populated by actual uploads
-- Example:
-- insert into media_uploads (tenant_id, bucket_name, file_path, file_size, content_type, uploaded_by, artist_dna_id)
-- values (
--   (select id from tenants limit 1),
--   'artist_gallery',
--   '2024/01/artist1/profile.jpg',
--   245760,
--   'image/jpeg',
--   (select id from profiles limit 1),
--   (select id from artist_dna limit 1)
-- );

-- ============================================================
-- Usage Notes
-- ============================================================
-- 1. Replace the hardcoded UUIDs with actual auth.user IDs after signup
-- 2. Media uploads are tracked via the application, not manually inserted
-- 3. Test data can be removed in production

-- ============================================================
-- Angola-Specific Seed Data
-- ============================================================

-- Common music genres in Angola
-- (These would be stored in a genres table if needed)
-- kizomba, semba, mpemba, massaque, tarraxa, afro-jazz, afro-fusion, etc.