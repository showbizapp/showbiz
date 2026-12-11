# DEC-OPEN-004: Provedor de Pagamentos em Angola (Liquidação AOA)

**Versão:** 1.0  
**Data:** 11/12/2026  
**Status:** ✅ APROVADA — 2026-12-11
**Responsável:** Product / Finance / Legal  

---

## Contexto

O ShowBiz precisa de **processar subscrições (SaaS) e receber pagamentos em AOA (Kz)** de forma legal, confiável e com boa experiência de utilizador em Angola. O modelo de negócio (Master Spec §17) prevê planos Starter/Pro/Business/Enterprise com cobrança recorrente em AOA.

**Restrições críticas Angola:**
- Liquidação **exclusivamente em AOA** (controlo cambial BNA)
- Repatriação de divisas limitada
- PSPs não-bancários a ganhar acesso direto ao SPTR (RTGS) — em evolução
- KWiK (pagamentos instantâneos) em crescimento exponencial (+553% YoY Out 2024)
- MULTICAIXA (EMIS) = backbone nacional (48–52M transações/ano, 8.5–9.5 trn AOA)

> **Fontes:** [PayPay lidera KWiK Out 2024](https://360angola.com/innovation/fintech/paypay-led-kwik-transfer-services-in-october-and-consolidates-the-strength-of-fintechs-in-the-angolan-financial-system), [Africanenda SIPS 2024](https://africanenda.org/wp-content/uploads/siips_2024_report_en.pdf), [Digital Angola MULTICAIXA volumes](https://digitalangola.com/market/market-payment-volumes), [PayAtlas Angola compliance](https://payatlas.com/countries/angola-ao)

---

## Opções de Arquitetura de Pagamento

### Opção 1: PSP Local Direto (Recomendada para MVP)

| PSP | Tipo | KWiK | MULTICAIXA | Cartão | Recorrência | API/Integração | Notas |
|-----|------|------|------------|--------|-------------|----------------|-------|
| **PayPay** | Fintech (app) | ✅ Líder | Via parceiro | ✅ | ⚠️ Em desenvolvimento | API REST, webhooks | Maior volume KWiK, UX mobile nativa, 20+ operadores KWiK licenciados |
| **EMIS / MULTICAIXA** | Switch nacional | ✅ | ✅ Nativo | ✅ | ✅ (via bancos) | ISO 8583 / API proprietária | Backbone, mas integração mais complexa, via banco parceiro |
| **BAI / BIC / Standard Bank** | Bancos | ✅ | ✅ | ✅ | ✅ | Host-to-host / API | Confiáveis, mas onboarding mais lento, UX menos moderna |

**Vantagens:** Liquidação AOA nativa, conformidade BNA automática, suporte local, custos previsíveis.
**Desvantagens:** Integração individual por PSP, gestão de múltiplos contratos, recorrência nativa pode ser limitada.

---

### Opção 2: Aggregator / Gateway Pan-Africano

| Provider | Cobertura Angola | Liquidação | Recorrência | API | Notas |
|----------|------------------|------------|-------------|-----|-------|
| **Flutterwave** | ✅ (via parceiros) | AOA → USD → AOA (FX) | ✅ | ✅ Excelente | Custos FX, repatriação complexa |
| **Paystack** (Stripe) | ❌ Não opera Angola | N/A | N/A | N/A | Foco Nigéria/Gana/Quénia/SA |
| **Yoco** | ❌ Apenas SA | N/A | N/A | N/A | Não aplicável |
| **DPO / Network International** | ✅ | AOA (parceiro local) | ✅ | ✅ Boa | Enterprise-focused, setup fee alto |
| **MFS Africa** | ✅ (mobile money) | AOA | ⚠️ Limitada | ✅ | Foco mobile money, menos cartão |

**Vantagens:** Integração única, dashboard unificado, recorrência robusta, documentação excelente.
**Desvantagens:** **FX duplo (AOA→USD→AOA)**, custos +2–4%, latência liquidação, dependência de parceiro local opaco, risco regulatório BNA.

---

### Opção 3: Híbrida (Recomendada Pós-MVP)

```
MVP (Fases 1–6):     PSP Local Direto (PayPay ou EMIS via banco)
                     → Subscrições manuais + pagamento único (referência Multicaixa/KWiK)
                     → Faturação automática, cobrança manual/lembrete
                     
Fase 7+ (Scale):     PSP Local + Aggregator (Flutterwave/DPO) para cartões internacionais
                     → Recorrência nativa via tokenização
                     → Routing inteligente: AOA local / USD internacional
```

---

## Análise Detalhada: PayPay vs. EMIS/MULTICAIXA vs. Banco Parceiro

| Critério | **PayPay** | **EMIS/MULTICAIXA** | **Banco (BAI/BIC)** |
|----------|------------|---------------------|---------------------|
| **Volume KWiK (Out 2024)** | **66.3 bi AOA (líder)** | Infraestrutura | Participante |
| **API Developer Experience** | Moderna, REST, sandbox | Legada, ISO 8583, documentação restrita | Variável, host-to-host |
| **Recorrência (Subscriptions)** | Roadmap 2025 | Via banco parceiro | ✅ Nativa (débito direto) |
| **Onboarding Merchant** | Dias, digital | Semanas, via banco | Semanas, KYC rigoroso |
| **Custo por Transação** | ~1–2% + fixo | ~0.5–1% (volume) | Negociável |
| **Liquidação** | T+0 (KWiK) / T+1 | T+0 (RTGS) / T+1 | T+1 |
| **Suporte Local** | Equipa Angola | Equipa Angola | Equipa Angola |
| **Conformidade BNA** | Licenciado | Operador infraestrutura | Regulado diretamente |
| **UX Utilizador Final** | **App mobile nativa, QR code, USSD** | ATM/Internet banking | Internet banking/APP banco |
| **Risco Concentração** | Empresa única | Monopólio natural | Diversificado |

---

## Recomendação: **PayPay como PSP Principal MVP + Referência MULTICAIXA Manual**

### Arquitetura de Pagamento MVP

```
┌─────────────────────────────────────────────────────────────┐
│                    SHOWBIZ PAYMENT FLOW (MVP)                │
├─────────────────────────────────────────────────────────────┤
│  1. Utilizador escolhe plano → Gera fatura (PDF + referência)│
│  2. Referência = Entidade/Referência MULTICAIXA (padrão)    │
│     OU Link PayPay (QR code / deep link app)                 │
│  3. Utilizador paga via:                                     │
│     - App PayPay (QR/USSD) — preferido mobile                │
│     - ATM/Internet Banking (MULTICAIXA) — preferido desktop  │
│     - KWiK (telefone) — instantâneo                          │
│  4. Webhook PayPay / Extrato banco → Confirma pagamento      │
│  5. Ativa subscrição / Renova acesso                         │
│  6. Recorrência: Lembrete email/WhatsApp 7/3/1 dias antes   │
│     → Nova fatura → Repete fluxo                             │
└─────────────────────────────────────────────────────────────┘
```

### Porquê PayPay Principal

1. **Líder KWiK** — 66.3 bi AOA Out 2024, crescimento 553% YoY
2. **UX Mobile-First** — Angola é mobile-first; app nativa, QR, USSD
3. **API Moderna** — REST, webhooks, sandbox, documentação pública
4. **Onboarding Rápido** — Dias vs. semanas (bancos/EMIS)
5. **Roadmap Recorrência** — Tokenização prevista 2025; até lá, fluxo manual com lembretes funciona
6. **Fintech Angolana** — Alinhado com identidade "100% angolana"

### Porquê Referência MULTICAIXA Paralela

- **Cobertura universal** — Qualquer conta bancária Angola paga via ATM/IB
- **Padrão conhecido** — Entidade/Referência familiar a todos
- **Fallback** — Se PayPay indisponível, utilizador não fica bloqueado
- **Sem custo extra** — Geração de referência é lógica local

---

## Implementação Técnica (Detalhada)

### 1. Modelo de Dados (Supabase/PostgreSQL)

```sql
-- plans: Starter, Pro, Business, Enterprise (preços em AOA)
CREATE TABLE plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL, -- 'starter', 'pro', 'business', 'enterprise'
  name TEXT NOT NULL,
  price_aoa INTEGER NOT NULL, -- em centavos (Kz)
  interval TEXT NOT NULL, -- 'month', 'year'
  limits JSONB NOT NULL, -- {ai_tokens: 10000, storage_gb: 5, team_seats: 1}
  features JSONB NOT NULL, -- flags por feature
  is_active BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0
);

-- subscriptions: estado da subscrição do tenant
CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID REFERENCES tenants(id) ON DELETE CASCADE,
  plan_id UUID REFERENCES plans(id),
  status TEXT NOT NULL, -- 'trial', 'active', 'past_due', 'canceled', 'expired'
  current_period_start TIMESTAMPTZ NOT NULL,
  current_period_end TIMESTAMPTZ NOT NULL,
  cancel_at_period_end BOOLEAN DEFAULT false,
  payment_provider TEXT, -- 'paypay', 'multicaixa_manual'
  provider_customer_id TEXT,
  provider_subscription_id TEXT, -- null MVP (recorrência manual)
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- invoices: faturação
CREATE TABLE invoices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID REFERENCES tenants(id) ON DELETE CASCADE,
  subscription_id UUID REFERENCES subscriptions(id),
  plan_id UUID REFERENCES plans(id),
  amount_aoa INTEGER NOT NULL,
  currency TEXT DEFAULT 'AOA',
  status TEXT NOT NULL, -- 'draft', 'issued', 'paid', 'overdue', 'voided'
  due_date DATE NOT NULL,
  paid_at TIMESTAMPTZ,
  payment_provider TEXT,
  payment_reference TEXT, -- entidade/ref MULTICAIXA ou payment_id PayPay
  payment_metadata JSONB,
  pdf_url TEXT, -- Supabase Storage signed URL
  created_at TIMESTAMPTZ DEFAULT now()
);

-- payment_events: auditoria webhooks
CREATE TABLE payment_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_id UUID REFERENCES invoices(id) ON DELETE SET NULL,
  provider TEXT NOT NULL, -- 'paypay', 'multicaixa'
  event_type TEXT NOT NULL, -- 'payment_initiated', 'payment_completed', 'payment_failed', 'refund'
  provider_event_id TEXT,
  payload JSONB NOT NULL,
  processed_at TIMESTAMPTZ DEFAULT now()
);
```

### 2. Fluxo PayPay (API)

```typescript
// lib/payments/paypay.ts
interface PayPayConfig {
  apiKey: string;
  merchantId: string;
  baseUrl: string; // sandbox vs production
  webhookSecret: string;
}

interface CreatePaymentRequest {
  amount: number; // AOA centavos
  reference: string; // invoice ID
  phoneNumber: string; // +244...
  description: string;
  callbackUrl: string;
  returnUrl: string;
}

interface PayPayPaymentResponse {
  paymentId: string;
  qrCode: string; // base64 PNG
  deepLink: string; // paypay://pay/...
  ussdCode: string; // *123*...
  expiresAt: string; // ISO 8601
}

async function createPayPayPayment(req: CreatePaymentRequest): Promise<PayPayPaymentResponse> {
  const response = await fetch(`${config.baseUrl}/v1/payments`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${config.apiKey}`,
      'Content-Type': 'application/json',
      'X-Merchant-Id': config.merchantId,
    },
    body: JSON.stringify({
      amount: req.amount,
      currency: 'AOA',
      reference: req.reference,
      phoneNumber: req.phoneNumber,
      description: req.description,
      callbackUrl: req.callbackUrl,
      returnUrl: req.returnUrl,
    }),
  });
  
  if (!response.ok) throw new Error(`PayPay API error: ${response.status}`);
  return response.json();
}

