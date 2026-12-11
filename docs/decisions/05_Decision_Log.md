# SHOWBIZ — Decision Log

**Versão:** 1.2 | **Estado:** DEC-OPEN-001/004/009 aprovadas (2026-12-11) | **Slogan:** Sua Carreira. Seu Negócio.

> Este registo separa decisões já explicitamente estabelecidas no projeto de recomendações ainda pendentes. Uma proposta não é uma decisão aprovada. Completar responsável e data efetiva em cada aprovação formal.

## 1. Como registar decisões

Cada entrada deve conter ID, título, estado, data, responsável/aprovador, contexto, decisão, alternativas consideradas, razões, consequências, riscos, documentos afetados e plano de revisão.

Estados: `Proposta`, `Em discussão`, `Aprovada`, `Rejeitada`, `Substituída`.

## 2. Decisões-base explicitamente estabelecidas

### DEC-001 — Identidade e origem angolana
- **Estado:** Aprovada como fundamento do produto
- **Decisão:** O ShowBiz é uma plataforma tecnológica 100% angolana.
- **Razão:** A identidade angolana é parte central do posicionamento e da proposta de valor.
- **Consequências:** Produto, linguagem, operações e prioridades devem considerar a realidade de Angola; internacionalização futura não deve apagar a origem.
- **Documentos:** Master Specification; Project Instructions.

### DEC-002 — Slogan oficial
- **Estado:** Aprovada como fundamento da marca
- **Decisão:** Utilizar exatamente **“Sua Carreira. Seu Negócio.”**
- **Razão:** Identidade verbal oficial definida para o produto.
- **Consequências:** Não variar pontuação nem substituir por slogans alternativos em documentos oficiais.

### DEC-003 — Posicionamento como sistema operativo inteligente
- **Estado:** Aprovada como direção de produto
- **Decisão:** O ShowBiz deve ser concebido como plataforma integrada de gestão inteligente de carreiras artísticas, não apenas como gestor de redes sociais ou chatbot.
- **Consequências:** Os módulos devem trabalhar sobre dados e processos comuns, com o Artist DNA como base.

### DEC-004 — Artist DNA como fonte central de verdade
- **Estado:** Aprovada como princípio funcional
- **Decisão:** O Artist DNA centraliza informação estruturada e autorizada do artista.
- **Consequências:** Os módulos devem reutilizar dados autorizados e preservar origem, visibilidade e atualização; a IA não deve inventar factos.

### DEC-005 — Controlo humano sobre ações sensíveis
- **Estado:** Aprovada como princípio de segurança e operação
- **Decisão:** Ações externas, comerciais, financeiras ou contratuais sensíveis exigem permissões e aprovação humana adequada.
- **Consequências:** Não confirmar bookings, alterar cachês, aceitar contratos, efetuar compromissos ou enviar comunicações sensíveis sem autorização explícita.

### DEC-006 — Realidade operacional angolana
- **Estado:** Aprovada como princípio de localização
- **Decisão:** Considerar AOA/Kz, `Africa/Luanda`, contactos, pagamentos, conectividade, logística, cidades/províncias e canais relevantes em Angola.
- **Consequências:** Fornecedores e integrações só podem ser escolhidos após validar disponibilidade, elegibilidade, custos e requisitos locais.

### DEC-007 — MVP faseado em vez de construir tudo simultaneamente
- **Estado:** Direção recomendada na Master Specification; âmbito final do MVP requer aprovação formal
- **Decisão registada:** A Master Specification propõe um MVP faseado e priorizado.
- **Atenção:** A lista final de funcionalidades, datas e orçamento do MVP ainda deve ser aprovada explicitamente.

## 3. Propostas técnicas ainda não aprovadas

### DEC-P001 — Stack Next.js + TypeScript + PostgreSQL/Supabase
- **Estado:** Proposta técnica
- **Proposta:** Next.js/TypeScript no frontend e PostgreSQL; Supabase como opção para Auth, Storage e RLS.
- **Razão:** Stack de referência descrita na documentação do projeto.
- **Pendências:** validar equipa, custos, região, requisitos de segurança, limites, portabilidade e operação.

### DEC-P002 — Monólito modular inicial
- **Estado:** Proposta técnica
- **Proposta:** Começar com monólito modular e separar serviços apenas quando houver necessidade comprovada.
- **Pendências:** confirmar escala esperada, equipa, requisitos de deploy e integração.

