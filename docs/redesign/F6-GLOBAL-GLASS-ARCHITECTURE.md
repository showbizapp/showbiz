# F6 — ARQUITETURA GLOBAL DO LIQUID GLASS

**Data:** 2026-12-14
**Estado:** Proposta para aprovação — nenhum código foi alterado
**Base:** `F6-VISUAL-SYSTEM-AUDIT.md`
**Objetivo:** uma linguagem visual única (Liquid Glass) com identidade cromática por módulo, sem duplicar CSS por página e sem quebrar a F5.1-D.

---

## 1. Princípios

1. **Uma linguagem, várias temperaturas.** Estrutura, profundidade, blur, raios, sombras e movimento são globais. Só o *acento* e a *luz ambiente* variam por módulo.
2. **Tokens em vez de valores.** Nenhum componente de produto escreve `rgba(...)` ou `#hex` para superfícies; consome variáveis.
3. **Quatro níveis de superfície, não cinco nem um.** Cada elemento sabe em que nível está.
4. **O vidro serve a legibilidade.** Blur só em superfícies de nível 1 e 3. Nunca em linhas, chips ou tabelas.
5. **O tema é declarado, não inferido.** `data-module` no shell; o CSS resolve o resto. Zero ternários por rota.
6. **Retrocompatível por fase.** O Dashboard não pode mudar de aspeto na F6.1.

---

## 2. Camadas de tokens

```
Camada 0 — Invariantes globais      (nunca mudam por módulo)
Camada 1 — Variante de módulo       (data-module: accent, ambiente, tokens base)
Camada 2 — Receita de superfície    (4 níveis: blur, borda, reflexo, sombra)
Camada 3 — Tom de acento            (data-tone: tile, glow, chip, gráfico)
Camada 4 — Componente               (Card, Button, Dialog… consomem 0–3)
```

### 2.1 Camada 0 — invariantes (`:root`)

```css
:root {
  /* blur */
  --glass-blur-floating: 26px;
  --glass-blur-primary: 26px;
  --glass-blur-secondary: 18px;
  --glass-saturate: 145%;

  /* geometria */
  --radius-surface: 20px;
  --radius-panel: 18px;
  --radius-inner: 12px;
  --radius-control: 12px;

  /* material */
  --glass-border: rgba(255, 255, 255, 0.10);
  --glass-border-strong: color-mix(in oklab, var(--sb-accent) 34%, transparent);
  --glass-highlight: rgba(255, 255, 255, 0.16);
  --glass-highlight-soft: rgba(255, 255, 255, 0.06);

  /* luz */
  --glass-shadow-lg: 0 22px 55px rgba(0, 8, 12, 0.45);
  --glass-shadow-md: 0 16px 40px rgba(0, 8, 12, 0.32);
  --glass-inset-top: inset 0 1px 0 var(--glass-highlight);

  /* movimento */
  --ease-out-glass: cubic-bezier(0.16, 1, 0.3, 1);
  --dur-hover: 220ms;
}
```

> Estes valores são exatamente os medidos na F5.1-D (26/18 px, saturate 145%, raio 20/18/12). Garantem que a migração é visualmente neutra.

### 2.2 Camada 1 — variante de módulo

Ativação no shell (`sidebar-wrapper.tsx`), substituindo `isDashboard`:

```tsx
<div className="sb-app min-h-screen" data-module={moduleKey}> … </div>
```

com `moduleKey = "dashboard" | "artist-dna" | "content" | "leads" | "bookings" | "epk" | "analytics" | "settings" | "auth"`.

Tokens por módulo (exemplo esmeralda, extraído do Dashboard atual):

```css
[data-module="dashboard"] {
  --sb-accent: 158 64% 52%;
  --sb-accent-soft: 167 85% 89%;
  --sb-accent-rgb: 52 211 153;

  --ambient-a: rgba(16, 185, 129, 0.18);
  --ambient-b: rgba(34, 211, 238, 0.10);
  --ambient-c: rgba(16, 185, 129, 0.12);
  --ambient-d: rgba(227, 181, 92, 0.05);
  --ambient-base: #04120d;

  --surface-tint-1: rgba(10, 43, 31, 0.55);
  --surface-tint-2: rgba(4, 20, 15, 0.42);
  --surface-border: rgba(167, 243, 208, 0.12);

  /* re-tunagem de leitura (o que hoje está em .sb-dash-shell) */
  --foreground: 150 30% 96%;
  --muted-foreground: 152 12% 68%;
  --border: 158 18% 20%;
  --ring: 158 64% 52%;
}
```

