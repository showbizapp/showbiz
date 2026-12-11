# Resumo do Estado Atual — ShowBiz

**Versão:** 1.1  
**Data:** 11 de Dezembro de 2026  
**Estado:** Fase 1 Concluída — Fundação técnica implementada  
**Próxima fase:** Fase 2 — Artist DNA e Onboarding  

---

## 📋 Visão Geral

O **ShowBiz** é uma plataforma tecnológica 100% angolana de gestão inteligente de carreiras artísticas. Slogan oficial: **"Sua Carreira. Seu Negócio."**

O produto centraliza em 12 módulos integrados a gestão completa da carreira artística, apoiada por um orquestrador de agentes de IA especializados.

---

## 📁 Estrutura de Documentação (Origem)

| Arquivo | Localização Atual | Descrição |
|---------|-------------------|-----------|
| `00_LEIA-ME.md` | `docs/estado-atual/` | Visão geral do projeto, 5 documentos base, convenções, direção visual (macOS Tahoe 26) |
| `01_Project_Instructions_Claude.md` | `docs/estado-atual/` | Instruções completas para Claude: identidade, papel, contexto Angola, hierarquia de verdade, princípios de produto, regras de IA, instruções técnicas/UX/pesquisa/entrega/qualidade |
| `02_Master_Specification.md` | `docs/estado-atual/` | Especificação mestre completa (2.166 linhas): visão, identidade, problema, objetivos, Artist DNA, 12 módulos detalhados, arquitetura IA, WhatsApp, CRM, UX/navegação, onboarding, fluxos completos, arquitetura técnica, modelo de dados, segurança, integrações, modelo de negócio, roadmap 11 fases, MVP, requisitos não-funcionais, governança, entregáveis, critérios de aceitação, riscos, visão futura, checklist |
| `03_PRDs_e_Especificacoes.md` | `docs/prds/` | PRDs por módulo com prioridades P0/P1/P2, critérios de aceitação, corte MVP, modelos de estado comuns, métricas, decisões em aberto, template PRD |
| `04_Documentacao_Tecnica.md` | `docs/architecture/` | Arquitetura técnica: princípios, stack, diagrama lógico, multi-tenancy/RLS, domínios de dados/entidades, contratos API, camada IA, integrações externas, segurança/privacidade, qualidade/testes/CI/CD, ambientes, configuração Angola, checklist prontidão lançamento, decisões técnicas pendentes |
| `05_Decision_Log.md` | `docs/decisions/` | Registo de decisões: 7 aprovadas (DEC-001 a DEC-007), 4 propostas técnicas (DEC-P001 a DEC-P004), 9 em aberto (DEC-OPEN-001 a DEC-OPEN-009), template |

> **Nota:** Os arquivos `ShowBiz_Master_Specification_v1.0.md` e `ShowBiz_Project_Instructions.md` na raiz são versões duplicadas/antigas e foram movidos para `docs/archive/`.

---

## 🏗️ 12 Módulos Principais

| # | Módulo | Descrição Resumida |
|---|--------|-------------------|
| 01 | **Artist DNA** | Perfil inteligente central do artista (identidade, biografia, repertório, objetivos, dados comerciais, rider, preferências) |
| 02 | **AI Career Manager** | Orquestrador central: conversação contextual, planeamento, tarefas, delegação a agentes especializados |
| 03 | **Social Media Manager** | Gestão unificada de redes sociais (Instagram, Facebook, TikTok, YouTube), calendário editorial, agendamento, métricas |
| 04 | **AI Content Studio** | Geração de ideias, textos, roteiros, cartazes, capas, materiais de lançamento, biblioteca de modelos e media |
| 05 | **Booking Intelligence** | Descoberta de oportunidades de atuação (festivais, eventos corporativos, hotéis, casas de espetáculos, etc.) |
| 06 | **AI Sales Agent** | Preparação/envio de propostas, gestão de respostas, negociações, CRM comercial, WhatsApp/e-mail |
| 07 | **EPK Studio** | Press kits profissionais (Web, PDF, Comercial, Patrocínio) gerados a partir do Artist DNA |
| 08 | **Sponsorship Hub** | Identificação de marcas compatíveis, pacotes de patrocínio, propostas, acompanhamento de contrapartidas |
| 09 | **Finance & Contracts** | Receitas, despesas, cachês, adiantamentos, comissões, orçamentos, contratos, documentos, moeda AOA |
| 10 | **Analytics & Intelligence** | Indicadores de crescimento, alcance, engagement, receita por atividade, recomendações acionáveis |
| 11 | **Team & Operations** | Gestão de equipa com papéis/permissões (Owner, Manager, Booking, Social, Producer, Press, Finance, Limited) |
| 12 | **Automation Center** | Workflows com gatilhos, condições, ações, aprovações, logs, prevenção de duplicados, limites de frequência |

