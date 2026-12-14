# Implementation Plan (factual, pós-auditoria)

## Executado (autorizado)
1. Auditoria técnica e relatório.
2. Fundação de tokens Hybrid Premium Glass + tema dark.
3. Shell responsivo (sidebar + mobile drawer) e wiring de middleware.
4. Adaptação de primitives UI base.
5. Redesign de Home, Login, Registo, Dashboard, Perfil Público e placeholders de rotas faltantes.
6. Normalização visual inicial em páginas CRUD (Artist DNA/Conteúdos/Leads/Bookings/Onboarding).

## Próximos passos recomendados
1. Refinar páginas CRUD com headers/estados vazios/loading consistentes (sem tocar lógica Supabase).
2. Refatorar visual interno do `onboarding-wizard` por secções (mantendo autosave/validação/upload).
3. Unificar padrões de `select`/tabelas/listas para o estilo glass.
4. QA completo: lint, build, smoke+auth E2E, verificação mobile/tablet/desktop.
5. Decidir evolução funcional de EPK Studio, Analytics e Configurações.

## Guardrails
- Não recriar arquitetura.
- Não substituir dados reais por mocks.
- Não alterar Supabase/RLS/credenciais sem necessidade.
- Validar cada módulo após mudança.

## Stack visual obrigatória (prioridade)
1. **shadcn/ui + Design System** (ativo/base) — consolidar tokens e variants.
2. **Motion** (pendente) — instalar/integrar quando iniciar microinterações.
3. **Aceternity UI** (pendente) — copiar só componentes necessários, adaptados aos tokens ShowBiz.
4. **Recharts** (pendente) — instalar quando ligar gráficos a dados reais (Analytics/Financeiro).

Estado atual: apenas shadcn/ui está ativo; Motion/Aceternity/Recharts não instalados.
