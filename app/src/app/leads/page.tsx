"use client"

import { useEffect, useMemo, useState } from "react"
import { createBrowserClient } from "@supabase/ssr"
import { toast } from "sonner"
import { Plus, Phone, Mail, CalendarPlus, Users, UserPlus, PhoneCall, CheckCircle2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { getCurrentTenantId } from "@/hooks/use-dashboard"
import { EmptyState } from "@/components/shared/empty-state"
import { LoadingState } from "@/components/shared/loading-state"
import { StatusBadge } from "@/components/shared/status-badge"

type LeadStatus = "novo" | "contactado" | "fechado" | "perdido"
type Lead = {
  id: string
  contact_name: string
  contact_email: string | null
  contact_phone: string | null
  source: string | null
  message: string | null
  status: LeadStatus
  value_aoa: number | null
  created_at: string
}

const STATUS_LABELS: Record<LeadStatus, string> = {
  novo: "Novo",
  contactado: "Contactado",
  fechado: "Fechado",
  perdido: "Perdido",
}

export default function LeadsPage() {
  const supabase = useMemo(
    () => createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)!),
    []
  )
  const [loading, setLoading] = useState(true)
  const [tenantId, setTenantId] = useState<string | null>(null)
  const [artistDnaId, setArtistDnaId] = useState<string | null>(null)
  const [leads, setLeads] = useState<Lead[]>([])
  const [saving, setSaving] = useState(false)
  const [filter, setFilter] = useState<LeadStatus | "todos">("todos")
  const [form, setForm] = useState({ contact_name: "", contact_email: "", contact_phone: "", source: "", message: "", value_aoa: "" })

  const load = async () => {
    try {
      const tid = await getCurrentTenantId()
      setTenantId(tid)
      if (!tid) return
      const { data: artist } = await supabase.from("artist_dna").select("id").eq("tenant_id", tid).order("created_at", { ascending: false }).limit(1).maybeSingle()
      setArtistDnaId((artist as { id: string } | null)?.id ?? null)
      const { data, error } = await supabase
        .from("leads")
        .select("id,contact_name,contact_email,contact_phone,source,message,status,value_aoa,created_at")
        .eq("tenant_id", tid)
        .order("created_at", { ascending: false })
      if (error) throw error
      setLeads((data as Lead[]) || [])
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "Erro ao carregar oportunidades.")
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
          .from("leads")
          .select("id,contact_name,contact_email,contact_phone,source,message,status,value_aoa,created_at")
          .eq("tenant_id", tid)
          .order("created_at", { ascending: false })
        if (error) throw error
        if (!cancelled) setLeads((data as Lead[]) || [])
      } catch (e: unknown) {
        if (!cancelled) toast.error(e instanceof Error ? e.message : "Erro ao carregar oportunidades.")
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => { cancelled = true }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const createLead = async () => {
    if (!tenantId) return
    if (!form.contact_name.trim()) { toast.error("Indica o nome do contacto."); return }
    setSaving(true)
    const { error } = await supabase.from("leads").insert({
      tenant_id: tenantId,
      artist_dna_id: artistDnaId,
      contact_name: form.contact_name.trim(),
      contact_email: form.contact_email.trim() || null,
      contact_phone: form.contact_phone.trim() || null,
      source: form.source.trim() || null,
      message: form.message.trim() || null,
      status: "novo",
      value_aoa: form.value_aoa ? Number(form.value_aoa) : null,
    })
    setSaving(false)
    if (error) { toast.error(error.message); return }
    toast.success("Oportunidade criada.")
    setForm({ contact_name: "", contact_email: "", contact_phone: "", source: "", message: "", value_aoa: "" })
    await load()
  }

  const updateStatus = async (id: string, status: LeadStatus) => {
    const { error } = await supabase.from("leads").update({ status, updated_at: new Date().toISOString() }).eq("id", id)
    if (error) { toast.error(error.message); return }
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)))
    toast.success("Estado actualizado.")
  }

  const convertToBooking = async (lead: Lead) => {
    if (!tenantId) return
    const eventDate = new Date().toISOString().slice(0, 10)
    const { error } = await supabase.from("bookings").insert({
      tenant_id: tenantId,
      artist_dna_id: artistDnaId,
      lead_id: lead.id,
      title: `Booking - ${lead.contact_name}`,
      event_date: eventDate,
      location: null,
      amount_aoa: lead.value_aoa,
      notes: lead.message,
      status: "pendente",
      payment_status: "nao_pago",
    })
    if (error) { toast.error(error.message); return }
    await supabase.from("leads").update({ status: "contactado", updated_at: new Date().toISOString() }).eq("id", lead.id)
    setLeads((prev) => prev.map((l) => (l.id === lead.id ? { ...l, status: "contactado" } : l)))
    toast.success("Booking criado a partir do lead.")
  }

  if (loading) return <LoadingState lines={5} className="max-w-3xl" />

  const counts = {
    total: leads.length,
    novo: leads.filter((l) => l.status === "novo").length,
    contactado: leads.filter((l) => l.status === "contactado").length,
    fechado: leads.filter((l) => l.status === "fechado").length,
  }
  const visible = filter === "todos" ? leads : leads.filter((l) => l.status === filter)

  const summary = [
    { label: "Total", value: String(counts.total), icon: Users },
    { label: "Novos", value: String(counts.novo), icon: UserPlus },
    { label: "Contactados", value: String(counts.contactado), icon: PhoneCall },
    { label: "Fechados", value: String(counts.fechado), icon: CheckCircle2 },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Oportunidades</h1>
        <p className="text-muted-foreground">Gere leads e pedidos de booking.</p>
      </div>

      <section aria-label="Resumo de oportunidades" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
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
              </CardContent>
            </Card>
          )
        })}
      </section>

      <Card surface="secondary">
        <CardHeader>
          <CardTitle>Nova oportunidade</CardTitle>
          <CardDescription>Regista um novo lead/contacto.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-1">
              <Label htmlFor="contact_name">Nome do contacto *</Label>
              <Input id="contact_name" value={form.contact_name} onChange={(e) => setForm({ ...form, contact_name: e.target.value })} placeholder="Ex.: Promotor X" />
            </div>
            <div className="space-y-1">
              <Label htmlFor="source">Origem</Label>
              <Input id="source" value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })} placeholder="Instagram, WhatsApp, evento..." />
            </div>
            <div className="space-y-1">
              <Label htmlFor="contact_email">Email</Label>
              <Input id="contact_email" type="email" value={form.contact_email} onChange={(e) => setForm({ ...form, contact_email: e.target.value })} />
            </div>
            <div className="space-y-1">
              <Label htmlFor="contact_phone">Telefone</Label>
              <Input id="contact_phone" value={form.contact_phone} onChange={(e) => setForm({ ...form, contact_phone: e.target.value })} placeholder="+244..." />
            </div>
            <div className="space-y-1">
              <Label htmlFor="value_aoa">Valor estimado (AOA)</Label>
              <Input id="value_aoa" type="number" min="0" value={form.value_aoa} onChange={(e) => setForm({ ...form, value_aoa: e.target.value })} />
            </div>
          </div>
          <div className="space-y-1">
            <Label htmlFor="message">Notas / mensagem</Label>
            <Textarea id="message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={3} />
          </div>
          <Button onClick={() => void createLead()} disabled={saving || !tenantId}>
            <Plus className="mr-2 h-4 w-4" />{saving ? "A guardar..." : "Adicionar oportunidade"}
          </Button>
        </CardContent>
      </Card>

      <Card surface="secondary">
        <CardHeader>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <CardTitle>Lista</CardTitle>
              <CardDescription>{visible.length} de {leads.length} oportunidade(s).</CardDescription>
            </div>
            <div className="space-y-1">
              <Label htmlFor="lead-filter" className="text-xs text-muted-foreground">Filtrar por estado</Label>
              <select id="lead-filter" className="sb-select min-w-[180px]" value={filter} onChange={(e) => setFilter(e.target.value as LeadStatus | "todos")}>
                <option value="todos">Todos</option>
                {(Object.keys(STATUS_LABELS) as LeadStatus[]).map((s) => (
                  <option key={s} value={s}>{STATUS_LABELS[s]}</option>
                ))}
              </select>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {leads.length === 0 ? (
            <EmptyState title="Ainda não há oportunidades" description="Quando criar ou receber leads, eles vão aparecer aqui." />
          ) : visible.length === 0 ? (
            <EmptyState title="Sem resultados" description="Não há oportunidades com este estado." action={<Button variant="outline" size="sm" onClick={() => setFilter("todos")}>Limpar filtro</Button>} />
          ) : visible.map((lead) => (
            <div key={lead.id} className="rounded-xl border border-white/10 bg-[hsl(var(--sb-surface-inner)/0.35)] p-4 flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
              <div className="space-y-2 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="font-medium text-foreground">{lead.contact_name}</div>
                  <StatusBadge status={lead.status} />
                </div>
                <div className="text-xs text-muted-foreground flex flex-wrap gap-x-3 gap-y-1">
                  {lead.contact_phone && <span className="inline-flex items-center gap-1"><Phone className="h-3 w-3" />{lead.contact_phone}</span>}
                  {lead.contact_email && <span className="inline-flex items-center gap-1"><Mail className="h-3 w-3" />{lead.contact_email}</span>}
                  {lead.source && <span>Origem: {lead.source}</span>}
                  {lead.value_aoa != null && <span>{Number(lead.value_aoa).toLocaleString("pt-AO")} Kz</span>}
                </div>
                {lead.message && <p className="text-sm text-muted-foreground">{lead.message}</p>}
              </div>
              <div className="flex items-center gap-2 flex-wrap shrink-0">
                <Button variant="outline" size="sm" onClick={() => void convertToBooking(lead)}>
                  <CalendarPlus className="mr-2 h-4 w-4" />Criar booking
                </Button>
                <select
                  aria-label={`Estado de ${lead.contact_name}`}
                  className="sb-select"
                  value={lead.status}
                  onChange={(e) => void updateStatus(lead.id, e.target.value as LeadStatus)}
                >
                  {(Object.keys(STATUS_LABELS) as LeadStatus[]).map((s) => (
                    <option key={s} value={s}>{STATUS_LABELS[s]}</option>
                  ))}
                </select>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
