# DEC-OPEN-009: Escopo Final do MVP

**Versão:** 1.0  
**Data:** 11/12/2026  
**Status:** ✅ APROVADA — 2026-12-11
**Responsável:** Product / Founder  
**Dependências:** DEC-OPEN-001 (segmento), DEC-OPEN-004 (pagamentos)  

---

## Contexto

Este documento define o **escopo congelado do MVP** do ShowBiz: funcionalidades, orçamento estimado, equipa necessária, prazo e critérios de lançamento. Baseia-se na Master Spec §19 (priorização MVP), nos PRDs (prioridades P0/P1/P2) e nas decisões anteriores.

---

## 1. Escopo do MVP — Funcionalidades

### 1.1. FASE 1 — Fundação Técnica (Semana 1–3)

| # | Funcionalidade | Prioridade | Critério de Aceitação |
|---|---------------|------------|----------------------|
| 1.1 | Repositório + monorepo (Next.js 15 + TypeScript strict) | P0 | `npm run dev` + build production funcionam |
| 1.2 | Supabase project (staging + produção) | P0 | Conexão, migrations aplicadas |
| 1.3 | Autenticação (email/senha + magic link) | P0 | Registo, login, logout, reset password, email confirmação |
| 1.4 | Multi-tenancy (tenant = artista individual) | P0 | Tenant criado no registo, associação user↔tenant |
| 1.5 | RLS policies em todas as tabelas | P0 | Teste: tenant A não lê/escreve dados de tenant B (automatizado) |
| 1.6 | Papéis base (owner, manager) | P0 | Permissões verificadas no backend (não só UI) |
| 1.7 | Supabase Storage (uploads privados, signed URLs) | P0 | Upload imagem/foto perfil, validação tipo/tamanho |
| 1.8 | Auditoria (audit_logs) | P0 | Log automático em ações sensíveis (login, edits, aprovações) |
| 1.9 | Layout global (sidebar 16 itens + topbar + responsivo) | P0 | Navegação funciona desktop + mobile, Tahoe 26 tokens |
| 1.10 | Dashboard Overview (estado vazio) | P0 | Saudação, placeholders, sem dados fictícios |
| 1.11 | Design System base (tokens + componentes shadcn customizados) | P0 | 20+ componentes (Button, Card, Input, Dialog, Table, Tabs, Toast...) |
| 1.12 | Testes base (Vitest + Playwright) + CI/CD (GitHub Actions) | P0 | Pipeline verde: lint, typecheck, unit, integration RLS, e2e smoke |

**Critério de conclusão Fase 1:** Utilizador regista-se, entra, vê dashboard vazio, dados isolados por tenant verificados por testes.

---

### 1.2. FASE 2 — Artist DNA + Onboarding (Semana 4–6)

| # | Funcionalidade | Prioridade | Critério de Aceitação |
|---|---------------|------------|----------------------|
| 2.1 | Onboarding wizard 10 etapas (save & resume) | P0 | Artista completa em <15 min, retoma onde parou |
| 2.2 | Etapa 1: Conta (nome, email, telefone +244, password, termos) | P0 | Validação telefone Angola, aceite termos obrigatório |
| 2.3 | Etapa 2: Tipo perfil (individual, banda, DJ, produtor, criador) | P0 | Condiciona campos subsequentes |
| 2.4 | Etapa 3: Identidade (nome artístico, foto, localização, género musical) | P0 | Upload foto, lista géneros Angola (kizomba, semba, kuduro...) |
| 2.5 | Etapa 4: Percurso (bio curta/média/completa, história, lançamentos) | P0 | Campos text/textarea, autosave |
| 2.6 | Etapa 5: Presença digital (redes sociais, streaming, website) | P0 | URLs validadas, ícones plataformas |
| 2.7 | Etapa 6: Objetivos (multi-select: crescer redes, promover, espetáculos...) | P0 | Mín. 1 objetivo — alimenta AI Career Manager |
| 2.8 | Etapa 7: Dados comerciais (contacto, cachê opcional, área geográfica) | P0 | Cachê em AOA, províncias Angola |
| 2.9 | Etapa 8: Materiais (fotos, vídeos, logo, música, rider, docs) | P0 | Upload múltiplo, organização por tipo, media library |
| 2.10 | Etapa 9: IA e permissões (o que IA pode fazer automaticamente) | P0 | Toggles por categoria (preparar conteúdo, pesquisar, enviar...) |
| 2.11 | Etapa 10: Plano inicial IA (resumo perfil, 3–5 prioridades) | P0 | IA gera plano, artista aprova/edita |
| 2.12 | Página de perfil (visualização Artist DNA) | P0 | Render completo, edit inline, histórico alterações |
| 2.13 | Controlo de visibilidade (privado/equipa/público por campo) | P0 | Toggle por secção, aplicado em EPK/export |
| 2.14 | Estados de completude (incompleto/em revisão/completo) | P0 | Badge + checklist, incentiva preenchimento |

