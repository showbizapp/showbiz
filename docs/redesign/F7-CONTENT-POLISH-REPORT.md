# F7 — Conteúdos/Media Manager (polimento funcional/UX)

**Data:** 2026-12-14  
**Estado:** concluído (fatia vertical)  
**Escopo:** `/content`

## Objectivo
Melhorar gestão de media no MVP com feedback/contagens/estados mais claros, sem alterar storage, schema, RLS ou lógica de dados.

## Ficheiro alterado
- `app/src/app/content/page.tsx`

## Mudanças aplicadas
- Resumo local (Imagens, Áudios, Vídeos).
- Empty states inline por secção (galeria/áudio/vídeo) em vez de texto solto.
- Mantidos previews existentes (imagem, player de áudio, link de vídeo) e acções de remover/upload.

## Não alterado (preservado)
- Upload (buckets `artist-gallery`, `audio-samples`), paths, validações de tipo/tamanho.
- Insert em `media_uploads`, patch em `artist_dna`, tenant/artist gating.
- Remoção, confirmação, Auth/RLS/rotas.

## Validação
- `npm run type-check` — PASS
- `npm run lint` — PASS
- `npm run build` — PASS
- QA visual (Playwright, localhost:3001): `data-module="content"`, 6 superfícies secondary, sem overflow, sem mojibake. Capturas: `f64/content-f7-desktop.png`, `f64/content-f7-mobile.png`.
