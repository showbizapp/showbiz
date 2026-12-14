# F6 — AUDITORIA DO SISTEMA VISUAL

**Data:** 2026-12-14
**Fase:** F6 — Auditoria e planeamento (SEM alterações de código/CSS)
**Referência de qualidade:** Dashboard F5.1-D/E (Liquid Glass esmeralda)
**Direção aprovada:** Opção B — Liquid Glass global com identidade cromática por módulo
**Base técnica:** `type-check` PASS · `lint` PASS · `build` PASS (18 rotas)

---

## 1. Método

1. Leitura integral de `src/app/globals.css` (375 linhas), `tailwind.config.ts`, `providers.tsx`, `layout.tsx`.
2. Inventário de todos os componentes (`ui/`, `shared/`, `layout/`, `dashboard/`, `artist-dna/`, `auth/`, `public/`).
3. Leitura das páginas: `/dashboard`, `/artist-dna`, `/content`, `/leads`, `/bookings`, `/epk`, `/analytics`, `/settings`, `/login`, `/registo`, `/p/[uuid]`, `/visual-lab/liquid-glass`.
4. Medição objetiva de duplicação por script (ocorrências de cores, blur, `backdrop-filter`, hex arbitrários).
5. Sem alterações ao repositório nesta fase.

### Contagem de material visual por ficheiro

| Ficheiro | Hex arbitrários | Dourado hardcoded | Branco alpha | Navy alpha | Esmeralda | `backdrop-filter`/`backdrop-blur` |
|---|---:|---:|---:|---:|---:|---:|
| `app/globals.css` | 11 | 4 | 28 | 2 | 16 | 10 |
| `app/dashboard/page.tsx` | **41** | 0 | 0 | 0 | **19** | 0 |
| `app/visual-lab/.../liquid-glass.module.css` | 11 | 4 | 34 | 2 | 0 | 4 |
| `app/visual-lab/liquid-glass/page.tsx` | 29 | 2 | 3 | 0 | 1 | 0 |
| `app/p/[uuid]/page.tsx` | 0 | 5 | 0 | 7 | 0 | 7 |
| `components/layout/sidebar-wrapper.tsx` | 1 | 2 | 4 | 7 | 6 | 4 |
| `components/layout/sidebar.tsx` | 1 | 6 | 2 | 0 | 8 | 0 |
| `components/dashboard/revenue-chart.tsx` | 10 | 0 | 2 | 0 | 1 | 1 |
| `app/page.tsx` (landing) | 1 | 6 | 1 | 1 | 0 | 1 |
| `components/ui/button.tsx` | 1 | 3 | 1 | 0 | 0 | 0 |
| `components/ui/badge.tsx` | 0 | 2 | 0 | 0 | 3 | 0 |
| `app/login/page.tsx` | 1 | 2 | 0 | 1 | 0 | 1 |
| `app/registo/page.tsx` | 1 | 2 | 0 | 1 | 0 | 1 |
| `app/{analytics,epk,settings}/page.tsx` | 0 | 2 cada | 0 | 0 | 0 | 0 |
| `components/ui/card.tsx` | 0 | 0 | 1 | 1 | 0 | 1 |

**Leitura:** o Dashboard funciona como *ilha* de qualidade, mas está implementado com 41 hex e 19 referências esmeralda embutidas no TSX. Não existe hoje uma camada de tokens capaz de reproduzir aquele nível noutro módulo sem copiar valores.

---

## 2. Achado crítico — o tema Tailwind não está a ser consumido

**O `tailwind.config.ts` está inerte.** `globals.css` começa com `@import "tailwindcss";` e não tem `@config`. Em Tailwind CSS v4 o ficheiro de configuração JS só é carregado através da diretiva `@config`; sem ela, todo o bloco `theme.extend.colors`, `borderRadius` e `darkMode` é ignorado.

**Prova objetiva (build de produção e dev):**