**Critério de conclusão Fase 2:** Artista completa onboarding, perfil isolado por tenant, IA usa dados reais, utilizador controla visibilidade.

---

### 1.3. FASE 3 — AI Career Manager Básico (Semana 7–9)

| # | Funcionalidade | Prioridade | Critério de Aceitação |
|---|---------------|------------|----------------------|
| 3.1 | Serviço seguro de LLM (API key server-side, rate limit, budget) | P0 | Chave nunca exposta, limites por tenant, logs de custo |
| 3.2 | Contexto por artista (Artist DNA injetado, dados autorizados apenas) | P0 | IA responde com base no perfil, não inventa factos |
| 3.3 | Conversação (chat UI, histórico persistido, streaming) | P0 | Resposta <5s, streaming visível, histórico navegável |
| 3.4 | Criação de tarefas a partir de conversa | P0 | IA extrai ações → tarefas com título, prazo, responsável |
| 3.5 | Criação de planos de ação (multi-tarefa, dependências simples) | P0 | IA propõe plano, artista aprova/edita/rejeita |
| 3.6 | Aprovação humana (nenhuma ação externa automática no MVP) | P0 | IA só sugere; execução sempre manual; toggle permissões respeitado |
| 3.7 | Histórico de execução (ai_runs, ai_tasks) | P0 | Auditável: prompt, resposta, tokens, custo, timestamp |
| 3.8 | Limites de utilização (por plano: mensagens/dia, tokens/mês) | P0 | Erro amigável ao atingir limite, upgrade prompt |
| 3.9 | Prevenção de alucinações (instruções de sistema estritas) | P0 | Testes: IA não inventa prémios, números, parcerias |
| 3.10 | Resumo diário/semanal da carreira (opcional, notificação in-app) | P1 | LLM gera resumo de tarefas/prazos/progresso |

**Critério de conclusão Fase 3:** IA conhece apenas contexto autorizado, respostas contextualizadas, tarefas criadas e acompanhadas, ações externas nunca executadas sem autorização explícita.

---

### 1.4. FASE 4 — Content Studio + Calendário + Media Library (Semana 10–13)

| # | Funcionalidade | Prioridade | Critério de Aceitação |
|---|---------------|------------|----------------------|
| 4.1 | Media Library (upload, pastas/álbuns, tags, busca, preview) | P0 | Imagens/vídeos/áudio/docs, drag-drop, limites por plano |
| 4.2 | Projetos de conteúdo (criar, editar, estados: rascunho→revisão→aprovado) | P0 | Workflow de estados claro, transições validadas |
| 4.3 | Gerador de textos IA (legendas, posts, bios, adaptação multi-plataforma) | P0 | Consome Artist DNA, tom de voz configurável, versões |
| 4.4 | Gerador de roteiros IA (reels, stories, vídeos curtos) | P0 | Estrutura: hook, desenvolvimento, CTA |
| 4.5 | Histórico de versões + aprovação | P0 | Rollback, diff visual, quem aprovou quando |
| 4.6 | Calendário editorial (mensal/semanal, drag-drop, visão por canal) | P0 | Agendar conteúdo em data/hora, ver estados |
| 4.7 | Agendamento interno (lembretes in-app + email) | P0 | Notificação no dia/hora, sem publicação automática |
| 4.8 | Campanhas (agrupar conteúdos, objetivo, período) | P1 | Agrupamento, progresso, métricas agregadas |
| 4.9 | Biblioteca de modelos/templates | P1 | Templates por tipo (lançamento, espetáculo, bastidores) |

> **Nota:** **Publicação automática em redes sociais fica FORA do MVP** (ver DEC-OPEN-006 pendente). O fluxo é: conteúdo aprovado → agendado → lembrete → publicação manual com copy-pronto + download media.

