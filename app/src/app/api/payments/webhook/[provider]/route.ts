import { NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

type Provider = "manual" | "multicaixa_express" | "bank_transfer" | "stripe" | "other"

function getAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) return null
  return createClient(url, key)
}

export async function POST(req: Request, { params }: { params: Promise<{ provider: string }> }) {
  const { provider } = await params
  const allowed: Provider[] = ["manual", "multicaixa_express", "bank_transfer", "stripe", "other"]
  if (!allowed.includes(provider as Provider)) {
    return NextResponse.json({ error: "Provider inválido" }, { status: 400 })
  }

  const secret = process.env.PAYMENT_WEBHOOK_SECRET
  if (!secret) {
    return NextResponse.json({ error: "Webhook não configurado (PAYMENT_WEBHOOK_SECRET em falta)" }, { status: 501 })
  }

  const header = req.headers.get("x-payment-webhook-secret")
  if (header !== secret) {
    return NextResponse.json({ error: "Não autorizado" }, { status: 401 })
  }

  const admin = getAdmin()
  if (!admin) return NextResponse.json({ error: "SUPABASE_SERVICE_ROLE_KEY em falta" }, { status: 501 })

  const body = await req.json().catch(() => null) as { reference?: string; external_id?: string; status?: string; booking_id?: string } | null
  if (!body) return NextResponse.json({ error: "JSON inválido" }, { status: 400 })

  const status = body.status
  const mapped = status === "paid" ? "paid" : status === "failed" ? "failed" : status === "cancelled" ? "cancelled" : status === "refunded" ? "refunded" : "processing"
  const bookingPayment = mapped === "paid" ? "pago" : mapped === "failed" || mapped === "cancelled" ? "nao_pago" : "parcial"

  let q = admin.from("payments").update({ status: mapped, external_id: body.external_id ?? null, updated_at: new Date().toISOString() }).eq("provider", provider)
  if (body.reference) q = q.eq("reference", body.reference)
  if (body.external_id) q = q.eq("external_id", body.external_id)
  if (body.booking_id) q = q.eq("booking_id", body.booking_id)
  const { data: payments, error } = await q.select("id,booking_id").limit(1)
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  const payment = payments?.[0]
  if (!payment) return NextResponse.json({ error: "Pagamento não encontrado" }, { status: 404 })

  await admin.from("bookings").update({ payment_status: bookingPayment, updated_at: new Date().toISOString() }).eq("id", payment.booking_id)

  return NextResponse.json({ ok: true, payment_id: payment.id, booking_id: payment.booking_id, status: mapped })
}
