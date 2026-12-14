"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Calendar,
  Clock,
  FileText,
  PlusCircle,
  Users,
  Wallet,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Skeleton } from "@/components/ui/skeleton"
import { useDashboard, getCurrentTenantId } from "@/hooks/use-dashboard"
import { useBookingInsights } from "@/hooks/use-booking-insights"
import { useAuth } from "@/hooks/use-auth"
import { PageContainer } from "@/components/shared/page-container"
import { EmptyState } from "@/components/shared/empty-state"
import { ErrorState } from "@/components/shared/error-state"
import { StatusBadge } from "@/components/shared/status-badge"
import { RevenueChart } from "@/components/dashboard/revenue-chart"
import { cn } from "@/lib/utils"

function greeting() {
  const h = new Date().getHours()
  if (h < 12) return "Bom dia"
  if (h < 19) return "Boa tarde"
  return "Boa noite"
}

function formatKz(value: number) {
  return `${Math.round(value).toLocaleString("pt-AO")} Kz`
}

function formatEventDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("pt-AO")
}

function relativeTime(iso: string) {
  const diff = Date.now() - new Date(iso).getTime()
  const minutes = Math.max(0, Math.round(diff / 60_000))
  if (minutes < 1) return "agora"
  if (minutes < 60) return `há ${minutes} min`
  const hours = Math.round(minutes / 60)
  if (hours < 24) return `há ${hours} h`
  const days = Math.round(hours / 24)
  if (days === 1) return "ontem"
  if (days < 30) return `há ${days} dias`
  const months = Math.round(days / 30)
  if (months < 12) return `há ${months} ${months === 1 ? "mês" : "meses"}`
  return new Date(iso).toLocaleDateString("pt-AO")
}

const tileClass =
  "inline-flex items-center justify-center rounded-xl border border-[hsl(var(--sb-accent)/0.18)] bg-[hsl(var(--sb-accent)/0.10)] text-[hsl(var(--sb-accent))]"

