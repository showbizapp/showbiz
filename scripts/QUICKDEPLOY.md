# ⚡ Deploy Rápido - ShowBiz

## Status Atualização: 2026-12-11

### ✅ O que já está configurado
- ✅ `.env.local` com credenciais do Supabase
- ✅ Schema SQL completo em `supabase/consolidated-schema.sql`
- ✅ Seed data em `supabase/seed.sql`
- ✅ Storage buckets configuration

---

## 🔥 Deploy em 3 Passos

### Passo 1: Executar Schema SQL

1. Acesse: https://wcmirswmbpaansusqcdo.supabase.co
2. No menu lateral → **SQL Editor**
3. Abra `supabase/consolidated-schema.sql` 
4. Copie tudo e cole no editor
5. Clique em **Run** urbot verde

```sql
-- Script completo disponível em: supabase/consolidated-schema.sql
```

### Passo 2: Executar Seed (dados iniciais)

No mesmo SQL Editor, cole `supabase/seed.sql`:

```sql
-- Planos de subscrição e dados dev configurados
```

### Passo 3: Criar Storage Buckets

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

---

## 🧪 Testar Localmente

```bash
cd app
npm install
npm run dev
```

Acessos:
- **Dashboard**: http://localhost:3000/dashboard
- **Onboarding**: http://localhost:3000/onboarding  
- **Login**: http://localhost:3000/login

---

## ✅ Verificação Final

Execute no SQL Editor para confirmar:

```sql
-- Verificar tabelas
select table_name from information_schema.tables where table_schema = 'public';

-- Verificar policies RLS
select polname, tablename from pg_policies limit 5;

-- Contar registros (deve mostrar 4 planos)
select code, name from plans order by sort_order;
```

---

## 🆘 Problemas Comuns

| Erro | Solução |
|------|---------|
| `relation "profiles" does not exist` | Execute schema primeiro |
| `permission denied` | Use service_role_key no .env.local |
| `Storage bucket not found` | Crie os buckets primeiro |

---

**✅ Pronto em 5 minutos depois de executar os 3 passos acima!**