- `.text-foreground`, `.text-muted-foreground`, `.bg-background`, `.bg-card`, `.bg-primary`, `.text-primary`, `.ring-ring`, `.border-input`, `.bg-muted`, `.bg-accent`, `.bg-secondary` **não existem** no CSS compilado (`.next/static/chunks/*.css` e `.next/dev/static/chunks/*.css`).
- Em `/artist-dna`, um elemento com `className="text-muted-foreground"` tem `color: rgb(241, 245, 249)` — exatamente igual ao `body`. A classe não produz qualquer efeito.
- `ring-ring/60` (Dashboard, sidebar, button, dialog, sheet, tabs) também não existe: o anel de foco cai no `currentColor`, nunca no esmeralda/dourado previsto.

**Impacto medido**

| Classe morta | Ficheiros que a usam |
|---|---:|
| `text-muted-foreground` | 29 |
| `text-foreground` | 18 |
| `ring-ring` | 7 |
| `bg-background` | 6 |
| `bg-primary` / `text-primary` | 3 + 3 |
| `bg-muted` / `bg-accent` / `bg-secondary` | 2 + 2 + 1 |

**Consequências**

1. **Toda a hierarquia tipográfica fora do Dashboard colapsa:** títulos, descrições, legendas e cabeçalhos de tabela têm a mesma cor. É a principal razão pela qual os módulos parecem “planos” ao lado do Dashboard.
2. **O Dashboard escapou ao problema por acidente:** usa 41 valores hex arbitrários (`text-[#8fa79b]`, `text-[#eaf7f0]`), que compilam sempre. A sua qualidade visual não é replicável por tokens enquanto o tema não for carregado.
3. **Focos e realces de `bg-primary/5`** (ex.: cartão “perfil público ativo” em Artist DNA) ficam sem estilo.
4. **Qualquer arquitetura de tokens construída agora sobre `@theme`/config falharia silenciosamente.** Este é o pré-requisito técnico da F6.

**Correção mínima recomendada (F6.1, sem dependências):** acrescentar `@config "../../tailwind.config.ts";` ao topo de `globals.css` **ou** migrar os tokens para `@theme` inline. A primeira opção preserva o ficheiro existente e é reversível; a segunda é o destino a médio prazo (Tailwind 4 CSS-first). A correção altera visivelmente os módulos que hoje têm texto secundário “branco” — é uma mudança desejada, mas tem de ser validada por captura antes/depois.

> Nota: nenhuma alteração foi feita nesta fase. O achado está registado para decisão.

---

## 3. Inventário real de superfícies e estilos

### 3.1 `globals.css` — quatro gerações sobrepostas

| Bloco | Linhas | Estado |
|---|---|---|
| Tokens `:root` (tema claro) | 4–47 | Ativo, mas nunca usado visualmente (app corre em `dark`) |
| Tokens `.dark` | 49–90 | **Fonte real da linguagem atual** (navy + dourado) |
| `body` com gradientes | 100–111 | Define o ambiente global fixo |
| `.sb-glass`, `.sb-glass-strong`, `.sb-glass-hover` | 120–143 | **Nunca usados** por nenhuma página |
| `.sb-surface`, `.sb-gold-text`, `.sb-page` | 145–160 | `sb-gold-text` usado em sidebar/login/landing |
| `.tahoe-*` | 172–185 | **Legado morto** (0 usos) |
| `.sb-select` | 189–205 | Usado em `/bookings` e `/leads`; cores douradas fixas |
| Bloco F5.1-D `.sb-dash-*` | 214–375 | Ativo, scoped ao Dashboard |

**Problemas estruturais**

