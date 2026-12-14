# 📋 Script de Provisão - ShowBiz Schema

**Projeto**: wcmirswmbpaansusqcdo.supabase.co
**Status**: Aguardando execução do SQL

## ✅ Acesso Configurado

```bash
NEXT_PUBLIC_SUPABASE_URL=https://wcmirswmbpaansusqcdo.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=[CONFIGURADO]
SUPABASE_SERVICE_ROLE_KEY=[CONFIGURADO]
```

## 🔧 Passo 1: Executar Schema SQL

### Opção A - SQL Editor (recomendado)
1. Acesse: https://wcmirswmbpaansusqcdo.supabase.co
2. Clique em **SQL Editor** no menu lateral
3. Abra o ficheiro: `supabase/consolidated-schema.sql`
4. Copie todo o conteúdo
5. Cole no editor
6. Clique em **Run** (botão verde)

### Opção B - Via CLI (se tiver supabase CLI instalado)
```bash
supabase db push
# Ou
npx supabase db push
```

### Opção C - Via pSQL (se preferir)
```bash
psql "postgresql://postgres:password@localhost:5432/postgres" -f supabase/consolidated-schema.sql
```

---

## 🔧 Passo 2: Criar Storage Buckets

Depois do schema, execute no SQL Editor:

```sql
-- Criar buckets de storage
insert into storage.buckets (id, name, public, avi_amount, file_size_limit, allowed_mime_types)
values
  ('artist-avatars', 'artist-avatars', true, 1, 2, '{"image/jpeg", "image/png"}'),
  ('artist-gallery', 'artist-gallery', false, 1, 10, '{"image/jpeg", "image/png", "image/webp"}'),
  ('audio-samples', 'audio-samples', false, 1, 50, '{"audio/mpeg", "audio/mp3", "audio/wav"}'),
  ('rider-documents', 'rider-documents', false, 1, 10, '{"application/pdf", "image/jpeg"}');
```

Ou via CLI:
```bash
.\scripts\supabase-helpers.ps1 -Command "setup-storage"
```

---

## ✅ Passo 3: Verificar Tabelas Criadas

No SQL Editor, execute para verificar:

```sql
-- Verificar tabelas
select table_name from information_schema.tables where table_schema = 'public';

-- Verificar policies RLS
select polname from pg_policies where tablename = 'artist_dna';
```

---

## 🧪 Testar Dashboard

Depois de tudo configurado:

```bash
cd app
npm install
npm run dev
```

Acesse: `http://localhost:3000/login`

---

## 📊 Status de Provisão

| Passo | Status |
|-------|--------|
| Credenciais .env.local | ✅ Configurado |
| Schema SQL | ⏳ AGUARDANDO execução |
| Storage Buckets | ⏳ PENDENTE |
| Dashboard funcionando | ⏳ PENDENTE |

---

**💡 Dica**: Marque a checklist conforme completar cada passo!