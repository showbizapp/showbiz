import type { Metadata } from "next"
import type { LucideIcon } from "lucide-react"
import {
  Activity,
  ArrowUpRight,
  Briefcase,
  Calendar,
  ChevronRight,
  Clock,
  FileText,
  LayoutDashboard,
  Music4,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react"

import styles from "./liquid-glass.module.css"

/**
 * F5.1-C1 — Isolated visual prototype (Liquid Glass direction).
 *
 * Temporary, not indexed, not linked from the product navigation.
 * Uses illustrative values only — no Supabase, auth, RLS or business data.
 */
export const metadata: Metadata = {
  title: "ShowBiz — Protótipo Liquid Glass",
  description: "Demonstração visual isolada da direção Liquid Glass. Sem dados reais.",
  robots: { index: false, follow: false },
}

type NavItem = { name: string; icon: LucideIcon; active?: boolean }
type NavGroup = { label: string; items: NavItem[] }

const navGroups: NavGroup[] = [
  {
    label: "Principal",
    items: [
      { name: "Dashboard", icon: LayoutDashboard, active: true },
      { name: "Artist DNA", icon: Users },
      { name: "Conteúdos", icon: FileText },
    ],
  },
  {
    label: "Negócio",
    items: [
      { name: "Oportunidades", icon: Briefcase },
      { name: "Agenda", icon: Calendar },
    ],
  },
]

const stats = [
  { label: "Artistas", value: "12", hint: "Perfis Artist DNA", icon: Users, tone: "gold" as const },
  { label: "Conteúdos", value: "38", hint: "Materiais carregados", icon: FileText, tone: "blue" as const },
  { label: "Oportunidades", value: "07", hint: "Leads e contactos", icon: Briefcase, tone: "ice" as const },
]

const statToneClass = {
  gold: styles.statGold,
  blue: styles.statBlue,
  ice: styles.statIce,
}

const statTileClass = {
  gold: styles.goldTile,
  blue: styles.blueTile,
  ice: styles.iceTile,
}

const nextSteps = [
  { icon: Music4, title: "Preparar set list", meta: "Exemplo · 18 dez" },
  { icon: Users, title: "Rever contacto do promotor", meta: "Exemplo · 20 dez" },
  { icon: TrendingUp, title: "Actualizar materiais do EPK", meta: "Exemplo · 22 dez" },
]

const activity = [
  { icon: Activity, label: "Perfil actualizado (demonstração)", when: "Agora" },
  { icon: FileText, label: "Novo conteúdo ilustrativo", when: "2 h" },
  { icon: Clock, label: "Lembrete de ensaio (exemplo)", when: "Ontem" },
]

export default function LiquidGlassPrototypePage() {
  return (
    <main className={styles.page}>
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1480px] flex-col gap-3 p-3 sm:gap-4 sm:p-4 lg:flex-row lg:gap-4 lg:p-5">
        {/* ---------- Sidebar ---------- */}
        <aside className={`${styles.glassSidebar} flex w-full shrink-0 flex-col overflow-hidden lg:w-[248px]`}>
          <div className="flex items-center gap-3 px-5 pb-4 pt-5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(227,181,92,0.95),rgba(169,114,32,0.92))] text-[#101522] shadow-[0_10px_26px_rgba(0,0,0,0.35)]">
              <Sparkles className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-[17px] font-semibold tracking-tight">
                Show<span className={styles.goldText}>Biz</span>
              </p>
              <p className="truncate text-[11px] text-[#9cabc2]">Sua Carreira. Seu Negócio.</p>
            </div>
          </div>

          <div className={styles.hairline} />

          <nav className="flex-1 space-y-5 px-3 py-4" aria-label="Navegação demonstrativa">
            {navGroups.map((group) => (
              <div key={group.label}>
                <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7f8ea6]">
                  {group.label}
                </p>
                <div className="space-y-1">
                  {group.items.map((item) => {
                    const Icon = item.icon
                    return (
                      <span
                        key={item.name}
                        aria-current={item.active ? "page" : undefined}
                        className={`${styles.navItem} flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm ${
                          item.active ? `${styles.navActive} text-[#f2f6fc]` : "text-[#a7b4c8]"
                        }`}
                      >
                        <span
                          className={`${
                            item.active ? styles.goldTile : styles.glassInner
                          } flex h-8 w-8 shrink-0 items-center justify-center rounded-lg`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="min-w-0 flex-1 truncate font-medium">{item.name}</span>
                        {item.active ? (
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--sb-gold))] shadow-[0_0_0_4px_rgba(227,181,92,0.12)]"
                            aria-hidden="true"
                          />
                        ) : null}
                      </span>
                    )
                  })}
                </div>
              </div>
            ))}
          </nav>

          <div className={styles.hairline} />

          <div className="px-4 pb-4 pt-4">
            <div className={`${styles.glassInner} flex items-center gap-3 px-3 py-3`}>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[rgba(240,200,120,0.30)] bg-[linear-gradient(135deg,rgba(240,200,120,0.35),rgba(169,114,32,0.20))] text-sm font-semibold text-[#f3cf8a] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
                D
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-medium text-[#f2f6fc]">Demonstração</p>
                <p className="text-[11px] text-[#9cabc2]">Dados ilustrativos</p>
              </div>
            </div>
          </div>
        </aside>

        {/* ---------- Main ---------- */}
        <section className="flex min-w-0 flex-1 flex-col gap-3 sm:gap-4">
          {/* Prototype notice */}
          <div className={`${styles.glassSecondary} flex flex-wrap items-center gap-2 px-3.5 py-2 text-[11px] text-[#b9c7db]`}>
            <span
              className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--sb-blue))] shadow-[0_0_0_4px_rgba(96,165,250,0.14)]"
              aria-hidden="true"
            />
            Protótipo visual isolado — valores e conteúdos ilustrativos, sem ligação a dados reais.
          </div>

          {/* Header */}
          <header className={`${styles.glassFloating} ${styles.reflect} flex flex-wrap items-end justify-between gap-4 px-5 py-4 sm:px-6 sm:py-[18px]`}>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9cabc2]">Dashboard</p>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#f6f9fd] sm:text-[28px]">
                Visão geral
              </h1>
              <p className="mt-1 text-sm text-[#9cabc2]">
                Linguagem visual Liquid Glass — demonstração da direção aprovada.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`${styles.glassInner} hidden items-center gap-2 px-3 py-1.5 text-[11px] text-[#b9c6da] sm:inline-flex`}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_0_3px_rgba(74,222,128,0.14)]"
                  aria-hidden="true"
                />
                Ambiente activo
              </span>
              <span className={`${styles.goldTile} inline-flex items-center gap-2 rounded-xl px-3 py-1.5 text-[11px] font-medium`}>
                <Sparkles className="h-3.5 w-3.5" />
                Protótipo
              </span>
            </div>
          </header>

          {/* Indicators */}
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
            {stats.map((stat) => {
              const Icon = stat.icon
              return (
                <div
                  key={stat.label}
                  className={`${styles.glassPrimary} ${styles.cardHover} ${styles.statCard} ${statToneClass[stat.tone]} p-[18px]`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9cabc2]">
                      {stat.label}
                    </p>
                    <span
                      className={`${statTileClass[stat.tone]} flex h-11 w-11 items-center justify-center rounded-xl`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>
                  <p className="mt-3 text-[38px] font-semibold leading-none tracking-tight text-[#f6f9fd]">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-xs text-[#8f9db3]">{stat.hint} · exemplo visual</p>
                </div>
              )
            })}
          </div>

          {/* Secondary panels */}
          <div className="grid gap-3 sm:gap-4 xl:grid-cols-[1.6fr_1fr]">
            <div className={`${styles.glassSecondary} p-[18px] sm:p-5`}>
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="text-lg font-semibold tracking-tight text-[#f2f6fc]">Próximos passos</h2>
                  <p className="mt-0.5 text-xs text-[#9cabc2]">
                    Cartão secundário com linhas internas discretas.
                  </p>
                </div>
                <span className={`${styles.glassInner} inline-flex shrink-0 items-center gap-1 px-2.5 py-1.5 text-[11px] text-[#c7d2e4]`}>
                  Ver agenda
                  <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </div>

              <div className="mt-4 space-y-2">
                {nextSteps.map((row) => {
                  const Icon = row.icon
                  return (
                    <div
                      key={row.title}
                      className={`${styles.glassInner} flex items-center gap-3 px-3.5 py-3 transition-colors hover:bg-[rgba(255,255,255,0.05)]`}
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[rgba(255,255,255,0.05)] text-[#c7a86a]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-[#eef2f9]">{row.title}</p>
                        <p className="text-[11px] text-[#8f9db3]">{row.meta}</p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#7f8ea6]" />
                    </div>
                  )
                })}
              </div>
            </div>

            <div className={`${styles.glassSecondary} p-[18px] sm:p-5`}>
              <h2 className="text-lg font-semibold tracking-tight text-[#f2f6fc]">Atividade</h2>
              <p className="mt-0.5 text-xs text-[#9cabc2]">Elementos internos discretos.</p>

              <div className="mt-4 space-y-2.5">
                {activity.map((item) => {
                  const Icon = item.icon
                  return (
                    <div key={item.label} className="flex items-center gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[rgba(96,165,250,0.12)] text-[#9cc3ff]">
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <p className="min-w-0 flex-1 truncate text-sm text-[#d4deec]">{item.label}</p>
                      <span className="shrink-0 text-[11px] text-[#7f8ea6]">{item.when}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          <p className="pb-1 text-center text-[11px] text-[#6d7b92]">
            Protótipo temporário · rota não indexada · sem dados reais · não faz parte da navegação do produto.
          </p>
        </section>
      </div>
    </main>
  )
}