**Regras**
- Um módulo declara **apenas** acento, ambiente, tint de superfície e tokens de leitura.
- Nunca declara blur, raio, sombra ou movimento.
- O fundo é aplicado uma vez no shell (`background-image` com `--ambient-*`), não no `body`.

### 2.3 Camada 2 — receita de superfície

| Nível | Classe | Blur | Fundo | Borda | Uso |
|---|---|---|---|---|---|
| 3 — Floating | `.sb-surface--floating` | 26px | tint 1 → 2 + branco 5% | `--glass-border` | sidebar, header, dialog, sheet, dropdown |
| 1 — Primary | `.sb-surface--primary` | 26px | tint 1 → 2 + branco 7,5% + glow | `--surface-border` | KPIs, painéis principais, cartões de conteúdo |
| 2 — Secondary | `.sb-surface--secondary` | 18px | tint 1 → 2 + branco 4,5% | branco 8% | painéis internos, atividade, listas |
| 4 — Inner | `.sb-surface--inner` | — | branco 3,5% | branco 7% | linhas, chips, tiles, campos |

```css
.sb-surface { position: relative; }
.sb-surface--primary {
  border-radius: var(--radius-surface);
  border: 1px solid var(--surface-border);
  background:
    var(--sb-tone-glow, none),
    linear-gradient(180deg, rgba(255,255,255,0.075), rgba(255,255,255,0.02) 46%, rgba(255,255,255,0.006)),
    linear-gradient(180deg, var(--surface-tint-1), var(--surface-tint-2));
  box-shadow: var(--glass-shadow-lg), var(--glass-inset-top);
  backdrop-filter: blur(var(--glass-blur-primary)) saturate(var(--glass-saturate));
}
/* hairline de reflexo só no primary */
.sb-surface--primary::before { /* …igual ao .sb-dash-card::before atual */ }
```

**Compatibilidade:** `.sb-dash-card` passa a ser alias:

```css
.sb-dash-card, .sb-surface--primary { … }
.sb-dash-panel, .sb-surface--secondary { … }
.sb-dash-inner, .sb-surface--inner { … }
```

Assim o Dashboard permanece **pixel-idêntico** durante a migração e a remoção dos aliases fica para uma fase posterior.

### 2.4 Camada 3 — tom de acento

Substitui `sb-dash-tile-emerald|mint|cyan|gold` e `sb-dash-glow-*` por um atributo:

```html
<span class="sb-tile" data-tone="emerald">…</span>
<section class="sb-surface--primary" data-tone="gold">…</section>
```

```css
[data-tone="emerald"] { --sb-tone: 52 211 153; --sb-tone-soft: 167 243 208; }
[data-tone="mint"]    { --sb-tone: 167 243 208; --sb-tone-soft: 209 250 229; }
[data-tone="cyan"]    { --sb-tone: 34 211 238;  --sb-tone-soft: 165 243 252; }
[data-tone="gold"]    { --sb-tone: 240 200 120; --sb-tone-soft: 243 207 138; }
/* novos: violet, amber, blue, graphite */

.sb-tile {
  background: linear-gradient(135deg, rgb(var(--sb-tone) / 0.26), rgb(var(--sb-tone) / 0.10));
  border-color: rgb(var(--sb-tone) / 0.30);
  color: rgb(var(--sb-tone-soft));
}
.sb-surface--primary[data-tone] {
  --sb-tone-glow: radial-gradient(90% 110% at 88% -12%, rgb(var(--sb-tone) / 0.15), transparent 62%);
}
```

**Vantagem:** adicionar um tom é uma linha de CSS, não uma classe + entrada num mapa TSX.

### 2.5 Camada 4 — componentes