---

## 🤖 Arquitetura de IA — Orquestração de Agentes

| Agente | Responsabilidade |
|--------|-----------------|
| **ShowBiz AI Orchestrator** (principal) | Interpretar pedidos, consultar Artist DNA, dividir em tarefas, selecionar agentes, coordenar execução, pedir aprovações |
| **Marketing Agent** | Estratégia, posicionamento, campanhas |
| **Content Agent** | Ideias, textos, roteiros, conteúdos |
| **Social Media Agent** | Calendário, publicação, métricas |
| **Booking Agent** | Pesquisa e qualificação de eventos |
| **Sales Agent** | Propostas, contactos, seguimentos |
| **Sponsorship Agent** | Marcas e patrocínios |
| **Press Agent** | Biografias, EPK, apresentações |
| **Finance Agent** | Organização financeira, alertas |
| **Analytics Agent** | Análise de resultados |
| **Operations Agent** | Tarefas, calendário, equipa |

**Regras:** agentes respeitam Artist DNA e permissões; ações externas identificadas antes da execução; não inventam factos; ações sensíveis exigem aprovação; registo auditável.

---

## 🛠️ Stack Tecnológica Definida

| Camada | Tecnologia |
|--------|------------|
| Frontend | Next.js + TypeScript |
| UI | Tailwind CSS + shadcn/ui |
| Backend | Next.js API / serviços dedicados |
| Base de dados | PostgreSQL (via Supabase) |
| Auth | Supabase Auth |
| Storage | Supabase Storage |
| IA | APIs de modelos de linguagem/multimodais |
| Orquestração | Motor de workflows próprio ou ferramenta especializada |
| Automação | n8n ou motor próprio |
| Mensagens | WhatsApp Business Platform |
| E-mail | Serviço/API transacional |
| Pagamentos | Provedores compatíveis com Angola |
| Analytics | Eventos próprios + APIs externas |
| Monitorização | Logs, métricas, alertas |

---

## 🔐 Multi-Tenancy (Requisito Estrutural)

- Isolamento de dados por tenant (artista/banda/organização)
- Row Level Security (RLS) no PostgreSQL
- Verificação de autorização no backend
- Papéis e permissões granulares
- Registos de auditoria
- Testes específicos de isolamento obrigatórios

---

## 🎨 Design System

- **Linguagem visual:** macOS Tahoe 26 adaptada para web (não copiada)
- **Identidade angolana:** cores, tipografia, iconografia, terminologia, ilustrações
- **Requisitos:** WCAG 2.2 AA, responsivo, `prefers-reduced-motion`, fallback opaco para glassmorphism
- **Entregáveis pré-UI:** wireframes baixa fidelidade (16 ecrãs + fluxos onboarding), tokens Tahoe 26, componentes base

---

## 🇦🇴 Contexto Angola (Imutável)

| Aspecto | Definição |
|---------|-----------|
| Moeda principal | AOA (Kz) |
| Fuso horário | Africa/Luanda |
| Idioma | Português (terminologia angolana) |
| Contactos | Formato internacional Angola (+244) |
| Canal comercial prioritário | WhatsApp |
| Pagamentos | Provedores legais em Angola |
| Cidades/Províncias | Polos culturais/económicos principais |

