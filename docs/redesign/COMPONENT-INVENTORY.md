# Component Inventory (atual)

## Layout
- `components/layout/sidebar.tsx` — navegação principal (desktop/mobile via wrapper).
- `components/layout/sidebar-wrapper.tsx` — shell responsivo da app; oculta em auth/perfil público.

## Auth
- `components/auth/login-form.tsx` — login Supabase.

## Domínio
- `components/artist-dna/onboarding-wizard.tsx` — onboarding/edição Artist DNA (lógica densa, visual parcialmente normalizado).
- `components/public/booking-form.tsx` — pedido público de booking.

## UI primitives (shadcn/Radix adaptados)
- `button`, `card`, `input`, `textarea`, `badge`, `avatar`, `dialog`, `dropdown-menu`, `label`, `progress`, `scroll-area`, `separator`, `sheet`, `skeleton`, `sonner`, `table`, `tabs`, `tooltip`.

## Notas
- Não foram criados componentes `Glass*` duplicados; o sistema foi aplicado por tokens + primitives existentes (abordagem mais segura).
- Próxima extração recomendada (quando houver repetição real): `PageHeader`, `EmptyState`, `StatCard`, `StatusBadge`.
