# ShowBiz - Current State Summary (v1.0)
**Last Updated**: 2026-12-11

## 📋 Project Overview

ShowBiz é uma plataforma SaaS angolana de gestão de carreira artística, usando 12 módulos com arquitetura de agentes especializados.

## 🏗️ Technical Stack

| Layer | Technology | Version |
|-------|------------|---------|
| Framework | Next.js | 16.5.1 |
| Runtime | React | 19 |
| Language | TypeScript | Strict |
| UI | Tailwind CSS | 4.x |
| Componentes | shadcn/ui + Base UI | Tahoe 26 |
| Database | Supabase | - |
| Auth | Supabase Auth | - |
| Storage | Supabase Storage | - |

## 🌐 Multi-tenancy Architecture

```
Auth Users → Profiles → Tenant Members → Tenants (Artistas) → Artist DNA
```

**RLS Policy**: Usuários acessam apenas dados do seu tenant através de `tenant_members` join.

## 📁 Project Structure

```
showbiz/
├── app/                    # Frontend Next.js
│   ├── app/               # App Router (RSC + Client Components)
│   │   ├── auth/          # Login/Register pages
│   │   ├── dashboard/     # Main dashboard (conectado a dados reais)
│   │   ├── onboarding/    # Wizard de 10 etapas
│   │   └── artist/[slug]/ # Perfil público
│   ├── components/        # Componentes UI reutilizáveis
│   ├── hooks/             # use-auth, use-dashboard, etc.
│   └── lib/               # Utils e helpers
├── supabase/              # Database & Backend
│   ├── migrations/        # SQL migrations
│   ├── consolidated-schema.sql
│   ├── storage-buckets.sql
│   ├── upload-helpers.sql
│   ├── seed.sql
│   └── DEPLOYMENT_GUIDE.md
├── scripts/               # CLI helpers
│   └── supabase-helpers.ps1
└── docs/
    ├── progress/          # Trackers de progresso
    └── CURRENT_STATE_SUMMARY.md
```

## ✅ Completed Work

### Fase 1: Technical Foundation
- [x] Next.js app criado com App Router
- [x] Tailwind CSS configurado (tema Azul Tahoe)
- [x] TypeScript strict mode configurado
- [x] shadcn/ui + Base UI instalados
- [x] Supabase client configurado (@supabase/ssr)

### Database Schema (artigo #18)
- [x] Tabela `artist_dna` com 10 etapas de onboarding
- [x] Políticas RLS implementadas
- [x] Índices de busca criados
- [x] Funções de busca full-text (português)
- [x] Triggers de atualização automática

### Integration
- [x] `use-dashboard.tsx` conectado a dados reais
- [x] Dashboard exibe estatísticas reais
- [x] Onboarding wizard implementado
- [x] Middleware atualizado

## 🎯 Critical Open Decisions

| ID | Tema | Status | Decisão |
|----|------|--------|---------|
| DEC-OPEN-001 | Payment Providers | ⏳ ABERTO | PayPay + MULTICAIXA (aprovado) |
| DEC-OPEN-004 | Stripe vs PayPay | ✅ FECHADO | PayPay (Angola market) |
| DEC-OPEN-009 | AI Orchestration | ⏳ ABERTO | 10 agentes especializados |

## 🚀 Next Steps (Fase 1)

### Immediate (Para hoje)
1. Executar `supabase db push` ou SQL Editor
2. Configurar buckets de storage no Dashboard
3. Testar login e onboarding

### Fase 1 Completion
- [ ] Deploy do projeto no Supabase Cloud
- [ ] Configuração de domínio customizado
- [ ] Variáveis de ambiente de produção

## 📊 Dashboard Access

O dashboard está funcionando com dados reais em:
- URL: `http://localhost:3000/dashboard`
- Conectado via: `use-dashboard.tsx` → Supabase → artist_dna (real)

## 🛠️ Supabase Setup (Manual Steps)

O usuário precisa criar o projeto no Supabase Dashboard:

```bash
# Após criar o projeto no dashboard:
supabase link --project-ref <referencia>
supabase db push
.\scripts\supabase-helpers.ps1 -Command "setup-storage"
```

Ou executar `supabase/consolidated-schema.sql` diretamente no SQL Editor.

---

*Versão 1.0 - Estado inicial do projeto após Fase 1*