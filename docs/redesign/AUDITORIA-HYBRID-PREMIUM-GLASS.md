# Auditoria Técnica — ShowBiz Hybrid Premium Glass (Fase 1)

**Data:** 2026-12-13  
**Escopo:** auditoria read-only (sem redesign implementado)  
**Workspace:** `E:\projecto\showbiz` (git repo, branch atual com alterações locais não commitadas)

## Resumo executivo
- O ShowBiz **não é um projeto vazio**: existe uma base Next.js + Supabase funcional para MVP (Auth, bootstrap de tenant, Artist DNA, onboarding, conteúdo/média, leads, agenda/bookings, perfil público/EPK simples, pagamentos manuais com estrutura gateway-ready).
- O redesign pedido é **viável como modernização visual incremental**, desde que preserve a camada de dados Supabase e os fluxos existentes.
- Existem riscos/pendências reais a resolver antes da implementação visual: **rotas de navegação inexistentes** (`/epk`, `/analytics`, `/settings`), **home (`/`) ainda é template padrão Next.js**, **ausência de `middleware.ts` na raiz do app** (há helper em `src/lib/supabase/middleware.ts` mas não está ligado por convenção), e **inconsistência de encoding/mojibake** visível em alguns textos.
- Stack atual já tem base útil para o design system: **Tailwind CSS v4 + tokens CSS HSL + shadcn/ui (style new-york) + Radix + lucide + next-themes + Geist + sonner**. Não há biblioteca de animação (Motion/Framer) instalada.

## A. Estrutura

### Diretórios principais
- `app/` — aplicação Next.js (App Router) principal.
- `app/src/app/` — rotas/páginas (App Router).
- `app/src/components/` — componentes (`ui/`, `layout/`, `auth/`, `artist-dna/`, `public/`).
- `app/src/hooks/` — hooks (`use-auth`, `use-dashboard`, `use-toast`).
- `app/src/lib/` — utilitários e clientes Supabase (`supabase/client|server|middleware`, `utils`).
- `app/src/types/` — tipos DB (`database.ts`).
- `app/e2e/` — testes Playwright (`smoke.spec.ts`, `auth.spec.ts`).
- `supabase/` — SQL/migrations/scripts (`SETUP_FROM_SCRATCH_*.sql`, migrations, patches).
- `docs/` — documentação de arquitetura/decisões/estado/progresso/PRDs.

### Rotas existentes (App Router)
- Públicas/auth: `/` (home), `/login`, `/registo`, `/p/[uuid]` (perfil público).
- App autenticada (MVP): `/dashboard`, `/onboarding`, `/artist-dna`, `/content`, `/leads`, `/bookings`.
- API: `/api/payments/intent` (POST), `/api/payments/webhook/[provider]` (POST).
- **Links na sidebar sem rota correspondente:** `/epk`, `/analytics`, `/settings` (não existem em `app/src/app`).

### Layouts
- `app/src/app/layout.tsx` — layout raiz global: fontes Geist/Geist Mono, `Providers` (ThemeProvider), `SidebarWrapper`, `Toaster` (sonner), `lang="pt-AO"`, metadata ShowBiz.
- `app/src/components/layout/sidebar-wrapper.tsx` — oculta sidebar em `/login` e `/registo`; layout com `Sidebar` + `main` scrollável.
- `app/src/components/layout/sidebar.tsx` — navegação lateral client-side.

### Componentes reutilizáveis
- UI (shadcn/Radix): `avatar`, `badge`, `button`, `card`, `dialog`, `dropdown-menu`, `input`, `label`, `progress`, `scroll-area`, `separator`, `sheet`, `skeleton`, `sonner`, `table`, `tabs`, `textarea`, `tooltip`.
- Layout: `sidebar`, `sidebar-wrapper`.
- Auth: `login-form`.
- Domínio: `artist-dna/onboarding-wizard`, `public/booking-form`.
- Utilitário: `lib/utils.ts` (`cn`).

### Organização dos módulos
- Padrão simples por rota em `app/src/app/<modulo>/page.tsx` (maioria client components).
- Estado/dados via hooks + Supabase browser client direto nas páginas (sem camada de serviços centralizada).
- Tipagem DB manual em `src/types/database.ts`.

