# VISUAL AUDIT — ShowBiz (Hybrid Premium Glass)

**Data:** 2026-12-13  
**Fase:** Auditoria visual e planeamento (SEM alterações de UI/CSS/código de produto)  
**Base técnica validada:** `type-check` PASSOU, `lint` PASSOU, `build` PASSOU

## 1. Escopo e método
- Inspeção de rotas (`app/src/app`), layout partilhado, componentes (`layout`, `auth`, `artist-dna`, `public`, `ui`), hooks e tokens (`globals.css`, `tailwind.config.ts`, `components.json`).
- Avaliação por módulo pedido no brief, com estado real do código (não assumido por nome).
- Nenhuma biblioteca instalada; nenhuma página/componente/CSS alterado nesta fase.

## 2. Inventário de rotas e superfícies

### Rotas reais (App Router)
| Rota | Tipo | Estado real | Nota |
|---|---|---|---|
| `/` | Pública | Implementada (landing premium inicial) | Já alinhada ao dark glass; falta polimento/hero motion |
| `/login` | Pública/auth | Implementada | Layout premium funcional |
| `/registo` | Pública/auth | Implementada | Layout premium funcional |
| `/onboarding` | App | Implementada (wrapper) | Usa wizard grande |
| `/dashboard` | App | Implementada (MVP) | Melhor módulo visual atual |
| `/artist-dna` | App | Implementada (MVP) | Funcional; layout básico |
| `/content` | App | Implementada (MVP) | CRUD de media funcional |
| `/leads` | App | Implementada (MVP) | Lista + form + conversão booking |
| `/bookings` | App | Implementada (MVP) | Agenda + pagamentos manuais |
| `/p/[uuid]` | Pública | Implementada (EPK/perfil público) | Premium inicial; precisa consistência |
| `/epk` | App | Placeholder honesto | "Em desenvolvimento" |
| `/analytics` | App | Placeholder honesto | "Em desenvolvimento" |
| `/settings` | App | Placeholder honesto | "Em desenvolvimento" |
| `/api/payments/intent` | API | Estrutura gateway-ready | Sem UI |
| `/api/payments/webhook/[provider]` | API | Estrutura webhook | Sem UI |

### Módulos pedidos no brief sem rota/módulo implementado
- **Publicações e redes sociais**: não existe módulo dedicado (há `/content` para media/EPK, não gestão social).
- **Calendário editorial**: não existe (há `/bookings` agenda de eventos, conceito diferente).
- **Propostas comerciais**: não existe.
- **Press Kit completo (EPK Studio)**: apenas placeholder `/epk`; perfil público `/p/[uuid]` cobre parte.
- **Finanças**: não existe módulo dedicado (há estado de pagamento em bookings).
- **Assistente IA**: não existe.
- **Notificações**: não existe.
- **Perfil e configurações (completo)**: apenas placeholder `/settings`.

## 3. Layouts, navegação e componentes partilhados

### Partilhados
- `src/app/layout.tsx`: root layout com Geist, `Providers` (ThemeProvider dark default), `SidebarWrapper`, `Toaster`.
- `src/components/layout/sidebar-wrapper.tsx`: shell responsivo; desktop sidebar fixa + mobile header/drawer (`Sheet`); oculta shell em `/login`, `/registo`, `/p/*`. Usa `usePathname()` isolado em `Suspense` (compatível com Next 16/prerender).
- `src/components/layout/sidebar.tsx`: nav principal, branding, logout, estados ativos.
- `src/proxy.ts` + `src/lib/supabase/middleware.ts`: proteção de sessão/rotas (convenção Next 16 proxy).

### Pontos fortes
- Shell único para app autenticada (bom ponto de aplicação do design system).
- Sidebar já com active state, ícones, área de conta/logout.
- Responsividade base criada (drawer mobile).

### Problemas/inconsistências
- Header desktop ausente (só mobile); páginas repetem headers manualmente.
- Sem breadcrumbs / contexto de página / ações globais padronizadas.
- Sidebar inclui módulos "Em desenvolvimento" sem distinção visual (badge/estado).
- Nav não tem agrupamento por domínio (Carreira / Negócio / Sistema).
- Acento ativo usa dourado + branco translúcido; pode ganhar mais consistência "Liquid Glass".

