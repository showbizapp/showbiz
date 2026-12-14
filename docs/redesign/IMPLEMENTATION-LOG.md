# Implementation Log — Hybrid Premium Glass

## 2026-12-13 — Fase 1 (Auditoria)
- Criado `docs/redesign/AUDITORIA-HYBRID-PREMIUM-GLASS.md` com estrutura, stack, estado funcional, riscos e plano.

## 2026-12-13 — Fase 2/3/5 (fundação implementada, autorizada)
### Base visual
- `app/src/app/globals.css`: tokens Hybrid Premium Glass (dark premium + light fallback), gradientes de fundo, utilitários `.sb-*`, fallback de acessibilidade/reduced motion.
- `app/src/providers.tsx`: `defaultTheme="dark"` (mantendo system).
- `app/src/app/layout.tsx`: metadata PT-AO corrigida; mapeamento `--font-sans/--font-mono`.

### Shell / navegação
- `app/src/components/layout/sidebar.tsx`: redesign premium (branding, estados ativos, ícones em badges, logout).
- `app/src/components/layout/sidebar-wrapper.tsx`: shell responsivo (sidebar desktop fixa + header/mobile drawer via Sheet), oculta shell em auth e perfil público.
- `app/src/middleware.ts`: wiring do `updateSession` (proteção de rotas) adicionado.

### Primitives UI adaptadas (sem quebrar API)
- `components/ui/card.tsx`, `button.tsx`, `input.tsx`, `textarea.tsx`, `badge.tsx`.

### Páginas atualizadas
- `app/src/app/page.tsx`: home premium (substitui template Next.js padrão).
- `app/src/app/login/page.tsx` + `app/src/app/registo/page.tsx`: auth premium glass.
- `app/src/app/dashboard/page.tsx`: header/estatísticas/atividade com hierarquia premium.
- `app/src/app/onboarding/page.tsx`: header premium.
- `app/src/app/p/[uuid]/page.tsx`: perfil público premium + correções de texto/mojibake.
- Placeholders honestos (sem dados fictícios): `app/src/app/epk/page.tsx`, `app/src/app/analytics/page.tsx`, `app/src/app/settings/page.tsx`.
- Passagem de normalização visual (classes) em: `artist-dna`, `content`, `leads`, `bookings`, `onboarding-wizard`, `booking-form`.

## Validação
- `npx tsc --noEmit` (app): OK.
- `npx playwright test e2e/smoke.spec.ts --reporter=line`: 8 passed.
- `npx playwright test e2e/auth.spec.ts --reporter=line` (com credenciais locais): 1 passed.

## Pendências (próximas iterações)
- Refinar visual interno de `onboarding-wizard` (muito extenso) e páginas CRUD com componentes de estado/empty/loading padronizados.
- Criar `Glass*` wrappers/variantes adicionais apenas onde houver reutilização real.
- Revisão completa de encoding PT-AO em todos os ficheiros de conteúdo.
- Decidir evolução real de `/epk`, `/analytics`, `/settings` (funcional vs. placeholder).
- Executar lint/build completo e QA responsiva manual/visual.

## 2026-12-13 — Atualização de stack visual obrigatória
- Confirmado estado real: **shadcn/ui ativo**; **Motion, Aceternity UI, Recharts não instalados/configurados**.
- Registado no relatório/plano. Nenhuma instalação feita nesta etapa (regra: auditar primeiro, não duplicar/instalar sem justificação).