**Critério de conclusão Fase 4:** Artista cria/aprova conteúdo, calendário com estados corretos, sem promessa de publicação automática.

---

### 1.5. FASE 5 — EPK Studio (Semana 14–16)

| # | Funcionalidade | Prioridade | Critério de Aceitação |
|---|---------------|------------|----------------------|
| 5.1 | Editor de EPK (estrutura drag-drop ou seções fixas) | P0 | Seções: bio, fotos, discografia, vídeos, links, contatos, rider |
| 5.2 | Associação automática ao Artist DNA | P0 | Mudanças no perfil propõem atualização do EPK |
| 5.3 | Biografia assistida por IA (gerar/refinar) | P0 | Consome Artist DNA, editável, não inventa factos |
| 5.4 | Modelos visuais (2–3 templates) | P0 | Responsivos, Tahoe 26, personalizáveis (cores/logo) |
| 5.5 | EPK Web (página pública partilhável) | P0 | URL tipo `epk.showbiz.ao/{slug}`, otimizada mobile, SEO básico |
| 5.6 | EPK PDF (geração server-side) | P0 | PDF profissional, download, branding artista |
| 5.7 | Controlo de visibilidade (o que é público) | P0 | Toggle por seção, preview antes de publicar |
| 5.8 | Links partilháveis + QR code | P0 | Link curto, QR para materiais impressos |
| 5.9 | Versões do EPK | P0 | Histórico, restaurar versão anterior |
| 5.10 | Métricas básicas (visualizações, downloads) | P1 | Contagem anónima, dashboard simples |

**Critério de conclusão Fase 5:** EPK Web + PDF gerados, artista controla conteúdo público, atualizações sem reconstrução manual.

---

### 1.6. FASE 6 — CRM Básico + Propostas PDF (Semana 17–19)

| # | Funcionalidade | Prioridade | Critério de Aceitação |
|---|---------------|------------|----------------------|
| 6.1 | Organizações (promotores, espaços, marcas) | P0 | CRUD, tipo, localização, notas |
| 6.2 | Contactos (pessoas nas organizações, WhatsApp/email) | P0 | CRUD, validação +244, associação a organização |
| 6.3 | Oportunidades/Leads (registo manual, pipeline kanban) | P0 | Estados: Novo→Qualificado→Proposta→Negociação→Ganho/Perdido |
| 6.4 | Fonte e proveniência do lead | P0 | Obrigatório: fonte (indicado, evento, pesquisa, inbound) |
| 6.5 | Atividades/histórico por lead | P0 | Timeline: chamadas, mensagens, reuniões, notas |
| 6.6 | Tarefas de seguimento (lembretes) | P0 | Tarefa com prazo, notificação, associação ao lead |
| 6.7 | Deteção de duplicados (nome+contacto fuzzy) | P0 | Aviso ao criar duplicado provável |
| 6.8 | Propostas comerciais em PDF | P0 | Template com dados Artist DNA, cachê, condições, branding |
| 6.9 | Aprovação de proposta (owner aprova antes de "enviar"/marcar enviada) | P0 | Estado: rascunho→revisão→aprovada→enviada |
| 6.10 | Registo de envio manual (WhatsApp/email — fora da plataforma) | P0 | Marcar como enviada + data + canal (registo apenas) |
| 6.11 | Conversão lead ganho → evento/agenda | P1 | Cria evento no calendário, gera tarefas logísticas |

**Critério de conclusão Fase 6:** Artista gere oportunidades, cada contacto tem fonte e estado, dados incertos identificados, propostas geradas com dados corretos.

---

### 1.7. Transversal ao MVP (Todas as Fases)

| # | Funcionalidade | Prioridade |
|---|---------------|------------|
| T.1 | Centro de notificações in-app (badge, lista, marcar lida) | P0 |
| T.2 | Sistema de tarefas (responsável, prazo, estado, associação módulo) | P0 |
| T.3 | Settings (perfil utilizador, notificações, segurança/senha, plano) | P0 |
| T.4 | Auditoria visível (últimas ações no Settings) | P1 |
| T.5 | Internacionalização preparada (pt-AO default, estrutura i18n) | P1 |
| T.6 | Modo claro/escuro | P1 |
| T.7 | PWA básico (installable, offline shell) | P2 |

---

### 1.8. ❌ FORA DO MVP (Explícito)

