# REDESIGN ROADMAP — ShowBiz (Hybrid Premium Glass)

**Data:** 2026-12-13  
**Base:** `VISUAL-AUDIT.md` + base técnica validada (type-check/lint/build PASSOU)  
**Regra:** implementar só após autorização expressa. Fases pequenas, sem quebrar Supabase/lógica.

## Princípios de execução
- **Preservar:** Supabase, auth, RLS, APIs, DB, lógica de negócio, rotas, permissões, dados reais.
- **Stack visual:** shadcn/ui = base estrutural; Motion = microinterações; Aceternity = pontual; Recharts = gráficos com dados reais.
- **Não fazer:** dados fictícios, bibliotecas desnecessárias, refactors de negócio, redesign de módulos inexistentes como se fossem reais.
- **Validação por fase:** `npm run type-check`, `npm run lint`, `npm run build` + smoke e2e; auth e2e quando tocar fluxo autenticado.

## Fase 0 — Baseline e guardrails (pré-implementação)
**Objetivo:** congelar referência visual/funcional antes de mexer.
- Ficheiros: nenhum de UI (apenas checklist).
- Ações: screenshots manuais das rotas MVP, confirmar env local, confirmar rotas críticas.
- Dependências: nenhuma.
- Critérios de aceitação: baseline capturado; testes base verdes.
- Testes: type-check, lint, build, `e2e/smoke.spec.ts`.

## Fase 1 — Fundação do Design System (tokens + primitives) ✅ (concluída 2026-12-13)
**Objetivo:** consolidar Hybrid Premium Glass no sistema, não por página.
**Estado:** concluída (tokens semânticos + primitives consolidadas + componentes shared base). Sem redesign de páginas.
- Ficheiros: `src/app/globals.css`, `tailwind.config.ts` (só se necessário), `src/components/ui/button.tsx`, `card.tsx`, `input.tsx`, `textarea.tsx`, `badge.tsx`, `tabs.tsx`, `table.tsx`, `skeleton.tsx`, `dialog.tsx`, `sheet.tsx`, `sonner.tsx`.
- Ações: normalizar estados (hover/focus/disabled/error), variantes de badge/status, alinhar radius/shadow/border com tokens; reduzir hardcodes.
- Dependências: Fase 0.
- Critérios de aceitação: primitives consistentes; sem regressão de props/APIs; dark/light legíveis.
- Testes: type-check, lint, build, smoke.

## Fase 2 — Shell da aplicação (App Layout) ✅ (concluída 2026-12-13)
**Objetivo:** experiência premium consistente em todas as páginas autenticadas.
**Estado:** concluída (sidebar agrupada + header contextual desktop/mobile + shell responsivo). Sem redesign de conteúdo interno.
- Ficheiros: `src/components/layout/sidebar.tsx`, `sidebar-wrapper.tsx`, `src/app/layout.tsx` (se necessário), novos componentes `layout/page-header.tsx` (ou equivalente), `layout/app-header.tsx`.
- Ações: header contextual desktop, agrupamento nav, badge "Em desenvolvimento" para `/epk,/analytics,/settings`, estados activos/refino glass, acessibilidade teclado/mobile drawer.
- Dependências: Fase 1.
- Critérios de aceitação: navegação clara desktop/mobile; sem links confusos; sem quebra de rotas.
- Testes: type-check, lint, build, smoke + navegação manual.

## Fase 3 — Estados reutilizáveis (UX system) ✅ (concluída 2026-12-13)
**Objetivo:** padronizar loading/empty/error/success.
**Estado:** concluída (Loading/Empty/Error/ConfirmDialog aplicados pontualmente em páginas MVP; sem redesign integral).
- Ficheiros: `src/components/ui/*` ou `src/components/shared/*` (EmptyState, LoadingState, ErrorState, StatCard, StatusPill).
- Ações: substituir padrões ad-hoc nas páginas MVP.
- Dependências: Fase 1.
- Critérios de aceitação: estados consistentes e reutilizados em >=3 módulos.
- Testes: type-check, lint, build.

## Fase 4 — Autenticação + Onboarding ✅ (concluída 2026-12-13)
**Objetivo:** primeira impressão premium e fluxo de entrada sólido.
**Estado:** concluída (login/registo/onboarding melhorados visualmente; lógica/auth preservadas).
- Ficheiros: `src/app/login/page.tsx`, `src/app/registo/page.tsx`, `src/components/auth/login-form.tsx`, `src/app/onboarding/page.tsx`, `src/components/artist-dna/onboarding-wizard.tsx`.
- Ações: polimento visual, hierarquia de steps, mensagens/validação/empty/loading; manter autosave/upload/validações.
- Dependências: Fases 1-3.
- Critérios de aceitação: login/registo/onboarding funcionais; sem regressão de upload/autosave; mobile ok.
- Testes: type-check, lint, build, smoke, auth e2e.

