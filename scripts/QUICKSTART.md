# Quick Start - ShowBiz Project

## 🚀 5-Minute Setup

### 1. Create Supabase Project

Acesse: https://supabase.com/dashboard

Clique em "New project" e configure:
- **Project name**: `showbiz` (ou preferir)
- **Database password**: Defina uma senha segura
- **Region**: `Europe - Amsterdam` (ou mais próximo)

### 2. Copiar Credenciais

No dashboard do Supabase, vá para **Settings > API** e copie:

| Variável | Valor |
|----------|-------|
| `NEXT_PUBLIC_SUPABASE_URL` | Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` |anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Service role (esconda!) |

### 3. Configurar .env.local

```bash
cd E:\projecto\showbiz
copy .env.example .env.local
```

Edite `.env.local` com as credenciais acima.

### 4. Executar Schema

**Opção A - CLI Local** (recomendado):

```bash
supabase db push
.\scripts\supabase-helpers.ps1 -Command "setup-storage"
```

**Opção B - SQL Editor** (alternativo):

1. No dashboard, vá para **SQL Editor**
2. Abra `supabase/consolidated-schema.sql`
3. Copie e cole tudo no editor
4. Clique em "Run"

### 5. Rodar a Aplicação

```bash
cd app
npm install
npm run dev
```

Acesse: `http://localhost:3000`

---

## 📋 Checklist

- [ ] Projeto Supabase criado
- [ ] .env.local configurado
- [ ] Schema aplicado (db push ou SQL Editor)
- [ ] Storage buckets criados
- [ ] Aplicação rodando em localhost:3000
- [ ] Usuário de teste criado (registo)

---

## 🧪 Testar

1. Acesse `http://localhost:3000/login`
2. Registre uma nova conta
3. Complete o onboarding (10 etapas)
4. Acesse `http://localhost:3000/dashboard`

---

## 🆘 Problemas Comuns

| Problema | Solução |
|----------|---------|
| `Database connection error` | Verifique .env.local está correto |
| `TypeError: Cannot read` | Reinicie o servidor (`Ctrl+C` + `npm run dev`) |
| `RLS policy error` | Aguarde ~30s para policies propagarem |
| `Storage bucket not found` | Execute `setup-storage` novamente |