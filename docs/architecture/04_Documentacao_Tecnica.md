# SHOWBIZ — Documentação Técnica e Arquitetura

**Versão:** 1.0 | **Estado:** Arquitetura de referência proposta, sujeita a validação técnica  
**Slogan:** Sua Carreira. Seu Negócio.

> Este documento define uma arquitetura de referência e padrões de implementação. Não afirma que estes componentes já estejam implementados nem fixa fornecedores sem decisão registada. A equipa deve adaptar a arquitetura ao repositório real e documentar alterações no Decision Log.

## 1. Princípios técnicos

- Segurança por desenho, privilégio mínimo e autorização no servidor.
- Isolamento multi-tenant como requisito estrutural, não apenas filtro de interface.
- APIs oficiais e integrações verificadas; sem scraping ou automação que viole termos.
- IA assistiva, rastreável e limitada por permissões.
- Idempotência para operações externas e filas assíncronas.
- Observabilidade sem exposição de dados pessoais, tokens ou segredos.
- Experiência responsiva e tolerante a conectividade variável.
- Angola como configuração inicial: `Africa/Luanda`, AOA/Kz, formatos de contacto locais configuráveis.

## 2. Stack de referência

- **Frontend:** Next.js + TypeScript; componentes acessíveis; Tailwind CSS e biblioteca de componentes consistente.
- **Backend:** serviços/API com validação server-side, autorização centralizada e contratos tipados.
- **Dados:** PostgreSQL; Supabase pode fornecer PostgreSQL, Auth, Storage e políticas RLS, se aprovado.
- **Ficheiros:** storage privado por defeito, URLs assinadas e verificação de tipo/tamanho.
- **IA:** camada de abstração de modelos, gestão de prompts versionados, ferramentas allowlisted e avaliação.
- **Assíncrono:** filas/jobs para publicação, notificações, geração de PDF e workflows.
- **Integrações:** adaptadores isolados para redes sociais, e-mail, WhatsApp Business e pagamentos; cada adaptador com estado e limites próprios.
- **Observabilidade:** logs estruturados, métricas, tracing, alertas e monitorização de erros.

A escolha final de fornecedores, regiões, custos e disponibilidade em Angola deve ser validada antes de contratação.

## 3. Arquitetura lógica

```mermaid
flowchart TD
  UI[Next.js Web App] --> API[API / Backend]
  API --> AUTH[Auth + Authorization]
  API --> CORE[Domain Services]
  CORE --> DB[(PostgreSQL)]
  CORE --> STORAGE[Private Object Storage]
  CORE --> QUEUE[Jobs / Queue]
  QUEUE --> WORKERS[Workers]
  WORKERS --> SOCIAL[Social APIs]
  WORKERS --> MSG[WhatsApp / Email]
  WORKERS --> PAY[Payment Provider]
  CORE --> AI[AI Orchestrator]
  AI --> TOOLS[Allowlisted Tools]
  AI --> DB
  API --> AUDIT[Audit Log]
```

Separar módulos de domínio por limites claros. Evitar microserviços prematuros: iniciar com monólito modular bem organizado, salvo necessidade demonstrada.

## 4. Multi-tenancy e autorização

Modelo recomendado: `workspace` como fronteira de propriedade; utilizadores pertencem a um ou mais workspaces através de `workspace_members`; todos os registos de negócio incluem `workspace_id`.

Regras obrigatórias:
1. Toda consulta e mutação é autorizada no backend.
2. RLS deve reforçar isolamento no banco quando a plataforma suportar.
3. Nunca confiar em `workspace_id` enviado pelo cliente sem validar membership.
4. Operações administrativas devem ser separadas, justificadas e auditadas.
5. Testar acesso cruzado entre tenants em todas as entidades críticas.
6. Tokens de integração são cifrados/guardados em secret storage; nunca devolvidos ao frontend.

## 5. Domínios e entidades de dados (modelo inicial)

- Identidade: `users`, `workspaces`, `workspace_members`, `roles`, `permissions`, `invitations`.
- Artista: `artists`, `artist_profiles`, `artist_bios`, `artist_links`, `artist_assets`, `artist_achievements`, `artist_preferences`.
- Conteúdo: `content_items`, `content_versions`, `media_assets`, `editorial_calendar`, `publication_jobs`, `publication_results`.
- Comercial: `contacts`, `organizations`, `opportunities`, `deals`, `proposals`, `interactions`, `consents`, `suppression_list`.
- Operações: `tasks`, `comments`, `notifications`, `workflow_definitions`, `workflow_runs`, `approvals`.
- Financeiro/documentos: `financial_entries`, `payment_records`, `contracts`, `documents`.
- Plataforma: `integration_accounts`, `webhook_events`, `audit_logs`, `ai_runs`, `usage_records`.

Cada tabela deve ter chave primária, timestamps, política de eliminação/arquivo e índices justificados. Incluir `workspace_id` nas tabelas tenant-scoped. Definir constraints e foreign keys; não depender apenas de validação da aplicação.

## 6. Contratos de API

- Versionar APIs públicas e documentar schemas.
- Validar input no servidor (tipos, limites, enumerações e permissões).
- Respostas de erro consistentes: código, mensagem segura, correlation ID.
- Paginação, ordenação e filtros com limites máximos.
- Idempotency key para ações que criam efeitos externos.
- Rate limiting por utilizador, workspace, IP e integração conforme risco.
- Webhooks: validar assinatura, timestamp, replay protection e idempotência.