## Fase 5 — Dashboard (referência de produto) ✅ (concluída 2026-12-13)
**Objetivo:** transformar dashboard no padrão visual dos módulos internos.
**Estado:** concluída (dashboard redesenhado com dados reais; Recharts não usado por falta de série temporal real).
- Ficheiros: `src/app/dashboard/page.tsx`, `src/hooks/use-dashboard.tsx` (somente se necessário para apresentação, sem mudar lógica de dados), componentes shared/stats.
- Ações: hero/header contextual, stat cards, actividade recente, blocos de próxima ação; preparar área para gráficos.
- Dependências: Fases 1-3.
- Critérios de aceitação: dados reais preservados; leitura imediata; responsivo.
- Testes: type-check, lint, build, smoke, auth e2e.

## Fase 5.1 — Redesign visual do Dashboard ✅ (concluída 2026-12-13)
**Objetivo:** aplicar a proposta F5.1-A ao Dashboard com superfícies Hybrid Premium Glass, sem alterar lógica de dados.
**Estado:** concluída (dashboard reorganizado: indicadores diferenciados, bloco Artist DNA compacto, próximos bookings em linhas refinadas, atividade recente em linhas refinadas, ações rápidas refinadas; sidebar ativos/hover refinados; superfícies principais com `sb-glass`).
- Ficheiros: `src/app/dashboard/page.tsx`, `src/components/layout/sidebar.tsx`, `src/components/layout/sidebar-wrapper.tsx`.
- Ações: nova composição do Dashboard conforme `docs/redesign/F5.1-DASHBOARD-PROPOSAL.md`; superfícies principais aplicam `sb-glass`; diferenciação visual dos 4 indicadores (tiles de ícone: dourado para Artistas/Oportunidades, azul para Conteúdos/Receita).
- Decisões: nenhum token novo; reutilização de utilitários existentes (`sb-glass`, `sb-glass-hover`); sem novos componentes.
- Dependências: Fases 1-5.
- Critérios de aceitação: dados reais preservados; responsivo mantido; type-check/lint/build PASS.
- Testes: type-check, lint, build.

## Fase 5.1-C — Passagem corretiva visual do Dashboard ✅ (concluída 2026-12-13)
**Objetivo:** corrigir a direção HYBRID PREMIUM GLASS (profundidade, superfícies diferenciadas, Artist DNA compacto).
**Estado:** concluída (CSS global limitado a realce superior sutil em `.sb-glass`/`.sb-glass-strong` + iluminação azul ambiente no fundo; indicadores com hierarquia de rótulo/valor e níveis de vidro diferenciados; Artist DNA com % em destaque + progresso + campos em falta compactos; linhas de bookings/atividade/ações rápidas com separação mais sutil; sidebar/header com reflexo superior).
- Ficheiros: `src/app/globals.css`, `src/app/dashboard/page.tsx`, `src/components/layout/sidebar.tsx`, `src/components/layout/sidebar-wrapper.tsx`.
- Ações: refinar superfícies (realce superior, níveis de vidro, tinta forte nos tiles de ícone, valores maiores, linhas compactas); sem novos componentes, tokens ou bibliotecas.
- Decisões: CSS global alterado apenas onde necessário (sem tokens novos); nenhum hook/data/route tocado.
- Dependências: Fase 5.1.
- Critérios de aceitação: dados reais preservados; responsivo mantido; type-check/lint/build PASS.
- Testes: type-check, lint, build.

## Fase 5.1-C1 — Protótipo visual Liquid Glass (isolado) ✅ (concluída 2026-12-14)
**Objetivo:** validar a linguagem Liquid Glass de alta fidelidade antes de a aplicar ao produto.
**Estado:** concluída (protótipo isolado em `/visual-lab/liquid-glass`, com fundo ambiental abstrato, 4 níveis de vidro, sidebar e header demonstrativos, indicadores de exemplo e painéis secundários).
- Ficheiros: `src/app/visual-lab/liquid-glass/page.tsx`, `liquid-glass.module.css`; alterações mínimas em `src/components/layout/sidebar-wrapper.tsx` e `src/lib/supabase/middleware.ts` (bypass/exceção temporária da rota estática).
- Ações: CSS puro (gradientes radiais, blobs desfocados, inset highlights, sombras ambientais, bordas translúcidas); dourado como destaque, azul como luz; `noindex` e fora da navegação; sem dados reais.
- Decisões: CSS Module scoped (sem CSS global novo); sem bibliotecas; Motion não necessário.
- Critérios de aceitação: isolamento funcional; responsivo 390/768/1440; type-check/lint/build PASS.
- Testes: type-check, lint, build + capturas reais.
- Nota: rota e bypass temporários; remover após avaliação.

