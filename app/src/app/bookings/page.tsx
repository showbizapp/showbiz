"use client"

import { useEffect, useMemo, useState } from "react"
import { createBrowserClient } from "@supabase/ssr"
import { toast } from "sonner"
import { Plus, Calendar, MapPin, Receipt, CheckCircle2, Copy, Wallet, Clock3, BadgeCheck } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { getCurrentTenantId } from "@/hooks/use-dashboard"
import { EmptyState } from "@/components/shared/empty-state"
import { LoadingState } from "@/components/shared/loading-state"
import { StatusBadge } from "@/components/shared/status-badge"

type BookingStatus = "pendente" | "confirmado" | "concluido" | "cancelado"
type PaymentStatus = "nao_pago" | "parcial" | "pago" | "reembolsado"
type Booking = {
  id: string
  title: string
  event_date: string
  start_time: string | null
  location: string | null
  status: BookingStatus
  payment_status: PaymentStatus
  amount_aoa: number | null
  payment_reference: string | null
  notes: string | null
}

const STATUS: Record<BookingStatus, string> = { pendente: "Pendente", confirmado: "Confirmado", concluido: "Concluído", cancelado: "Cancelado" }
const PAY: Record<PaymentStatus, string> = { nao_pago: "Não pago", parcial: "Parcial", pago: "Pago", reembolsado: "Reembolsado" }

function makeRef() {
  const d = new Date().toISOString().slice(0, 10).replace(/-/g, "")
  const rand = Math.random().toString(36).toUpperCase().slice(2, 8)
  return `SB-${d}-${rand}`
}

function formatKz(value: number) {
  return `${Math.round(value).toLocaleString("pt-AO")} Kz`
}