const quickActions = [
  { href: "/onboarding", label: "Completar Artist DNA", icon: Users },
  { href: "/content", label: "Gerir conteúdos", icon: FileText },
  { href: "/leads", label: "Ver oportunidades", icon: Briefcase },
  { href: "/bookings", label: "Abrir agenda", icon: Calendar },
]

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth()
  const [tenantId, setTenantId] = useState<string | null>(null)
  const [tenantChecked, setTenantChecked] = useState(false)

  const { stats, recentActivity, upcomingBookings, profile, loading: statsLoading, error } = useDashboard(tenantId)
  const insights = useBookingInsights(tenantId)

  useEffect(() => {
    if (!user) return
    let cancelled = false
    getCurrentTenantId().then((id) => {
      if (cancelled) return
      setTenantId(id)
      setTenantChecked(true)
    })
    return () => { cancelled = true }
  }, [user?.id]) // eslint-disable-line react-hooks/exhaustive-deps

  const isLoading = authLoading || (user && !tenantChecked) || (user && tenantId && statsLoading)
  const displayName = profile?.stage_name || user?.email?.split("@")[0] || "Artista"
  const hasProfile = stats.artistas > 0
  const completeness = profile?.completeness ?? 0
  const missing = profile?.missing ?? []

  if (isLoading) {
    return (
      <PageContainer className="space-y-4">
        <div className="space-y-3">
          <Skeleton className="h-5 w-24 rounded-full" />
          <Skeleton className="h-10 w-80 max-w-full" />
          <Skeleton className="h-4 w-96 max-w-full" />
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="sb-surface sb-surface--secondary space-y-3 p-4">
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-8 w-16" />
              <Skeleton className="h-3 w-24" />
            </div>
          ))}
        </div>
        <div className="grid gap-3 xl:grid-cols-12">
          <div className="sb-surface sb-surface--secondary h-[340px] p-5 xl:col-span-8">
            <Skeleton className="h-5 w-40" />
            <Skeleton className="mt-6 h-56 w-full" />
          </div>
          <div className="sb-surface sb-surface--secondary h-[340px] space-y-3 p-5 xl:col-span-4">
            <Skeleton className="h-5 w-36" />
            {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-10 w-full" />)}
          </div>
        </div>
      </PageContainer>
    )
  }

  const statCards = [
    { label: "Artistas", value: stats.artistas.toLocaleString("pt-AO"), hint: "Perfis Artist DNA", icon: Users, href: "/artist-dna" },
    { label: "Conteúdos", value: stats.conteudos.toLocaleString("pt-AO"), hint: "Materiais carregados", icon: FileText, href: "/content" },
    { label: "Oportunidades", value: stats.oportunidades.toLocaleString("pt-AO"), hint: "Leads e contactos", icon: Briefcase, href: "/leads" },
    { label: "Receita", value: formatKz(stats.receitaAoa), hint: `${stats.bookingsPagos} pagamento(s) confirmado(s)`, icon: Wallet, href: "/bookings" },
  ]

  const recentBookings = insights.rows.slice(0, 5)
  const periodConfirmado = insights.monthly.reduce((sum, point) => sum + point.confirmado, 0)
  const periodPrevisto = insights.monthly.reduce((sum, point) => sum + point.previsto, 0)
  const monthsWithData = insights.monthly.filter((point) => point.confirmado > 0 || point.previsto > 0).length

  return (
    <PageContainer className="space-y-3.5">
      {/* Page header */}
      <header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <span className="inline-flex items-center gap-2 rounded-full border border-[hsl(var(--sb-accent)/0.20)] bg-[hsl(var(--sb-accent)/0.08)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[hsl(var(--sb-accent-soft))]">
            <span className="h-1 w-1 rounded-full bg-[hsl(var(--sb-accent))]" aria-hidden="true" />
            Visão geral
          </span>
          <h1 className="mt-2.5 text-[26px] font-semibold leading-tight tracking-tight text-foreground sm:text-[30px]">
            {greeting()}, <span className="text-foreground/90">{displayName}</span>
          </h1>
          <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-muted-foreground sm:text-sm">
            A sua carreira, oportunidades e próximos passos num só lugar.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" asChild>
            <Link href="/leads"><Briefcase className="mr-2 h-4 w-4" />Oportunidades</Link>
          </Button>
          <Button asChild>
            <Link href="/artist-dna"><PlusCircle className="mr-2 h-4 w-4" />Ver Artist DNA</Link>
          </Button>
        </div>
      </header>

      {error && <ErrorState message={error} />}

      {!tenantId && !authLoading && tenantChecked && (
        <div className="rounded-2xl border border-amber-300/20 bg-amber-300/[0.06] px-4 py-3 text-sm text-amber-100">
          A sua conta ainda não tem um espaço de trabalho associado. Complete o registo ou contacte o suporte.
        </div>
      )}

      {/* KPI indicators - real metrics only */}
      <section aria-label="Indicadores principais" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((stat) => {
          const Icon = stat.icon
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className={cn(
                "sb-surface sb-surface--secondary sb-surface--interactive group flex min-h-[132px] flex-col justify-between p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  {stat.label}
                </p>
                <span className={cn(tileClass, "h-10 w-10 shrink-0")}>
                  <Icon className="h-[18px] w-[18px]" />
                </span>
              </div>
              <div className="mt-3">
                <p className="truncate text-[28px] font-semibold leading-none tracking-tight tabular-nums text-foreground" title={stat.value}>
                  {stat.value}
                </p>
                <p className="mt-1.5 flex items-center gap-1 text-[11px] text-muted-foreground">
                  <span className="truncate">{stat.hint}</span>
                  <ArrowUpRight className="h-3 w-3 shrink-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                </p>
              </div>
            </Link>
          )
        })}
      </section>

      {/* Analytics + recent activity */}
      <div className="grid gap-3 xl:grid-cols-12">
        <section className="sb-surface sb-surface--secondary p-4 sm:p-5 xl:col-span-8" aria-labelledby="revenue-title">
          <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
            <div className="min-w-0">
              <h2 id="revenue-title" className="text-[15px] font-semibold tracking-tight text-foreground">
                Receita por mês
              </h2>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                Valores por mês de evento - confirmado vs previsto.
              </p>
            </div>
            <div className="flex items-center gap-5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Confirmado no período</p>
                <p className="mt-0.5 text-sm font-semibold tabular-nums text-[hsl(var(--sb-accent-soft))]">{formatKz(periodConfirmado)}</p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Previsto no período</p>
                <p className="mt-0.5 text-sm font-semibold tabular-nums text-cyan-200">{formatKz(periodPrevisto)}</p>
              </div>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--sb-accent))]" aria-hidden="true" />
                Confirmado
              </span>
              <span className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" aria-hidden="true" />
                Previsto
              </span>
            </div>
            {insights.hasChartData ? (
              <p className="text-[11px] text-muted-foreground">
                {monthsWithData === 1
                  ? "1 mês com valores registados no período."
                  : `${monthsWithData} meses com valores registados no período.`}
              </p>
            ) : null}
          </div>

          <div className="mt-3 h-[240px] sm:h-[300px]">
            {insights.loading ? (
              <Skeleton className="h-full w-full rounded-xl" />
            ) : insights.hasChartData ? (
              <RevenueChart data={insights.monthly} />
            ) : (
              <div className="flex h-full items-center justify-center">
                <EmptyState
                  title="Sem valores no período"
                  description="Os pagamentos confirmados e os bookings previstos aparecem aqui assim que existirem."
                  action={<Button variant="outline" size="sm" asChild><Link href="/bookings">Abrir agenda</Link></Button>}
                  className="w-full"
                />
              </div>
            )}
          </div>
        </section>

        <section className="sb-surface sb-surface--secondary flex flex-col p-4 sm:p-5 xl:col-span-4" aria-labelledby="activity-title">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 id="activity-title" className="text-[15px] font-semibold tracking-tight text-foreground">
                Atividade recente
              </h2>
              <p className="mt-0.5 text-[11px] text-muted-foreground">Últimas acções registadas no seu espaço.</p>
            </div>
            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--sb-accent))] shadow-[0_0_0_4px_hsl(var(--sb-accent)/0.10)]" aria-hidden="true" />
          </div>

          <div className="mt-2 flex-1">
            {recentActivity.length > 0 ? (
              <ul className="divide-y divide-white/[0.06]">
                {recentActivity.map((activity) => (
                  <li key={activity.id} className="flex items-start gap-3 py-3 first:pt-2 last:pb-1">
                    <span className={cn(tileClass, "mt-0.5 h-8 w-8 shrink-0")}>
                      <Users className="h-3.5 w-3.5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-medium text-foreground">{activity.description}</p>
                      <p className="mt-0.5 text-[11px] text-muted-foreground">{relativeTime(activity.created_at)}</p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-3 flex items-start gap-3 rounded-xl border border-dashed border-white/10 bg-[hsl(var(--sb-surface-inner)/0.35)] px-3.5 py-3">
                <span className={cn(tileClass, "h-8 w-8 shrink-0")}>
                  <Activity className="h-3.5 w-3.5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[12px] font-medium text-foreground">Ainda não há atividade registada</p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">
                    As acções do seu espaço aparecem aqui assim que existirem.
                  </p>
                </div>
              </div>
            )}
          </div>

          {upcomingBookings.length > 0 ? (
            <div className="mt-3 border-t border-white/[0.06] pt-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Próximo booking</p>
              <Link
                href="/bookings"
                className="mt-2 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[hsl(var(--sb-surface-inner)/0.45)] px-3 py-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
              >
                <span className="min-w-0">
                  <span className="block truncate text-[13px] font-medium text-foreground">{upcomingBookings[0].title}</span>
                  <span className="mt-0.5 flex items-center gap-1.5 text-[11px] text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {formatEventDate(upcomingBookings[0].event_date)}
                  </span>
                </span>
                <StatusBadge status={upcomingBookings[0].status} className="shrink-0" />
              </Link>
            </div>
          ) : null}
        </section>
      </div>

      {/* Recent bookings + Artist DNA / quick actions */}
      <div className="grid gap-3 xl:grid-cols-12">
        <section className="sb-surface sb-surface--secondary p-4 sm:p-5 xl:col-span-8" aria-labelledby="bookings-title">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 id="bookings-title" className="text-[15px] font-semibold tracking-tight text-foreground">
                Bookings e pagamentos
              </h2>
              <p className="mt-0.5 text-[11px] text-muted-foreground">Eventos e pagamentos do seu espaço.</p>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/bookings">Abrir agenda <ArrowRight className="ml-1 h-3.5 w-3.5" /></Link>
            </Button>
          </div>

          {insights.loading ? (
            <div className="mt-3 space-y-2">
              {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-11 w-full" />)}
            </div>
          ) : recentBookings.length > 0 ? (
            <>
              {/* Desktop table */}
              <div className="mt-3 hidden overflow-hidden rounded-xl border border-white/[0.07] sm:block">
                <table className="w-full text-left">
                  <caption className="sr-only">Bookings e respetivos estados de pagamento</caption>
                  <thead className="bg-[hsl(var(--sb-surface-inner)/0.45)] text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">Evento</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Data</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Estado</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Pagamento</th>
                      <th scope="col" className="px-4 py-3 text-right font-semibold">Valor</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06]">
                    {recentBookings.map((booking) => (
                      <tr key={booking.id} className="transition-colors hover:bg-white/[0.03]">
                        <td className="max-w-[240px] px-4 py-3">
                          <p className="truncate text-[13px] font-medium text-foreground" title={booking.title}>{booking.title}</p>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-xs text-muted-foreground">
                          {formatEventDate(booking.event_date)}
                        </td>
                        <td className="px-4 py-3"><StatusBadge status={booking.status} /></td>
                        <td className="px-4 py-3"><StatusBadge status={booking.payment_status} /></td>
                        <td className="whitespace-nowrap px-4 py-3 text-right text-[13px] font-medium tabular-nums text-foreground">
                          {booking.amount_aoa ? formatKz(Number(booking.amount_aoa)) : "-"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile list */}
              <ul className="mt-3 space-y-2 sm:hidden">
                {recentBookings.map((booking) => (
                  <li key={booking.id} className="rounded-xl border border-white/10 bg-[hsl(var(--sb-surface-inner)/0.45)] px-3 py-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <p className="min-w-0 flex-1 truncate text-[13px] font-medium text-foreground">{booking.title}</p>
                      <span className="shrink-0 text-[12px] tabular-nums text-foreground">
                        {booking.amount_aoa ? formatKz(Number(booking.amount_aoa)) : "-"}
                      </span>
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
                      <span>{formatEventDate(booking.event_date)}</span>
                      <StatusBadge status={booking.status} />
                      <StatusBadge status={booking.payment_status} />
                    </div>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <EmptyState
              title="Sem bookings registados"
              description="Crie o primeiro evento na agenda para acompanhar valores e pagamentos."
              action={<Button variant="outline" size="sm" asChild><Link href="/bookings">Criar booking</Link></Button>}
              className="mt-3"
            />
          )}
        </section>

        <div className="space-y-3 xl:col-span-4">
          {/* Artist DNA - real completeness */}
          <section className="sb-surface sb-surface--secondary p-4 sm:p-5" aria-labelledby="dna-title">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 id="dna-title" className="text-[15px] font-semibold tracking-tight text-foreground">Artist DNA</h2>
                <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
                  {profile && hasProfile ? `${profile.stage_name} · perfil artístico` : "Configure o seu perfil artístico"}
                </p>
              </div>
              <span className={cn(tileClass, "h-9 w-9 shrink-0")}>
                <Users className="h-4 w-4" />
              </span>
            </div>

            <div className="mt-4 flex items-end justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Completude</p>
                <p className="mt-1 text-[32px] font-semibold leading-none tracking-tight tabular-nums text-foreground">
                  {completeness}%
                </p>
              </div>
              <Button variant="outline" size="sm" asChild>
                <Link href="/onboarding">{hasProfile ? "Editar perfil" : "Criar perfil"}</Link>
              </Button>
            </div>

            <Progress value={completeness} className="mt-3 h-1.5 bg-white/[0.08]" />

            {hasProfile && missing.length > 0 ? (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {missing.slice(0, 4).map((item) => (
                  <span key={item} className="rounded-full border border-white/10 bg-[hsl(var(--sb-surface-inner)/0.45)] px-2.5 py-1 text-[11px] text-muted-foreground">
                    {item}
                  </span>
                ))}
                {missing.length > 4 ? (
                  <span className="rounded-full border border-white/10 bg-[hsl(var(--sb-surface-inner)/0.45)] px-2.5 py-1 text-[11px] text-muted-foreground">
                    +{missing.length - 4}
                  </span>
                ) : null}
              </div>
            ) : hasProfile ? (
              <p className="mt-3 rounded-lg border border-[hsl(var(--sb-accent)/0.20)] bg-[hsl(var(--sb-accent)/0.08)] px-3 py-2 text-[11px] text-[hsl(var(--sb-accent-soft))]">
                Perfil completo - pronto para apoiar oportunidades.
              </p>
            ) : (
              <p className="mt-3 text-[11px] text-muted-foreground">Crie o perfil para desbloquear o EPK público e as oportunidades.</p>
            )}
          </section>

          {/* Quick actions - preserved functionality */}
          <section className="sb-surface sb-surface--secondary p-4" aria-labelledby="actions-title">
            <h2 id="actions-title" className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Acções rápidas
            </h2>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {quickActions.map((action) => {
                const Icon = action.icon
                return (
                  <Link
                    key={action.href}
                    href={action.href}
                    className="flex items-center gap-2 rounded-xl border border-white/10 bg-[hsl(var(--sb-surface-inner)/0.45)] px-2.5 py-2.5 text-[11px] font-medium text-foreground/90 transition-colors hover:bg-[hsl(var(--sb-surface-inner)/0.70)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[hsl(var(--sb-accent)/0.10)] text-[hsl(var(--sb-accent))]">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <span className="truncate">{action.label}</span>
                  </Link>
                )
              })}
            </div>
          </section>
        </div>
      </div>
    </PageContainer>
  )
}