| Funcionalidade | Razão |
|---------------|-------|
| Publicação automática em redes sociais | DEC-OPEN-006 pendente (APIs), complexidade OAuth |
| Integração WhatsApp Business | DEC-OPEN-005 pendente; Fase 7 no roadmap |
| Pesquisa automática de eventos (Booking Intelligence IA) | Fase 6+ — MVP tem CRM manual |
| Sales Agent com envio automático | Fase 7 — MVP regista envios manualmente |
| Sponsorship Hub | Fase 8 |
| Financeiro avançado (relatórios, orçamentos) | Fase 9 — MVP regista apenas cachês/opportunities |
| Gestão de contratos completa | Fase 9 — MVP anexa docs a leads |
| Automation Center (workflows) | Fase 10 |
| Analytics avançado (métricas sociais agregadas) | Fase 10 — depende de integrações |
| Team & Operations completo (multi-papéis, convites avançados) | Apenas papel `manager` básico (DEC-OPEN-001) |
| Multi-artista / Agency workspace | Fase 9+ (DEC-OPEN-001) |
| App móvel nativa | Pós-MVP (PWA básico no MVP) |
| Marketplace / Portal promotores | Visão futura (Master Spec §25) |

---

## 2. Equipa Necessária (Estimativa MVP — ~19 semanas)

### 2.1. Cenário Mínimo (2 pessoas)

| Papel | Responsabilidade | Dedicação |
|-------|------------------|-----------|
| **Full-stack Lead** (ou Claude Code como acelerador) | Fases 1–6 end-to-end, arquitetura, IA | 100% |
| **Product/Designer** | Wireframes, design system, QA, testes com artistas, priorização | 50–100% |

> **Com Claude Code:** 1 dev + 1 product consegue entregar o MVP; a IA acelera implementação, testes e documentação. Recomendado revisão humana em security/RLS/payments.

### 2.2. Cenário Ideal (4 pessoas)

| Papel | Responsabilidade | Dedicação |
|-------|------------------|-----------|
| **Tech Lead / Full-stack Sênior** | Arquitetura, RLS, segurança, code review | 100% |
| **Full-stack Dev** | Features, integrações, testes | 100% |
| **Designer UI/UX** | Design system, wireframes, componentes, validação | 100% |
| **Product Manager** | Backlog, entrevistas artistas, QA, beta pilot | 100% |

### 2.3. Externos (Pontuais)

| Serviço | Quando |
|---------|--------|
| Contabilista/fiscalista Angola | Antes de billing (Fase 6/7) |
| Jurista (termos, privacidade, contratos) | Antes do beta (Fase 11) |
| Especialista BNA/payments | Na validação PayPay |

---

## 3. Orçamento Estimado (MVP — 19 semanas)

### 3.1. Infraestrutura

| Item | Custo Mensal | Total 19 semanas (~4.5 meses) |
|------|-------------|-------------------------------|
| Supabase Pro (staging + prod) | $25 × 2 = $50 | ~$225 |
| Vercel Pro (deploy) | $20 | ~$90 |
| LLM API (Claude/GPT — custos IA por uso) | $100–300 | ~$450–1.350 |
| Email transacional (Resend/Postmark) | $10–20 | ~$45–90 |
| Domínio + DNS | ~$5/mês | ~$25 |
| Monitorização (Sentry free tier + betterstack) | $0–25 | ~$0–110 |
| **Subtotal infra** | | **~$835–1.890** |

### 3.2. Equipa (se contratada — valores mercado Angola/Luanda, referência)

| Perfil | Salário Mensal (estimativa Kz) | Total 4.5 meses |
|--------|-------------------------------|-----------------|
| Tech Lead sênior | 800.000–1.500.000 Kz | 3.6–6.75M Kz |
| Full-stack dev | 500.000–900.000 Kz | 2.25–4.05M Kz |
| Designer | 400.000–700.000 Kz | 1.8–3.15M Kz |
| PM | 500.000–800.000 Kz | 2.25–3.6M Kz |
| **Equipa completa (cenário ideal)** | | **~10–17.5M Kz (~$11–19k)** |

> **Alternativa solo + Claude Code:** custo marginal baixíssimo em equipa; investimento principal = tempo do founder + ~$20–70/mês em créditos Claude.

### 3.3. Externos

| Serviço | Custo Estimado |
|---------|----------------|
| Consultoria fiscal Angola | 200.000–500.000 Kz |
| Jurista (termos/privacidade) | 300.000–800.000 Kz |
| **Subtotal externos** | **~0.5–1.3M Kz** |