export default function BookingsPage() {
  const supabase = useMemo(
    () => createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)!),
    []
  )
  const [loading, setLoading] = useState(true)
  const [tenantId, setTenantId] = useState<string | null>(null)
  const [artistDnaId, setArtistDnaId] = useState<string | null>(null)
  const [items, setItems] = useState<Booking[]>([])
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({ title: "", event_date: "", start_time: "", location: "", amount_aoa: "", notes: "" })

  const load = async () => {
    try {
      const tid = await getCurrentTenantId()
      setTenantId(tid)
      if (!tid) return
      const { data: artist } = await supabase.from("artist_dna").select("id").eq("tenant_id", tid).order("created_at", { ascending: false }).limit(1).maybeSingle()
      setArtistDnaId((artist as { id: string } | null)?.id ?? null)
      const { data, error } = await supabase
        .from("bookings")
        .select("id,title,event_date,start_time,location,status,payment_status,amount_aoa,payment_reference,notes")
        .eq("tenant_id", tid)
        .order("event_date", { ascending: true })
      if (error) throw error
      setItems((data as Booking[]) || [])
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "Erro ao carregar agenda.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const tid = await getCurrentTenantId()
        if (cancelled) return
        setTenantId(tid)
        if (!tid) { setLoading(false); return }
        const { data: artist } = await supabase.from("artist_dna").select("id").eq("tenant_id", tid).order("created_at", { ascending: false }).limit(1).maybeSingle()
        if (cancelled) return
        setArtistDnaId((artist as { id: string } | null)?.id ?? null)
        const { data, error } = await supabase
          .from("bookings")
          .select("id,title,event_date,start_time,location,status,payment_status,amount_aoa,payment_reference,notes")
          .eq("tenant_id", tid)
          .order("event_date", { ascending: true })
        if (error) throw error
        if (!cancelled) setItems((data as Booking[]) || [])
      } catch (e: unknown) {
        if (!cancelled) toast.error(e instanceof Error ? e.message : "Erro ao carregar agenda.")
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => { cancelled = true }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const create = async () => {
    if (!tenantId) return
    if (!form.title.trim()) { toast.error("Indica o título."); return }
    if (!form.event_date) { toast.error("Indica a data."); return }
    setSaving(true)
    const { error } = await supabase.from("bookings").insert({
      tenant_id: tenantId,
      artist_dna_id: artistDnaId,
      title: form.title.trim(),
      event_date: form.event_date,
      start_time: form.start_time || null,
      location: form.location.trim() || null,
      amount_aoa: form.amount_aoa ? Number(form.amount_aoa) : null,
      notes: form.notes.trim() || null,
      status: "pendente",
      payment_status: "nao_pago",
      payment_reference: null,
    })
    setSaving(false)
    if (error) { toast.error(error.message); return }
    toast.success("Booking criado.")
    setForm({ title: "", event_date: "", start_time: "", location: "", amount_aoa: "", notes: "" })
    await load()
  }

  const patch = async (id: string, values: Partial<Pick<Booking, "status" | "payment_status" | "payment_reference">>) => {
    const { error } = await supabase.from("bookings").update({ ...values, updated_at: new Date().toISOString() }).eq("id", id)
    if (error) { toast.error(error.message); return }
    setItems((prev) => prev.map((b) => (b.id === id ? { ...b, ...values } : b)))
    toast.success("Actualizado.")
  }

  const ensurePaymentRecord = async (b: Booking, ref: string, status: "pending" | "paid", provider: "manual" | "multicaixa_express" | "bank_transfer") => {
    if (!tenantId) return
    const { data: existing } = await supabase.from("payments").select("id").eq("booking_id", b.id).eq("reference", ref).limit(1).maybeSingle()
    if (existing?.id) {
      await supabase.from("payments").update({ status, updated_at: new Date().toISOString() }).eq("id", (existing as { id: string }).id)
      return
    }
    await supabase.from("payments").insert({
      tenant_id: tenantId,
      booking_id: b.id,
      provider,
      method: provider === "manual" ? "reference" : provider,
      status,
      amount_aoa: b.amount_aoa ?? 0,
      currency: "AOA",
      reference: ref,
      metadata: { source: "dashboard" },
    })
  }

  const generateReference = async (b: Booking, provider: "manual" | "multicaixa_express" | "bank_transfer" = "manual") => {
    if (b.payment_reference) { toast.success(`Referência: ${b.payment_reference}`); return }
    const ref = makeRef()
    await patch(b.id, { payment_reference: ref })
    await ensurePaymentRecord({ ...b, payment_reference: ref }, ref, "pending", provider)
  }

  const markPaid = async (b: Booking) => {
    const ref = b.payment_reference || makeRef()
    await patch(b.id, { payment_status: "pago", payment_reference: ref })
    await ensurePaymentRecord({ ...b, payment_reference: ref }, ref, "paid", "manual")
  }

  const copyReference = async (ref: string) => {
    try {
      await navigator.clipboard.writeText(ref)
      toast.success("Referência copiada.")
    } catch {
      toast.error("Não foi possível copiar a referência.")
    }
  }

  if (loading) return <LoadingState lines={5} className="max-w-3xl" />

  const grouped = items.reduce<Record<string, Booking[]>>((acc, b) => {
    (acc[b.event_date] ||= []).push(b)
    return acc
  }, {})
  const dates = Object.keys(grouped).sort()

  const total = items.length
  const confirmados = items.filter((b) => b.status === "confirmado" || b.status === "concluido").length
  const pago = items.filter((b) => b.payment_status === "pago").reduce((s, b) => s + Number(b.amount_aoa ?? 0), 0)
  const porReceber = items.filter((b) => b.payment_status !== "pago" && b.payment_status !== "reembolsado").reduce((s, b) => s + Number(b.amount_aoa ?? 0), 0)

  const summary = [
    { label: "Bookings", value: String(total), hint: "no total", icon: Calendar },
    { label: "Confirmados", value: String(confirmados), hint: "confirmados/concluídos", icon: BadgeCheck },
    { label: "Recebido", value: formatKz(pago), hint: "pagamentos confirmados", icon: Wallet },
    { label: "Por receber", value: formatKz(porReceber), hint: "exclui reembolsados", icon: Clock3 },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Agenda & Bookings</h1>
        <p className="text-muted-foreground">Agenda de eventos, estados e pagamentos.</p>
      </div>

      <section aria-label="Resumo de bookings" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {summary.map((item) => {
          const Icon = item.icon
          return (
            <Card key={item.label} surface="secondary">
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{item.label}</p>
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[hsl(var(--sb-accent)/0.18)] bg-[hsl(var(--sb-accent)/0.10)] text-[hsl(var(--sb-accent))]">
                    <Icon className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-2 text-2xl font-semibold tracking-tight text-foreground">{item.value}</p>
                <p className="mt-1 text-xs text-muted-foreground">{item.hint}</p>
              </CardContent>
            </Card>
          )
        })}
      </section>

      <Card surface="secondary">
        <CardHeader>
          <CardTitle>Novo booking</CardTitle>
          <CardDescription>Regista um evento/show.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-1">
              <Label htmlFor="title">Título *</Label>
              <Input id="title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Ex.: Show Luanda" />
            </div>
            <div className="space-y-1">
              <Label htmlFor="event_date">Data *</Label>
              <Input id="event_date" type="date" value={form.event_date} onChange={(e) => setForm({ ...form, event_date: e.target.value })} />
            </div>
            <div className="space-y-1">
              <Label htmlFor="start_time">Hora</Label>
              <Input id="start_time" type="time" value={form.start_time} onChange={(e) => setForm({ ...form, start_time: e.target.value })} />
            </div>
            <div className="space-y-1">
              <Label htmlFor="location">Local</Label>
              <Input id="location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="Luanda, Angola" />
            </div>
            <div className="space-y-1">
              <Label htmlFor="amount_aoa">Valor (AOA)</Label>
              <Input id="amount_aoa" type="number" min="0" value={form.amount_aoa} onChange={(e) => setForm({ ...form, amount_aoa: e.target.value })} />
            </div>
          </div>
          <div className="space-y-1">
            <Label htmlFor="notes">Notas</Label>
            <Textarea id="notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={3} />
          </div>
          <Button onClick={() => void create()} disabled={saving || !tenantId}>
            <Plus className="mr-2 h-4 w-4" />{saving ? "A guardar..." : "Adicionar booking"}
          </Button>
        </CardContent>
      </Card>

      <Card surface="secondary">
        <CardHeader>
          <CardTitle>Agenda</CardTitle>
          <CardDescription>{items.length} booking(s). Pagamento manual por referência (estrutura pronta para gateway/webhook).</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {items.length === 0 ? (
            <EmptyState title="Sem bookings ainda" description="Crie um booking manualmente ou converta um lead em oportunidade." />
          ) : dates.map((date) => (
            <div key={date} className="space-y-2">
              <div className="text-sm font-medium flex items-center gap-2 text-foreground"><Calendar className="h-4 w-4 text-[hsl(var(--sb-accent))]" />{new Date(date + "T00:00:00").toLocaleDateString("pt-AO")}</div>
              {grouped[date].map((b) => (
                <div key={b.id} className="rounded-xl border border-white/10 bg-[hsl(var(--sb-surface-inner)/0.35)] p-4 space-y-3">
                  <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                    <div className="space-y-2 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <div className="font-medium text-foreground">{b.title}</div>
                        <StatusBadge status={b.status} />
                        <StatusBadge status={b.payment_status} />
                      </div>
                      <div className="text-xs text-muted-foreground flex flex-wrap gap-x-3 gap-y-1">
                        {b.start_time && <span className="inline-flex items-center gap-1"><Clock3 className="h-3 w-3" />{b.start_time.slice(0,5)}</span>}
                        {b.location && <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" />{b.location}</span>}
                        {b.amount_aoa != null && <span className="inline-flex items-center gap-1"><Wallet className="h-3 w-3" />{formatKz(Number(b.amount_aoa))}</span>}
                      </div>
                      {b.payment_reference && (
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-mono text-muted-foreground">Ref: {b.payment_reference}</span>
                          <Button variant="ghost" size="sm" className="h-7 px-2" onClick={() => void copyReference(b.payment_reference!)}>
                            <Copy className="mr-1.5 h-3.5 w-3.5" />Copiar
                          </Button>
                        </div>
                      )}
                      {b.notes && <p className="text-sm text-muted-foreground">{b.notes}</p>}
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <select aria-label={`Estado ${b.title}`} className="sb-select" value={b.status} onChange={(e) => void patch(b.id, { status: e.target.value as BookingStatus })}>
                        {(Object.keys(STATUS) as BookingStatus[]).map((s) => <option key={s} value={s}>{STATUS[s]}</option>)}
                      </select>
                      <select aria-label={`Pagamento ${b.title}`} className="sb-select" value={b.payment_status} onChange={(e) => void patch(b.id, { payment_status: e.target.value as PaymentStatus })}>
                        {(Object.keys(PAY) as PaymentStatus[]).map((s) => <option key={s} value={s}>{PAY[s]}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    <Button variant="outline" size="sm" onClick={() => void generateReference(b)}>
                      <Receipt className="mr-2 h-4 w-4" />{b.payment_reference ? "Ver referência" : "Gerar referência"}
                    </Button>
                    {b.payment_status !== "pago" && (
                      <Button variant="outline" size="sm" onClick={() => void markPaid(b)}>
                        <CheckCircle2 className="mr-2 h-4 w-4" />Marcar pago
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