## 2026-12-13 — Ajuste Tailwind 4 / preparação Aceternity
- components.json: confirmado 	ailwind.config="" (Tailwind 4 / shadcn) e adicionado registry @aceternity.
- Aliases validados contra 	sconfig.json (@/* -> ./src/*).
- Nenhum componente Aceternity instalado; opções pesquisadas/documentadas em STACK-VISUAL-AUDIT.md.
- Correções técnicas para build Next 16: removido src/middleware.ts duplicado (mantido src/proxy.ts existente); SidebarWrapper ajustado com Suspense para prerender.
- Validação: type-check OK; lint FAIL (3 erros pré-existentes em hooks set-state-in-effect + 1 warning corrigido em use-dashboard); build OK.

## 2026-12-13 — F1 Fundação Visual (autorizada)
### Tokens (consolidação)
- pp/src/app/globals.css: adicionados tokens semânticos --sb-info (light/dark) e utilitário .sb-select para selects nativos (sem remover tokens existentes).

### Primitives UI consolidadas (compatíveis com API existente)
- ui/badge.tsx: variantes semânticas adicionadas (success, warning, info, muted) mantendo existentes.
- ui/progress.tsx: alinhado ao estilo glass/gold.
- ui/skeleton.tsx: alinhado a superfícies glass.
- ui/tabs.tsx: alinhado a superfícies glass/focus states.
- ui/dialog.tsx: overlay/content com glass/blur consistente.
- ui/table.tsx: hover/border/fundo alinhados ao sistema dark glass.

### Componentes partilhados criados (foundation)
- components/shared/page-header.tsx
- components/shared/page-container.tsx
- components/shared/section-header.tsx
- components/shared/empty-state.tsx
- components/shared/loading-state.tsx
- components/shared/error-state.tsx
- components/shared/status-badge.tsx (mapeamento de estados de negócio)
- components/shared/glass-card.tsx (wrapper semântico sobre Card)
- components/shared/form-field.tsx
- components/shared/confirm-dialog.tsx

### Restrições respeitadas
- Sem redesign de páginas/módulos.
- Sem alterações em Supabase/Auth/RLS/APIs/DB/rotas/lógica de negócio.
- Sem novas bibliotecas; sem instalação de Aceternity.
- Motion não integrado nesta fase.

### Validação
- 
pm run type-check PASSOU
- 
pm run lint PASSOU
- 
pm run build PASSOU

## 2026-12-13 — F2 Shell Principal (autorizada)
### Ficheiros alterados
- pp/src/components/layout/sidebar.tsx
- pp/src/components/layout/sidebar-wrapper.tsx

### O que foi feito
- **Sidebar:** superfície dark glass, identidade ShowBiz, agrupamento lógico de navegação (Principal / Negócio / Sistema), estados activos/focus/hover, indicador de item activo, badge "Breve" para módulos placeholder (/epk, /analytics, /settings) sem inventar funcionalidades.
- **Conta/saída:** bloco de conta com email real do utilizador (quando disponível) + ação "Sair" preservada.
- **Header desktop:** header sticky contextual (título/subtítulo por rota) + indicador simples de ambiente activo (sem pesquisa/notificações fictícias).
- **Header mobile:** botão menu com ria-label/aria-expanded/aria-controls, título contextual, drawer Sheet preservado.
- **Content shell:** espaçamento/ largura máxima consistentes (max-w-7xl), relação visual unificada sidebar/header/conteúdo.
- **Responsividade:** desktop sidebar fixa; mobile drawer; sem alteração de rotas/comportamentos.
- **Motion:** não integrado (transições CSS existentes suficientes); prefers-reduced-motion já coberto nos utilitários.

### Preservação
- Sem alterações em Supabase/Auth/RLS/APIs/DB/regras de negócio/rotas.
- Sem redesign do conteúdo interno das páginas.
- Sem bibliotecas adicionais / sem Aceternity.

### Validação
- 
pm run type-check PASSOU
- 
pm run lint PASSOU
- 
pm run build PASSOU

## 2026-12-13 — F3 Estados Visuais Reutilizáveis (autorizada)
### Componentes reutilizados (sem duplicação)
- LoadingState, EmptyState, ErrorState, ConfirmDialog (criados na F1) aplicados em páginas existentes.

### Aplicação por página (mínima, sem redesign integral)
- pp/src/app/dashboard/page.tsx: erro inline -> ErrorState; empty de atividade recente -> EmptyState.
- pp/src/app/leads/page.tsx: loading -> LoadingState; empty list -> EmptyState; selects nativos com classe sb-select.
- pp/src/app/bookings/page.tsx: loading -> LoadingState; empty list -> EmptyState; selects nativos com classe sb-select.
- pp/src/app/content/page.tsx: loading -> LoadingState; empty sem Artist DNA -> EmptyState; confirmação destrutiva de remoção (imagem/áudio/vídeo) via ConfirmDialog.
- pp/src/app/artist-dna/page.tsx: loading -> LoadingState; estado sem perfil -> EmptyState com ação existente (Criar Artist DNA).
- pp/src/components/artist-dna/onboarding-wizard.tsx: boot loading -> LoadingState.

### Feedback/consistência
- Confirmação destrutiva adicionada onde faltava (remoção de conteúdos).
- Mantidos toasts existentes para sucesso/falha.
- Sem exposição de erros internos sensíveis (mensagens UI existentes preservadas).

### Preservação
- Sem alterações em Supabase/Auth/RLS/APIs/DB/regras de negócio/rotas.
- Sem redesign integral de páginas.
- Sem bibliotecas adicionais / sem Aceternity.

### Validação
- 
pm run type-check PASSOU
- 
pm run lint PASSOU
- 
pm run build PASSOU

## 2026-12-13 — F4 Autenticação e Onboarding (autorizada)
### Ficheiros alterados
- pp/src/components/auth/login-form.tsx
- pp/src/app/registo/page.tsx
- pp/src/app/onboarding/page.tsx
- pp/src/components/artist-dna/onboarding-wizard.tsx
- pp/src/app/artist-dna/page.tsx (correções de texto/mojibake visível)

### O que foi feito
- **Login:** formulário refatorado visualmente para usar FormField (label/erro/hint consistentes), estados de erro acessíveis (ria-invalid), placeholders PT-AO limpos, estado de loading no botão.
- **Registo:** formulário refatorado com FormField, hints/erros consistentes, loading no submit; lógica Supabase/signUp preservada.
- **Onboarding:** wrapper com hierarquia visual mais clara; wizard com shell premium (header, progresso, indicador de etapas), LoadingState no boot, sb-select no select de experiência; textos PT-AO/mojibake corrigidos em mensagens/labels visíveis.
- **Artist DNA:** correções de mojibake em textos/toasts visíveis (sem mudança de lógica).

### Componentes shared reutilizados
- FormField, LoadingState (e base visual de Button/Input/Card/Progress já consolidada).

### Preservação
- Sem alterações em Supabase/Auth/RLS/APIs/DB/rotas/regras de negócio.
- Sem remoção de campos/etapas do onboarding.
- Sem bibliotecas adicionais / sem Aceternity.

### Validação
- 
pm run type-check PASSOU
- 
pm run lint PASSOU
- 
pm run build PASSOU

## 2026-12-13 — F5 Dashboard (autorizada)
### Ficheiros alterados
- pp/src/app/dashboard/page.tsx
- pp/src/hooks/use-dashboard.tsx (extensão mínima de leitura, sem mudança de lógica de negócio/schema)

### Fontes de dados reais usadas (auditadas)
- rtist_dna: perfil, completude, actividade recente (e nome para saudação/contexto).
- media_uploads: contagem de conteúdos concluídos (upload_status=completed).
- leads: contagem de oportunidades.
- ookings: total, pagos, receita (pagamentos pagos), próximos bookings por data (event_date >= hoje, não cancelados).

### O que foi feito
- Dashboard redesenhado como central de gestão (PageHeader com saudação + nome do artista quando disponível, ações rápidas reais).
- Cards de visão geral com dados reais (artistas, conteúdos, oportunidades, receita).
- Bloco Artist DNA com progresso e campos em falta (dados reais/calculados no hook).
- Bloco "Próximos bookings" (dados reais) com StatusBadge.
- Actividade recente real + estados Loading/Empty/Error consistentes.
- Ações rápidas apenas para rotas existentes.

### Decisões
- **Recharts não usado** nesta fase: não há série temporal real suficiente para gráfico honesto (apenas agregados). Evitado gráfico decorativo.
- Hook ajustado de forma mínima/aditiva para expor ookingsTotal/bookingsPagos/upcomingBookings (mesma fonte ookings, sem nova tabela/coluna).

### Preservação
- Sem alterações em Supabase schema/Auth/RLS/APIs/regras de negócio/rotas.
- Sem dados fictícios.

### Validação
- 
pm run type-check PASSOU
- 
pm run lint PASSOU
- 
pm run build PASSOU


## 2026-12-13 - F5.1-B Redesign Visual do Dashboard (autorizada)
### Ficheiros alterados
- `app/src/app/dashboard/page.tsx`
- `app/src/components/layout/sidebar.tsx`
- `app/src/components/layout/sidebar-wrapper.tsx`

### O que foi feito
- **Dashboard (`app/src/app/dashboard/page.tsx`):** nova composição conforme `docs/redesign/F5.1-DASHBOARD-PROPOSAL.md` (sem alteração da lógica de dados/cálculos):
  - Indicadores (Artistas, Conteúdos, Oportunidades, Receita) com hierarquia e diferenciação visual (tiles de ícone: dourado para Artistas/Oportunidades, azul para Conteúdos/Receita) e hover discreto (`sb-glass-hover`).
  - Bloco Artist DNA reorganizado (superfície glass `sb-glass`; completude + progresso; campos em falta; estado completo/empty preservados).
  - Próximos bookings apresentados em linhas refinadas (título, data com `Clock`, `StatusBadge`) com separação sutil.
  - Atividade recente em linhas refinadas (ícone contextual, descrição, data).
  - Ações rápidas com hierarquia de ícone/etiqueta/seta e hover.
  - Texto corrigido: "Conclua" -> "Complete".
- **Sidebar (`app/src/components/layout/sidebar.tsx`):** estado ativo mais sutis (fundo translúcido dourado `rgba(227,181,92,0.08)` + realce superior discreto) e hover ajustado (`hover:bg-white/[0.04]`); ícone inativo ganha hover sutil.
- **SidebarWrapper (`app/src/components/layout/sidebar-wrapper.tsx`):** superfície da sidebar levemente mais clara (`rgba(10,14,24,0.66)`) para melhor integração com o fundo; header desktop ajustado (`rgba(10,14,24,0.55)`). Navegação, links, rotas, logout, Sheet mobile e estados ativos preservados.

### Reutilização
- Componentes shared reutilizados: `PageHeader`, `PageContainer`, `SectionHeader`, `EmptyState`, `ErrorState`, `StatusBadge`, `Progress`, `Skeleton`, `Card`, `Button`.
- Utilitários existentes reutilizados: `sb-glass`, `sb-glass-hover`, `sb-gold-text`, `.sb-select` (sem alterações).
- Blocos principais do Dashboard aplicam a superfície glass `sb-glass` (transparência controlada, backdrop blur, borda translúcida); cartões secundários usam linhas com `bg-white/[0.02]` e bordas sutis.
- Sem novos componentes, sem novas bibliotecas, sem Aceternity.

### Preservação
- `src/hooks/use-dashboard.tsx` e todas as consultas/cálculos de dados: sem alterações.
- Supabase, Auth, RLS, APIs, schema, regras de negócio, rotas, permissões: sem alterações.
- Dados reais (artistas, conteúdos, oportunidades, receita, perfil, completude, campos em falta, próximos bookings, atividade recente, ações rápidas): preservados.
- Estados Loading/Empty/Error e StatusBadge: preservados.
- Responsividade mantida (grids `md:grid-cols-2`, `xl:grid-cols-4`, `xl:grid-cols-3`).

### Validação
- `npm run type-check` PASSOU
- `npm run lint` PASSOU
- `npm run build` PASSOU

### Referência
- `docs/redesign/F5.1-VISUAL-ANALYSIS.md`
- `docs/redesign/F5.1-DASHBOARD-PROPOSAL.md`

## 2026-12-13 - F5.1-C Passagem corretiva visual do Dashboard (autorizada)
### Ficheiros alterados
- `app/src/app/globals.css`
- `app/src/app/dashboard/page.tsx`
- `app/src/components/layout/sidebar.tsx`
- `app/src/components/layout/sidebar-wrapper.tsx`

### O que foi feito
- **CSS global:** `.sb-glass` e `.sb-glass-strong` ganham realce superior discreto (inset top highlight); fundo ganha uma iluminação azul ambiente sutil (gradiente radial controlado).
- **Dashboard:**
  - Indicadores: título `text-[11px] font-semibold uppercase tracking-[0.14em]`; valor em `text-3xl`; tiles de ícone maiores (`h-11 w-11`) e tinta mais forte (dourado para Artistas/Oportunidades, azul para Conteúdos/Receita); níveis de superfície diferenciados (ouro -> `sb-glass`, azul -> `sb-glass-strong`).
  - Artist DNA: percentagem em destaque (`text-4xl`) ao lado do `Progress`; campos em falta apresentados compactos (pílulas inline, sem caixa/borda grande); cartão semelhante ao conteúdo.
  - Próximos bookings / atividade recente: linhas com separação mais sutil (`bg-white/[0.025]`, bordas `0.05`), hover suave.
  - Ações rápidas: tiles de ícone (`h-9 w-9`) + rótulo truncado + seta; hover refinado.
- **Sidebar:** hover `hover:bg-white/[0.05]`; realce superior no estado ativo mais visível.
- **SidebarWrapper:** superfície da sidebar mais escura/translúcida (`rgba(10,14,24,0.70)`); header mobile/desktop `rgba(10,14,24,0.62)`; reflexo superior (inset shadow) em aside e header.

### Preservação
- `src/hooks/use-dashboard.tsx` e todas as consultas/cálculos de dados: sem alterações.
- Supabase, Auth, RLS, APIs, schema, regras de negócio, rotas, permissões: sem alterações.
- Dados reais e estados Loading/Empty/Error e StatusBadge: preservados.
- Responsividade mantida (grids `md:grid-cols-2`, `xl:grid-cols-4`, `xl:grid-cols-3`).

### Validação
- `npm run type-check` PASSOU
- `npm run lint` PASSOU
- `npm run build` PASSOU

### Referência
- `docs/redesign/F5.1-VISUAL-ANALYSIS.md`
- `docs/redesign/F5.1-DASHBOARD-PROPOSAL.md`
- Entrada F5.1-B no presente log

## 2026-12-14 - F5.1-C1 Protótipo visual Liquid Glass (autorizada)
### Ficheiros criados
- `app/src/app/visual-lab/liquid-glass/page.tsx` — protótipo isolado (valores ilustrativos, sem dados reais).
- `app/src/app/visual-lab/liquid-glass/liquid-glass.module.css` — CSS Module scoped (ambiente, superfícies, acentos, motion).

### Ficheiros alterados (mínimo)
- `app/src/components/layout/sidebar-wrapper.tsx` — bypass do shell para `/visual-lab` (mesmo padrão já usado em `/login` e `/p/*`).
- `app/src/lib/supabase/middleware.ts` — exceção temporária e documentada para a rota estática `/visual-lab` (sem dados nem superfície de autenticação).

### Decisões visuais
- Fundo: azul-noite `#080E1B`, azul-grafite `#172235`, dourado ShowBiz `#A97220`, azul luminoso frio; gradientes radiais e blobs desfocados em CSS puro (sem imagens).
- Quatro níveis de vidro: `.glassPrimary` (blur 26px / saturate 150%), `.glassSecondary` (20px / 130%), `.glassFloating` (24px / 160%) e `.glassInner` (linhas/chips/tiles).
- Reflexo superior via `inset 0 1px 0 rgba(255,255,255,…)`, sombras ambientais, bordas translúcidas e gradientes internos discretos.
- Dourado como destaque (tiles, estado ativo, badge); azul como iluminação ambiente; sem verde da referência.
- Motion apenas hover CSS (260ms); respeita `prefers-reduced-motion`.

### Isolamento e segurança
- Sem alterações a `use-dashboard`, Supabase, auth, RLS, dados reais, rotas de negócio ou navegação principal.
- Rota `noindex`, fora da navegação, com aviso visível de protótipo e etiqueta "exemplo visual".
- Sem bibliotecas novas; Motion não foi necessário.

### Validação
- `npm run type-check` PASSOU
- `npm run lint` PASSOU
- `npm run build` PASSOU (rota `/visual-lab/liquid-glass` incluída)
- Capturas reais em 1440, 768 e 390 px; sem scroll horizontal (scrollWidth == clientWidth).
- Limitação: este modelo não interpreta imagens; verificação feita via DOM/computed styles e capturas geradas.

### Nota de temporariedade
- A rota e o bypass em `sidebar-wrapper`/`middleware` são temporários (F5.1-C1) e devem ser removidos após avaliação/aprovação.

## 2026-12-14 - F5.1-C2 Refinamento visual Liquid Glass (autorizada)
### Ficheiros alterados
- `app/src/app/visual-lab/liquid-glass/liquid-glass.module.css`
- `app/src/app/visual-lab/liquid-glass/page.tsx`
- Sem alterações ao Dashboard funcional, shell, Supabase, auth, RLS ou rotas de negócio.

### C1 -> C2 (o que mudou)
- **Fundo:** o gradiente deixou de terminar em quase-preto (#060a14) e passou para azul profundo contínuo (#081226 -> #0a1730 -> #0b1a36); 5 camadas radiais (azul topo, ciano à direita, azul à esquerda, dourado subtil, azul inferior) + 2 blobs desfocados; transição suave entre zonas.
- **Vidro principal:** blur 26 -> 32px, saturate 150% -> 165%, fundos mais transparentes (navy 0.62/0.44 -> 0.42/0.30); borda azulada (`rgba(156,195,255,0.16)`), reflexo superior 0.20 -> 0.22.
- **Vidro secundário:** blur 20 -> 24px, saturate 130% -> 140%, navy 0.35/0.28 -> 0.26/0.20.
- **Vidro flutuante:** blur 24 -> 28px, saturate 160% -> 175%, reflexo 0.26 -> 0.30, tint azul.
- **Sidebar:** novo `.glassSidebar` (blur 34px, saturate 160%, borda azul, highlight lateral), avatar em gradiente dourado, rodapé integrado.
- **Correção técnica:** removido o par `-webkit-backdrop-filter` duplicado que o minificador colapsava; mantida apenas `backdrop-filter` (prefixos automáticos). Validado por computed style: `blur(32px) saturate(1.65)` nos cartões e `blur(28px) saturate(1.75)` no header.
- **Header:** classe `.reflect` (linha de reflexo superior), padding mais compacto, hierarquia tipográfica refinada.
- **Indicadores:** três tratamentos distintos (`.statGold`, `.statBlue`, `.statIce`) com brilho radial contextual e bordas tonalizadas; valores 4xl -> 38px; tiles gold/blue/ice mais luminosos.
- **Composição:** gaps 4/5 -> 3/4, padding do shell 4/5/6 -> 3/4/5, cartões `p-5` -> `p-[18px]`, painéis e header mais compactos.
- **Acessibilidade:** `prefers-reduced-motion` mantido (transições e elevação desativadas).

### Validação
- `npm run type-check` PASSOU
- `npm run lint` PASSOU
- `npm run build` PASSOU
- Sem scroll horizontal em 1440/768/390 (scrollWidth == clientWidth).
- `backdrop-filter` confirmado via computed style nas três resoluções.

### Capturas
- `E:\projecto\showbiz\f51b-c2\desktop.png` (1440x900)
- `E:\projecto\showbiz\f51b-c2\tablet.png` (768x1024)
- `E:\projecto\showbiz\f51b-c2\mobile.png` (390x844)
- Anteriores (C1): `E:\projecto\showbiz\f51b-c1\*.png`

### Nota de temporariedade
- A rota `/visual-lab/liquid-glass` e os bypasses em `sidebar-wrapper`/`middleware` continuam temporários (F5.1-C1) e devem ser removidos após aprovação.

## 2026-12-14 - F5.1-D Redesign premium do Dashboard (Liquid Glass esmeralda)
### Objetivo
Aplicar a direção GlassDash (verde-floresta/esmeralda, menta/ciano, vidro líquido) ao Dashboard funcional, mantendo dados, cálculos e funcionalidades intactos.

### Ficheiros criados
- `app/src/hooks/use-booking-insights.tsx` — leitura read-only de `bookings`, isolada de `use-dashboard` (gráfico mensal + tabela).
- `app/src/components/dashboard/revenue-chart.tsx` — gráfico Recharts (confirmado vs previsto), biblioteca já instalada.

### Ficheiros alterados
- `app/src/app/dashboard/page.tsx` — composição redesenhada (header, KPIs, análise, atividade, bookings, Artist DNA, ações rápidas).
- `app/src/app/globals.css` — bloco aditivo e scoped `.sb-dash-*` (ambiente, superfícies, tiles, motion). Nada fora do dashboard o utiliza.
- `app/src/components/layout/sidebar-wrapper.tsx` — shell esmeralda aplicado apenas quando `pathname === "/dashboard"`.
- `app/src/components/layout/sidebar.tsx` — estado ativo/hover/perfil em esmeralda apenas no dashboard; branding e dourado preservados.

### Dados reais utilizados
- KPIs: `useDashboard().stats` (artistas, conteúdos, oportunidades, receita paga).
- Atividade recente: `useDashboard().recentActivity`.
- Artist DNA: `profile` (completude e campos em falta).
- Próximo booking: `upcomingBookings[0]`.
- Gráfico e tabela: `useBookingInsights` (bookings do tenant; confirmado = `pago`, previsto = restantes não cancelados, janela -2..+3 meses).

### Decisões visuais
- Fundo ambiental esmeralda contínuo (4 gradientes radiais + gradiente linear) e retintagem local dos tokens `--foreground`, `--muted-foreground`, `--ring`.
- Quatro níveis de vidro: `.sb-dash-card` (blur 26px / saturate 145%), `.sb-dash-panel` (18px / 130%), `.sb-dash-inner` e tiles de acento; reflexo superior hairline e sombras ambientais.
- Indicadores com tiles emerald/mint/cyan/gold e brilho radial próprio; valor 26px tabular; dourado reservado a Receita, CTA primário, marca e avatar.
- Composição: header + 4 KPIs + grelha 8/4 (gráfico/atividade) + 8/4 (bookings/Artist DNA + ações).
- Sidebar e header translúcidos e integrados no ambiente apenas no dashboard; restantes módulos mantêm o shell azul/dourado original.
- Tabela no desktop e lista no mobile; estados vazios, loading e erro reutilizados; `prefers-reduced-motion` respeitado.
- Sem bibliotecas novas; Recharts já constava nas dependências.

### Validação
- `npm run type-check` PASSOU
- `npm run lint` PASSOU
- `npm run build` PASSOU
- Sem scroll horizontal em 1440/768/390; tabela substituída por lista em mobile.
- Regressão verificada em `/artist-dna`: shell original (fundo `rgb(11,15,24)`, header `rgba(10,14,24,0.62)`, sidebar `rgba(10,14,24,0.7)`).

### Capturas
- `E:\projecto\showbiz\f51d\desktop.png` (1440x900)
- `E:\projecto\showbiz\f51d\tablet.png` (768x1024)
- `E:\projecto\showbiz\f51d\mobile.png` (390x844)
- `E:\projecto\showbiz\f51d\mobile-menu.png` (drawer mobile)
- `E:\projecto\showbiz\f51d\regression-artist-dna.png` (prova de não-regressão)

### Notas
- A rota `/visual-lab/liquid-glass` e as exceções de shell/middleware mantêm-se por agora; a remoção será decidida após aprovação.
- Limitação: o modelo não interpreta imagens; a verificação foi feita por DOM/computed styles e capturas reais geradas.

## 2026-12-14 - F5.1-E Polimento final do Dashboard (consolidação)
### Objetivo
Aperfeiçoar a implementação F5.1-D sem a reconstruir: hierarquia dos indicadores, leitura do gráfico com poucos dados, tabela/listas, estado vazio de atividade e limpeza de duplicações. Dados, consultas e regras de negócio intactos.

### Ficheiros alterados
- `app/src/app/dashboard/page.tsx` — cartões KPI com altura mínima e bloco valor+descrição agrupado (28px); resumo do período no painel de receita; contagem de meses com dados; estado vazio de atividade compacto em linha; data formatada por helper único.
- `app/src/components/dashboard/revenue-chart.tsx` — largura/spacing de barras ajustados para melhor leitura com um único mês.
- `docs/redesign/IMPLEMENTATION-LOG.md` e `docs/redesign/REDESIGN-ROADMAP.md`.

### Alterações funcionais
Nenhuma. Sem alterações a `use-dashboard`, `use-booking-insights`, Supabase, auth, RLS, permissões, rotas ou modelo de dados.

### Polimento aplicado
- **KPIs:** `min-h-[132px]` + `justify-between`, etiqueta 11px, valor 28px tabular com `title` para truncagem, descrição a 11px com seta de hover; alturas iguais (137px) nas três resoluções.
- **Gráfico:** cabeçalho passa a mostrar "Confirmado no período" e "Previsto no período" (somas reais da janela) e a linha "N mês/meses com valores registados no período"; legenda compacta separada; altura 240/300px; barras 44px máx. com `barCategoryGap` 20%.
- **Tabela:** cabeçalho 10px com `tracking-[0.16em]`, `caption` sr-only, padding 12px, coluna Evento com truncagem + `title`, valores em `tabular-nums` alinhados à direita.
- **Mobile:** lista em cartões preservada (tabela oculta abaixo de `sm`), data por `formatEventDate`.
- **Atividade vazia:** bloco horizontal discreto (ícone + título + explicação) em vez de `EmptyState` de altura total.

### Validação
- `npm run type-check` PASSOU
- `npm run lint` PASSOU
- `npm run build` PASSOU (18 rotas)
- Sem scroll horizontal: 1425/1425, 753/753, 375/375. Os únicos `scrollWidth > clientWidth` são spans com `truncate` intencional e o `caption` sr-only.
- Regressão: `/artist-dna` mantém shell original (`header rgba(10,14,24,0.62)`, `sidebar rgba(10,14,24,0.7)`), sem `.sb-dash-shell`.
- Dados reais confirmados: KPIs 0/0/1/0 Kz, booking "Show Luanda" 250 000 Kz (pendente/não pago), 1 mês com valores.

### Capturas
- `E:\projecto\showbiz\f51e\desktop.png` (1440x900)
- `E:\projecto\showbiz\f51e\tablet.png` (768x1024)
- `E:\projecto\showbiz\f51e\mobile.png` (390x844)

### Pendente
- Secções do brief F5.1-E após 3.5 (mensagem truncada) — aguardar texto completo.
- Remoção do protótipo `/visual-lab/liquid-glass` e das exceções de shell/middleware — ação destrutiva, aguarda confirmação.

## 2026-12-14 - F6 Auditoria e planeamento do sistema visual global (sem implementação)

### Objetivo
Consolidar o ShowBiz num sistema Liquid Glass global (linguagem comum, cores por módulo), começando por auditoria e planeamento. Nenhum código/CSS/componente foi alterado nesta fase.

### Entregáveis criados
- `docs/redesign/F6-VISUAL-SYSTEM-AUDIT.md`
- `docs/redesign/F6-GLOBAL-GLASS-ARCHITECTURE.md`
- `docs/redesign/F6-MODULE-EXPANSION-ROADMAP.md`

### Ficheiros analisados (leitura)
- `globals.css` (375 linhas, 4 gerações sobrepostas), `tailwind.config.ts`, `layout.tsx`, `providers.tsx`
- UI: `card`, `button`, `input`, `textarea`, `progress`, `tabs`, `sheet`, `dialog`, `badge`, `select`, `toast`, `label`, `skeleton`, `confirm-dialog`
- Shared: `page-header`, `section-header`, `empty-state`, `error-state`, `loading-state`, `status-badge`, `form-field`
- Layout: `sidebar-wrapper.tsx`, `sidebar.tsx`
- Dashboard: `dashboard/page.tsx`, `components/dashboard/revenue-chart.tsx`, `hooks/use-dashboard.tsx`, `hooks/use-booking-insights.tsx`
- Páginas: `/dashboard`, `/artist-dna`, `/content`, `/leads`, `/bookings`, `/epk`, `/analytics`, `/settings`, `/login`, `/registo`, `/p/[uuid]`, `/visual-lab`

### Achados principais
- **P0 (bloqueante):** `tailwind.config.ts` não era carregado (faltava `@config` no `globals.css`, Tailwind 4). ~70 utilitários de tema (`text-muted-foreground`, `text-foreground`, `bg-background`, `bg-card`, `ring-ring`, `bg-primary`, `border-input`, `bg-muted`, `bg-accent`) ausentes do CSS compilado; `text-muted-foreground` computava `rgb(241,245,249)` (igual ao body) em `/artist-dna`.
- **P0:** 3 sistemas de superfície ativos (`.sb-dash-*`, `.sb-glass*`/`glass` do `Card`, `.tahoe-*` morto) + `.sb-select` fora do sistema.
- **P1:** 41 hex + 19 refs `emerald-*` hardcoded em `dashboard/page.tsx`; 28 brancos-alpha em `globals.css`; shell com 9 ternários `isDashboard`; `ring-ring` morto em 7 componentes; `--sb-gold` fixo em foco/hover de controlos.
- **P1:** `Card` ignora tokens (`rgba(18,24,40,…)` fixo); `Sheet` sem blur; `Button default` dourado conflita com o modelo “acento por módulo”.
- **P2:** `PageHeader`/`SectionHeader`/`FormField` sem uso; `EmptyState`/`ErrorState`/`LoadingState` sem variantes; mojibake em `/artist-dna`.

### Decisões de arquitetura propostas (a aguardar aprovação)
- Tokens em camadas: invariantes → variante `data-module` → receita de superfície → tom `data-tone` → componente.
- 4 níveis de superfície: `primary` (26px), `secondary` (18px), `floating` (26px), `inner` (sem blur).
- Migração por aliases (`.sb-dash-*` → `.sb-surface--*`) para manter Dashboard pixel-idêntico.
- `data-module` no shell; sem provider React; `/p/[uuid]` fora do sistema de módulos.
- Faseamento: F6.1a (tema) → F6.1b (tokens) → F6.2 (shell) → F6.3 (estados/controlos) → F6.4–F6.7 (módulos) → F6.8/F6.9 (limpeza) → F6.10 (QA).

### Restrições respeitadas
- Nenhuma alteração de código/CSS/componentes/rotas/dados/Supabase/Auth/RLS.
- `/visual-lab/liquid-glass` preservada.
- F5.1-D preservada.

---

## 2026-12-14 - F6.3-H QA global (sem alterações de código)

### Objetivo
Validar build e regressões após F6.3-B/C/E/F/G.

### Validação
- `npm run type-check` PASS; `npm run lint` PASS; `npm run build` PASS.
- Playwright runtime: 8 rotas com `data-module` correto, sem scroll horizontal (1440/390), drawer mobile ok, login/registo sem `data-module`.
- Capturas: `f63h/`.

### Achados residuais
- P2: nó `[data-module]`/`aside` 0x0 no dashboard (sem impacto visual).
- P2: animações Radix sem `motion-reduce` explícito.
- Pendente: F6.3-D (`.sb-select`/controlos) e QA manual teclado/leitor.

### Sem alterações de código.

---

## 2026-12-14 - F6.3-G Estados shared / restantes

### Objetivo
Normalizar estados shared e componentes de suporte com impacto baixo.

### Ficheiros alterados
- `app/src/components/shared/empty-state.tsx` — variante `inline` (aditiva) + `aria-hidden` no ícone.
- `app/src/components/shared/error-state.tsx` — `aria-hidden` no ícone.
- `app/src/components/shared/page-header.tsx` — eyebrow usa `--sb-accent-soft` (módulo).
- `app/src/components/ui/sonner.tsx` — default tema `dark`.

### Não alterados (inspecionados)
- `loading-state.tsx` (já usa Card tokenizado), `section-header.tsx`, `page-container.tsx`, `skeleton.tsx`, `table.tsx`, `separator.tsx`, `scroll-area.tsx`, `avatar.tsx`.

### F6.3-D
- Decisão mantida em aberto (sem implementação de Select/controlos).

### Validação
- `npm run type-check` PASS; `npm run lint` PASS; `npm run build` PASS.

---

## 2026-12-14 - F6.3-F Dialog / Sheet / ConfirmDialog

### Objetivo
Alinhar overlays ao sistema floating Liquid Glass sem quebrar Radix/a11y.

### Ficheiros alterados
- `app/src/components/ui/dialog.tsx` — overlay/content tokenizados; `max-h` + `overflow-y-auto`.
- `app/src/components/ui/sheet.tsx` — overlay com blur; base tokenizada (drawer do shell mantém override por chrome tokens).
- `app/src/components/shared/confirm-dialog.tsx` — remove duplicação de estilo do Dialog.

### Validação
- `npm run type-check` PASS; `npm run lint` PASS; `npm run build` PASS.
- Smoke: `f63f/drawer-mobile.png`.

---

## 2026-12-14 - F6.3-E Tabs / Badge / StatusBadge

### Objetivo
Alinhar Tabs/Badge/StatusBadge ao sistema de módulos sem confundir semântica com identidade.

### Ficheiros alterados
- `app/src/components/ui/tabs.tsx` — trigger ativo usa `--sb-accent-rgb` (módulo) em vez de dourado hardcoded.
- `app/src/components/ui/badge.tsx` — variante `accent` aditiva; semânticas mantidas fixas.
- `app/src/components/shared/status-badge.tsx` — mapa semântico preservado; mojibake corrigido.

### Validação
- `npm run type-check` PASS; `npm run lint` PASS; `npm run build` PASS.

---

## 2026-12-14 - F6.3-C Formulários base (Input, Textarea, FormField)

### Objetivo
Corrigir P0 de foco/estado inválido e preparar acessibilidade de formulários.

### Ficheiros alterados
- `app/src/components/ui/input.tsx` — foco por `ring-ring` (token do módulo) + `aria-invalid` vermelho.
- `app/src/components/ui/textarea.tsx` — idem.
- `app/src/components/shared/form-field.tsx` — `useId`, ligação label/controlo, `aria-invalid` e `aria-describedby` (erro/hint).

### Validação
- `npm run type-check` PASS; `npm run lint` PASS; `npm run build` PASS.
- Runtime: foco visível com ring token (`--tw-ring-color` resolvido); `aria-invalid` aplica borda/ring vermelhos.

### Notas
- Remove o hardcode dourado quebrado de foco (P0 F6.3-A / pendência F6.1a).
- `.sb-select` nativo ainda tem foco dourado fixo no globals (fora do escopo).

---

## 2026-12-14 - F6.3-B Migração de componentes fundamentais (Card, GlassCard, Button, Progress)

### Objetivo
Migrar os 4 componentes fundamentais para consumir a fundação Liquid Glass (F6.1b/F6.2), sem redesenhar páginas.

### Ficheiros alterados
- `app/src/components/ui/card.tsx` — superfície tokenizada (`surface` opcional, default `plain` compatível).
- `app/src/components/shared/glass-card.tsx` — wrapper `secondary` + `sb-surface--interactive`.
- `app/src/components/ui/button.tsx` — `default` dourado preservado; nova variante `accent` (aditiva); `outline` hover por acento do módulo.
- `app/src/components/ui/progress.tsx` — indicador por `--sb-accent/--sb-accent-soft`.
- Docs: `F6.3B-FUNDAMENTAL-COMPONENTS-REPORT.md`, log/roadmap.

### Validação
- `npm run type-check` PASS; `npm run lint` PASS; `npm run build` PASS.
- Runtime: Card em `/leads` usa border/tints do módulo (`rgba(125,211,252,0.14)`). Progress no `/dashboard` usa acento esmeralda.
- Capturas: `f63b/` (dashboard/artist-dna/leads/bookings/content, desktop+mobile).

### Notas
- Mudança visual esperada: cards refletem módulo; progress do Dashboard passa a esmeralda (coerente com identidade do módulo).
- Não migrados: Input/Textarea focus+invalid (P0), Tabs/Badge/StatusBadge, Dialog/Sheet, shared states.

---

## 2026-12-14 - F6.3-A Auditoria de componentes globais/partilhados (sem implementação)

### Objetivo
Auditar componentes `ui/` e `shared/` para planear migração segura para o sistema Liquid Glass (F6.1b/F6.2), sem alterar código.

### Documentos criados
- `docs/redesign/F6.3A-COMPONENTS-AUDIT.md`
- `docs/redesign/F6.3A-COMPONENTS-MIGRATION-PLAN.md`
- `docs/redesign/F6.3A-ACCESSIBILITY-RESPONSIVE-REPORT.md`

### Resultado (resumo)
- Inventário: 18 UI + 10 shared existentes; 8 pedidos inexistentes (Select, Checkbox, Radio Group, Switch, Breadcrumb, Navigation Menu, Pagination, Popover, Alert Dialog).
- Hardcodes principais: `Card/Dialog/Sheet/Table/Skeleton/EmptyState/ConfirmDialog` (white/navy fixos), `Button/Progress/Tabs/PageHeader/FormField` (dourado fixo), `Input/Textarea` (foco dourado fixo + sem estado inválido).
- P0: foco não-modular e ausência de estado inválido visual/ARIA em Input/Textarea. P1: FormField sem ligação aria-describedby/aria-invalid, overlays não-floating tokenizados, motion-reduce incompleto em animações, risco de confusão semântica âmbar.
- Investigação DOM: duplicação `[data-module]`/`aside` observada em F6.2 classificada como suspeita de artefacto (um aside 0x0), sem regressão visível comprovada.

### Validação
- Sem alterações de código/CSS/config/dados. `git status --short` registado antes/depois (apenas docs F6.3-A adicionados).

---

## 2026-12-14 - F6.2 Migração do shell global para `data-module`

### Objetivo
Migrar o shell (wrapper, sidebar desktop, header desktop/mobile, drawer mobile) para arquitetura `data-module`, removendo condicionais `isDashboard`.

### Ficheiros alterados
- `app/src/lib/module-theme.ts` (novo): resolução robusta de módulo por rota.
- `app/src/components/layout/sidebar-wrapper.tsx`: `data-module` no shell, chrome token-driven, remoção de `isDashboard`.
- `app/src/components/layout/sidebar.tsx`: navegação/ativo/hover/indicador por tokens, remoção de `isDashboard`.
- `app/src/app/globals.css`: tokens de chrome/nav por módulo (F6.2) + classes `.sb-nav-*`/`.sb-user-card` (aditivo).
- Docs: `F6.2-SHELL-MODULE-MIGRATION-REPORT.md`, `IMPLEMENTATION-LOG.md`, `REDESIGN-ROADMAP.md`, `F6-MODULE-EXPANSION-ROADMAP.md`.

### Implementação
- `resolveModule(pathname)` com match exato/prefixo+`/`; `null` para rotas desconhecidas.
- `data-module` aplicado no root do shell; `sb-dash-shell` apenas para `dashboard`.
- Auth (`/login`,`/registo`), perfil público (`/p/*`) e `/visual-lab/*` fora do shell modular.
- 12 condicionais `isDashboard` + 2 definições removidas (0 restantes em `src/`).
- Indicador ativo e ponto "Ambiente activo" passam a usar acento do módulo (alinhado com regra "dourado não é cor global da navegação"; Dashboard mantém coerência esmeralda).

### Validação
- `npm run type-check` PASS
- `npm run lint` PASS
- `npm run build` PASS (18 rotas)
- Runtime Playwright: 8 rotas com `data-module` correto, sem scroll horizontal (1440px). Dashboard: aside `rgba(4,22,16,0.55)`, border `rgba(110,231,183,0.1)`, header desktop `rgba(4,20,15,0.55)`, mobile `rgba(4,20,15,0.6)`.
- Capturas: `f62/` (8 módulos × desktop/tablet/mobile + drawer mobile + login/registo/perfil público).

### Limites respeitados
- Sem alterações em páginas internas, componentes UI/shared, hooks, queries, cálculos, dados, Supabase/Auth/RLS/permissões, rotas.
- `.sb-dash-*`, `.sb-glass*`, `.tahoe-*`, `/visual-lab` preservados. Sem libs. Sem F6.3/F7.

---

## 2026-12-14 - F6.1b Fundação global do sistema Liquid Glass (tokens + superfícies)

### Objetivo
Criar a fundação visual global (tokens e estilos reutilizáveis) para a linguagem Liquid Glass com identidade cromática por módulo, sem migrar páginas/componentes e sem alterar o Dashboard.

### Ficheiros alterados
- `app/src/app/globals.css` — bloco F5.1-D substituído por fundação F6.1b (Layer 0–3) + aliases `.sb-dash-*`.
- `docs/redesign/F6.1B-GLOBAL-FOUNDATION-REPORT.md` — relatório.
- `docs/redesign/IMPLEMENTATION-LOG.md` / `docs/redesign/REDESIGN-ROADMAP.md` — atualização de estado.

### Implementação
- **Layer 0 (invariantes):** blur (26/18/26px), saturação (145/130%), raios (20/18/12/12px), highlights/bordas internas, sombras (surface/panel/floating), movimento (`cubic-bezier(0.16,1,0.3,1)`, 220/180ms), defaults seguros.
- **Layer 1 (`data-module`):** tokens de acento/ambiente/tints/leitura para `dashboard`, `artist-dna`, `content`, `leads`, `bookings`, `epk`, `analytics`, `settings`, `auth`. Seletores preparados; nenhum elemento HTML migrado.
- **Layer 2 (4 superfícies):** `.sb-surface--primary` (26px blur), `.sb-surface--secondary` (18px), `.sb-surface--floating` (26px), `.sb-surface--inner` (sem blur). Receitas por variáveis com fallbacks seguros.
- **Layer 3 (`data-tone`):** identidade (`emerald/mint/cyan/gold/violet/amber/blue/graphite`) + semânticos (`success/warning/info/danger/neutral`), glow opt-in em primary, `.sb-tone-tile`.

### Compatibilidade Dashboard
- `.sb-dash-shell/card/panel/inner/hover/glow-*/tile-*` preservados como aliases/compat.
- Hover do Dashboard mantido com valores literais F5.1-E (evita desvio por `color-mix`).
- Computed styles verificados (Playwright, 1440x900): shell `rgb(4,18,13)`; card 20px/radius, borda `rgba(167,243,208,0.12)`, sombra/tints idênticos; panel 18px; inner 12px `rgba(255,255,255,0.035)`. 8 cards/1 panel.

### Validação
- `npm run type-check` PASS
- `npm run lint` PASS
- `npm run build` PASS (18 rotas)
- Capturas: `f61b/` (dashboard/artist-dna/content/leads/bookings, desktop+mobile). Módulos não-Dashboard não migrados (esperado).

### Limites respeitados
- Sem alterações em páginas/componentes/hooks/queries/dados/Supabase/Auth/RLS/rotas.
- Sem `/visual-lab` removida. Sem libs. Sem F6.2/F7.

---

## 2026-12-14 - F6.1a Integração Tailwind 4 com tailwind.config.ts
### Diagnóstico
A auditoria F6 confirmou que o `tailwind.config.ts` não era carregado: em Tailwind 4 o config JS exige a diretiva `@config`. Cerca de 70 utilitários de tema (`text-muted-foreground`, `text-foreground`, `bg-background`, `bg-card`, `bg-primary`, `ring-ring`, `border-input`, `bg-muted`, `bg-accent`) não existiam no CSS compilado, e o texto secundário era renderizado a branco puro (igual ao corpo).

### Alteração
- `app/src/app/globals.css`: acrescentada `@config "../../tailwind.config.ts";` após o import do Tailwind.
- Nenhuma outra alteração de código, CSS, componente, página, query ou dado.

### Verificação
- Sonda temporária (`src/app/tailwind-probe.tsx`, sem rota) usada para gerar as 9 classes; build verificado e sonda eliminada.
- Todas as classes passam a existir no CSS compilado com os valores do config (`hsl(var(--...))`).
- Texto secundário: `rgb(241,245,249)` → `rgb(165,176,192)` fora do Dashboard e `rgb(164,183,174)` no Dashboard (tokens já definidos na F5.1-D).
- Contraste secundário: 9.09:1 (Dashboard) e 8.73:1 (módulos) — acima de WCAG AA.
- `ring-ring/60` passa a usar a cor do módulo (esmeralda no Dashboard).
- Dashboard preservado: `cardBg`, `cardBorder`, contagem de blur (15/13) e cor do `h1` idênticos.

### Testes
- `npm run type-check` PASSOU
- `npm run lint` PASSOU
- `npm run build` PASSOU (18 rotas)
- Sem scroll horizontal em 1440/390.

### Capturas
- `E:\projecto\showbiz\f61a\before\` e `E:\projecto\showbiz\f61a\after\`: 12 pares (6 rotas × 2 viewports) + 1 captura extra de `/login` anónimo.
- Diferença de píxeis: Dashboard 0.82%/0.24% (apenas legendas muted); módulos 6.5-6.8% desktop e 18.8-22.3% mobile (texto secundário).

### Notas
- Problema pré-existente identificado e não corrigido (fora do âmbito): `ring-[hsl(var(--sb-gold))/0.35]` gera sintaxe inválida e o foco de `Input`/`Textarea` não é desenhado. Corrigir em F6.3.
- Tokens globais por módulo (F6.1b) não foram criados.

---

## 2026-12-14 - F6.3-D Select mínimo (fundação)
### Objectivo
Remover o foco/borda dourada hardcoded do .sb-select para respeitar o acento do módulo.

### Alteração
- pp/src/app/globals.css: .sb-select:focus-visible passou a usar hsl(var(--ring) / 0.35) (shadow) e hsl(var(--ring) / 0.50) (border).

### Decisão
- Não criar Select/Checkbox/Radio/Switch Radix nesta fase (sem necessidade real; padrão nativo .sb-select mantido).

### Validação
- 
pm run type-check PASS
- 
pm run lint PASS

---

## 2026-12-14 - F6.4 Artist DNA (migração Liquid Glass)
### Objectivo
Migrar /artist-dna e o wizard de onboarding para superfícies/tokens Liquid Glass do módulo (dourado+azul), corrigindo mojibake visível. Sem alterar lógica/dados/Auth/RLS/rotas.

### Ficheiros
- pp/src/app/artist-dna/page.tsx
- pp/src/components/artist-dna/onboarding-wizard.tsx

### Mudanças
- Mojibake corrigido (labels, toasts, validações, placeholders, copy).
- Cards de conteúdo com surface="secondary".
- Banner público/badges/áreas neutras mapeados para tokens de acento/superfície (--sb-accent, --sb-surface-inner).
- Header do wizard: hardcoded glass → sb-surface sb-surface--secondary; progress/labels --sb-gold* → --sb-accent*.

### Não alterado
- Fetch/save/upload/autosave/validação/navegação, queries Supabase, payloads, RLS/Auth/rotas.
- /p/[uuid] não modificado.

### Validação
- 
pm run type-check PASS
- 
pm run lint PASS
- 
pm run build PASS (18 rotas)

---

## 2026-12-14 - F6.4 Conteúdos (migração Liquid Glass)
### Objectivo
Migrar /content para superfícies/tokens Liquid Glass do módulo (violeta+azul), corrigindo mojibake. Sem alterar lógica/dados/Auth/RLS/rotas.

### Ficheiro
- pp/src/app/content/page.tsx

### Mudanças
- Mojibake corrigido (Conteúdos, áudio/vídeo, máx., Título, inválido, cção).
- Cards com surface="secondary"; itens de media com tokens --sb-surface-inner / --sb-surface-floating; bordas white/10.

### Não alterado
- Upload/remoção/listagem, buckets/paths, queries Supabase, tenant gating, Auth/RLS/rotas.

### Validação
- 
pm run type-check PASS
- 
pm run lint PASS
- 
pm run build PASS
- QA visual (Playwright, 3001): data-module="content", --sb-accent=262 83% 66% (violeta) confirmado, sem overflow, sem mojibake. Conta teste sem Artist DNA (empty state). Capturas: 64/content-desktop.png, 64/content-mobile.png.

---

## 2026-12-14 - F6.4 Oportunidades/Leads (migração Liquid Glass)
### Objectivo
Migrar /leads para superfícies/tokens Liquid Glass do módulo (azul+ciano), corrigindo mojibake. Sem alterar lógica/dados/Auth/RLS/rotas.

### Ficheiro
- pp/src/app/leads/page.tsx

### Mudanças
- Mojibake corrigido no empty state.
- Cards com surface="secondary"; item de lista com --sb-surface-inner/0.35.
- .sb-select já tokenizado (F6.3-D).

### Não alterado
- Criação/estado/conversão para booking, queries Supabase, tenant/artist gating, Auth/RLS/rotas.

### Validação
- 
pm run type-check PASS
- 
pm run lint PASS
- 
pm run build PASS
- QA visual (Playwright, 3001): data-module="leads", --sb-accent/ring=212 92% 62% (azul), 2 secondary surfaces, sem overflow, sem mojibake. Capturas: 64/leads-desktop.png, 64/leads-mobile.png.

---

## 2026-12-14 - F6.4 Agenda/Bookings (migração Liquid Glass)
### Objectivo
Migrar /bookings para superfícies/tokens Liquid Glass do módulo (âmbar+esmeralda), corrigindo mojibake. Sem alterar lógica/dados/Auth/RLS/rotas.

### Ficheiro
- pp/src/app/bookings/page.tsx

### Mudanças
- Mojibake corrigido (Concluído, Não pago, Título, Referência).
- Cards com surface="secondary"; itens de booking com --sb-surface-inner/0.35.

### Não alterado
- Criação/patch/geração de referência/marcar pago, ensurePaymentRecord, queries Supabase, tenant/artist gating, Auth/RLS/rotas.

### Validação
- 
pm run type-check PASS
- 
pm run lint PASS
- 
pm run build PASS
- QA visual (Playwright, 3001): data-module="bookings", --sb-accent/ring=38 92% 58% (âmbar), 2 secondary surfaces, sem overflow, sem mojibake. Capturas: 64/bookings-desktop.png, 64/bookings-mobile.png.

---

## 2026-12-14 - F6.4 EPK (migração Liquid Glass)
### Objectivo
Migrar /epk (placeholder) para tokens/superfícies Liquid Glass do módulo (dourado+grafite), corrigindo mojibake/hardcodes.

### Ficheiro
- pp/src/app/epk/page.tsx

### Mudanças
- Mojibake corrigido; --sb-gold* → --sb-accent*; card surface="secondary".

### Validação
- 
pm run type-check PASS
- 
pm run lint PASS
- 
pm run build PASS
- QA visual (Playwright, 3001): data-module="epk", --sb-accent=42 83% 56% (dourado), 1 secondary surface, sem overflow, sem mojibake. Captura: 64/epk-desktop.png.

---

## 2026-12-14 - F6.4 Analytics (migração Liquid Glass)
### Objectivo
Migrar /analytics (placeholder) para tokens/superfícies Liquid Glass do módulo (azul elétrico+violeta), corrigindo mojibake/hardcodes.

### Ficheiro
- pp/src/app/analytics/page.tsx

### Mudanças
- Mojibake corrigido; --sb-gold* → --sb-accent*; card surface="secondary".

### Validação
- 
pm run type-check PASS
- 
pm run lint PASS
- 
pm run build PASS
- QA visual (Playwright, 3001): data-module="analytics", --sb-accent=217 91% 60% (azul elétrico), 1 secondary surface, sem overflow, sem mojibake. Captura: 64/analytics-desktop.png.

---

## 2026-12-14 - F6.4 Configurações (migração Liquid Glass)
### Objectivo
Migrar /settings (placeholder) para tokens/superfícies Liquid Glass do módulo (grafite+azul), corrigindo mojibake/hardcodes.

### Ficheiro
- pp/src/app/settings/page.tsx

### Mudanças
- Mojibake corrigido; --sb-gold* → --sb-accent*; card surface="secondary".

### Validação
- 
pm run type-check PASS
- 
pm run lint PASS
- 
pm run build PASS
- QA visual (Playwright, 3001): data-module="settings", --sb-accent=215 16% 62% (grafite+azul), 1 secondary surface, sem overflow, sem mojibake. Captura: 64/settings-desktop.png.

### Nota
- Conclui a sequência F6.4 dos módulos listados (Artist DNA, Conteúdos, Leads, Bookings, EPK, Analytics, Configurações). Pendentes: /p/[uuid], QA com dados reais populados.

---

## 2026-12-14 - F6.5 Dashboard no novo visual global
### Objectivo
Remover preservação legada do Dashboard e assumir o sistema Liquid Glass global, mantendo layout/métricas/dados/hooks/queries intactos.

### Ficheiro
- pp/src/app/dashboard/page.tsx

### Mudanças
- sb-dash-* (card/panel/hover/tile/glow/inner) substituídos por sb-surface--secondary/interactive e tokens inner/accent.
- Cores hardcoded → tokens (	ext-foreground, 	ext-muted-foreground, --sb-accent*).
- Mojibake corrigido.
- Tiles KPI unificados no acento do módulo.

### Não alterado
- Layout/estrutura, métricas, cálculos, hooks (useDashboard, useBookingInsights, useAuth), queries, Auth/RLS/rotas. RevenueChart intacto.

### Validação
- 
pm run type-check PASS
- 
pm run lint PASS
- 
pm run build PASS
- QA visual (Playwright, 3001): data-module="dashboard", accent esmeralda 158 64% 52%, 9 surfaces secondary, 0 classes sb-dash-* no markup, sem overflow, sem mojibake. Capturas: 64/dashboard-new-desktop.png, 64/dashboard-new-mobile.png.

---

## 2026-12-14 - F6.4 Perfil público /p/[uuid] (migração Liquid Glass)
### Objectivo
Alinhar perfil público ao sistema Liquid Glass global e corrigir mojibake/hardcodes, sem alterar lógica/queries/Auth/RLS/rotas.

### Ficheiros
- pp/src/app/p/[uuid]/page.tsx
- pp/src/components/public/booking-form.tsx

### Mudanças
- Mojibake corrigido.
- Superfícies manuais → sb-surface--primary/secondary + tokens inner/accent; --sb-gold* → --sb-accent*.
- BookingForm tokenizado (estado enviado/form).

### Não alterado
- Query pública (rtist_dna por uuid + is_public=true), 
otFound(), RPC create_public_booking, payload/rotas/Auth/RLS.

### Validação
- 
pm run type-check PASS
- 
pm run lint PASS
- 
pm run build PASS
- QA visual (Playwright, 3001): /p/4ac9091f-45d2-4ff1-9cce-b3066fbc0e04 (conta teste), 1 primary + 4 secondary surfaces, sem overflow, sem mojibake. Capturas: 64/public-profile-desktop.png, 64/public-profile-mobile.png.
- Nota: perfil da conta teste tornado público via UI para QA (efeito limitado a essa conta).

---

## 2026-12-14 - F9 Bookings/Pagamentos (polimento funcional/UX)
### Objectivo
Melhorar legibilidade e utilidade do módulo Bookings sem alterar regras de pagamento, schema, RLS ou lógica de dados.

### Ficheiros
- pp/src/app/bookings/page.tsx
- pp/src/components/shared/status-badge.tsx (mojibake)

### Mudanças
- Resumo local (total, confirmados/concluídos, recebido, por receber).
- StatusBadge visual para estado/pagamento nos cards (selects de edição mantidos).
- Copiar referência (clipboard + toast).
- Hierarquia do card melhorada (meta/acções).

### Não alterado
- create/patch/generateReference/markPaid/ensurePaymentRecord, payloads Supabase, tenant/artist gating, Auth/RLS/rotas.

### Validação
- 
pm run type-check PASS
- 
pm run lint PASS
- 
pm run build PASS
- QA visual (Playwright, 3001, conta teste populada): 6 surfaces secondary, badges + copiar referência presentes, sem overflow, sem mojibake. Capturas: 64/bookings-f9-desktop.png, 64/bookings-f9-mobile.png.

---

## 2026-12-14 - F8 Leads/Oportunidades (polimento funcional/UX)
### Objectivo
Melhorar leitura e gestão de leads sem alterar schema/RLS/lógica de dados.

### Ficheiro
- pp/src/app/leads/page.tsx

### Mudanças
- Resumo local (Total, Novos, Contactados, Fechados).
- StatusBadge visual; filtro por estado (client-side).
- Hierarquia de card melhorada; empty state para filtro vazio.

### Não alterado
- create/update status/convert to booking, queries/payloads Supabase, tenant/artist gating, Auth/RLS/rotas.

### Validação
- 
pm run type-check PASS
- 
pm run lint PASS
- 
pm run build PASS
- QA visual (Playwright, 3001): filtro presente, 6 secondary surfaces, sem overflow, sem mojibake. Capturas: 64/leads-f8-desktop.png, 64/leads-f8-mobile.png.

---

## 2026-12-14 - F7 Conteúdos/Media Manager (polimento funcional/UX)
### Objectivo
Melhorar gestão de media com feedback/contagens/estados mais claros, sem alterar storage/schema/RLS/lógica.

### Ficheiro
- pp/src/app/content/page.tsx

### Mudanças
- Resumo local (Imagens/Áudios/Vídeos).
- Empty states inline por secção; previews/acções existentes mantidos.

### Não alterado
- Uploads (buckets/paths/validações), insert media_uploads, patch rtist_dna, tenant/artist gating, Auth/RLS/rotas.

### Validação
- 
pm run type-check PASS
- 
pm run lint PASS
- 
pm run build PASS
- QA visual (Playwright, 3001): 6 secondary surfaces, sem overflow, sem mojibake. Capturas: 64/content-f7-desktop.png, 64/content-f7-mobile.png.

---

## 2026-12-14 - F10 Placeholders estratégicos (EPK/Analytics/Settings)
### Objectivo
Tornar placeholders honestos e úteis, com links reais e sem dados fictícios.

### Ficheiros
- pp/src/app/epk/page.tsx
- pp/src/app/analytics/page.tsx
- pp/src/app/settings/page.tsx

### Validação
- 
pm run type-check PASS
- 
pm run lint PASS
- 
pm run build PASS
- QA visual (Playwright, 3001): módulos correctos, links reais, sem overflow, sem mojibake. Capturas: 64/epk-f10-desktop.png, 64/analytics-f10-desktop.png, 64/settings-f10-desktop.png.
