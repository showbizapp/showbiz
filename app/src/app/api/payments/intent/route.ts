import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

type Provider = "manual" | "multicaixa_express" | "bank_transfer" | "stripe" | "other"

function makeRef(provider: Provider) {
  const d = new Date().toISOString().slice(0, 10).replace(/-/g, "")
  const rand = Math.random().toString(36).toUpperCase().slice(2, 8)
  const prefix = provider === "multicaixa_express" ? "MCX" : provider === "bank_transfer" ? "TRF" : "SB"
  return `${prefix}-${d}-${rand}`
}

export async function POST(req: Request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: "Não autenticado" }, { status: 401 })

  const body = await req.json().catch(() => null) as { booking_id?: string; provider?: Provider } | null
  const bookingId = body?.booking_id
  const provider = (body?.provider || "manual") as Provider
  if (!bookingId) return NextResponse.json({ error: "booking_id é obrigatório" }, { status: 400 })

  const { data: booking, error: bErr } = await supabase
    .from("bookings")
    .select("id,tenant_id,amount_aoa,payment_reference")
    .eq("id", bookingId)
    .single()
  if (bErr || !booking) return NextResponse.json({ error: bErr?.message || "Booking não encontrado" }, { status: 404 })

  if (provider === "multicaixa_express" || provider === "stripe" || provider === "other") {
    return NextResponse.json({
      ok: false,
      provider,
      status: "not_configured",
      message: "Provider ainda não configurado. Defina credenciais e implemente o adaptador do provider.",
      next: {
        env: provider === "multicaixa_express" ? ["MULTICAIXA_*"] : provider === "stripe" ? ["STRIPE_SECRET_KEY", "STRIPE_WEBHOOK_SECRET"] : ["PROVIDER_*"],
        webhook: `/api/payments/webhook/${provider}`,
      },
    }, { status: 501 })
  }

  const reference = booking.payment_reference || makeRef(provider)
  const amount = Number(booking.amount_aoa ?? 0)

  const { data: payment, error: pErr } = await supabase
    .from("payments")
    .insert({
      tenant_id: booking.tenant_id,
      booking_id: booking.id,
      provider,
      method: provider === "manual" ? "reference" : "bank_transfer",
      status: "pending",
      amount_aoa: amount,
      currency: "AOA",
      reference,
      metadata: { source: "intent_api" },
    })
    .select("id,provider,status,amount_aoa,currency,reference")
    .single()
  if (pErr) return NextResponse.json({ error: pErr.message }, { status: 400 })

  await supabase.from("bookings").update({ payment_reference: reference, updated_at: new Date().toISOString() }).eq("id", booking.id)

  return NextResponse.json({
    ok: true,
    payment,
    checkout_url: null,
    instructions: provider === "bank_transfer"
      ? "Use a referência na transferência e confirme manualmente quando recebido."
      : "Use a referência e marque como pago após confirmação.",
  })
}