## B. Tecnologias

### Core
- Next.js: `16.5.1` (`app/package.json`), App Router, `next.config.ts` com `cacheComponents: true`.
- React / React DOM: `19.3.1`.
- TypeScript: `^5` (`strict: true`).
- Tailwind CSS: `4.3.3` + `@tailwindcss/turbopack@4.3.3` (config em `tailwind.config.ts` + tokens em `globals.css`).

### UI / styling / utilitários
- shadcn/ui config: `components.json` (`style: new-york`, `rsc: true`, `tsx: true`, aliases `@/components`, `@/lib/utils`).
- Radix UI: avatar/dialog/dropdown/label/progress/scroll-area/separator/slot/tabs/tooltip.
- Ícones: `lucide-react`.
- Utilitários: `class-variance-authority`, `clsx`, `tailwind-merge`.
- Toasts: `sonner`.
- Tema: `next-themes` (default light, system enabled, class attribute).

### Forms / validação
- `react-hook-form` + `@hookform/resolvers` + `zod`.

### Dados / backend
- Supabase: `@supabase/supabase-js`, `@supabase/ssr`.
- Clientes: browser (`client.ts`), server (`server.ts`), middleware helper (`middleware.ts`).
- Tabelas/tipos presentes: `profiles`, `tenants`, `tenant_members`, `subscriptions`, `artist_dna`, `artist_content`, `media_uploads`, `agent_runs`, `activity_log`, `leads`, `bookings`, `payments`.

### Qualidade / testes
- ESLint: `^10` + `eslint-config-next@16.5.1`.
- Playwright: `@playwright/test@^1.58.2` (config `playwright.config.ts`, webServer `npm run dev` em `:3000`).
- Scripts: `dev`, `build`, `start`, `lint`, `type-check`, `test:e2e`, `test:e2e:ui`.

### Animação / gráficos
- **Sem Framer Motion / Motion** instalado.
- **Sem biblioteca de gráficos** (recharts/chart.js/etc.) instalada.

## C. Estado funcional (classificação)

| Módulo / área | Classificação | Evidência / notas |
|---|---|---|
| Auth (login/registo/logout) | Funcional (MVP) | `login`, `registo`, `use-auth`, Supabase auth; E2E auth passa. |
| Bootstrap tenant/profile (trigger SQL) | Funcional (local/migration) | migrations/SQL setup; fluxo onboarding/dashboard depende disto. |
| Onboarding / Artist DNA (criar/editar) | Funcional (MVP) | `onboarding-wizard`, `/onboarding`, `/artist-dna`; autosave local, upload avatar, validações. |
| Dashboard (indicadores básicos) | Funcional (MVP) | `use-dashboard` agrega artistas/conteúdos/leads/receita; actividade recente. |
| Conteúdos/média | Funcional (MVP) | `/content` gere galeria/áudio/vídeos (storage + `media_uploads`/`artist_dna`). |
| Oportunidades/Leads | Funcional (MVP) | `/leads` CRUD-lite + estado; cria booking a partir de lead. |
| Agenda/Bookings + pagamento manual | Funcional (MVP) | `/bookings` com estados, referência manual, marcação de pago; tabela `payments`. |
| Perfil público / EPK simples | Funcional (MVP básico) | `/p/[uuid]` read-only + booking form público (RPC). |
| API pagamentos (intent/webhook) | Parcialmente funcional / preparado | estrutura existe; providers reais retornam `501 not_configured`; webhook requer segredos/service role. |
| Middleware de proteção de rotas | Parcialmente funcional / risco de wiring | existe `src/lib/supabase/middleware.ts` mas **não existe** `app/src/middleware.ts`/`middleware.ts` a chamá-lo. |
| Home `/` | Apenas visual / placeholder | ainda é template padrão Next.js ("To get started..."). |
| EPK Studio `/epk` | Não implementado (link morto) | item na sidebar, sem rota. |
| Analytics `/analytics` | Não implementado (link morto) | item na sidebar, sem rota. |
| Configurações `/settings` | Não implementado (link morto) | item na sidebar, sem rota. |
| Notificações / financeiro dedicado / IA / calendário editorial / redes sociais | Não implementado (fora do MVP atual) | previstos no produto/prompt, sem rotas/módulos no app atual. |