## Fase 5.1-C2 — Refinamento visual Liquid Glass (protótipo) ✅ (concluída 2026-12-14)
**Objetivo:** refinar o protótipo `/visual-lab/liquid-glass` (transparência, profundidade, luz, integração).
**Estado:** concluída (fundo azul contínuo com 5 camadas radiais; vidro mais transparente com 4 níveis + sidebar dedicada; header flutuante com reflexo; indicadores com 3 tratamentos; composição mais densa).
- Ficheiros: `src/app/visual-lab/liquid-glass/page.tsx`, `liquid-glass.module.css`.
- Ações: blur 26→32px (principal), 20→24 (secundário), 24→28 (flutuante), sidebar 34px; remoção de `-webkit-backdrop-filter` duplicado (minificador colapsava); `prefers-reduced-motion` mantido.
- Decisões: sem novos tokens/bibliotecas; CSS Module isolado; Dashboard funcional intocado.
- Critérios de aceitação: C1 → C2 comparável; 390/768/1440 sem scroll horizontal; type-check/lint/build PASS.
- Testes: type-check, lint, build + capturas (f51b-c2).
- Nota: rota e bypasses temporários; remover após aprovação.

## Fase 5.1-D — Redesign premium do Dashboard (Liquid Glass esmeralda) ✅ (concluída 2026-12-14)
**Objetivo:** aplicar a referência GlassDash ao Dashboard funcional, com dados reais e linguagem Liquid Glass esmeralda.
**Estado:** concluída (fundo ambiental esmeralda; shell e sidebar integrados no dashboard; 4 KPIs com iluminação própria; gráfico real confirmado vs previsto; atividade recente; tabela de bookings/pagamentos com alternativa mobile; Artist DNA e ações rápidas preservados).
- Ficheiros: `src/app/dashboard/page.tsx`, `src/hooks/use-booking-insights.tsx`, `src/components/dashboard/revenue-chart.tsx`, bloco scoped em `src/app/globals.css`, ajustes condicionais em `sidebar-wrapper.tsx` e `sidebar.tsx`.
- Dados: apenas métricas reais (`useDashboard`, `useBookingInsights`); sem valores demonstrativos nem percentagens inventadas.
- Decisões: Recharts (já instalado); CSS scoped `.sb-dash-*`; sem novas dependências; `prefers-reduced-motion` respeitado.
- Critérios de aceitação: transformação visual; dados reais; responsivo 390/768/1440; outros módulos inalterados; type-check/lint/build PASS.
- Notas: rota `/visual-lab/liquid-glass` mantida temporariamente; remoção a decidir após aprovação.

## Fase 5.1-E — Polimento final do Dashboard ✅ (concluída 2026-12-14)
**Objetivo:** consolidar a F5.1-D sem reconstruir: hierarquia dos KPIs, leitura do gráfico com poucos dados, tabela/lista e estados vazios.
**Estado:** concluída (KPIs com altura consistente e valor 28px; resumo do período e contagem de meses no gráfico; cabeçalho e alinhamentos da tabela refinados; estado vazio de atividade compacto).
- Ficheiros: `src/app/dashboard/page.tsx`, `src/components/dashboard/revenue-chart.tsx`, docs.
- Dados: inalterados — apenas `useDashboard` e `useBookingInsights`; sem percentagens, tendências ou valores fictícios.
- Critérios de aceitação: type-check/lint/build PASS; sem scroll horizontal em 390/768/1440; outros módulos inalterados.
- Pendente: secções do brief após 3.5 (mensagem truncada) e decisão sobre remover `/visual-lab/liquid-glass`.

## F6 - Consolidação do Liquid Glass global
**Objetivo:** expandir a linguagem Liquid Glass a toda a plataforma, com identidade cromática por módulo e tokens partilhados.
**Documentos:** `F6-VISUAL-SYSTEM-AUDIT.md`, `F6-GLOBAL-GLASS-ARCHITECTURE.md`, `F6-MODULE-EXPANSION-ROADMAP.md`.