| Componente | Mudança proposta | Compatibilidade |
|---|---|---|
| `Card` | Passa a `sb-surface--primary` com `data-tone` opcional; remove `rgba(18,24,40,…)`. Props novas: `level`, `tone`, `interactive` | API igual; páginas existentes herdam o tema automaticamente |
| `Surface` *(novo)* | Primitivo `as`, `level`, `tone`, `interactive` | Novo, sem impacto |
| `GlassCard` | Passa a wrapper fino de `Surface` (`level="primary"`) | Mantém nome |
| `Button` | Variante `default` usa `--sb-btn-bg`/`--sb-btn-fg` derivados do acento; dourado passa a `variant="gold"` | Dashboard usa `gold` explicitamente (hoje usa `default`) |
| `Input`/`Textarea`/`Select` | Foco em `--sb-focus` (hoje `--sb-gold` fixo); fundo `sb-surface--inner` | Visual quase igual |
| `Dialog`/`Sheet` | `sb-surface--floating` + overlay por token; `Sheet` ganha blur (corrige divergência mobile) | Corrige inconsistência |
| `Tabs` | Ativo com `--sb-accent` em vez de dourado | — |
| `Progress` | Barra com `--sb-accent` (Dashboard mantém dourado via `data-tone="gold"`) | — |
| `Badge`/`StatusBadge` | Tons semânticos passam a derivar de `--sb-success|warning|info|danger`, definidos por módulo | Mantém rótulos |
| `EmptyState` | `variant="block" | "inline"`, `tone`, `size` | Dashboard deixa de precisar do bloco manual |
| `ErrorState` | Usa `--sb-danger` | — |
| `LoadingState` | Presets `cards` / `table` / `list` / `chart` (skeletons coerentes) | — |
| `PageHeader`/`SectionHeader` | Eyebrow com `--sb-accent-soft`; passam a ser usados nas 7 páginas | Elimina `<h1>` manuais |
| `StatusBadge` | Extrair `statusLabel()` para uso em `<option>` e texto | Sem duplicar mapas |

---

## 3. Ativação e ciclo de vida do tema

```tsx
// sidebar-wrapper.tsx (proposta)
const MODULE_BY_ROUTE: Array<[string, ModuleKey]> = [
  ["/dashboard", "dashboard"], ["/artist-dna", "artist-dna"],
  ["/content", "content"], ["/leads", "leads"], ["/bookings", "bookings"],
  ["/epk", "epk"], ["/analytics", "analytics"], ["/settings", "settings"],
];
const module = MODULE_BY_ROUTE.find(([p]) => pathname === p || pathname.startsWith(p + "/"))?.[1] ?? "default";
```

- `sidebar.tsx` deixa de receber `isDashboard`; o estado ativo usa `bg-[rgb(var(--sb-accent-rgb)/0.10)]` e o ponto `bg-[hsl(var(--sb-accent))]`.
- O chip do header usa `--sb-accent` (fim do ponto esmeralda fixo em módulos âmbar/violeta).
- Marca, avatar e logótipo continuam dourados (`--sb-gold`), por identidade.
- `/login`, `/registo` recebem `data-module="auth"`; `/p/[uuid]` **não** recebe tema de módulo (identidade pública própria).

---

## 4. Estados

| Estado | Superfície | Regra |
|---|---|---|
| Loading | `--inner` + `Skeleton` | Nunca usar `Card` navy dentro de módulo colorido; skeleton usa `color-mix` do acento |
| Empty | `block` (painéis grandes) ou `inline` (listas) | Bloco: ícone + título + descrição + ação. Inline: uma linha, sem altura fixa |
| Error | `--danger` + `role="alert"` | Mensagem real; botão “Tentar novamente” quando existe `onRetry` |
| Success | `--success` | Toast (já existe) + badge/realce inline quando persistente |
| Sem tenant/permissão | `warning` | Texto explicativo, sem CTA enganador |

---

## 5. Interação e acessibilidade

- **Foco:** `outline` de 2px na cor `--sb-ring` com `outline-offset: 2px`, em todos os interativos. Corrigir `ring-ring` morto (ver auditoria §2).
- **Hover:** `translateY(-2px)` apenas em superfícies `primary` interativas; `inner` muda só fundo/borda.
- **Ativo/pressed:** `translateY(0)` + borda de acento; nunca só cor.
- **Contraste:** texto de corpo ≥ 4.5:1 sobre a **pior** composição (vidro sobre gradiente). Os tokens `--foreground`/`--muted-foreground` de cada módulo devem ser validados com o gradiente por baixo, não sobre branco/preto puro.
- **Movimento:** `prefers-reduced-motion` desliga elevação e transições (já existe no Dashboard; generalizar).
- **Transparência:** `@media (prefers-reduced-transparency: reduce)` e `@supports not (backdrop-filter: blur(1px))` → fundo sólido `--ambient-base` + `--surface-tint-2`.
- **Forced colors:** garantir que bordas e focos continuam visíveis (`forced-color-adjust: auto`).
- **Navegação:** `aria-current="page"` mantém-se; `aria-labelledby` por painel (já no Dashboard).

---

## 6. Desempenho

