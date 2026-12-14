# F10 — Placeholders estratégicos (EPK/Analytics/Settings)

**Data:** 2026-12-14  
**Estado:** concluído

## Objectivo
Tornar as páginas placeholder honestas, úteis e alinhadas ao sistema, sem dados fictícios.

## Ficheiros alterados
- `app/src/app/epk/page.tsx`
- `app/src/app/analytics/page.tsx`
- `app/src/app/settings/page.tsx`

## Mudanças aplicadas
- Conteúdo "Em desenvolvimento" com contexto e próximos blocos previstos.
- Links reais para módulos existentes (Artist DNA, Conteúdos, Dashboard, Bookings, Oportunidades).
- Mojibake corrigido.
- Sem dados fictícios.

## Validação
- `npm run type-check` — PASS
- `npm run lint` — PASS
- `npm run build` — PASS
- QA visual (Playwright, localhost:3001): módulos `epk/analytics/settings` corretos, links presentes, sem overflow, sem mojibake. Capturas: `f64/epk-f10-desktop.png`, `f64/analytics-f10-desktop.png`, `f64/settings-f10-desktop.png`.