## 4. Avaliação por módulo (estado visual)

| Módulo | Estado funcional | Estado visual | Prioridade redesign | Observações |
|---|---|---:|---:|---|
| Autenticação (login/registo) | Funcional MVP | Bom (base premium) | Média | Bom ponto de partida; falta microinteração/refino de estados e acessibilidade |
| Dashboard | Funcional MVP | Bom | Alta (referência) | Melhor referência interna; faltam gráficos/recharts e blocos de ação/insight |
| Conteúdos | Funcional MVP | Médio | Alta | Estrutura em cards ok; UX de upload/listas/empty states precisa de polimento |
| Publicações/redes sociais | Não implementado | N/A | Baixa (futuro) | Requer definição de produto; não simular |
| Calendário editorial | Não implementado | N/A | Baixa (futuro) | Não confundir com bookings |
| Eventos e oportunidades | Parcial (leads/bookings) | Médio | Alta | "Oportunidades" existe como leads; eventos comerciais sem módulo próprio |
| Leads/contactos | Funcional MVP | Médio | Alta | Funcional mas denso; selects nativos e listas sem padrão de status visual |
| Bookings | Funcional MVP | Médio | Alta | Bom fluxo; precisa calendário/agenda visual e melhor hierarquia de pagamento |
| Propostas comerciais | Não implementado | N/A | Baixa (futuro) | Sem rota/dados |
| Press Kit / EPK Studio | Parcial | Médio/Baixo | Média | `/epk` placeholder; `/p/[uuid]` já útil e deve virar base do Press Kit |
| Artist DNA | Funcional MVP | Médio | Alta | Página de perfil com blocos bons; falta refinamento de cards/edição |
| Finanças | Não implementado (parcial em bookings) | N/A | Média (futuro) | Recharts e cards financeiros quando houver modelo dedicado |
| Assistente IA | Não implementado | N/A | Baixa (futuro) | Exige desenho de UX/segurança |
| Notificações | Não implementado | N/A | Baixa (futuro) | Sem backend/UI |
| Perfil e configurações | Placeholder | Baixo | Média | Apenas página "Em desenvolvimento" |

## 5. Tokens e base visual existente (`globals.css` / tailwind)

### Já existe (bom)
- Tokens shadcn HSL (`background/foreground/card/primary/muted/border/ring` etc.).
- Tokens marca/glass (`--sb-gold*`, `--sb-blue`, `--glass-*`, sombras, blur).
- Dark mode por classe (`.dark`) com default dark.
- Utilitários: `.sb-glass`, `.sb-glass-strong`, `.sb-glass-hover`, `.sb-surface`, `.sb-gold-text`.
- Fallback de acessibilidade para `prefers-reduced-motion` / `prefers-contrast`.
- Tailwind v4 + `tailwind.config.ts` mapeando cores semânticas.

### Lacunas para Hybrid Premium Glass completo
- Falta escala formal de tokens de spacing/radius/elevation/z-index/motion (há valores ad-hoc em classes).
- Falta tokenização para estados semânticos (success/warning/info) em componentes (`Badge`, alerts, status pills).
- Falta padrão para "page header", "section header", "empty state", "loading skeleton", "stat card".
- Algumas cores hardcoded em classes (`rgba(...)`, `text-red-200`, `amber-*`) — aceitável no MVP, mas deve convergir para tokens.
- `components.json` já com `tailwind.config: ""` (ok Tailwind 4/shadcn) e registry Aceternity preparado.

## 6. Componentes reutilizáveis vs lacunas

### Reutilizar (base)
- shadcn/ui: `button`, `card`, `input`, `textarea`, `label`, `badge`, `progress`, `tabs`, `dialog/sheet`, `dropdown-menu`, `table`, `skeleton`, `sonner`, `avatar`, `separator`, `scroll-area`.
- Padrões existentes: `useAuth`, `useDashboard`, `cn`, Supabase clients.

