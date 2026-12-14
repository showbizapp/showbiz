import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

type StatusTone = "default" | "secondary" | "destructive" | "outline" | "success" | "warning" | "info" | "muted"

const MAP: Record<string, { label: string; tone: StatusTone }> = {
  // leads
  novo: { label: "Novo", tone: "info" },
  contactado: { label: "Contactado", tone: "warning" },
  fechado: { label: "Fechado", tone: "success" },
  perdido: { label: "Perdido", tone: "muted" },
  // bookings
  pendente: { label: "Pendente", tone: "warning" },
  confirmado: { label: "Confirmado", tone: "info" },
  concluido: { label: "Concluído", tone: "success" },
  cancelado: { label: "Cancelado", tone: "muted" },
  // payments
  nao_pago: { label: "Não pago", tone: "muted" },
  parcial: { label: "Parcial", tone: "warning" },
  pago: { label: "Pago", tone: "success" },
  reembolsado: { label: "Reembolsado", tone: "info" },
  // generic
  ativo: { label: "Ativo", tone: "success" },
  inativo: { label: "Inativo", tone: "muted" },
  rascunho: { label: "Rascunho", tone: "muted" },
  publicado: { label: "Publicado", tone: "success" },
}

export function StatusBadge({ status, label, className }: { status: string; label?: string; className?: string }) {
  const cfg = MAP[status] ?? { label: label ?? status, tone: "secondary" as const }
  return <Badge variant={cfg.tone} className={cn("capitalize", className)}>{label ?? cfg.label}</Badge>
}