---

## 🗺️ Roadmap — 11 Fases

| Fase | Objetivo | Estado |
|------|----------|--------|
| **Fase 0** | Descoberta e definição (entrevistas, validação, PRD) | **COMPLETA** |
| **Fase 1** | Fundação técnica e identidade (repo, Next.js, Supabase, auth, multi-tenancy, RLS, layout, dashboard, testes) | **CONCLUÍDA** |
| **Fase 2** | Artist DNA e onboarding (formulário 10 etapas, perfil, media, objetivos, comercial, rider, IA review, completude) | **EM ANDAMENTO** |
| **Fase 3** | AI Career Manager (arquitetura IA, conversação, memória, tarefas, planos, aprovações, limites) | Pendente |
| **Fase 4** | Content Studio e Social Media (media library, gerador textos/roteiros, campanhas, calendário, OAuth, agendamento, métricas) | Pendente |
| **Fase 5** | EPK Studio (modelos, editor, biografias IA, Web/PDF, visibilidade, links partilháveis) | Pendente |
| **Fase 6** | Booking e CRM (organizações, contactos, leads, pipeline, qualificação, deduplicação, tarefas) | Pendente |
| **Fase 7** | Sales Agent e WhatsApp (propostas, aprovação, e-mail, WhatsApp Business, respostas, classificação, limites) | Pendente |
| **Fase 8** | Sponsorship Hub (base patrocinadores, compatibilidade, pacotes, apresentações, pipeline, contrapartidas) | Pendente |
| **Fase 9** | Finance, Contracts e Team (receitas/despesas AOA, pagamentos, orçamentos, contratos, alertas, equipa, permissões) | Pendente |
| **Fase 10** | Automation Center e Analytics avançado (workflows, gatilhos, condições, aprovações, relatórios automáticos, recomendações) | Pendente |
| **Fase 11** | Beta, validação e lançamento (artistas-piloto angolanos, onboarding assistido, métricas, segurança, termos, suporte, planos, launch) | Pendente |

---

## ✅ MVP — Funcionalidades Obrigatórias (P0)

1. Registo e autenticação
2. Multi-tenancy e permissões básicas
3. Artist DNA
4. Onboarding (10 etapas)
5. Dashboard Overview
6. AI Career Manager básico (chat contextual, criação tarefas/planos, **sem execução externa**)
7. Content Studio básico (gerador textos/roteiros)
8. Calendário editorial (interno: rascunho → aprovado → agendado)
9. Biblioteca de media
10. EPK Web e PDF
11. CRM básico (organizações, contactos, oportunidades, leads, pipeline manual)
12. Registo manual de oportunidades e contactos
13. Propostas comerciais em PDF (templates, dados Artist DNA, aprovação, download)
14. Notificações e tarefas
15. Auditoria + Settings (logs, preferências, placeholders OAuth)

**Fora do MVP:** publicação social automática avançada, pesquisa web autónoma, WhatsApp integrado, negociação automática, financeiro avançado, marketplace, agentes totalmente especializados, integrações adicionais.

---

## ⚠️ Decisões Críticas Em Aberto (Bloqueadores)

