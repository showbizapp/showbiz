# ShowBiz — Sua Carreira. Seu Negócio.

Plataforma 100% angolana de gestão inteligente de carreiras artísticas, com IA integrada.

## Estrutura do projeto

```
showbiz/
├── app/        # Aplicação Next.js 15+ (TypeScript strict, Tailwind, shadcn/ui)
├── docs/       # Documentação de produto, arquitetura e decisões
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

✅ **Fase 1 CONCLUÍDA** (11/12/2026) — Fundação técnica implementada com sucesso

🔄 **Fase 2 EM ANDAMENTO** — Artist DNA e Onboarding

## Documentação atualizada

- `docs/estado-atual/Roadmap_v1.1.md` — Roadmap atualizado
- `docs/estado-atual/Resumo_Estado_Atual_v1.0.md` — Atualizado para v1.1

## Próximas etapas

1. Artist DNA Form (10 etapas)
2. Onboarding wizard
3. Dashboard com dados dinâmicos

## Stack

## Desenvolvimento

### Pré-requisitos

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
supabase db push --project-ref <seu-project-ref>

# Ou via SQL Editor do dashboard
# Arquivo: supabase/migrations/00000000000001_initial_schema.sql
```

### Executar

```bash
cd app
npm install
npm run dev
```

### Credenciais Supabase

- **URL**: Configurar no `.env.local` como `NEXT_PUBLIC_SUPABASE_URL`
- **Anon Key**: Configurar no `.env.local` como `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- **Service Role Key** (opcional): `SUPABASE_SERVICE_ROLE_KEY`

### Auth Flow

- `/` → Página inicial (landing page)
- `/login` → Formulário de login
- `/registo` → Formulário de registo
- `/onboarding` → Wizard Artist DNA (10 etapas)
- `/dashboard` → Protegido (requer autenticação)

## Stack

- Next.js 16+ / React 19 / TypeScript (strict)
- Tailwind CSS + shadcn/ui (Design System Tahoe 26 — DEC-006)
- PostgreSQL + Supabase (Auth, Storage, RLS)
- Vercel (deploy)
