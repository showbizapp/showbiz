# SHOWBIZ — PRDs e Especificações de Produto

**Versão:** 1.0 | **Estado:** Base inicial para decomposição e validação | **Slogan:** Sua Carreira. Seu Negócio.

> Este documento transforma a Master Specification em requisitos verificáveis. Os requisitos aqui descritos são uma baseline inicial; detalhes comerciais, legais, integrações e prioridades devem ser validados antes de cada release. “Proposto” não significa “aprovado”.

## 1. Regras de governação dos PRDs

Cada módulo deve ter: problema e objetivo; utilizadores e permissões; pré-condições; fluxos principais e alternativos; regras de negócio; dados; estados; integrações; falhas e recuperação; segurança e privacidade; eventos de auditoria; métricas; critérios de aceitação; dependências; questões em aberto.

### Prioridade
- **P0:** indispensável para operar o MVP com segurança.
- **P1:** importante para a primeira expansão comercial.
- **P2:** evolução posterior.

### Estados de requisito
`Proposto` → `Em validação` → `Aprovado` → `Implementado` → `Validado`. Um requisito só pode ser marcado como aprovado por decisão explícita do responsável do produto e registado no Decision Log.

## 2. Personas e papéis iniciais

- **Artista/Proprietário:** gere o perfil, objetivos, dados e aprova ações críticas.
- **Manager:** gere operações delegadas dentro das permissões concedidas.
- **Equipa/Colaborador:** executa tarefas limitadas por função.
- **Agente comercial/Booking:** acompanha contactos, oportunidades e propostas autorizadas.
- **Administrador da plataforma:** suporte operacional com acesso mínimo, controlado e auditado.

A matriz final de permissões deve ser definida antes de produção. Nenhum papel interno deve contornar isolamento de dados ou autorização do backend.

## 3. Requisitos transversais

1. A aplicação deve suportar múltiplos artistas/organizações com isolamento rigoroso de dados.
2. O utilizador deve poder criar, consultar, atualizar e exportar os seus dados conforme permissões e política de retenção.
3. Todas as ações externas devem ter estado, autor, data, resultado e identificador de correlação.
4. A IA deve usar o Artist DNA e os dados autorizados; deve indicar incerteza e pedir dados em falta em vez de inventar.
5. Ações com impacto externo ou financeiro devem exigir aprovação humana configurável.
6. Datas e horas devem ser armazenadas de forma consistente e apresentadas segundo `Africa/Luanda` por defeito.
7. Moeda principal de apresentação para operações locais: AOA/Kz, com suporte futuro a moedas adicionais sem pressupor câmbio automático.
8. A interface deve ser responsiva, acessível, clara e tolerante a ligações instáveis, com estados de carregamento, erro e recuperação.
9. Registar consentimento e base operacional para comunicações; disponibilizar mecanismos de opt-out quando aplicável.
10. Não expor segredos, tokens ou dados sensíveis em logs, prompts, analytics ou mensagens de erro.

## 4. PRDs por módulo

### 4.1 Artist DNA — P0
**Objetivo:** manter uma fonte central, estruturada e atualizada de informação autorizada sobre o artista.

**Capacidades:** perfil público e privado; biografia; identidade artística; géneros; imagens e media; discografia; conquistas verificadas; contactos profissionais; links; território; objetivos; preferências de comunicação; documentos e permissões de uso.

**Fluxo principal:** criar espaço de trabalho → preencher onboarding → validar campos obrigatórios → rever pré-visualização → guardar versão → disponibilizar contexto autorizado aos módulos.

**Regras:** separar informação pública, privada e interna; identificar origem e data de atualização; permitir correção; não publicar automaticamente alterações; não transformar sugestões da IA em factos.

**Aceitação:** utilizador cria e edita perfil; campos obrigatórios são validados; informação sensível não aparece no perfil público; histórico de alterações é auditável; módulos autorizados consultam apenas os campos permitidos.

### 4.2 AI Career Manager — P0 (versão inicial limitada)
**Objetivo:** funcionar como interface de planeamento e coordenação da carreira.

**Capacidades:** responder com base no Artist DNA e documentos; criar planos e tarefas; resumir atividade; recomendar próximos passos; encaminhar pedidos para agentes especializados.

**Regras:** apresentar fundamento/contexto quando relevante; distinguir factos, hipóteses e recomendações; solicitar confirmação antes de executar ações externas; não substituir aconselhamento jurídico, fiscal ou contabilístico.

**Aceitação:** respostas respeitam permissões e contexto; tarefas criadas têm responsável e estado; ações sensíveis não são executadas sem aprovação; falhas de ferramentas são comunicadas sem simular sucesso.

