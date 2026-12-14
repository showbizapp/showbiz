"use client"

import { useMemo, useState } from "react"
import { createBrowserClient } from "@supabase/ssr"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export function BookingForm({ artistUuid, artistName }: { artistUuid: string; artistName: string }) {
  const supabase = useMemo(
    () => createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)!),
    []
  )
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ contact_name: "", contact_email: "", contact_phone: "", message: "" })

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.contact_name.trim()) { toast.error("Indica o teu nome."); return }
    if (!form.contact_email.trim() && !form.contact_phone.trim()) { toast.error("Indica email ou telefone."); return }
    setLoading(true)
    const { error } = await supabase.rpc("create_public_booking", {
      p_artist_uuid: artistUuid,
      p_contact_name: form.contact_name.trim(),
      p_contact_email: form.contact_email.trim() || null,
      p_contact_phone: form.contact_phone.trim() || null,
      p_message: form.message.trim() || null,
      p_source: "perfil_publico",
    })
    setLoading(false)
    if (error) { toast.error(error.message || "Não foi possível enviar o pedido."); return }
    setSent(true)
    toast.success("Pedido enviado com sucesso.")
  }

  if (sent) {
    return (
      <div className="sb-surface sb-surface--secondary border-[hsl(var(--sb-accent)/0.20)] bg-[hsl(var(--sb-accent)/0.06)] p-6">
        <h2 className="font-semibold">Pedido enviado</h2>
        <p className="text-sm text-muted-foreground mt-2">O pedido de booking para {artistName} foi registado. O artista/contacto irá responder.</p>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="sb-surface sb-surface--secondary p-6 space-y-4">
      <div>
        <h2 className="font-semibold">Pedir booking</h2>
        <p className="text-sm text-muted-foreground">Envia um pedido directo para {artistName}.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-1">
          <Label htmlFor="booking_name">Nome *</Label>
          <Input id="booking_name" value={form.contact_name} onChange={(e) => setForm({ ...form, contact_name: e.target.value })} placeholder="O teu nome" required />
        </div>
        <div className="space-y-1">
          <Label htmlFor="booking_phone">Telefone</Label>
          <Input id="booking_phone" value={form.contact_phone} onChange={(e) => setForm({ ...form, contact_phone: e.target.value })} placeholder="+244..." />
        </div>
      </div>
      <div className="space-y-1">
        <Label htmlFor="booking_email">Email</Label>
        <Input id="booking_email" type="email" value={form.contact_email} onChange={(e) => setForm({ ...form, contact_email: e.target.value })} placeholder="nome@exemplo.com" />
      </div>
      <div className="space-y-1">
        <Label htmlFor="booking_message">Mensagem</Label>
        <Textarea id="booking_message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tipo de evento, data, local, orçamento..." rows={4} />
      </div>
      <Button type="submit" disabled={loading}>{loading ? "A enviar..." : "Enviar pedido"}</Button>
    </form>
  )
}