### DEC-P003 — Orquestrador de IA com ferramentas allowlisted
- **Estado:** Proposta de arquitetura alinhada com princípios aprovados
- **Proposta:** Um orquestrador central coordena capacidades/agentes especializados através de ferramentas com schemas e permissões explícitas.
- **Pendências:** selecionar fornecedores/modelos, estratégia de avaliação, custos, logging e limites de contexto.

### DEC-P004 — Integrações por adaptadores
- **Estado:** Proposta técnica
- **Proposta:** Isolar redes sociais, WhatsApp, e-mail e pagamentos em adaptadores independentes.
- **Pendências:** validar APIs oficiais, elegibilidade angolana, custos, termos e suporte.

## 4. Decisões pendentes de produto e negócio

| ID | Tema | Estado | O que precisa ser decidido |
|---|---|---|---|
| DEC-OPEN-001 | Segmento inicial | **APROVADA (2026-12-11)** | Artista Independente + Manager Mode opcional — ver `DEC-OPEN-001_Segmento_Inicial_v1.0.md` |
| DEC-OPEN-002 | Planos e preços | Em aberto | Modelo de subscrição, limites, trial e cobrança em Angola |
| DEC-OPEN-003 | Papéis e permissões | Em aberto | Matriz final por workspace e módulo (parcialmente proposta em DEC-OPEN-001) |
| DEC-OPEN-004 | Pagamentos | **APROVADA (2026-12-11)** | PayPay (principal) + MULTICAIXA manual (fallback), recorrência manual c/ lembretes no MVP — ver `DEC-OPEN-004_Pagamentos_Angola_v1.0.md` |
| DEC-OPEN-005 | WhatsApp | Em aberto | Provedor, opt-in, templates, custos e regras operacionais |
| DEC-OPEN-006 | Redes sociais | Em aberto | Plataformas e operações autorizadas por API |
| DEC-OPEN-007 | Privacidade e retenção | Em aberto | Retenção, exportação, eliminação e responsabilidades legais |
| DEC-OPEN-008 | Infraestrutura | Em aberto | Cloud, região, backups, RPO/RTO e monitorização |
| DEC-OPEN-009 | MVP final | **APROVADA (2026-12-11)** | Fases 1–6, 19 semanas, critérios Go/No-Go, orçamento por cenário — ver `DEC-OPEN-009_MVP_Final_v1.0.md` |

## 4.1. Documentos de decisão detalhados (APROVADOS em 2026-12-11)

| Documento | Decisão | Recomendação Central | Estado |
|-----------|---------|---------------------|--------|
| `docs/decisions/DEC-OPEN-001_Segmento_Inicial_v1.0.md` | Segmento inicial | **Artista Independente** como utilizador principal; manager = convidado (papel básico); multi-artista/agency → Fase 9+ | ✅ APROVADA |
| `docs/decisions/DEC-OPEN-004_Pagamentos_Angola_v1.0.md` | Pagamentos Angola | **PayPay** (PSP principal, líder KWiK, API moderna) + **referência MULTICAIXA** (fallback universal); liquidação 100% AOA; recorrência manual com lembretes 7/3/1 dias no MVP; esquema SQL `plans/subscriptions/invoices/payment_events` incluído | ✅ APROVADA |
| `docs/decisions/DEC-OPEN-009_MVP_Final_v1.0.md` | Escopo MVP | **Fases 1–6** (fundação → Artist DNA → AI Career Manager → Content Studio/Calendário/Media → EPK → CRM/Propostas); **19 semanas**; 3 cenários de equipa/orçamento; critérios Go/No-Go técnicos+produto+legal; métricas 90 dias | ✅ APROVADA |

## 5. Registo de novas decisões — modelo

```markdown
### DEC-XXX — [Título curto]
- **Estado:** Proposta / Em discussão / Aprovada / Rejeitada / Substituída
- **Data:** AAAA-MM-DD
- **Responsável:** [nome/função]
- **Aprovador:** [nome/função, se aplicável]
- **Contexto:** [problema ou oportunidade]
- **Decisão:** [formulação clara e verificável]
- **Alternativas consideradas:** [opções]
- **Razões:** [porquê]
- **Consequências:** [impactos no produto, tecnologia, custo e operação]
- **Riscos e mitigação:** [riscos]
- **Documentos afetados:** [ficheiros/secções]
- **Revisão:** [data ou condição para reavaliar]
```

