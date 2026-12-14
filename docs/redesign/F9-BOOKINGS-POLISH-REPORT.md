# F9 — Bookings/Pagamentos (polimento funcional/UX)

**Data:** 2026-12-14  
**Estado:** concluído (fatia vertical)  
**Escopo:** `/bookings` + correcção de mojibake em `StatusBadge` (shared).

## Objectivo
Tornar o módulo de Agenda/Bookings mais legível e útil no MVP, sem alterar regras de pagamento, schema, RLS ou lógica de dados.

## Ficheiros alterados
- `app/src/app/bookings/page.tsx`
- `app/src/components/shared/status-badge.tsx` (mojibake)

## Mudanças aplicadas
- **Resumo** (calculado localmente a partir dos bookings carregados): total, confirmados/concluídos, recebido (pago), por receber (exclui reembolsados).
- **Badges visuais** de estado/pagamento (`StatusBadge`) nos cards, mantendo os selects para edição.
- **Copiar referência** (clipboard + toast) quando existe referência.
- Hierarquia do card melhorada: título + badges, meta (hora/local/valor), referência, notas, acções.
- Mojibake corrigido em `StatusBadge` (`Concluído`, `Não pago`).

## Não alterado (preservado)
- Criação de booking, patch de estado/pagamento, geração de referência, marcação de pago.
- `ensurePaymentRecord`, payloads Supabase, tenant/artist gating, Auth/RLS/rotas.
- Sem novas tabelas/queries/campos.

## Validação
- `npm run type-check` — PASS
- `npm run lint` — PASS
- `npm run build` — PASS
- QA visual (Playwright, localhost:3001, conta teste com booking populado): `data-module="bookings"`, 6 superfícies secondary (4 resumo + form + agenda), botão copiar referência presente, badges presentes, sem overflow, sem mojibake.
- Capturas: `f64/bookings-f9-desktop.png`, `f64/bookings-f9-mobile.png`.

## Limites
- Pagamento continua manual por referência (sem gateway). 
- Copy usa `navigator.clipboard` (requer contexto seguro/browser moderno; toast de erro em fallback). 