| Regra | Limite |
|---|---|
| `backdrop-filter` por vista | ≤ 2 níveis com blur (floating + primary) |
| Blur máximo | 26px (não subir para “impressionar”) |
| Elementos com blur simultâneos | ≤ 12 no desktop |
| Sombras | máx. 2 camadas + 1 inset |
| Animações | apenas `transform`/`opacity`; nunca `backdrop-filter` animado |
| Listas longas | `content-visibility: auto` nas linhas; evitar blur em `<tr>` |
| Fallback | sólido quando sem suporte ou `prefers-reduced-transparency` |

Medição a fazer na F6.1: `PerformanceObserver` de `long-animation-frame` e comparação de FPS de scroll em 390px com o drawer aberto.

---

## 7. Estrutura de ficheiros proposta

```
src/app/globals.css                  → tokens 0 e 1, superfícies, tons, estados
src/styles/glass.css                 (opcional) → só se globals.css passar de ~450 linhas
src/components/ui/surface.tsx        → primitivo Surface
src/components/ui/card.tsx           → Card sobre Surface
src/components/ui/{button,input,textarea,dialog,sheet,tabs,progress,badge}.tsx
src/components/shared/{empty-state,error-state,loading-state,page-header,section-header}.tsx
src/lib/module-theme.ts              → ModuleKey + mapa rota→módulo (única fonte)
src/lib/format.ts                    → formatKz, formatDate (consolidação)
```

**Não** criar um provider React de tema: o tema é estático por rota e resolve-se em CSS. Um provider acrescentaria hidratação e re-render sem benefício.

---

## 8. Estratégia de migração sem regressão

1. **F6.1a — Carregar o tema.** `@config` (ou `@theme`) + provar que `text-muted-foreground` passa a compilar. Capturas antes/depois de todos os módulos (é a alteração visual mais sensível).
2. **F6.1b — Introduzir tokens e superfícies** com aliases `.sb-dash-*`. Dashboard tem de ficar idêntico (comparação de computed styles e captura).
3. **F6.2 — Shell por `data-module`.** Dashboard idêntico; restantes módulos mantêm azul/dourado até receberem variante.
4. **F6.3–F6.7 — Um módulo por fase**, cada um com captura e regressão de todas as rotas.
5. **F6.8 — Limpeza:** remover `.tahoe-*`, `.sb-glass*` mortos, aliases `.sb-dash-*` e `/visual-lab`.

Cada fase é reversível: os aliases permitem voltar atrás sem tocar nas páginas.

---

## 9. Riscos técnicos e mitigações

| Risco | Prob. | Impacto | Mitigação |
|---|---|---|---|
| `@config` / `@theme` altera a cor de texto em todos os módulos | Alta | Médio | Fase própria, capturas antes/depois, aprovação explícita |
| Minificador colapsa `backdrop-filter` com `-webkit-` duplicado | Média | Alto | Usar só a propriedade standard; teste no build de produção |
| `backdrop-filter` aninhado (card dentro de card) | Média | Alto | Máx. 2 níveis; `inner` sem blur |
| Safari/iOS com performance fraca | Média | Médio | Limite de blur e de elementos; fallback sólido |
| Tokens de leitura com contraste insuficiente | Média | Alto | Validar 4.5:1 sobre gradiente real; teste com axe |
| Regressão silenciosa noutro módulo | Alta | Alto | Regressão visual de todas as rotas em cada fase |
| Perda da identidade dourada | Baixa | Médio | Dourado reservado a marca/avatar/RECEITA/CTA |
| `data-module` errado em rota dinâmica (`/p/[uuid]`) | Baixa | Médio | Teste dedicado ao perfil público |
| Tailwind 4 + Turbopack ignorar config em dev vs prod | Média | Alto | Verificar dev **e** build; hoje ambos falham |
| Aumento de CSS global | Baixa | Baixo | Um bloco por camada; sem duplicar por módulo |

---

## 10. Decisões que precisam de aprovação

1. **Fonte de verdade dos tokens:** `@config` + `tailwind.config.ts` (rápido, reversível) **ou** migração para `@theme` CSS-first (destino, mais trabalho)? Recomendação: `@config` na F6.1, `@theme` na F6.8.
2. **`Button variant="default"`:** passa a ser o acento do módulo e o dourado vira `variant="gold"`? Recomendação: sim, com o Dashboard a declarar `gold` explicitamente.
3. **Aliases `.sb-dash-*`:** manter durante quanto tempo? Recomendação: até F6.7, remover em F6.8.
4. **`/p/[uuid]`:** confirmar que fica fora do sistema de módulos (identidade pública dourada/azul).
5. **Correção do mojibake em `/artist-dna`:** incluir na fase desse módulo (não é visual, mas é qualidade visível).