| ID | Decisão | Impacto |
|----|---------|---------|
| **DEC-OPEN-001** | Segmento inicial: artista independente vs. manager vs. agência | Define onboarding, features MVP, pricing |
| **DEC-OPEN-002** | Planos, limites, trial, cobrança em AOA | Modelo de negócio, billing, provider |
| **DEC-OPEN-003** | Matriz final de papéis/permissões | Multi-tenancy, RLS, Team & Operations |
| **DEC-OPEN-004** | **Provedor de pagamentos em Angola** (liquidação AOA, conformidade) | ⚠️ **BLOQUEADOR** Finance & Contracts, subscriptions |
| **DEC-OPEN-005** | **WhatsApp Business provider** (opt-in, templates, custos) | ⚠️ **BLOQUEADOR** Sales Agent, CRM, comunicação |
| **DEC-OPEN-006** | APIs de redes sociais realmente disponíveis/elegíveis | ⚠️ **BLOQUEADOR** Social Media Manager, publishing |
| **DEC-OPEN-007** | Política retenção/exportação/eliminação (LGPD Angola) | Compliance, arquitetura dados |
| **DEC-OPEN-008** | Cloud/região, backups, RPO/RTO, monitorização | Infraestrutura, custos, SLA |
| **DEC-OPEN-009** | **MVP final**: features, orçamento, equipa, prazo, critérios lançamento | **ESCOPO DO QUE SERÁ CONSTRUÍDO NA FASE 1** |

> **Prioridade recomendada:** DEC-OPEN-001, 002, 004, 005, 009 → definem *o quê, para quem, como monetizar, como comunicar, o que construir*.

---

## 📝 Propostas Técnicas Pendentes de Aprovação

| ID | Proposta | Validação Necessária |
|----|----------|---------------------|
| **DEC-P001** | Stack Next.js/TS/Supabase | Equipa conhece? Custos Supabase na região? Limites? |
| **DEC-P002** | Monólito modular | Atende escala esperada? |
| **DEC-P003** | Camada IA (provedores, modelos, custos, eval framework) | Seleção e estratégia |
| **DEC-P004** | Integrações externas (APIs oficiais, elegibilidade Angola, custos, termos) | Validação por integração |

---

## 🎯 Próximos Passos Imediatos (Ordem Sugerida)

```
1. [DECISÃO] Aprovar DEC-OPEN-001 (segmento) + DEC-OPEN-009 (MVP scope)
2. [PESQUISA] Validar DEC-OPEN-004 (pagamentos Angola) + DEC-OPEN-005 (WhatsApp) + DEC-OPEN-006 (APIs sociais)
3. [DECISÃO] Aprovar DEC-OPEN-002 (pricing) + DEC-OPEN-003 (permissões) + DEC-OPEN-007/008
4. [APROVAÇÃO TÉCNICA] Confirmar DEC-P001 a DEC-P004
5. [DESIGN] Wireframes baixa fidelidade + tokens Tahoe 26
6. [SETUP] Repositório, Next.js, Supabase, ambientes, CI/CD
7. [FASE 1] Implementar auth → multi-tenancy → RLS → layout → dashboard
8. [FASE 2] Artist DNA + onboarding completo
9. [FASE 3] AI Career Manager básico
10. [FASE 4] Content Studio + Calendário + Media Library
11. [FASE 5] EPK Studio
12. [FASE 6] CRM básico + Propostas PDF
13. [FASE 11] Beta com artistas-piloto angolanos
```

---

## 📦 Arquivos de Referência Rápida

| Documento | Caminho |
|-----------|---------|
| Master Specification (completa) | `docs/estado-atual/02_Master_Specification.md` |
| PRDs por módulo | `docs/prds/03_PRDs_e_Especificacoes.md` |
| Arquitetura técnica | `docs/architecture/04_Documentacao_Tecnica.md` |
| Decision Log | `docs/decisions/05_Decision_Log.md` |
| Instruções do projeto (Claude) | `docs/estado-atual/01_Project_Instructions_Claude.md` |
| LEIA-ME / Visão geral | `docs/estado-atual/00_LEIA-ME.md` |

---

## 🏷️ Versão e Controle

| Campo | Valor |
|-------|-------|
| **Versão do documento** | 1.0 |
| **Data de criação** | 11/12/2026 |
| **Autor** | Análise consolidada baseada nos 6 documentos fonte |
| **Próxima revisão** | Após aprovação das decisões DEC-OPEN-001, 004, 009 |
| **Estado do projeto** | Fase 0 — Descoberta e definição |

---

**Fim do Resumo do Estado Atual v1.0**