1. **Duas linguagens de vidro concorrentes:** `.sb-glass*` (tokenizada, não usada) e `.sb-dash-*` (hardcoded, usada). A primeira tem `-webkit-backdrop-filter` duplicado — o minificador colapsa a propriedade standard (problema já conhecido).
2. **Legado morto:** `.tahoe-*` (14 linhas) permanece por “compatibilidade” sem qualquer consumo.
3. **O bloco do Dashboard não usa as variáveis `--glass-*`.** Consequência: alterar `--glass-bg`, `--glass-blur` ou `--glass-border` não afeta o Dashboard, e vice-versa.
4. **Tokens de módulo inexistentes.** O que existe é `.sb-dash-shell` a reescrever `--foreground`, `--muted-foreground`, `--border`, `--ring`. É o embrião correto do modelo, mas está amarrado a um único seletor de shell.
5. **`body` aplica ambiente azul/dourado a toda a aplicação.** Qualquer módulo novo herda-o por baixo, mesmo quando as superfícies são de outra cor (hoje invisível porque o shell cobre; frágil em mobile/drawer/scroll bounce).

### 3.2 Componentes `ui/` — vidro hardcoded e inconsistente

| Componente | Superfície atual | Alinhamento com o Dashboard |
|---|---|---|
| `Card` | `bg-[rgba(18,24,40,0.52)]` + `backdrop-blur-xl` + borda `white/10` | **Não.** Ignora tokens; navy fixo; sem reflexo superior |
| `Dialog` | overlay `black/70` + conteúdo `rgba(18,24,40,0.92)` + `blur-xl` | Parcial (nível floating), mas navy fixo |
| `Sheet` | `bg-background` **sem blur** | **Não.** O drawer mobile só fica esmeralda porque `sidebar-wrapper` injeta classes |
| `Button` (default) | Gradiente dourado fixo | Correto para identidade, mas não existe primário por módulo |
| `Badge` | 8 variantes semânticas fixas (emerald/amber/sky/red) | Aceitável (semântica), mas sem tokens de módulo |
| `Input` / `Textarea` | focus ring `--sb-gold` fixo | **Não.** Em módulo esmeralda/âmbar o foco continua dourado |
| `Progress` | gradiente dourado fixo | **Não.** O Dashboard usa `Progress` dourado dentro de cartão esmeralda |
| `Tabs` | `white/10` + ativo dourado | Parcial; dourado fixo |
| `Skeleton` | `bg-white/[0.08]` | Neutro; funciona em qualquer módulo |
| `Table` | `white/8` + hover `white/[0.04]` | Neutro; o Dashboard não o usa (tabela própria) |
| `Avatar`, `Separator`, `Tooltip`, `DropdownMenu`, `ScrollArea` | Neutros | OK |

**Consequência direta:** hoje é impossível retematizar qualquer página mudando apenas tokens. `Card`, `Input`, `Progress`, `Tabs` e `Button` mantêm navy/dourado independentemente do módulo.

### 3.3 Componentes `shared/`

| Componente | Uso | Lacuna |
|---|---|---|
| `PageContainer` | `/dashboard` | Só `space-y-6`; as outras páginas repetem `div className="space-y-6"` |
| `PageHeader` | **0 usos** | Eyebrow dourado fixo; as páginas escrevem `<h1>` à mão |
| `SectionHeader` | **0 usos** | Duplicado inline em todas as páginas |
| `EmptyState` | Dashboard, Artist DNA, Content, Leads, Bookings | Só variante “bloco grande”; o Dashboard precisou de uma variante compacta inline |
| `ErrorState` | Dashboard | `red-500` fixo; sem variante de módulo |
| `LoadingState` | Artist DNA, Content, Leads, Bookings | Envolve sempre `Card` navy; Dashboard usa skeletons próprios sem preset |
| `StatusBadge` | Dashboard | Mapa de estados útil, mas não é usado em Leads/Bookings (que mostram `<select>` nativo) |
| `FormField` | Registo | Bookings/Leads repetem `Label + Input + espaço` manualmente |
| `GlassCard` | **0 usos** | Wrapper de 6 linhas; não acrescenta nível/tom |
| `ConfirmDialog` | Content | OK |

### 3.4 `layout/` — variantes por condicional em TSX