### 4.3 Social Media Manager — P0 calendário, P1 publicação integrada
**Objetivo:** organizar canais, calendário e estado das publicações.

**Capacidades:** ligação autorizada de contas quando suportada; calendário; rascunhos; fila; estados; pré-visualização por canal; aprovação; histórico.

**Regras:** cada plataforma tem limites e formatos próprios; só publicar por APIs e permissões oficiais; mostrar claramente canais não suportados; nunca afirmar que publicou sem confirmação da API.

**Aceitação:** rascunho pode ser agendado internamente; utilizador aprova conteúdo; estado externo é sincronizado quando a integração existe; falhas permitem retry seguro sem duplicar publicações.

### 4.4 AI Content Studio — P0
**Objetivo:** produzir materiais alinhados com identidade, campanha e canal.

**Capacidades:** legendas, ideias, roteiros, textos promocionais, calendário de campanha, adaptações por rede e biblioteca de conteúdo.

**Regras:** usar tom e dados do Artist DNA; não inventar datas, conquistas, números ou parcerias; guardar versões e origem; verificar direitos de media fornecido.

**Aceitação:** conteúdo editável; canal e objetivo identificados; versões preservadas; revisão humana antes de publicação externa.

### 4.5 Booking Intelligence — P1
**Objetivo:** organizar oportunidades de atuação e eventos.

**Capacidades:** registo manual/importação autorizada; classificação; qualificação; localização; datas; orçamento indicativo; contacto; estado e seguimento.

**Regras:** oportunidade não é evento confirmado; não inventar promotores ou contactos; não confirmar disponibilidade, cachê ou data sem autorização; sinalizar fonte e confiança.

**Aceitação:** oportunidade tem origem, estado e próxima ação; duplicados são sinalizados; confirmação exige registo explícito e aprovação.

### 4.6 AI Sales Agent — P1
**Objetivo:** apoiar prospeção e conversão comercial.

**Capacidades:** CRM; segmentação; modelos de mensagem; propostas; follow-up; histórico de negociação.

**Regras:** respeitar consentimento, opt-out, políticas do canal e limites de frequência; envio em massa desativado por defeito; aprovação antes de envio e de qualquer compromisso comercial.

**Aceitação:** contacto tem origem e permissões; proposta é revista antes do envio; mensagens enviadas ficam registadas; opt-out bloqueia novos envios de marketing.

### 4.7 EPK Studio — P0 versão web/PDF básica
**Objetivo:** criar press kit profissional e partilhável.

**Capacidades:** modelos; biografia; fotos; música/vídeo; contactos; links; versão pública/privada; exportação PDF.

**Regras:** só usar materiais autorizados; permitir revisão e atualização; links partilhados podem ser revogados quando tecnicamente suportado.

**Aceitação:** EPK pode ser pré-visualizado, publicado e exportado; campos vazios não são inventados; versão e data de atualização são visíveis.

### 4.8 Sponsorship Hub — P2
**Objetivo:** gerir oportunidades de patrocínio e propostas de parceria.

**Capacidades:** base de marcas; alinhamento de valores; inventário de contrapartidas; proposta; pipeline e relatório.

**Regras:** não alegar interesse ou parceria sem prova; contrapartidas e valores são aprovados pelo artista; contratos exigem revisão apropriada.

**Aceitação:** proposta tem objetivo, público, entregáveis, prazo, valor e estado; histórico preservado.

### 4.9 Finance & Contracts — P1 (controlo básico), evolução P2
**Objetivo:** acompanhar receitas, despesas, pagamentos e documentos contratuais.

**Capacidades:** registos financeiros; categorias; moeda; comprovativos; estado de pagamento; alertas; arquivo de contratos.

**Regras:** não prestar contabilidade certificada; não alterar/assinar contratos; acesso restrito; cálculos e totais devem ser rastreáveis; impostos e obrigações legais requerem validação profissional local.

**Aceitação:** lançamentos têm data, moeda, categoria e origem; totais conciliam; documentos privados não são expostos; alterações são auditadas.

### 4.10 Analytics & Intelligence — P1/P2
**Objetivo:** consolidar métricas disponíveis e gerar insights responsáveis.

**Capacidades:** dashboards; evolução; comparação temporal; objetivos; recomendações.

**Regras:** distinguir dados reais, estimativas e métricas indisponíveis; exibir fonte, período e atualização; não fabricar métricas.

**Aceitação:** cada indicador tem definição e fonte; ausência de dados é explícita; filtros de período funcionam.