- **F6.1a - Integração Tailwind** ✅ (concluída 2026-12-14) - `@config "../../tailwind.config.ts"` em `globals.css`; utilitários de tema passam a existir; Dashboard preservado. Relatório: `F6.1A-TAILWIND-FIX-REPORT.md`.
- **F6.1b - Tokens e superfícies** ✅ (concluída 2026-12-14) - Layer 0 invariantes, Layer 1 `data-module` (8 módulos + auth), Layer 2 superfícies `primary/secondary/floating/inner`, Layer 3 `data-tone` (identidade + semânticos); aliases `.sb-dash-*` preservados; Dashboard visualmente idêntico (computed styles validados). Relatório: `F6.1B-GLOBAL-FOUNDATION-REPORT.md`.
- **F6.2 - Shell por `data-module`** ✅ (concluída 2026-12-14) - `resolveModule()` em `lib/module-theme.ts`; `data-module` no shell; `isDashboard` removido (0 refs em `src/`); sidebar/header/drawer token-driven por módulo; Dashboard preservado. Relatório: `F6.2-SHELL-MODULE-MIGRATION-REPORT.md`.
- **F6.3-A - Auditoria de componentes** ✅ (concluída 2026-12-14) - inventário 28 existentes/8 inexistentes, P0/P1/P2, plano faseado F6.3-B→H. Docs: `F6.3A-COMPONENTS-AUDIT.md`, `F6.3A-COMPONENTS-MIGRATION-PLAN.md`, `F6.3A-ACCESSIBILITY-RESPONSIVE-REPORT.md`.
- **F6.3-B - Card/GlassCard/Button/Progress** ✅ (concluída 2026-12-14) - Card tokenizado por módulo/superfície (API compatível); GlassCard usa surface+interactive; Button mantém dourado CTA e ganha `accent` + outline por acento; Progress usa acento do módulo. Relatório: `F6.3B-FUNDAMENTAL-COMPONENTS-REPORT.md`.
- **F6.3-C - Input/Textarea/FormField** ✅ (concluída 2026-12-14) - foco por `ring-ring` (módulo), estado `aria-invalid` visível, `FormField` com `useId` + `aria-describedby/aria-invalid`. Relatório: `F6.3C-FORM-CONTROLS-REPORT.md`.
- **F6.3-D - Select m?nimo** ? (conclu?da 2026-12-14) - `.sb-select` tokenizado para `--ring`/acento do m?dulo (remove foco/borda dourada hardcoded). Decis?o: n?o criar Select/Checkbox/Radio/Switch Radix nesta fase. Relat?rio: `F6.3D-SELECT-MINIMO-REPORT.md`.
- **F6.3-E - Tabs/Badge/StatusBadge** ? (conclu?da 2026-12-14) - Tabs ativo por acento do m?dulo; Badge com variante `accent` aditiva; sem?nticas preservadas; StatusBadge sem confus?o com ?mbar de Bookings. Relat?rio: `F6.3E-TABS-BADGES-REPORT.md`.
- **F6.3-F - Dialog/Sheet/ConfirmDialog** ? (conclu?da 2026-12-14) - overlay/content tokenizados (`sb-overlay-scrim`, `sb-surface--floating`), scroll-safe, sem estilos hardcoded duplicados. Relat?rio: `F6.3F-OVERLAYS-REPORT.md`.
- **F6.3-G - Estados shared + Sonner** ? (conclu?da 2026-12-14) - EmptyState com variante `inline`; ErrorState/LoadingState/PageHeader/Sonner ajustados a tokens sem?nticos. Relat?rio: `F6.3G-STATES-FEEDBACK-REPORT.md`.
- **F6.3-H - QA global** ? (conclu?da 2026-12-14) - build/type-check/lint PASS; 8 rotas com `data-module` correcto; sem scroll horizontal; login/registo preservados. Relat?rio: `F6.3H-QA-GLOBAL-REPORT.md`.
- **F6.4 - Migra??o de p?ginas por m?dulo** ? (conclu?da 2026-12-14, m?dulos do roadmap)
  - **Artist DNA** ? (2026-12-14) - `/artist-dna` + `onboarding-wizard` migrados para superf?cies/tokens Liquid Glass (dourado+azul), mojibake corrigido; l?gica/dados/Auth/RLS/rotas intactos. Relat?rio: `F6.4-ARTIST-DNA-MIGRATION-REPORT.md`.
  - **Conte?dos** ? (2026-12-14) - `/content` migrado (cards `surface="secondary"`, tokens inner/floating, mojibake corrigido); l?gica/upload/queries/Auth/RLS intactos. Relat?rio: `F6.4-CONTENT-MIGRATION-REPORT.md`.
  - **Oportunidades/Leads** ? (2026-12-14) - `/leads` migrado (cards `surface="secondary"`, lista inner tokenizada, mojibake corrigido); l?gica/queries/Auth/RLS intactos. Relat?rio: `F6.4-LEADS-MIGRATION-REPORT.md`.
  - **Agenda/Bookings** ? (2026-12-14) - `/bookings` migrado (cards `surface="secondary"`, itens inner tokenizados, mojibake corrigido); l?gica/pagamentos/queries/Auth/RLS intactos. Relat?rio: `F6.4-BOOKINGS-MIGRATION-REPORT.md`.
  - **EPK** ? (2026-12-14) - `/epk` migrado (placeholder tokenizado, accent do m?dulo, mojibake corrigido). Relat?rio: `F6.4-EPK-MIGRATION-REPORT.md`.
  - **Analytics** ? (2026-12-14) - `/analytics` migrado (placeholder tokenizado, accent do m?dulo, mojibake corrigido). Relat?rio: `F6.4-ANALYTICS-MIGRATION-REPORT.md`.
  - **Configura??es** ? (2026-12-14) - `/settings` migrado (placeholder tokenizado, accent do m?dulo, mojibake corrigido). Relat?rio: `F6.4-SETTINGS-MIGRATION-REPORT.md`.
  - **Perfil p?blico `/p/[uuid]`** ? (2026-12-14) - migrado para `sb-surface`/tokens (root dourado), mojibake corrigido; query/RPC/Auth/RLS/rota intactos. Relat?rio: `F6.4-PUBLIC-PROFILE-MIGRATION-REPORT.md`.
  - Pendentes: revis?o visual `/onboarding` em contexto auth, QA manual com dados reais populados, limpeza opcional das defs `.sb-dash-*` em `globals.css` (sem uso).
