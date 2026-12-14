# ShowBiz — Sua Carreira. Seu Negócio.

Plataforma 100% angolana de gestão inteligente de carreiras artísticas, com IA integrada.

## Estrutura do projeto

```
showbiz/
├── app/               # Aplicação Next.js 15+ (TypeScript strict, Tailwind, shadcn/ui)
├── docs/              # Documentação de produto, arquitetura e decisões
├── supabase/          # Migrações, seed e guias de deploy
│   ├── migrations/    # SQL migrations
│   ├── seed.sql       # Dados iniciais
│   ├── DEPLOYMENT_GUIDE.md
│   ├── consolidated-schema.sql
│   └── storage-buckets.sql
└── .gitignore
```

## Documentação principal

| Documento | Conteúdo |
|-----------|----------|
| `docs/estado-atual/Resumo_Estado_Atual_v1.0.md` | Ponto de entrada — estado consolidado do projeto |
| `docs/decisions/05_Decision_Log.md` | Registo de decisões (v1.2) |
| `docs/decisions/DEC-OPEN-009_MVP_Final_v1.0.md` | Escopo MVP aprovado (Fases 1–6, 19 semanas) |
| `docs/decisions/DEC-OPEN-001_Segmento_Inicial_v1.0.md` | Segmento inicial aprovado (Artista Independente) |
| `docs/decisions/DEC-OPEN-004_Pagamentos_Angola_v1.0.md` | Pagamentos Angola aprovados (PayPay + MULTICAIXA) |
| `docs/prds/03_PRDs_e_Especificacoes.md` | PRDs por módulo |
| `docs/architecture/04_Documentacao_Tecnica.md` | Arquitetura técnica |

## Decisões aprovadas (2026-12-11)

- **DEC-OPEN-001** — Artista Independente como utilizador principal; manager = convidado
- **DEC-OPEN-004** — PayPay (PSP principal) + MULTICAIXA manual (fallback), 100% AOA
- **DEC-OPEN-009** — MVP = Fases 1–6, 19 semanas

## Estado atual

✅ **TAREFA 18 CONCLUÍDA** (11/12/2026) — Criação da tabela artist_dna no Supabase

✅ **TAREFA 19 CONCLUÍDA** - Dashboard conectado a dados reais

🔄 **Para completar a implementação**:

```bash
# 1. Criar projeto no Supabase Dashboard (supabase.com)
# 2. Copiar credenciais para .env.local:

NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI...

# 3. Executar schema:
supabase db push
# Ou no SQL Editor: supabase/consolidated-schema.sql

# 4. Criar buckets de storage:
.\scripts\supabase-helpers.ps1 -Command "setup-storage"
```

📊 **Dashboard**: `http://localhost:3000/dashboard` (dados reais)

## Schema Supabase

### Tabelas principais

| Tabela | Descrição |
|--------|-----------|
| `profiles` | Perfil de utilizador (liga com auth.users) |
| `tenants` | Tenant - artista ou manager |
| `tenant_members` | Membros do tenant com papéis (owner/manager) |
| `plans` | Planos de subscrição (free, basic, pro, premium) |
| `subscriptions` | Subscrições ativas |
| `artist_dna` | DNA completo do artista (10 etapas de onboarding) |
| `media_uploads` | Rastreamento de uploads de mídia |
| `artist_search_index` | Índice de pesquisa full-text |

### Storage Buckets

| Bucket | Público | Uso |
|--------|---------|-----|
| `artist_profiles` | Sim | Fotos de perfil (2MB) |
| `artist_covers` | Sim | Imagens de capa (5MB) |
| `artist_gallery` | Não | Galeria de imagens (10MB) |
| `audio_samples` | Não | Amostras de áudio (50MB) |
| `video_previews` | Não | Pré-visualizações (100MB) |
| `rider_documents` | Não | Documentos de rider (10MB) |

## Stack

- Next.js 16+ / React 19 / TypeScript (strict)
- Tailwind CSS + shadcn/ui (Design System Tahoe 26 — DEC-006)
- PostgreSQL + Supabase (Auth, Storage, RLS)
- Angola-specific: AOA currency, Africa/Luanda timezone, Portuguese language, +244 phone format

## Desenvolvimento

### Quick Start (5 minutos)

Leia `scripts/QUICKSTART.md` para instruções rápidas.

```bash
# 1. Criar projeto Supabase → supabase.com/dashboard
# 2. Copiar credenciais para .env.local
# 3. Executar schema
supabase db push
.\scripts\supabase-helpers.ps1 -Command "setup-storage"
# 4. Rodar aplicação
cd app && npm install && npm run dev
```

### Pré-requisitos Detalhados

1. **Criar projeto Supabase**
   - Acesse https://supabase.com/ e crie um novo projeto
   - Configure a URL e chave anônima nas variáveis de ambiente

2. **Configurar variáveis de ambiente**

```bash
cp .env.example .env.local
# Editar .env.local com os valores do Supabase
```

3. **Aplicar schema no Supabase**

```bash
# Via CLI
supabase db push

# Ou via SQL Editor do dashboard
# Arquivo: supabase/consolidated-schema.sql
```

4. **Criar buckets de storage**

```bash
.\scripts\supabase-helpers.ps1 -Command "setup-storage"
```

### Executar

```bash
cd app
npm install
npm run dev
```

Acesse: `http://localhost:3000`

### Credenciais Supabase

- **URL**: Configurar no `.env` como `NEXT_PUBLIC_SUPABASE_URL`
- **Anon Key**: Configurar no `.env` como `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- **Service Role Key** (opcional): `SUPABASE_SERVICE_ROLE_KEY`

### Auth Flow

- `/` → Página inicial (landing page)
- `/login` → Formulário de login
- `/registo` → Formulário de registo
- `/onboarding` → Wizard Artist DNA (10 etapas)
- `/dashboard` → Protegido (requer autenticação)

## Deploy no Vercel

1. Conectar repositório ao Vercel
2. Configurar variáveis de ambiente no Vercel:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Deploy automático

## Documentação de deploy

Veja `supabase/DEPLOYMENT_GUIDE.md` para instruções detalhadas.