### 4.11 Team & Operations — P0
**Objetivo:** permitir colaboração segura.

**Capacidades:** convites; papéis; permissões; tarefas; responsáveis; comentários; notificações.

**Regras:** privilégio mínimo; revogação imediata; auditoria de convites e alterações de permissões; utilizadores só acedem aos espaços autorizados.

**Aceitação:** convite pode ser aceite/revogado; permissões são verificadas no backend; utilizador removido perde acesso; ações sensíveis são registadas.

### 4.12 Automation Center — P2
**Objetivo:** configurar workflows controlados.

**Capacidades:** gatilhos; condições; ações; aprovações; agenda; logs; retries.

**Regras:** limites de execução; idempotência; prevenção de loops; pausa global; aprovação para ações externas; logs sem segredos.

**Aceitação:** workflow pode ser testado em modo simulação; falhas são visíveis; retries não duplicam ações; utilizador pode pausar/desativar.

## 5. MVP — proposta de corte funcional

**P0 recomendado:** autenticação e espaços de trabalho; multi-tenancy; onboarding e Artist DNA; dashboard básico; Career Manager limitado a consulta/planeamento; Content Studio básico; calendário editorial interno; media library; EPK Web/PDF; CRM manual simples; tarefas e equipa básica; notificações; auditoria e configurações.

**Fora do MVP inicial:** prospeção autónoma na web; envio em massa; publicação em todas as redes; negociação automática; pagamentos/contabilidade integrados; automações complexas; matching de patrocínios baseado em dados externos não verificados.

## 6. Modelo de estados comum

- Conteúdo: `rascunho`, `em_revisao`, `aprovado`, `agendado`, `publicado`, `falhou`, `arquivado`.
- Oportunidade: `nova`, `em_qualificacao`, `qualificada`, `contactada`, `em_negociacao`, `confirmada`, `perdida`, `arquivada`.
- Proposta: `rascunho`, `em_revisao`, `aprovada`, `enviada`, `vista` (se suportado), `em_negociacao`, `aceite`, `recusada`, `expirada`.
- Tarefa: `por_fazer`, `em_progresso`, `bloqueada`, `concluida`, `cancelada`.

Os estados finais e transições devem ser validados no desenho técnico de cada módulo.

## 7. Métricas de produto propostas

Ativação: conclusão de onboarding, Artist DNA completo, primeiro conteúdo criado, primeiro EPK publicado. Utilização: utilizadores ativos, tarefas concluídas, conteúdos aprovados, EPKs partilhados. Qualidade: taxa de falha de integrações, duplicação de ações, tempo de resposta, erros de autorização. Valor: oportunidades geridas, propostas enviadas com aprovação, tempo poupado reportado. Definir fórmula, fonte, janela temporal e responsável antes de usar cada KPI.

## 8. Questões que exigem decisão antes da implementação

- Segmento inicial prioritário: artista independente, manager ou agência?
- Planos, limites, trial e política de cobrança.
- Matriz final de papéis e permissões.
- Provedor de autenticação/e-mail e estratégia de recuperação de conta.
- Integrações de redes sociais realmente disponíveis e elegíveis.
- Fornecedor WhatsApp Business, consentimento, templates e custos.
- Pagamentos disponíveis em Angola e requisitos de conformidade.
- Política de retenção, exportação e eliminação de dados.
- Política de armazenamento de media, quotas e custos.
- SLA, suporte, observabilidade e recuperação de desastre.

## 9. Modelo de ficha para novos PRDs

```markdown
# PRD — [Nome do módulo]
- ID: PRD-XXX
- Versão / Estado / Responsável / Data
- Objetivo e problema
- Personas e permissões
- Âmbito (incluído / excluído)
- Pré-condições e dependências
- Fluxos principais e alternativos
- Requisitos funcionais numerados (RF-XXX)
- Requisitos não funcionais (RNF-XXX)
- Regras de negócio (RB-XXX)
- Modelo de dados e eventos
- Estados e transições
- Erros, retries e recuperação
- Segurança, privacidade e auditoria
- Métricas e instrumentação
- Critérios de aceitação (Given/When/Then)
- Questões em aberto e decisões relacionadas (DEC-XXX)
```

## Requisito transversal de UI/UX
Todos os PRDs devem adotar o Design System comum inspirado no macOS Tahoe 26. Cada ecrã deve documentar objetivo, hierarquia, navegação, ações, responsividade, estados, acessibilidade, componentes reutilizados e critérios de aceitação visual. Não criar estilos independentes por módulo.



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
