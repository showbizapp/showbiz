import { BarChart3 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-[hsl(var(--sb-accent-soft))]">Módulo</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Analytics</h1>
        <p className="mt-2 text-muted-foreground">Métricas de desempenho e crescimento da carreira.</p>
      </div>
      <Card surface="secondary">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[hsl(var(--sb-accent)/0.22)] bg-[hsl(var(--sb-accent)/0.10)] text-[hsl(var(--sb-accent))]">
              <BarChart3 className="h-5 w-5" />
            </div>
            <div>
              <CardTitle>Em desenvolvimento</CardTitle>
              <CardDescription>Os indicadores reais do MVP já aparecem no Dashboard.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Quando o módulo for activado, vai consolidar métricas de conteúdos, oportunidades, bookings e receita.
        </CardContent>
      </Card>
    </div>
  )
}
