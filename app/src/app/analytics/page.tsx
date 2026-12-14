import Link from "next/link"
import { ArrowRight, BarChart3, CalendarDays, LayoutDashboard, Target } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const nextBlocks = [
  "Evolução de receita e pagamentos por período",
  "Conversão de oportunidades em bookings",
  "Actividade de conteúdos e crescimento do perfil",
]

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
              <CardDescription>Os indicadores reais do MVP já aparecem no Dashboard. Este módulo vai consolidar métricas com mais detalhe.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-sm font-medium text-foreground">Próximos blocos</p>
            <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
              {nextBlocks.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--sb-accent))]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            <Button variant="outline" size="sm" asChild>
              <Link href="/dashboard"><LayoutDashboard className="mr-2 h-4 w-4" />Dashboard</Link>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <Link href="/bookings"><CalendarDays className="mr-2 h-4 w-4" />Bookings</Link>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/leads"><Target className="mr-2 h-4 w-4" />Oportunidades <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
