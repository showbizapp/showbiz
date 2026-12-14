# F8 — Leads/Oportunidades (polimento funcional/UX)

**Data:** 2026-12-14  
**Estado:** concluído (fatia vertical)  
**Escopo:** `/leads`

## Objectivo
Melhorar leitura e gestão de leads no MVP, sem alterar schema, RLS ou lógica de dados.

## Ficheiro alterado
- `app/src/app/leads/page.tsx`

## Mudanças aplicadas
- Resumo local (Total, Novos, Contactados, Fechados).
- `StatusBadge` visual no card do lead.
- Filtro por estado (client-side, sem nova query).
- Hierarquia do card melhorada e acção "Criar booking" mantida visível.
- Estado vazio para filtro sem resultados.

## Não alterado (preservado)
- Criação de lead, actualização de estado, conversão para booking.
- Queries Supabase, payloads, tenant/artist gating, Auth/RLS/rotas.

## Validação
- `npm run type-check` — PASS
- `npm run lint` — PASS
- `npm run build` — PASS
- QA visual (Playwright, localhost:3001, conta teste populada): `data-module="leads"`, 6 superfícies secondary, filtro presente, sem overflow, sem mojibake.
- Capturas: `f64/leads-f8-desktop.png`, `f64/leads-f8-mobile.png`.
