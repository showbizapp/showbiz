-- ============================================================
-- Setup Storage Buckets - ShowBiz
-- Executar no SQL Editor do Supabase
-- ============================================================

-- Criar buckets de storage
insert into storage.buckets (id, name, public, avi_amount, file_size_limit, allowed_mime_types)
values
  ('artist-avatars', 'artist-avatars', true, 1, 2, '{"image/jpeg", "image/png"}'),
  ('artist-gallery', 'artist-gallery', false, 1, 10, '{"image/jpeg", "image/png", "image/webp"}'),
  ('audio-samples', 'audio-samples', false, 1, 50, '{"audio/mpeg", "audio/mp3", "audio/wav"}'),
  ('video-previews', 'video-previews', false, 1, 100, '{"video/mp4", "video/webm"}'),
  ('rider-documents', 'rider-documents', false, 1, 10, '{"application/pdf", "image/jpeg"}');

-- Verificar buckets criados:
-- select id, name, public from storage.buckets;