## 6. Regra de alteração

Uma decisão aprovada não deve ser apagada quando mudar. Criar uma nova entrada que a substitua, indicar a relação entre IDs, explicar a mudança e atualizar os documentos afetados. Manter histórico suficiente para compreender como e por que o produto evoluiu.

## DEC-006 — Linguagem visual e direção UI/UX
- **Estado:** Aprovada
- **Data:** 2026-12-11
- **Decisão:** Todo o Design, wireframe e UI/UX do ShowBiz seguirá a linguagem visual do macOS Tahoe 26, reinterpretada para web e combinada com a identidade própria do ShowBiz.
- **Abrangência:** Dashboard, navegação, módulos, onboarding, formulários, tabelas, calendários, gráficos, modais, notificações e interfaces responsivas.
- **Princípios:** profundidade, camadas, translucidez seletiva, cantos suaves, tipografia limpa, ícones consistentes e motion discreto.
- **Limites:** não copiar ativos/interface proprietários da Apple; não sacrificar acessibilidade, contraste, desempenho ou eficiência; não usar glassmorphism em excesso.
- **Consequências:** criar Design System, tokens e componentes reutilizáveis; atualizar wireframes e critérios de aceitação.
- **Em aberto:** biblioteca frontend, temas claro/escuro e valores exatos dos tokens serão definidos na implementação técnica.



## Diretriz obrigatória de Design System — macOS Tahoe 26

Toda a experiência visual do ShowBiz — wireframes, protótipos, dashboard, módulos, componentes e fluxos — deve seguir a linguagem visual do **macOS Tahoe 26**, reinterpretada para uma aplicação web profissional. É uma referência de linguagem e qualidade, não uma autorização para copiar literalmente a interface, os ícones, os elementos proprietários ou a identidade da Apple.

### Princípios visuais
- **Profundidade e camadas:** separar navegação, conteúdo e ferramentas por níveis visuais claros.
- **Translucidez seletiva:** usar superfícies translúcidas/efeito vidro em barras, menus, painéis e overlays quando melhorar a hierarquia; não aplicar glassmorphism indiscriminadamente.
- **Geometria suave:** cantos arredondados e proporções consistentes em cartões, controlos e diálogos.
- **Tipografia limpa:** hierarquia forte, leitura confortável e espaçamento generoso.
- **Ícones consistentes:** uma família visual coerente, simples e reconhecível.
- **Motion discreto:** transições suaves e feedback imediato, respeitando `prefers-reduced-motion`.
- **Clareza acima do ornamento:** estética premium sem prejudicar a rapidez de gestão artística.

### Identidade ShowBiz e aplicação
Combinar a referência Tahoe com a identidade própria da plataforma angolana ShowBiz e o slogan **“Sua Carreira. Seu Negócio.”**. Não transformar o produto numa cópia do macOS nem substituir a paleta oficial da marca pela paleta Apple. Criar tokens reutilizáveis para cores, tipografia, espaçamento, raios, sombras/elevação, transparência, motion e breakpoints. Padronizar sidebar, topbar, pesquisa, cards, tabelas, botões, inputs, tabs, menus, modais, toasts, badges, gráficos, calendários e estados vazios.

### Requisitos obrigatórios
1. Fazer wireframes de baixa fidelidade antes da UI de alta fidelidade.
2. Manter navegação previsível e consistente entre os 12 módulos.
3. Especificar estados default, hover, focus-visible, active, disabled, loading, success, warning e error, conforme aplicável.
4. Garantir responsividade real em desktop, tablet e telemóvel.
5. Objetivo de acessibilidade: WCAG 2.2 AA, teclado, foco visível, labels e mensagens de erro claras.
6. Não depender apenas de cor, blur, transparência ou animação para comunicar informação.
7. Usar fallback opaco para transparências e testar desempenho em dispositivos modestos.
8. Validar contraste, legibilidade, consistência e eficiência operacional antes de aprovar cada ecrã.

### Critérios de aceitação visual
- Inspiração Tahoe reconhecível, mas identidade ShowBiz original.
- Conteúdo e ações principais claros mesmo sem efeitos visuais.
- Componentes consistentes entre módulos e em todos os tamanhos de ecrã.
- Acessibilidade, estados de feedback e desempenho verificados.
