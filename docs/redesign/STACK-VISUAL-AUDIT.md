# Stack Visual Audit — ShowBiz

**Data:** 2026-12-13  
**Contexto:** ajuste de configuração Tailwind 4 + preparação Aceternity (sem instalar componentes Aceternity)

## 1) Estado confirmado (auditado)

- **Next.js:** 16.5.1
- **React / React DOM:** 19.3.1
- **Tailwind CSS:** 4.3.3 (+ `@tailwindcss/turbopack` 4.3.3)
- **shadcn/ui:** configurado (`components.json`, style `new-york`, RSC/TSX)
- **Motion:** instalado (`motion@^15.0.2`) — dependência presente; integração/uso visual ainda não implementado nesta etapa
- **Recharts:** instalado (`recharts@^3.11.3`) — dependência presente; sem gráficos ligados a dados nesta etapa
- **Aceternity UI:** **não instalada como componentes** (apenas registo preparado no `components.json`)
- **Componentes UI:** `app/src/components/ui/*`
- **CSS global:** `app/src/app/globals.css`

## 2) `components.json` + aliases (verificação)

- `components.json` validado e alinhado com `tsconfig.json`.
- `tsconfig.json` paths: `@/* -> ./src/*` (compatível).
- Aliases shadcn confirmados:
  - `components` -> `@/components`
  - `utils` -> `@/lib/utils`
  - `ui` -> `@/components/ui`
  - `lib` -> `@/lib`
  - `hooks` -> `@/hooks`

## 3) Alterações aplicadas

### `app/components.json`
- Confirmado `tailwind.config` como string vazia (`""`) para compatibilidade com setup shadcn + Tailwind CSS 4.
- Adicionado registo Aceternity:
  - `"@aceternity": "https://ui.aceternity.com/registry/{name}.json"`
- Preservados style, aliases, iconLibrary, tailwind.css/cssVariables/baseColor.

### Preservado (sem remoção)
- `app/tailwind.config.ts` mantido intacto.
- `app/src/app/globals.css` e variáveis Hybrid Premium Glass preservadas.
- Componentes existentes preservados.
- Sem alterações no Supabase, autenticação, RLS, migrations ou lógica de negócio.

## 4) Aceternity UI — pesquisa/opções (NÃO instaladas)

Registo preparado, mas **nenhum componente Aceternity foi instalado** nesta etapa.

Opções adequadas ao ShowBiz (seleção futura, pontual):
- **Background/hero (landing/login):** `background-beams`, `spotlight`, `aurora-background` (usar 1 apenas, com baixa intensidade) — reforça identidade premium sem poluir.
- **Cards/feature highlights:** `glowing-effect`, `card-hover-effect` — útil em home/dashboard cards, adaptando cores ao dourado/azul ShowBiz.
- **Texto/branding:** `sparkles`, `text-generate-effect` (uso muito discreto) — apenas em hero/headers.
- **Navegação/CTA:** `moving-border` (CTA principal) — uso limitado a 1 ação primária.

Critérios de seleção:
- não competir com shadcn/ui (shadcn continua base estrutural)
- adaptar ao tokens Hybrid Premium Glass (sem cores hardcoded externas)
- respeitar `prefers-reduced-motion`
- evitar impacto de performance (sem múltiplos efeitos pesados na mesma tela)

## 5) Testes executados

Comandos executados em `app/`:

1. `npm run type-check`  
   - **PASSOU** (sem erros TypeScript)

2. `npm run lint`  
   - **FALHOU** (erros pré-existentes, não causados por esta alteração de config)
   - Resumo: 3 erros + 1 warning
   - Arquivos: `src/app/bookings/page.tsx`, `src/app/leads/page.tsx`, `src/components/artist-dna/onboarding-wizard.tsx` (`react-hooks/set-state-in-effect`), `src/hooks/use-dashboard.tsx` (warning `no-unused-vars` já corrigido durante esta etapa)

3. `npm run build`  
   - **PASSOU** após correção de conflito de convenção Next 16 detectado no build
   - Ajuste técnico necessário para build: removido `src/middleware.ts` duplicado criado anteriormente; mantido `src/proxy.ts` (convenção Next 16) já existente com o mesmo `updateSession`.
   - Ajuste técnico adicional de prerender (Next 16 cache components): `SidebarWrapper` passou a isolar `usePathname()` com `Suspense` (fallback sem children) para evitar erro de prerender em rota dinâmica.

## 6) Observações
- ESLint **não foi alterado** (sem mudança de versão).
- Warnings de lockfiles/turbopack root apareceram no build (ambiente/workspace), mas não bloquearam o build.
- Build final gerou rotas estáticas/dinâmicas esperadas, incluindo `/p/[uuid]` (PPR).