## D. Estado visual

### Inconsistências / problemas identificados
- **Identidade visual inconsistente com o produto:** home `/` é template Next.js padrão; app interno usa estilo shadcn básico claro.
- **Tema claro/escuro inconsistente:** tokens dark existem em `globals.css`, mas várias superfícies usam `bg-white/bg-muted` fixo (`login`, `registo`, `onboarding`, `artist-dna`) e não respeitam totalmente o tema.
- **Sidebar sem responsividade mobile:** `SidebarWrapper` usa `flex h-screen` fixo com sidebar `w-64` sempre visível; sem colapso/drawer para mobile/tablet.
- **Navegação com links mortos:** sidebar expõe `EPK Studio`, `Analytics`, `Configurações` sem páginas.
- **Hierarquia visual básica:** dashboard/páginas são funcionais mas "admin padrão" (cards/tabelas/listas simples, pouca profundidade/branding).
- **Sistema visual parcialmente definido mas pouco aplicado:** existem tokens `--tahoe-*` e classes `.tahoe-glass/.tahoe-surface` no CSS, mas uso real é mínimo (sidebar usa `tahoe-surface`).
- **Duplicação de padrões:** vários `createBrowserClient(...)` repetidos em páginas/componentes/hooks; formulários com padrões ligeiramente diferentes.
- **Encoding/mojibake visível em strings:** caracteres como `Gest�o`, `Conte�dos`, `Configura��es` aparecem nos ficheiros lidos (risco de encoding inconsistente/UI textual).
- **Acessibilidade/UX a reforçar no redesign:** foco/estados existem via shadcn base, mas falta estrutura premium (header contextual, breadcrumbs, empty/loading states consistentes, navegação mobile, skip/landmarks mais claros).

## E. Plano de implementação (proposto para Fase 2+)

### Arquivos-base a alterar (núcleo visual)
- `app/src/app/globals.css` — design tokens Hybrid Premium Glass (cores, superfícies, blur, sombras, motion, estados), compatíveis com tokens shadcn existentes.
- `app/tailwind.config.ts` — mapear tokens/utilitários necessários (sem quebrar o existente).
- `app/src/app/layout.tsx` — metadata/idioma/estrutura base; manter fontes/providers.
- `app/src/components/layout/sidebar-wrapper.tsx` — shell responsivo (desktop/tablet/mobile).
- `app/src/components/layout/sidebar.tsx` — navegação premium, estados ativos, branding, logout.
- `app/src/components/ui/*` (incremental) — adaptar primitives shadcn ao novo sistema (card/button/input/badge/table/sheet/dialog/skeleton/etc.).

### Páginas a redesenhar (ordem recomendada)
1. Shell global + navegação (impacto transversal).
2. Auth (`/login`, `/registo`) + `/onboarding`.
3. `/dashboard`.
4. `/artist-dna` e `/content`.
5. `/leads` e `/bookings`.
6. `/p/[uuid]` (perfil público) alinhado à marca.
7. Home `/` (decidir: landing real ou redirect para login/dashboard; não inventar produto).
8. Rotas prometidas na nav (`/epk`, `/analytics`, `/settings`) — **apenas** se for para criar estados "Em desenvolvimento" honestos/seguros, sem dados fictícios nem quebrar nav; ideal validar com autorização.

### Componentes a reutilizar
- Primitives shadcn existentes (base sólida): `button`, `card`, `input`, `label`, `textarea`, `badge`, `table`, `dialog`, `sheet`, `tabs`, `progress`, `skeleton`, `sonner`, `dropdown-menu`.
- Padrões existentes: `useAuth`, `useDashboard`, `cn`, Supabase clients/server/middleware helper.

### Componentes a criar/adaptar (sem duplicar shadcn)
- `AppShell`/`PageHeader` (contexto/título/ações/breadcrumb).
- `GlassSurface`/variantes de card/panel (pode ser extensão de `Card`/classes utilitárias, não fork desnecessário).
- `StatCard`, `EmptyState`, `LoadingState`, `SectionHeader`.
- `MobileNav` (Sheet) para sidebar.
- Adaptadores visuais de `Button/Input/Badge/Table` via variants/classes/tokens.