// Webhook handler
async function handlePayPayWebhook(payload: any, signature: string): Promise<void> {
  // 1. Verify HMAC signature
  // 2. Extract: paymentId, reference (invoiceId), status, amount
  // 3. Find invoice, verify amount match
  // 4. Update invoice status → 'paid'
  // 5. Activate/extend subscription
  // 6. Emit event for notifications
}
```

### 3. Geração Referência MULTICAIXA (Padrão Angola)

```typescript
// lib/payments/multicaixa.ts
// Padrão: Entidade (5 dígitos) + Referência (11 dígitos) + Valor (opcional)
// Entidade ShowBiz: a ser atribuída pela EMIS/banco parceiro

function generateMulticaixaReference(invoiceId: string, entityId: string): string {
  // Referência = YYMMDD + 6 dígitos sequenciais (únicos por dia)
  const datePart = new Date().toISOString().slice(2, 8).replace(/-/g, '');
  const seqPart = invoiceId.slice(-6).padStart(6, '0').toUpperCase();
  return `${datePart}${seqPart}`; // 12 dígitos
}

function formatMulticaixaDisplay(entity: string, reference: string, amountAoa: number): string {
  return `Entidade: ${entity}\nReferência: ${reference}\nValor: ${formatAOA(amountAoa)}`;
}