`sidebar-wrapper.tsx` e `sidebar.tsx` contêm hoje:

- `isDashboard = pathname === "/dashboard"` (2 ficheiros);
- 6 condicionais `isDashboard && "..."` no wrapper (shell, aside, sheet, 2 headers);
- 9 ternários `isDashboard ? ... : ...` na sidebar (hover, ativo, ícone ativo, perfil);
- Cores navy repetidas 7× no wrapper e dourado 6× na sidebar.

Isto foi a solução correta para **um** módulo. Para oito, gera:

- explosão combinatória de ternários;
- impossibilidade de testar variantes isoladamente;
- risco elevado de regressão cruzada (um erro no ternário muda todos os módulos);
- duplicação de valores (a cor do header aparece em 2 headers + shell).

**Outros achados no shell**

- O chip “Ambiente activo” usa `bg-emerald-400` fixo em **todos** os módulos, mesmo quando o módulo é âmbar ou violeta.
- O avatar/marca “SB” e o logótipo são dourados em todos os módulos (correto como identidade, deve manter-se).
- A sidebar tem `overflow-y-auto` mas o `<aside>` não tem altura explícita; em ecrãs baixos com o bloco de perfil, o scroll é interno — OK.

### 3.5 Páginas — estado real por módulo

| Rota | Linhas | Linguagem | Componentes partilhados | Observações |
|---|---:|---|---|---|
| `/dashboard` | 470 | Esmeralda, 5 níveis | `PageContainer`, `EmptyState`, `ErrorState`, `StatusBadge` | Referência. Único com `.sb-dash-*` |
| `/artist-dna` | 221 | Navy/dourado default | `Card`, `EmptyState`, `LoadingState` | **Mojibake real** (`NÃ£o`, `pÃºblico`, `CachÃª`, `VisÃ£o`, `â€”`); `Card` sem nível |
| `/content` | 283 | Navy/dourado | `Card`, `EmptyState`, `LoadingState`, `ConfirmDialog` | Zonas de upload e grelhas inline |
| `/leads` | 237 | Navy/dourado | `Card`, `EmptyState`, `LoadingState` | Linhas inline, `<select className="sb-select">` |
| `/bookings` | 272 | Navy/dourado | `Card`, `EmptyState`, `LoadingState` | Formulário manual (Label+Input), selects nativos, semântica de pagamento |
| `/epk` | 30 | Navy/dourado | `Card` | Placeholder “Em desenvolvimento” |
| `/analytics` | 30 | Navy/dourado | `Card` | Placeholder |
| `/settings` | 30 | Navy/dourado | `Card` | Placeholder |
| `/login`, `/registo` | 69 / 127 | Navy/dourado | `Card`-like manual | Superfície própria `rgba(12,17,29,0.62)` |
| `/p/[uuid]` | ~330 | Navy/dourado | `BookingForm` | **Marca pública**; 7 `backdrop-blur`, superfícies próprias; não deve herdar tema de módulo |
| `/visual-lab/liquid-glass` | 268 | Azul (protótipo C2) | CSS Module próprio | Rota temporária, fora da navegação, com bypass em `middleware.ts` |

### 3.6 Duplicações transversais (não só visuais)

| Item | Ocorrências | Onde | Proposta |
|---|---:|---|---|
| `toLocaleDateString("pt-AO")` | 4 | Dashboard (2× antes), Bookings, `[uuid]` | `lib/format.ts` |
| `toLocaleString("pt-AO")` para Kz | 6 | Dashboard, Artist DNA, Bookings, Leads, `[uuid]` | `formatKz()` partilhado |
| Cliente Supabase `createBrowserClient(...)` | 6 | Artist DNA, Content, Leads, Bookings, hooks | **Fora do escopo visual** — registar, não alterar |
| Cabeçalho de página `<h1>` manual | 8 | todas exceto Dashboard | `PageHeader` |
| Estado ativo da navegação | 2 blocos de ternários | sidebar | `data-module` + CSS |
| `rgba(255,255,255,0.0x)` como borda/fundo | 40+ | globals, wrapper, sidebar, login, registo, `[uuid]` | `--glass-border`, `--glass-highlight` |
| Dourado `rgba(227,181,92,...)` | 15 | button, badge, sidebar, login, registo, landing, `[uuid]`, placeholders | `--sb-gold-rgb` |
| Radial “glow” por cartão | 4 classes | `globals.css` F5.1-D | `[data-tone]` |

