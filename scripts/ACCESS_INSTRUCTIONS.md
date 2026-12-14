# 🔐 Acesso ao Supabase Dashboard

## Erro "requested path is invalid"

Esse erro aparece quando tenta acessar diretamente URLs do Supabase sem autenticação prévia.

## ✅ Como acessar:

### Opção 1: Login via Supabase Dashboard (Recomendado)

1. **Acesse**: https://supabase.com
2. **Faça login** ou **crie conta** (mesma URL do projeto)
3. **Clique em "Your projects"**
4. **Procure por**: `wcmirswmbpaansusqcdo`
5. **Clique no projeto**
6. **No menu esquerdo**: **SQL Editor**
7. **Cole o conteúdo de**: `scripts/EXECUTE_NOW.sql`
8. **Clique em "Run"** (botão verde)

### Opção 2: Via Link Direto (quando logado)

Se já estiver logado no dashboard, use:
```
https://wcmirswmbpaansusqcdo.supabase.co/editor
```

### Opção 3: Via CLI Local

Se tiver o Supabase CLI instalado:

```bash
# 1. Login no CLI
supabase login

# 2. Link ao projeto
supabase link --project-ref wcmirswmbpaansusqcdo

# 3. Push do schema
supabase db push
```

### Passo 3: Executar Seed (dados iniciais)

No SQL Editor, após o schema ser criado, cole:

```sql
-- Insert default plans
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
```

### Passo 4: Criar Storage Buckets

Via SQL Editor:
```sql
insert into storage.buckets (id, name, public, avi_amount, file_size_limit, allowed_mime_types)
values
  ('artist-avatars', 'artist-avatars', true, 1, 2, '{"image/jpeg", "image/png"}'),
  ('artist-gallery', 'artist-gallery', false, 1, 10, '{"image/jpeg", "image/png", "image/webp"}');
```

Ou via PowerShell:
```powershell
.\scripts\supabase-helpers.ps1 -Command "setup-storage"
```

### Passo 5: Verificar

No SQL Editor:
```sql
select table_name from information_schema.tables where table_schema = 'public';
select code, name from plans order by sort_order;
```

### Passo 6: Testar Localmente

```bash
cd app
npm install
npm run dev
```

Acessar: http://localhost:3000

---

## 📋 Checklist

- [ ] Acesso ao dashboard criado
- [ ] Schema executado (tabela artist_dna criada)
- [ ] Seed executado (planos criados)
- [ ] Storage buckets configurados
- [ ] Dashboard funcionando localmente

## 🆘 Problemas Comuns

| Problema | Solução |
|----------|---------|
| "requested path is invalid" | Precisa fazer login no supabase.com primeiro |
| "Permission denied" | Use service_role_key no .env.local |
| "Table already exists" | Schema já foi executado - OK |

---

**💡 Dica**: Marque a checklist conforme completar cada passo!