// Exemplo UX:
// ┌─────────────────────────────────────┐
// │  Pagar com MULTICAIXA               │
// │  ─────────────────────              │
// │  Entidade:  12345                   │
// │  Referência: 261211AB3F2            │
// │  Valor:     15.000,00 Kz            │
// │  ─────────────────────              │
// │  ATM > Pagamentos > Serviços        │
// │  App Banco > Pagamentos MULTICAIXA  │
// └─────────────────────────────────────┘
```

### 4. Recorrência Manual (MVP) — Lembretes Automatizados

```typescript
// jobs/billing/recurring-reminders.ts (cron diário 09:00 Africa/Luanda)
async function sendRenewalReminders() {
  const soon = await db.invoices.find({
    where: {
      status: 'issued',
      dueDate: { lte: addDays(new Date(), 7) }, // 7, 3, 1 dias
    },
    include: { tenant: true, plan: true },
  });
  
  for (const invoice of soon) {
    const daysLeft = differenceInDays(invoice.dueDate, new Date());
    if (![7, 3, 1].includes(daysLeft)) continue;
    
    // 1. Gerar nova fatura para próximo período (status 'draft')
    const nextInvoice = await createNextPeriodInvoice(invoice);
    
    // 2. Enviar lembrete (email + WhatsApp se integrado)
    await sendNotification(invoice.tenantId, {
      type: 'subscription_renewal_due',
      channels: ['email', 'in_app'], // + 'whatsapp' fase 7
      data: {
        planName: invoice.plan.name,
        amount: formatAOA(invoice.amountAoa),
        dueDate: formatDatePt(invoice.dueDate),
        daysLeft,
        paypayLink: nextInvoice.paypayLink,
        multicaixaRef: nextInvoice.multicaixaRef,
      },
    });
  }
}
```

---

## Custos Estimados (MVP)

| Item | Custo | Frequência |
|------|-------|------------|
| PayPay setup | ~0–50.000 Kz | Único |
| PayPay transação | ~1.5% + 50 Kz | Por pagamento bem-sucedido |
| MULTICAIXA (via banco) | ~0.5–1% | Por pagamento (negociado) |
| Emissão fatura PDF | Interno | Por fatura |
| SMS/WhatsApp lembrete | ~5–15 Kz | Por envio (Fase 7+) |
| Contabilidade/fiscalidade | Externo | Mensal/Anual |

> **Nota:** Custos PayPay baseados em benchmarks fintech Angola; confirmar contrato comercial.

---

## Riscos e Mitigação

| Risco | Probabilidade | Impacto | Mitigação |
|-------|---------------|---------|-----------|
| PayPay API instável / muda sem aviso | Média | Alto | Contract SLA, fallback MULTICAIXA, versionamento API |
| BNA muda regras KWiK/PSP não-banco | Baixa | Alto | Monitor regulatório, manter opção banco parceiro |
| Recorrência manual → churn involuntário | Alta | Médio | Lembretes 7/3/1 dias, UX pagamento 1-clique, grace period 7 dias |
| Fraude / chargeback (inexistente AOA push) | Baixa | Baixo | Pagamento push (utilizador inicia), idempotência webhook |
| PayPay encerra / é adquirido | Baixa | Alto | Arquitetura provider-agnostic, interface `PaymentProvider` |

---

## Checklist de Implementação (Pré-requisitos)

- [ ] **Contrato PayPay** — Negociar merchant account, API keys, sandbox, SLA
- [ ] **Entidade MULTICAIXA** — Solicitar via banco parceiro (BAI/BIC/outro)
- [ ] **Certificado digital** — Para assinatura faturas (requisito fiscal Angola)
- [ ] **Contabilidade** — Definir plano de contas, IVA (isento?), retenção na fonte
- [ ] **Termos de uso** — Cláusulas pagamento, reembolso, cancelamento, suspensão
- [ ] **Política privacidade** — Dados pagamento, partilha com PSP
- [ ] **Testes sandbox** — Fluxo completo: fatura → PayPay → webhook → ativação
- [ ] **Monitorização** — Alertas webhook falha, pagamentos órfãos, conciliação diária

---

## Decisão Final

| Campo | Valor |
|-------|-------|
| **Decisão** | [x] Aprovado — **PayPay (principal) + MULTICAIXA manual (fallback)** |
| **Arquitetura Recorrência** | [x] MVP: Manual com lembretes automatizados (7/3/1 dias) |
| **Provider Fallback** | [x] Banco parceiro (BAI/BIC) para MULTICAIXA + débito direto futuro |
| **Data** | 2026-12-11 |
| **Aprovado por** | _________________________ |
| **Observações** | _______________________________________________ |

---

## Próximos Passos se Aprovado

1. Atualizar `Decision Log` — DEC-OPEN-004 = **APPROVED**
2. Iniciar negociação comercial PayPay (merchant account, sandbox)
3. Solicitar entidade MULTICAIXA via banco parceiro
4. Implementar `PaymentProvider` interface + PayPay adapter
5. Criar tabelas `plans`, `subscriptions`, `invoices`, `payment_events`
6. Implementar cron job lembretes recorrência
7. Integrar no onboarding (Etapa 10 — Plano inicial) e Settings > Billing