### 3.4. Total MVP

| Cenário | Estimativa |
|---------|-----------|
| **Solo founder + Claude Code** | ~$900–2.000 (infra+IA+externos) + tempo |
| **Equipa mínima (2)** | ~5–9M Kz total |
| **Equipa ideal (4)** | ~11–19M Kz total |

---

## 4. Cronograma (19 semanas ≈ 4.5 meses)

```
Semana:  1  2  3  4  5  6  7  8  9  10 11 12 13 14 15 16 17 18 19
Fase 1:  ██ ██ ██
Fase 2:           ██ ██ ██
Fase 3:                    ██ ██ ██
Fase 4:                             ██ ██ ██ ██
Fase 5:                                         ██ ██ ██
Fase 6:                                               ██ ██ ██
Beta prep:                                                    ▓▓
```

**Marcos (milestones):**
- **M1 (fim semana 3):** Fundação pronta — auth, RLS testado, layout, dashboard
- **M2 (fim semana 6):** Onboarding completo + Artist DNA
- **M3 (fim semana 9):** AI Career Manager funcional
- **M4 (fim semana 13):** Content Studio + Calendário + Media
- **M5 (fim semana 16):** EPK Studio (web + PDF)
- **M6 (fim semana 19):** CRM + Propostas → **MVP FEATURE-COMPLETE**

---

## 5. Critérios de Lançamento do MVP (Go/No-Go)

### 5.1. Técnicos (obrigatórios)

- [ ] Fluxos críticos e2e testados e passando (registo→onboarding→IA→conteúdo→EPK→CRM)
- [ ] **Isolamento multi-tenant verificado por testes automatizados** (RLS)
- [ ] Auditoria a funcionar em ações sensíveis
- [ ] Backups automáticos + teste de restauro executado
- [ ] Performance: páginas principais <3s em 3G (throttled)
- [ ] Zero vulnerabilidades críticas/altas (audit dependências + Supabase)
- [ ] Rate limiting e validação de inputs em todas as rotas

### 5.2. Produto (obrigatórios)

- [ ] 5–10 artistas-piloto completam onboarding sem assistência
- [ ] ≥3 artistas-piloto criam e aprovam conteúdo com IA
- [ ] ≥2 artistas-piloto geram EPK e partilham link
- [ ] NPS ≥ 30 no grupo piloto (ou qualitativo muito positivo)
- [ ] Documentação do utilizador (guia rápido, FAQ)

### 5.3. Legal / Negócio (obrigatórios)

- [ ] Termos de uso + Política de privacidade publicados (revisados por jurista)
- [ ] Conformidade fiscal definida com contabilista
- [ ] Plano de preços definido e comunicado (decisão DEC-OPEN-002 pendente — **pode lançar em beta gratuito/preço fundador**)
- [ ] Processo de incidentes e suporte definido (email + WhatsApp manual)

---

## 6. Métricas de Sucesso do MVP (Primeiros 90 dias pós-lançamento)

| Métrica | Alvo |
|---------|------|
| Artistas registados | 100 |
| Ativação (onboarding completo) | ≥40% |
| Artistas com IA usada semanalmente | ≥25% |
| EPKs criados | ≥30 |
| Leads registados no CRM | ≥200 (agregado) |
| Retenção semanal (W4) | ≥20% |
| Artistas dispostos a pagar (beta pago) | ≥10 |

---

## 7. Decisão Final

| Campo | Valor |
|-------|-------|
| **Escopo MVP** | [x] Aprovado — Fases 1–6 conforme definido acima |
| **Cronograma** | [x] 19 semanas (ajustável ±2 semanas) |
| **Cenário de execução** | [x] Solo + Claude Code / [ ] Equipa mínima / [ ] Equipa ideal |
| **Data** | 2026-12-11 |
| **Aprovado por** | _________________________ |
| **Observações** | _______________________________________________ |

---

## Próximos Passos se Aprovado

1. Atualizar `Decision Log` — DEC-OPEN-009 = **APPROVED**
2. Congelar backlog MVP (criar issues/tasks por fase)
3. Iniciar Fase 1 imediatamente (repo, Next.js, Supabase, design tokens)
4. Definir DEC-OPEN-002 (pricing) em paralelo — necessário antes do Fim do MVP
5. Recrutar 5–10 artistas-piloto desde a Fase 2 (feedback contínuo)