### Adaptar/refinar
- `Card`: já com glass base; criar variantes (default/interactive/stat/outline).
- `Button`: já premium; adicionar variante "glass/secondary subtle" consistente para ações de tabela.
- `Badge`: mapear estados de negócio (novo/contactado/pago/pendente/verificado).
- `Input/Textarea/Select`: unificar estilo (selects nativos ainda destoam).
- `Sidebar/Wrapper`: adicionar header contextual desktop + badges "Em breve".

### Criar (mínimo necessário)
- `PageHeader` (título, subtítulo, eyebrow, ações, breadcrumbs opcionais).
- `EmptyState` / `LoadingState` / `ErrorState` (consistentes).
- `StatCard` (ícone, label, valor, hint, trend opcional).
- `StatusPill`/mapeamento de status (leads/bookings/pagamentos).
- `AppShellHeader` (desktop/mobile contexto).
- `GlassSelect` (wrapper visual para select nativo ou Radix Select).

## 7. Acessibilidade, contraste e estados

### Positivos
- `lang="pt-AO"` no root.
- Focus visível já presente em inputs/buttons base.
- `prefers-reduced-motion/contrast` contemplado para utilitários glass.
- Mensagens de erro/feedback via toast e textos inline.

### Riscos/pontos a corrigir na implementação
- Contraste de textos secundários (`text-muted-foreground`) sobre glass em dark precisa validação visual.
- Selects nativos (`<select>`) em Leads/Bookings podem ter aparência inconsistente por OS/tema.
- Estados de loading são heterogéneos (texto simples, skeleton parcial).
- Empty states existem mas sem padrão visual único.
- Ícones/ações em listas densas precisam alvo táctil e labels consistentes.
- Verificar navegação por teclado no drawer mobile e em botões de ícone.
- Há mojibake residual em alguns textos/fallbacks (ex.: "�udio", "V�deo", strings antigas em partes não revistas) — corrigir com cuidado.

## 8. Onde Motion agrega valor (pontual)
- Entrada de página (fade/slide suave em header + cards).
- Stagger leve em grids de stats/cards.
- Transição de tabs/sections e drawers/sheets.
- Feedback de estado (sucesso/guardar/carregar) micro.
- Hover/press em cards interativos (com reduced-motion fallback).

**Não usar** em tabelas densas, listas longas ou fluxos críticos de formulário.

## 9. Onde Recharts agrega valor (quando houver dados)
- Dashboard: receita/pagamentos ao longo do tempo, bookings por estado.
- Analytics (futuro): evolução de leads, conversão booking, conteúdo.
- Finanças (futuro): receitas/despesas/saldo.
- Sempre com dados reais do Supabase; sem dados fictícios.

## 10. Oportunidades pontuais para Aceternity UI (futuro, seletivo)
- Home/Login hero: 1 efeito de fundo (`background-beams`/`spotlight`/`aurora`) de baixa intensidade.
- CTA principal: `moving-border` pontual.
- Cards destaque: `glowing-effect`/`card-hover-effect` apenas em blocos selecionados.
- Nunca competir com shadcn; adaptar às cores/tokens ShowBiz.

## 11. Responsividade (avaliação)
- **Bom:** shell mobile com drawer; grids usam breakpoints.
- **A melhorar:** tabelas/listas em bookings/leads/content em ecrãs pequenos (ações inline/ selects podem apertar).
- **A melhorar:** onboarding wizard (muitos campos/steps) precisa revisão mobile por secção.
- **A melhorar:** header de página com ações (botões à direita) precisa stack vertical consistente em mobile.

## 12. Diagnóstico geral
A base já tem o início certo: tokens dark/glass, shadcn, shell responsivo e páginas MVP funcionais. O principal gap não é "falta de glass", é **consistência de sistema** (headers, estados, selects/status, densidade, acessibilidade e polimento por módulo). O redesign deve evoluir por componentes partilhados + páginas MVP reais, sem tocar módulos futuros inexistentes além de placeholders honestos.