## 7. Camada de IA e agentes

**Padrão recomendado:** orquestrador central + ferramentas explícitas por domínio; agentes especializados são capacidades lógicas, não necessariamente serviços separados.

- Contexto recuperado por workspace e permissões do utilizador.
- Artist DNA como fonte central, com origem, data e nível de visibilidade.
- Ferramentas allowlisted com schemas rígidos e validação backend.
- Separar geração de conteúdo, recomendação e execução.
- Aprovação humana para publicação, envio comercial, alteração de preços/cachês, confirmação de booking, assinatura/aceitação contratual e transações.
- Guardrails contra prompt injection em documentos, páginas e mensagens externas.
- Registar modelo, versão do prompt, ferramentas chamadas, aprovação, custo e resultado, sem guardar segredos.
- Avaliar qualidade, factualidade, segurança, enviesamento e regressões antes de alterar prompts/modelos.

## 8. Integrações externas

Cada integração deve ter: finalidade; fornecedor; disponibilidade e elegibilidade em Angola; scopes; consentimento; processo OAuth/token; armazenamento seguro; webhooks; rate limits; retries; idempotência; custos; termos; fallback manual; monitorização; plano de desconexão.

**Redes sociais:** implementar apenas capacidades suportadas pelas APIs e permissões aprovadas por cada plataforma.  
**WhatsApp:** utilizar WhatsApp Business Platform/provedor autorizado, respeitar templates, opt-in, janelas e regras aplicáveis.  
**Pagamentos:** validar operação legal/comercial em Angola, liquidação em AOA, reconciliação, taxas e webhooks antes de escolher fornecedor.  
**E-mail:** gerir reputação, bounce, unsubscribe e consentimento.

## 9. Segurança e privacidade

- TLS em trânsito e encriptação em repouso conforme capacidades do fornecedor.
- Segredos em secret manager; rotação e revogação.
- MFA para contas privilegiadas, quando disponível.
- Proteção contra XSS, CSRF, SSRF, SQL injection, abuso de upload e enumeração de contas.
- Validação de ficheiros, antivírus quando aplicável, limites e URLs assinadas.
- Backups, testes de restauro, retenção e eliminação documentadas.
- Auditoria de login, permissões, exportação, publicação, envio e operações financeiras.
- Política de privacidade, termos e avaliação jurídica local antes de produção.

## 10. Qualidade, testes e CI/CD

- Unit tests para regras de negócio.
- Integration tests para banco, RLS, filas, storage e adaptadores.
- E2E para onboarding, permissões, criação/aprovação de conteúdo, EPK e CRM.
- Testes explícitos de isolamento tenant A vs tenant B.
- Testes de idempotência, retries, webhooks e falhas parciais.
- Lint, typecheck, testes e build obrigatórios no pipeline.
- Migrações versionadas, reversíveis quando possível e testadas em staging.
- Feature flags para lançamentos graduais.

## 11. Ambientes e operação

Ambientes separados: local/dev, staging e produção. Dados reais não devem ser copiados para ambientes inferiores sem anonimização e autorização. Definir responsáveis, alertas, runbooks, backups, RPO/RTO, gestão de incidentes e processo de rollback.

## 12. Configuração angolana

- Timezone padrão de apresentação: `Africa/Luanda`; armazenar timestamps em UTC e converter na interface.
- Moeda local: AOA, com representação Kz; usar decimal/inteiros em unidades monetárias mínimas conforme política contábil definida, nunca float binário para dinheiro.
- Telefones: normalização E.164 quando possível, mantendo entrada local e país explícito.
- Endereços: país, província, município e campos livres adequados ao contexto local.
- Localização, conectividade e canais: não assumir cobertura, disponibilidade de serviço ou integração sem validação.

## 13. Checklist de prontidão de release

- [ ] PRDs P0 aprovados e critérios de aceitação cumpridos.
- [ ] RLS e autorização backend testadas.
- [ ] Segredos e tokens protegidos.
- [ ] Logs sem dados sensíveis.
- [ ] Backups e restauro testados.
- [ ] Fluxos de aprovação e auditoria ativos.
- [ ] Integrações verificadas e fallback manual documentado.
- [ ] Termos, privacidade e validação legal concluídos.
- [ ] Testes automatizados e plano de rollback aprovados.
- [ ] Suporte, alertas e monitorização preparados.

## 14. Decisões técnicas pendentes

Registar no Decision Log antes de fixar: monólito modular vs serviços; fornecedor cloud/região; Supabase ou alternativa; serviço de filas; provedor de IA; storage/CDN; monitorização; gateway de pagamentos; fornecedor WhatsApp; estratégia de billing; política de retenção; RPO/RTO e requisitos de disponibilidade.

## Implementação técnica do Design System
Implementar tokens centralizados e componentes reutilizáveis. Usar CSS variables/theme; aplicar transparência e `backdrop-filter` progressivamente, com fallback opaco; respeitar `prefers-reduced-motion`; garantir `:focus-visible`, semântica acessível, navegação por teclado e testes em desktop/tablet/mobile. A referência visual não determina, por si só, uma biblioteca de componentes.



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
