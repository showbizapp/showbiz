# Roadmap - ShowBiz Project

**Current Phase**: Fase 1 - Technical Foundation ✅
**Date**: 2026-12-11

---

## Fase 1: Technical Foundation (COMPLETED)

| Tarefa | Data | Status |
|--------|------|--------|
| Organizar estrutura de pastas | 2026-12-11 | ✅ |
| Criar documento "Current State Summary" | 2026-12-11 | ✅ |
| Criar tabela artist_dna no Supabase | 2026-12-11 | ✅ |
| Implementar media upload | 2026-12-11 | ⏳ PENDENTE |
| Conectar dashboard a dados reais | 2026-12-11 | ✅ |

### Entregas Fase 1
- [x] Estrutura de projeto organizada
- [x] Schema Supabase implementado
- [x] Dashboard funcional com dados reais
- [x] Onboarding wizard (10 etapas)
- [x] Autenticação configurada

---

## Fase 2: Core Features (Próxima)

### 2.1 User Flow (2-3 semanas)

- [ ] Página inicial (landing page)
- [ ] Flow de autenticação completo
- [ ] Dashboard principal
- [ ] Perfil público do artista
- [ ] Edição de perfil

### 2.2 Media Management (3-4 semanas)

- [ ] Upload de fotos de perfil
- [ ] Upload de capas
- [ ] Galeria de imagens
- [ ] Upload de amostras de áudio
- [ ] Upload de vídeos
- [ ] Compressão automática

---

## Roadmap por Módulos (MVP - DEC-009)

### Módulo 1: Artistas
| Recurso | Status |
|---------|--------|
| Onboarding (10 etapas) | ✅ Base implementado |
| Perfil público | ⏳ |
| Busca/avançada | ⏳ |
| Verificação | ⏳ |

### Módulo 2: Booking
| Recurso | Status |
|---------|--------|
| Calendário | ⏳ |
| Requests | ⏳ |
| Contratos | ⏳ |

### Módulo 3: Financeiro
| Recurso | Status |
|---------|--------|
| Pagamentos (PayPay) | ⏳ |
| MULTICAIXA integração | ⏳ |
| Relatórios | ⏳ |
| Subscrições | ⏳ |

### Módulo 4: Rede Social
| Recurso | Status |
|---------|--------|
| Agendamento posts | ⏳ |
| Análise engagement | ⏳ |
| Relatórios | ⏳ |

### Módulo 5: Marketing
| Recurso | Status |
|---------|--------|
| Campanhas | ⏳ |
| Códigos QR | ⏳ |
| Galeria patrocínios | ⏳ |

### Módulo 6: Comunidade
| Recurso | Status |
|---------|--------|
| Grupos | ⏳ |
| Fóruns | ⏳ |

---

## Critical Open Decisions

| ID | Tema | Status | Decisão |
|----|------|--------|---------|
| DEC-OPEN-001 | Payment Providers | ⏳ | PayPay + MULTICAIXA |
| DEC-OPEN-009 | AI Orchestration | ⏳ | 10 agentes especializados |

---

## Próximas Ações (Para o usuário)

1. **Criar projeto Supabase** - https://supabase.com/dashboard
2. **Configurar .env.local** - Copiar credenciais do projeto
3. **Executar schema** - `supabase db push` ou SQL Editor
4. **Criar buckets** - `.\scripts\supabase-helpers.ps1 -Command "setup-storage"`
5. **Testar aplicação** - `cd app && npm run dev`

---

## Milestone Targets

| Milestone | Target | Status |
|-----------|--------|--------|
| MVP Core User Flow | 2026-12-25 | ⏳ |
| Media Upload | 2026-12-30 | ⏳ |
| Public Artist Profiles | 2026-01-10 | ⏳ |
| Booking Module | 2026-01-20 | ⏳ |
| Payment Integration | 2026-01-31 | ⏳ |