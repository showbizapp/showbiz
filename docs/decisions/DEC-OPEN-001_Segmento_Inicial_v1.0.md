# DEC-OPEN-001: Segmento Inicial do MVP

**Versão:** 1.0  
**Data:** 11/12/2026  
**Status:** ✅ APROVADA — 2026-12-11
**Responsável:** Product / Founder  

---

## Contexto

O ShowBiz precisa definir **qual segmento de utilizador priorizar no MVP** para validar hipóteses, obter tração e construir o produto certo. A especificação (Master Spec §2.3) lista públicos amplos, mas o MVP (Fase 1–6) não consegue servir todos bem simultaneamente.

## Segmentos Candidatos

| Segmento | Perfil | Necessidades Principais | Tamanho Estimado (Angola) | Complexidade MVP |
|----------|--------|------------------------|---------------------------|------------------|
| **A. Artista Independente** | Cantor, DJ, produtor, criador solo — gere a própria carreira | Artist DNA, Content Studio, Calendário, EPK, CRM básico, Propostas PDF, Dashboard | **Maior** — milhares de artistas ativos (UNCTAD: 450+ firms formais + grande informal) | **Baixa** — foco em autogestão, sem equipa complexa |
| **B. Manager / Empresário Individual** | Gere 1–5 artistas, faz booking, negocia, trata finanças | CRM avançado, Pipeline, Sales Agent, Propostas, Finance, Team (permissões), Booking Intelligence | Menor — dezenas de managers profissionais ativos (Agnelo Henriques, Da Banda, + ~8 listados Afrobeats Wire) | **Média** — multi-artista, permissões, fluxos comerciais |
| **C. Agência / Produtora** | Equipa 5+, carteira 10+ artistas, operação estruturada | Team & Operations avançado, Multi-artista consolidado, Workflows, Analytics agregado, Enterprise features | Menor — poucas agências estruturadas (Agnelo Henriques Entertainment = referência) | **Alta** — multi-tenant complexo, roles granulares, relatórios consolidados |

> **Fontes de mercado:** UNCTAD mapping (450+ firms criativas, $662M+ turnover), 6Wresearch Angola Music Market 2025–2031, Afrobeats Wire directory (8 management companies em 694 empresas música), Agnelo Henriques Entertainment (fundada 2015, 1000+ eventos, artistas: Diva Ary, Kyaku Kyadaff, Calado Show).

---

## Análise Comparativa

| Critério | A. Artista Independente | B. Manager Individual | C. Agência |
|----------|------------------------|----------------------|------------|
| **TAM imediato (Angola)** | Alto | Médio | Baixo |
| **Validação rápida** | Sim — onboarding self-serve | Requer piloto assistido | Requer sales enterprise |
| **Complexidade técnica MVP** | Baixa | Média | Alta |
| **Receita por utilizador** | Baixa (plano Starter/Pro) | Média (plano Pro/Business) | Alta (Enterprise) |
| **Ciclo de venda** | Curto (PLG) | Médio | Longo |
| **Retenção natural** | Alta se produto resolver dor diária | Alta se substituir planilhas/WhatsApp | Muito alta (switching cost) |
| **Feedback de produto** | Volume, diversidade de casos | Profundo, casos comerciais reais | Exigente, features enterprise |
| **Risco de "feature creep"** | Baixo | Médio | Alto |
| **Alinhamento "Sua Carreira. Seu Negócio."** | **Máximo** — artista no centro | Bom — manager serve artista | Parcial — foco em operação |

---

## Recomendação: **Segmento A — Artista Independente (com "Manager Mode" opcional)**

### Porquê

1. **Maior TAM validável** — milhares de artistas vs. dezenas de managers/agências
2. **Product-Led Growth natural** — onboarding self-serve, ativação sem sales touch
3. **MVP mais simples** — single-tenant (um artista = um workspace), sem permissões complexas Fase 1
4. **Feedback real de uso diário** — Content Studio, Calendário, EPK, AI Career Manager usados *pelo próprio artista*
5. **Identidade de marca** — "Sua Carreira. Seu Negócio." fala *diretamente* ao artista
6. **Base para upsell** — artista cresce → contrata manager → convida para workspace → upgrade para plano Business

### Como endereçar Managers/Agências no MVP (sem os priorizar)

| Feature | Implementação MVP | Evolução Pós-MVP |
|---------|-------------------|------------------|
| **Convite de colaborador** | Owner convida 1 "Manager" com papel `manager` (permissões: CRM, Propostas, Booking, Finance read/write; Artist DNA read; Content/EPK read) | Papéis granulares, múltiplos colaboradores, Agency dashboard |
| **Multi-artista** | **Não no MVP** — cada artista tem conta própria | Agency workspace: visão consolidada, switching entre artistas |
| **Facturação consolidada** | Não | Plano Agency: fatura única, gestão centralizada |

> **Regra:** O MVP serve o **artista**. O manager é um *convidado* no workspace do artista. Isto mantém arquitetura simples (single artist = single tenant) e evita complexidade multi-artista Fase 1.

---

## Critérios de Decisão (para aprovação)

- [x] Confirmar: MVP foca em **Artista Independente** como utilizador principal
- [x] Confirmar: Manager é **convidado** (papel `manager` básico), não utilizador principal
- [x] Confirmar: **Multi-artista / Agency workspace** fica para Fase 9+ (Team & Operations avançado)
- [ ] Definir: Papel `manager` permissões exatas no MVP (ver matriz abaixo)

---

## Matriz de Permissões MVP — Papel `manager` (Proposta)

| Módulo | Owner (Artista) | Manager (Convidado) |
|--------|-----------------|---------------------|
| Artist DNA | CRUD + Visibilidade | Read + Sugestão edição |
| AI Career Manager | Chat, Planos, Aprovações | Chat (contexto), Cria tarefas, **Sem aprovação final** |
| Content Studio | CRUD, Aprovação final | Cria/edita rascunhos, **Sem publicar/agendar** |
| Calendário Editorial | CRUD, Aprovação | Cria/edita, **Sem aprovar/publicar** |
| Media Library | CRUD | Upload, Read |
| EPK Studio | CRUD, Publicar, PDF | Edita conteúdo, **Sem publicar/gerar link** |
| Booking Intelligence | CRUD, Converter leads | CRUD leads, Pesquisa, Qualificação |
| CRM | CRUD | CRUD (owner vê tudo) |
| Sales Agent | Aprova propostas, Envia | Prepara propostas, **Sem aprovar/enviar** |
| Finance & Contracts | CRUD, Assina | Read + Regista receitas/despesas, **Sem assinar** |
| Analytics | Dashboard completo | Dashboard completo |
| Team & Operations | Convida, Remove, Altera papéis | **Não acessa** |
| Automations | Cria, Ativa, Aprova | Cria rascunho, **Sem ativar** |
| Settings | Todos | Integrações (read), Notificações (próprias) |

---

## Próximos Passos se Aprovado

1. Atualizar `Decision Log` — DEC-OPEN-001 = **APPROVED**
2. Ajustar `PRDs` — priorizar fluxos artista, simplificar Team & Operations MVP
3. Ajustar `Arquitetura Técnica` — single artist = single tenant Fase 1; multi-artista = feature flag Fase 9
4. Definir onboarding: artista cria conta → opcional convida manager na Etapa 9 (IA e permissões)

---

## Decisão Final

| Campo | Valor |
|-------|-------|
| **Decisão** | [x] Aprovado — Segmento A (Artista Independente) com Manager Mode opcional |
| **Data** | 2026-12-11 |
| **Aprovado por** | _________________________ |
| **Observações** | _______________________________________________ |