- **F6.5 - Dashboard no novo visual global** ? (conclu?da 2026-12-14) - removida preserva??o legada `sb-dash-*` no Dashboard; migrado para `sb-surface--secondary/interactive` + tokens do m?dulo esmeralda; layout/m?tricas/hooks/queries intactos. Relat?rio: `F6.5-DASHBOARD-GLOBAL-VISUAL-REPORT.md`.

## Fase 6 (plano legado — absorvido por F6.4) — Artist DNA + Perfil Público (EPK base)
**Objetivo:** consolidar identidade artística e presença pública.
> Este plano foi substituído pelo programa F6 acima; o Artist DNA passa a ser executado em **F6.4** (dourado + azul, sistema global de vidro). Mantido apenas como registo histórico do âmbito original.
- Ficheiros: `src/app/artist-dna/page.tsx`, `src/app/p/[uuid]/page.tsx`, `src/components/public/booking-form.tsx`.
- Ações: refino de cards, secções, CTA booking, estados público/privado, consistência tipográfica; corrigir mojibake residual.
- Dependências: Fases 1-3.
- Critérios de aceitação: perfil público/privado funcional; pedido booking funcional; visual premium consistente.
- Testes: type-check, lint, build, smoke, auth e2e.

## Fase 7 — Conteúdos (media manager)
**Objetivo:** gestão de media clara e profissional.
**Estado:** ✅ concluída (fatia vertical, 2026-12-14) - resumo local, empty states inline, previews/UX mais claros; sem alterar storage/payloads/RLS. Relatório: F7-CONTENT-POLISH-REPORT.md.

- Ficheiros: `src/app/content/page.tsx`.
- Ações: grelha de media, cards de upload, previews, estados vazios/progresso/erro; manter storage + `media_uploads`.
- Dependências: Fases 1-3.
- Critérios de aceitação: upload/listagem/remoção de imagem/áudio/vídeo/link funcionais.
- Testes: type-check, lint, build, smoke, auth e2e.

## Fase 8 — Leads/Oportunidades
**Objetivo:** CRM simples com leitura rápida.
**Estado:** ✅ concluída (fatia vertical, 2026-12-14) - resumo local, StatusBadge, filtro por estado, cards mais legíveis; sem alterar lógica/payloads/RLS. Relatório: F8-LEADS-POLISH-REPORT.md.