---

## 4. Problemas priorizados

### P0 — Bloqueiam a expansão

1. **Tema Tailwind inerte.** `tailwind.config.ts` não é carregado (falta `@config`), pelo que ~70 utilitários de cor (`text-muted-foreground`, `bg-background`, `ring-ring`, `bg-primary`, …) não existem no CSS compilado. Pré-requisito técnico de toda a F6.
2. **`Card` não é tokenizado.** É a superfície mais usada na app (Artist DNA, Content, Leads, Bookings, placeholders). Sem o converter, nenhum módulo pode receber tema.
3. **Variantes por ternário no shell.** Não escala para 8 módulos.
4. **`Input`/`Textarea`/`Progress`/`Tabs`/`Button` com dourado fixo.** Módulos coloridos ficam com acentos contraditórios.
5. **`Sheet` sem vidro.** O drawer mobile é estruturalmente diferente do desktop; hoje é remendado por classes no wrapper.

### P1 — Qualidade e coerência

6. **Fundo `body` fixo azul/dourado** por baixo de todos os módulos.
7. **Estados partilhados incompletos:** `EmptyState` sem variante compacta; `LoadingState` sem presets; `PageHeader`/`SectionHeader` sem uso.
8. **Cores hardcoded no TSX do Dashboard** (41 hex): qualquer variante futura obriga a editar 470 linhas.
9. **Chip “Ambiente activo” e ponto de estado** com cor fixa.
10. **Dois sistemas de vidro (`.sb-glass*` vs `.sb-dash-*`) e um legado morto (`.tahoe-*`).**

### P2 — Conteúdo e manutenção

11. **Mojibake** em `/artist-dna` (texto duplamente codificado) — visível ao utilizador.
12. **`/visual-lab`** permanece no build e no bypass de middleware.
13. **Duplicação de formatação de datas/moeda.**
14. **Contraste não medido** em superfícies compostas (texto sobre vidro sobre gradiente).

---

## 5. O que já está bom e deve ser preservado

- **Estrutura de composição do Dashboard:** header contextual → KPIs → análise → atividade → transações → perfil → ações. É replicável.
- **Quatro níveis de superfície** já conceptualizados: `card` (26px), `panel` (18px), `inner` (sem blur), `tile` (acento).
- **Re-tunagem local de tokens** (`.sb-dash-shell` altera `--foreground`, `--muted-foreground`, `--border`, `--ring`). É o padrão certo — só falta generalizar.
- **Dourado reservado** a marca, avatar, Receita e CTA primário — identidade consistente.
- **`prefers-reduced-motion`** respeitado no Dashboard.
- **Sem bibliotecas novas**; Recharts já instalado.
- **Estados de dados** (loading, erro, vazio, sem tenant) já existem e são reutilizáveis.

---

## 6. Restrições confirmadas para as fases seguintes

- Não alterar Supabase, Auth, RLS, permissões, consultas, cálculos ou modelo de dados.
- Não alterar `/dashboard` funcionalmente; a F6.1 deve produzir **resultado visual idêntico** (prova por captura pixel e computed styles).
- Não introduzir dados fictícios.
- `/p/[uuid]` mantém identidade pública própria (dourado/azul), independente do tema de módulo.
- `/visual-lab/liquid-glass` **não é removido nesta fase**.
- Nenhuma implementação sem autorização expressa após este relatório.
