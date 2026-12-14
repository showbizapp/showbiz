# F6 — ROADMAP DE EXPANSÃO POR MÓDULO

**Data:** 2026-12-14
**Estado:** plano para aprovação — sem implementação
**Depende de:** `F6-VISUAL-SYSTEM-AUDIT.md` · `F6-GLOBAL-GLASS-ARCHITECTURE.md`

---

## 1. Matriz cromática

Legenda: **A** = acento principal · **B** = acento secundário · **Amb** = luz ambiente · **Base** = cor de fundo do shell.

| # | Módulo | Rota | A | B | Amb | Base | Estado |
|---|---|---|---|---|---|---|---|
| 1 | Dashboard | `/dashboard` | Esmeralda `158 64% 52%` | Menta `167 85% 89%` · Ciano `189 94% 53%` | Esmeralda + ciano + dourado 5% | `#04120d` | **Implementado** |
| 2 | Artist DNA | `/artist-dna`, `/onboarding` | Dourado `42 83% 56%` | Azul `212 92% 62%` | Dourado 14% + azul 16% | `#0a1018` | Implementado, linguagem antiga |
| 3 | Conteúdos | `/content` | Violeta `262 83% 66%` | Azul `212 92% 64%` | Violeta 16% + azul 12% | `#0a0d18` | Implementado, linguagem antiga |
| 4 | Oportunidades | `/leads` | Azul `212 92% 62%` | Ciano `190 90% 60%` | Azul 18% + ciano 10% | `#08111d` | Implementado, linguagem antiga |
| 5 | Agenda / Bookings | `/bookings` | Âmbar `38 92% 58%` | Esmeralda `152 60% 48%` | Âmbar 14% + esmeralda 8% | `#12100b` | Implementado, linguagem antiga |
| 6 | EPK Studio | `/epk` | Dourado `42 83% 56%` | Grafite `220 8% 62%` | Dourado 12% + grafite 10% | `#0f1115` | Placeholder |
| 7 | Analytics | `/analytics` | Azul elétrico `217 91% 60%` | Violeta `262 83% 66%` | Azul 18% + violeta 12% | `#080f1c` | Placeholder |
| 8 | Configurações | `/settings` | Grafite `215 16% 62%` | Azul `212 92% 62%` | Grafite 10% + azul 8% | `#0d1015` | Placeholder |
| — | Auth | `/login`, `/registo` | Dourado (marca) | Azul | Dourado + azul | `#0b0f18` | Fora do sistema de módulos |
| — | Perfil público | `/p/[uuid]` | Dourado (marca) | Azul | Dourado + azul | `#0b0f18` | **Não** entra na expansão |

**Regras cromáticas**
- O dourado continua a ser a assinatura da marca (logótipo, avatar, nome “ShowBiz”, KPI Receita). Nunca é o acento operacional de um módulo que não seja Artist DNA/EPK.
- Âmbar em Bookings colide semanticamente com “pendente”. Mitigação: âmbar é o **acento estrutural** (ícones, foco, seleção); estados continuam a usar `success`/`warning`/`info`/`muted` com rótulo. Nunca âmbar para “pago”.
- Cada módulo define `--sb-accent`, `--sb-accent-soft`, `--sb-accent-rgb`, 2–4 `--ambient-*`, `--surface-tint-1/2`, `--surface-border` e re-tuna `--foreground`, `--muted-foreground`, `--border`, `--ring`.

---

## 2. Mapa por módulo

### 2.1 Dashboard — esmeralda · **referência**

| Item | Detalhe |
|---|---|
| Ficheiros | `app/dashboard/page.tsx` (470), `components/dashboard/revenue-chart.tsx` (76), `hooks/use-booking-insights.tsx` |
| Reutilizável | KPIs, painel analítico, atividade, tabela/lista, Artist DNA, ações rápidas, estados |
| Lacunas | 41 hex e 19 refs esmeralda no TSX; `sb-dash-*` hardcoded; `ring-ring` morto |
| Risco | **Zero mudança visual permitida** até F6.1 estar validada |
| Ação | Migrar para tokens + `data-tone`, mantendo aliases |

