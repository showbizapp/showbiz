# Roadmap — ShowBiz v1.1

**Última atualização:** 11 de Dezembro de 2026

---

## Estado Atual

| Fase | Objetivo | Estado | Data Final |
|------|----------|--------|------------|
| **Fase 0** | Descoberta e definição | ✅ **CONCLUÍDA** | 11/12/2026 |
| **Fase 1** | Fundação técnica | ✅ **CONCLUÍDA** | 11/12/2026 |
| **Fase 2** | Artist DNA e Onboarding | 🔄 **EM ANDAMENTO** | - |
| **Fase 3** | AI Career Manager básico | ⏳ Pendente | - |
| **Fase 4** | Content Studio + Social Media | ⏳ Pendente | - |
| **Fase 5** | EPK Studio | ⏳ Pendente | - |
| **Fase 6** | CRM + Booking | ⏳ Pendente | - |

---

## Fase 1 — Concluída ✅

### O que foi implementado

- **Infraestrutura:**
  - Repositório Git organizado
  - Next.js 16.5.1 + TypeScript strict
  - Tailwind CSS com Tahoe 26 tokens
  - shadcn/ui components instalados

- **Autenticação:**
  - Pages de login / registo
  - Formulários com validação Zod
  - Integração Supabase Auth

- **Multi-tenancy:**
  - Schema Supabase com RLS
  - Tabelas: `tenants`, `tenant_members`, `profiles`
  - Políticas de segurança implementadas

- **UI/UX:**
  - Layout global com Sidebar
  - Dashboard vazio com placeholder stats
  - ThemeProvider com next-themes

- **CI/CD:**
  - GitHub Actions workflow
  - Lint + Type-check + Build scripts

- **Documentação:**
  - .env.example criado
  - README atualizado com instruções
  - Scripts de setup Supabase

---

## Próximos passos — Fase 2

### Prioridades P0

1. **Artist DNA Form** (10 etapas)
   - Formulário multi-step
   - Upload de media
   - Validação de dados

2. **Onboarding Flow**
   - Wizard guiado
   - Progressão etapas
   - IA Review da completude

3. **Dashboard Real**
   - Dados dinâmicos
   - Conexão com tenant

---

## Decisões Críticas Aprovadas

- **DEC-OPEN-001** ✅ Artista Independente (segmento inicial)
- **DEC-OPEN-004** ✅ PayPay + MULTICAIXA (pagamentos Angola)
- **DEC-OPEN-009** ✅ MVP = Fases 1-6 (19 semanas)

---

## Decisões Pendentes

| ID | Decisão | Estado |
|----|---------|--------|
| DEC-OPEN-002 | Planos e pricing | Pendente |
| DEC-OPEN-003 | Matriz de papéis/perm | Pendente |
| DEC-OPEN-005 | WhatsApp Business | Pendente |
| DEC-OPEN-006 | APIs redes sociais | Pendente |
| DEC-OPEN-007 | Política de dados | Pendente |
| DEC-OPEN-008 | Infraestrutura/Backups | Pendente |