- Ficheiros: `src/app/leads/page.tsx`.
- Ações: padronizar lista, status pills, select estilizado, formulário e ação "Criar booking"; melhorar mobile.
- Dependências: Fases 1-3.
- Critérios de aceitação: criar/actualizar lead e converter para booking funcionam.
- Testes: type-check, lint, build, smoke, auth e2e.

## Fase 9 — Bookings/Agenda/Pagamentos
**Objetivo:** fluxo comercial mais legível e confiável.
**Estado:** ✅ concluída (fatia vertical, 2026-12-14) - resumo local, badges, copiar referência, hierarquia melhorada; sem alterar regras/payloads/RLS. Relatório: F9-BOOKINGS-POLISH-REPORT.md.

- Ficheiros: `src/app/bookings/page.tsx`, (UI apenas) possíveis componentes shared de status.
- Ações: hierarquia de agenda, cartões de booking, estados/pagamento, referência/copy, blocos de resumo; sem alterar regras de pagamento.
- Dependências: Fases 1-3, 8.
- Critérios de aceitação: criar booking, mudar estado/pagamento, gerar referência/marcar pago funcionam.
- Testes: type-check, lint, build, smoke, auth e2e.

## Fase 10 — Placeholders estratégicos (EPK/Analytics/Settings)
**Objetivo:** páginas honestas, úteis e alinhadas ao sistema.
**Estado:** ✅ concluída (2026-12-14) - placeholders honestos com próximos blocos e links reais para módulos existentes; sem dados fictícios. Relatório: F10-PLACEHOLDERS-POLISH-REPORT.md.

- Ficheiros: `src/app/epk/page.tsx`, `src/app/analytics/page.tsx`, `src/app/settings/page.tsx`.
- Ações: estado "Em desenvolvimento" premium com contexto, próximos blocos previstos, links para módulos reais existentes.
- Dependências: Fases 1-3.
- Critérios de aceitação: sem dados fictícios; navegação coerente.
- Testes: type-check, lint, build, smoke.

## Fase 11 — Motion (microinterações)
**Objetivo:** reforçar qualidade percebida sem ruído.
- Ficheiros: layout, page headers, cards, dialogs/sheets, listas selecionadas.
- Ações: transições de entrada/stagger/hover/feedback; respeitar `prefers-reduced-motion`.
- Dependências: Fases 1-10 estabilizadas.
- Critérios de aceitação: animações subtis, sem jitter/layout shift; reduced-motion ok.
- Testes: type-check, lint, build, smoke, teste manual.

## Fase 12 — Recharts (dados reais)
**Objetivo:** visualização analítica real.
- Ficheiros: `src/app/dashboard/page.tsx` (primeiro), futuro `analytics/`.
- Ações: gráficos simples (receita/pagamentos/bookings/leads) com dados Supabase reais; empty state quando sem dados.
- Dependências: Fase 5; dados disponíveis.
- Critérios de aceitação: gráficos corretos, legíveis, responsivos, sem mocks.
- Testes: type-check, lint, build, smoke/auth e2e conforme impacto.

## Fase 13 — Aceternity UI (pontual)
**Objetivo:** toque premium seletivo.
- Ficheiros: home/login (hero) e 1-2 componentes de destaque.
- Ações: copiar apenas componentes necessários via registry; adaptar tokens/cores; evitar excesso.
- Dependências: Fases 1-6.
- Critérios de aceitação: efeito melhora percepção sem prejudicar legibilidade/performance.
- Testes: type-check, lint, build, smoke.

## Fase 14 — QA final e hardening
**Objetivo:** estabilidade visual/técnica.
- Ficheiros: conforme bugs encontrados.
- Ações: revisão responsiva (360/768/1024/1440), teclado/foco/contraste, limpeza de mojibake, remoção de hardcodes visuais críticos.
- Dependências: todas anteriores.
- Critérios de aceitação: MVP visualmente consistente; sem regressões funcionais.
- Testes: type-check, lint, build, `playwright` smoke + auth, checklist manual.

## Backlog (módulos futuros, não implementar agora)
- Publicações/redes sociais, calendário editorial, propostas comerciais, finanças completo, assistente IA, notificações, EPK Studio completo.
- Pré-requisito: definição funcional + modelo Supabase + UX específica; manter placeholders honestos até lá.

## Ordem recomendada (curta)
1. Fase 0-3 (sistema) → 2. Fase 4-5 (entrada/dashboard) → 3. Fase 6-9 (MVP core) → 4. Fase 10 → 5. Fase 11 → 6. Fase 12 → 7. Fase 14 (Aceternity opcional/pontual).