### 2.2 Artist DNA — dourado + azul

| Item | Detalhe |
|---|---|
| Páginas | `/artist-dna`, `/onboarding` (+ `components/artist-dna/onboarding-wizard.tsx`, 498 linhas) |
| Reutilizável | `Card`, `EmptyState`, `LoadingState`, `StatusBadge` (estado de perfil), `PageHeader` |
| Lacunas | **Mojibake** (`NÃ£o`, `pÃºblico`, `CachÃª`, `VisÃ£o`, `â€”`); `<h1>` manual; `Card` sem níveis; `bg-primary/5` morto (cartão “perfil público”); wizard com linguagem própria e 3 refs a `--sb-gold` |
| Risco | O wizard tem 498 linhas com estados, validação e passos; qualquer alteração de classes pode afetar o fluxo. Deve ser tratado como superfície separada, com regressão funcional (criar/editar perfil) |
| Ordem | F6.4 |

### 2.3 Conteúdos — violeta + azul

| Item | Detalhe |
|---|---|
| Página | `/content` (283 linhas) |
| Reutilizável | `Card`, `EmptyState`, `LoadingState`, `ConfirmDialog`, `StatusBadge` (upload status) |
| Lacunas | Zonas de upload, grelha de imagens, listas de áudio/vídeo e formulário de link inline; previews precisam de fundo neutro (não tingido) para não falsear a cor da imagem |
| Risco | Imagens/áudio reais: o vidro por trás do preview pode alterar a perceção das obras. Regra: previews sempre sobre `--surface-neutral` (grafite), nunca sobre acento |
| Ordem | F6.5 |

### 2.4 Oportunidades / Leads — azul + ciano

| Item | Detalhe |
|---|---|
| Página | `/leads` (237 linhas) |
| Reutilizável | `Card`, `EmptyState`, `LoadingState`, `StatusBadge`, `FormField`, `PageHeader` |
| Lacunas | Linhas de lead inline; `<select className="sb-select">` nativo (dourado fixo); `STATUS_LABELS` duplicado com `StatusBadge`; datas não formatadas |
| Risco | `sb-select` é global e usado em Bookings — alterar o foco/cores afeta os dois. Fazer num passo partilhado (F6.3) |
| Ordem | F6.6 |

### 2.5 Agenda / Bookings — âmbar + esmeralda

| Item | Detalhe |
|---|---|
| Página | `/bookings` (272 linhas) |
| Reutilizável | `Card`, `EmptyState`, `LoadingState`, `StatusBadge`, `FormField`, `PageHeader` |
| Lacunas | Formulário manual (Label+Input+espaço), selects nativos, cartões de booking inline, referência de pagamento em `font-mono`, ações “Gerar referência”/“Marcar pago” sem hierarquia |
| Risco | **Semântica financeira**: âmbar/verde não podem sugerir estado. Não tocar em `patch`, `ensurePaymentRecord`, `markPaid` nem em nenhuma query |
| Ordem | F6.7 |

### 2.6 EPK Studio — dourado + grafite

| Item | Detalhe |
|---|---|
| Páginas | `/epk` (placeholder, 30 linhas) |
| Reutilizável | `Card`, `PageHeader`, `EmptyState` (estado “em desenvolvimento” como `EmptyState` informativo) |
| Lacunas | Página é um cartão “Em desenvolvimento”; falta ligação real aos dados de Artist DNA/Conteúdos |
| Risco | Se o módulo ganhar conteúdo real, precisa de nova auditoria de dados. Nesta fase é só linguagem visual do placeholder |
| Ordem | F6.8 |

### 2.7 Analytics — azul elétrico + violeta