### Dependências
- **Não instalar por agora.** Base atual cobre o essencial.
- Só considerar Motion/Framer Motion se animações não ficarem boas com CSS (e após confirmação); verificar primeiro `prefers-reduced-motion` com CSS.
- Só considerar charts quando existir módulo Analytics real.

### Riscos técnicos
- **Regressão funcional** ao mexer em layouts/client components (auth redirects, hooks, Supabase browser calls).
- **Middleware não ligado**: risco de proteção de rotas inconsistente; mexer aqui afeta acesso (validar cuidadosamente).
- **Links mortos na sidebar** geram percepção de produto quebrado.
- **Encoding/mojibake** pode degradar textos PT-AO; corrigir com cuidado para não alterar significado.
- **Tailwind v4 + config híbrida**: evitar mudanças que conflitem com setup atual (`@import "tailwindcss"` + `tailwind.config.ts`).
- **Next 16 / React 19**: evitar padrões incompatíveis; manter componentes client/server boundaries.
- **Dados reais/Supabase**: não substituir por mocks; preservar RLS, envs, queries.
- **Alterações visuais em páginas com lógica densa** (`onboarding-wizard`, `bookings`, `content`) podem introduzir bugs; refatorar UI por camadas.

### Ordem recomendada de implementação (segura)
1. Auditoria (esta) + plano aprovado.
2. Tokens/tema/fundo (globals + tailwind mapping) sem tocar lógica.
3. Shell responsivo (sidebar/header/mobile) preservando rotas/links.
4. Primitives shadcn (Card/Button/Input/Badge/Table/Skeleton) com variantes compatíveis.
5. Auth/onboarding (alto impacto visual, baixo risco de dados).
6. Dashboard.
7. Módulos CRUD (artist-dna/content/leads/bookings) um a um, com smoke/E2E a cada etapa.
8. Perfil público `/p/[uuid]`.
9. Home e tratamento de rotas ausentes.
10. QA final (type-check, lint, build, Playwright, responsividade).

## Validação observada nesta auditoria
- Leitura de código/configuração/rotas concluída.
- Não foram executadas alterações de redesign.
- Testes não reexecutados nesta fase de auditoria (último estado conhecido na conversa: Playwright 9 passed após slices MVP; validar novamente antes/depois da implementação visual).

## Bloqueios / pontos para autorização
1. Confirmar tratamento das rotas inexistentes na sidebar (`/epk`, `/analytics`, `/settings`): ocultar temporariamente, criar placeholder "Em desenvolvimento", ou implementar página mínima.
2. Confirmar destino da home `/` (landing, redirect autenticado, ou página institucional).
3. Confirmar se podemos corrigir o wiring do middleware (`middleware.ts` raiz) durante o redesign (impacta auth/segurança, mas é fora do escopo puramente visual).
4. Confirmar prioridade mobile (gestores usam mais desktop, mas prompt exige responsividade total).

---
**Estado da Fase 1:** concluída (auditoria + plano).  
**Próxima ação recomendada:** aguardar autorização para iniciar Fase 2 (tokens + shell) sem quebrar fluxos Supabase.

## F. Stack visual obrigatória (estado real)

| Tecnologia | Estado | Evidência | Ação recomendada |
|---|---|---|---|
| shadcn/ui | **Instalada / ativa (base)** | components.json (new-york), primitives Radix em src/components/ui/*, uso em páginas | Reutilizar como base estrutural; adaptar via tokens/variants |
| Motion | **Não instalada / não configurada** | sem motion/ramer-motion no package.json | Instalar apenas quando for implementar animações (Fase 6), com prefers-reduced-motion |
| Aceternity UI | **Não instalada / não integrada** | sem pacote/dependência; componentes não copiados | Usar seletivamente (copiar/adaptar componentes necessários) após base shadcn+tokens; não adicionar como lib concorrente |
| Recharts | **Não instalada / não configurada** | sem echarts no package.json; não há gráficos | Instalar quando módulo Analytics/Financeiro tiver dados reais para visualizar |

**Regra aplicada:** nenhuma destas tecnologias é considerada ativa só por estar mencionada; estado acima reflete o projeto real.