| Item | Detalhe |
|---|---|
| Páginas | `/analytics` (placeholder, 30 linhas) |
| Reutilizável | `Card`, `PageHeader`, `EmptyState`; `RevenueChart` como base de gráficos futuros |
| Lacunas | Placeholder; futura dependência de paleta de séries Recharts |
| Risco | Paleta de gráficos precisa de tokens próprios (`--chart-1..5`) para não repetir hex no TSX. Definir já na F6.1, usar depois |
| Ordem | F6.8 |

### 2.8 Configurações — grafite + azul

| Item | Detalhe |
|---|---|
| Páginas | `/settings` (placeholder, 30 linhas) |
| Reutilizável | `Card`, `PageHeader`, `EmptyState` |
| Lacunas | Placeholder; futuro formulário de conta/segurança |
| Risco | Ao introduzir formulários, os controlos já devem estar tokenizados (F6.3) |
| Ordem | F6.8 |

---

## 3. Plano faseado

### F6.0 — Aprovação (sem código)

**Entrega:** decisões de §10 da arquitetura assinadas.
**Critério de saída:** autorização expressa para F6.1.

---

### F6.1a — Carregar o tema Tailwind *(bloqueante)* — ✅ **CONCLUÍDA 2026-12-14**

**Resultado:** `@config "../../tailwind.config.ts";` adicionado a `globals.css` (única alteração de produto). As 9 classes de tema verificadas no CSS compilado; `text-muted-foreground` passou de `rgb(241,245,249)` para `rgb(164,183,174)` no Dashboard e `rgb(165,176,192)` nos restantes módulos (contraste 9,09:1 / 8,73:1). Dashboard com 0,82 % (desktop) e 0,24 % (mobile) de píxeis alterados; módulos antigos 6,5–6,8 % (desktop) e 18,8–22,3 % (mobile) por causa das legendas. `type-check`/`lint`/`build` PASS. Relatório: `F6.1A-TAILWIND-FIX-REPORT.md`; evidências em `f61a/before/` e `f61a/after/`.
**Pendente desta fase (transitado para F6.3):** `ring-[hsl(var(--sb-gold))/0.35]` continua a gerar sintaxe inválida — foco de `Input`/`Textarea` não é desenhado.

---

**Plano original (registo histórico)**

**Objetivo:** fazer com que os utilitários de tema existam.
**Ficheiros:** `app/src/app/globals.css` (1 linha), eventualmente `tailwind.config.ts`.
**Ações:**
1. Adicionar `@config "../../tailwind.config.ts";` após `@import "tailwindcss";`.
2. Confirmar no CSS compilado a presença de `.text-foreground`, `.text-muted-foreground`, `.bg-background`, `.ring-ring`.
3. Capturas antes/depois de todas as rotas (a mudança é visível fora do Dashboard).

**Critérios de aceitação**
- `text-muted-foreground` deixa de ser igual a `body` (verificação por computed style).
- Dashboard mantém-se visualmente igual (usa hex; não deve mudar).
- `type-check`/`lint`/`build` PASS.

**Risco:** alto impacto visual em 6 módulos; requer aprovação explícita porque “melhora” texto secundário de branco para cinza.

---

### F6.1b — Tokens, superfícies e tons

**Objetivo:** introduzir camadas 0–3 sem mudar nenhuma página.
**Ficheiros:** `globals.css`, `components/ui/surface.tsx` (novo), `components/ui/card.tsx`.
**Ações:**
- Invariantes + `[data-module="dashboard"]` + `.sb-surface--*` + `[data-tone]`.
- Aliases `.sb-dash-*` → novas classes.
- `Card` passa a `Surface` com fallback para o aspeto atual.

**Critérios**
- Computed styles do Dashboard iguais aos de hoje (blur 26px, saturate 145%, `rgb(4,18,13)`, cartões 20px).
- `/artist-dna`, `/content`, `/leads`, `/bookings` sem alteração visível (ainda sem tema).
- Nenhuma página editada.

---

### F6.2 — Shell e navegação por `data-module` — ✅ CONCLUÍDA 2026-12-14

**Resultado:** `lib/module-theme.ts` criado (resolução robusta por prefixo exato/prefixo+`/`; fallback `null`). `SidebarWrapper` aplica `data-module` e tokens de chrome; `Sidebar` usa classes token-driven para hover/ativo/ícone/indicador/cartão. 12 condicionais `isDashboard` + 2 definições removidas (0 refs em `src/`). Drawer mobile usa tokens do módulo com blur. Dashboard preservado (`sb-dash-shell` apenas em `dashboard`; valores de chrome iguais aos F5.1-E). Rotas auth/público/visual-lab fora do shell modular.

**Notas:**
- Indicador ativo/ponto "Ambiente activo" passou a usar acento do módulo (consistente com a regra de não usar dourado como cor global de navegação). No Dashboard o acento é esmeralda.
- Onboarding ficou sem `data-module` (fallback neutro seguro). `sb-surface--floating` não foi aplicado ao drawer (Sheet mantém sua composição; tokens aplicados via bg/border/blur) — migração de Sheet fica para F6.3.
- Relatório: `F6.2-SHELL-MODULE-MIGRATION-REPORT.md`; capturas: `f62/`.

---

### F6.3 — Estados partilhados e controlos

**Objetivo:** preparar os componentes que todos os módulos usam.
**Ficheiros:** `empty-state.tsx`, `error-state.tsx`, `loading-state.tsx`, `page-header.tsx`, `section-header.tsx`, `form-field.tsx`, `ui/{button,input,textarea,progress,tabs,dialog,sheet,badge}.tsx`, `sb-select` em CSS.

**Critérios**
- `EmptyState variant="inline"` substitui o bloco manual do Dashboard sem alterar o aspeto.
- Foco visível e na cor do módulo em todos os controlos.
- `LoadingState` com presets e sem `Card` navy.
- `type-check`/`lint`/`build` + regressão das 5 rotas com dados.

---

### F6.4 — Artist DNA (dourado + azul)

**Ações:** `PageHeader`/`SectionHeader`, `Card` com níveis, `Surface` na sidebar de perfil, corrigir mojibake, `StatusBadge` para verificação, wizard com tokens (só classes, sem tocar em lógica).
**Critérios:** criar/editar perfil funciona; link público continua a abrir; perfil público inalterado; sem scroll horizontal.
**Risco:** alto (wizard).

---

### F6.5 — Conteúdos (violeta + azul)

**Ações:** superfícies de upload, grelha de imagens, listas de áudio/vídeo, confirmação de eliminação; previews sobre superfície neutra.
**Critérios:** upload/remoção de imagem, áudio e vídeo continuam a funcionar; sem dados fictícios.
**Risco:** médio (storage real).

---

### F6.6 — Oportunidades (azul + ciano)

**Ações:** linhas como `sb-surface--inner`, `StatusBadge` em vez de mapa duplicado, `FormField`, datas formatadas, `sb-select` tokenizado.
**Critérios:** criar lead, mudar estado, converter em booking.
**Risco:** médio (conversão cria booking real).

---

### F6.7 — Agenda / Bookings (âmbar + esmeralda)

**Ações:** formulário em `FormField`, cartões de booking em `primary`, referência/pagamento com hierarquia clara, ações com `Button` consistente.
**Critérios:** criar booking, gerar referência, marcar pago; nada na semântica financeira muda.
**Risco:** alto (pagamentos).

---

### F6.8 — Placeholders (EPK, Analytics, Settings)

**Ações:** `PageHeader` + `EmptyState` informativo + `Surface`; definir `--chart-1..5`.
**Critérios:** copy honesta, sem funcionalidades novas, navegação coerente.

---

### F6.9 — Limpeza e remoção do protótipo

**Ações:**
- Remover `/visual-lab/liquid-glass`, exceção em `middleware.ts` e exclusão em `sidebar-wrapper.tsx`.
- Remover `.tahoe-*`, `.sb-glass*` não usados e aliases `.sb-dash-*`.
- Atualizar `VISUAL-AUDIT.md`, `DESIGN-SYSTEM.md`, roadmap.

**Critérios:** `build` sem a rota; `grep` sem referências; nenhuma regressão.
**Nota:** só após autorização explícita (a rota ainda pode ser útil como referência).

---

### F6.10 — QA visual global

Checklist final executada em todas as rotas (ver §4).

---

## 4. Matriz de testes

| Teste | Como | Aplica-se |
|---|---|---|
| `type-check` / `lint` / `build` | scripts do projeto | todas as fases |
| Sem scroll horizontal | `scrollWidth === clientWidth` em 1440/768/390 | todas as rotas |
| Regressão visual | captura antes/depois por rota e viewport | todas as fases |
| Contraste | axe-core ou cálculo manual ≥ 4.5:1 sobre gradiente | cada módulo novo |
| Foco por teclado | Tab em sidebar, KPIs, tabela, formulário, dialog | cada módulo |
| `prefers-reduced-motion` | emulação + verificar ausência de `transform` | F6.1b, F6.3 |
| `prefers-reduced-transparency` / sem `backdrop-filter` | `@supports` emulado | F6.1b |
| Drawer mobile | abrir, foco preso, `Escape`, scroll | cada módulo |
| Dados reais | confirmar que nenhum valor/percentagem fictícia aparece | todas |
| Regressão funcional | criar/mudar/eliminar conforme o módulo | F6.4–F6.7 |
| Perfil público | `/p/[uuid]` mantém dourado/azul e funciona | F6.4 |
| Performance | FPS de scroll e nº de elementos com blur | F6.1b, F6.10 |

---

## 5. Riscos transversais

| Risco | Fase | Mitigação |
|---|---|---|
| Correção do tema Tailwind muda 6 módulos de uma vez | F6.1a | Fase isolada, capturas, aprovação |
| Regressão no Dashboard (referência) | F6.1–F6.2 | Aliases + comparação de computed styles |
| Âmbar de Bookings confundido com “pendente” | F6.7 | Âmbar só estrutural; estados com rótulo e ícone |
| Previews de conteúdo tingidos | F6.5 | Superfície neutra dedicada |
| Perda do dourado como identidade | todas | Dourado reservado a marca/avatar/Receita/CTA |
| Complexidade do wizard (498 linhas) | F6.4 | Só classes; sem tocar em validação/estado |
| `backdrop-filter` aninhado e performance | todas | Máx. 2 níveis; `inner` sem blur |
| Divergência dev vs produção | todas | Validar sempre no `next build` + `next start` |
| Rota pública a herdar tema de módulo | F6.2 | `data-module` só em rotas da app |

---

## 6. Critérios de sucesso da F6 (global)

1. Todos os módulos partilham os mesmos quatro níveis de superfície e a mesma gramática de espaçamento.
2. Cada módulo tem identidade cromática própria, declarada em CSS (não em TSX).
3. Nenhum componente de produto contém valores de cor de superfície hardcoded.
4. `text-muted-foreground` e restantes utilitários de tema funcionam.
5. Foco, hover, `reduced-motion` e contraste verificados.
6. Zero alterações funcionais, de dados, auth, RLS ou permissões.
7. Build sem `/visual-lab` (só após autorização).
8. Documentação (`DESIGN-SYSTEM.md`, `VISUAL-AUDIT.md`, roadmap) reflete o sistema final.

---

## 7. Próximo passo

Aguardar aprovação de:
1. Achado do tema Tailwind (F6.1a) e respetiva correção.
2. Modelo de tokens e níveis (`F6-GLOBAL-GLASS-ARCHITECTURE.md` §10).
3. Ordem dos módulos (Artist DNA → Conteúdos → Oportunidades → Bookings → placeholders).

**Nenhuma implementação foi iniciada. F7 não foi abordada.**
