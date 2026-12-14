"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  LayoutDashboard,
  Users,
  FileText,
  Settings,
  BarChart3,
  BotMessageSquare,
  LogOut,
  Briefcase,
  Calendar,
  Sparkles,
} from "lucide-react"
import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type NavItem = { name: string; href: string; icon: typeof LayoutDashboard; soon?: boolean }
type NavGroup = { label: string; items: NavItem[] }

const navGroups: NavGroup[] = [
  {
    label: "Principal",
    items: [
      { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
      { name: "Artist DNA", href: "/artist-dna", icon: Users },
      { name: "Conteúdos", href: "/content", icon: BotMessageSquare },
    ],
  },
  {
    label: "Negócio",
    items: [
      { name: "Oportunidades", href: "/leads", icon: Briefcase },
      { name: "Agenda", href: "/bookings", icon: Calendar },
      { name: "EPK Studio", href: "/epk", icon: FileText, soon: true },
      { name: "Analytics", href: "/analytics", icon: BarChart3, soon: true },
    ],
  },
  {
    label: "Sistema",
    items: [{ name: "Configurações", href: "/settings", icon: Settings, soon: true }],
  },
]

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()
  const router = useRouter()
  const { signOut, user } = useAuth()

  const handleSignOut = async () => {
    await signOut()
    router.push("/login")
    router.refresh()
  }

  return (
    <div className="flex h-full w-full flex-col">
      <div className="flex h-20 items-center gap-3 border-b border-[var(--sb-chrome-border)] px-5">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[linear-gradient(135deg,rgba(227,181,92,0.95),rgba(168,122,38,0.95))] text-[#101522] shadow-[0_8px_20px_rgba(227,181,92,0.22)]">
          <Sparkles className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <Link href="/dashboard" onClick={onNavigate} className="block text-lg font-semibold tracking-tight text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 rounded-md">
            Show<span className="sb-gold-text">Biz</span>
          </Link>
          <p className="truncate text-[11px] text-muted-foreground">Sua Carreira. Seu Negócio.</p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Navegação principal">
        <div className="space-y-5">
          {navGroups.map((group) => (
            <div key={group.label}>
              <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground/75">
                {group.label}
              </p>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const active = pathname === item.href || pathname.startsWith(item.href + "/")
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={onNavigate}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "sb-nav-item group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all duration-200",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60",
                        "hover:text-foreground",
                        active
                          ? "sb-nav-item-active text-foreground"
                          : "text-muted-foreground"
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors",
                          active
                            ? "sb-nav-icon-active"
                            : "border-white/5 bg-white/[0.02] text-muted-foreground group-hover:bg-white/[0.04] group-hover:text-foreground"
                        )}
                      >
                        <item.icon className="h-4 w-4" />
                      </span>
                      <span className="min-w-0 flex-1 truncate font-medium">{item.name}</span>
                      {item.soon ? (
                        <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] text-muted-foreground">
                          Breve
                        </span>
                      ) : active ? (
                        <span className="sb-nav-indicator h-1.5 w-1.5 rounded-full" aria-hidden="true" />
                      ) : null}
                    </Link>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </nav>

      <div className="border-t border-[var(--sb-chrome-border)] p-4">
        <div className="sb-user-card mb-3 rounded-2xl border px-3 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-sm font-semibold text-[hsl(var(--sb-gold-soft))]">
              {(user?.email?.[0] || "S").toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-medium text-foreground">{user?.email || "Conta ShowBiz"}</p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">Plataforma MVP · Angola</p>
            </div>
          </div>
        </div>
        <Button
          variant="ghost"
          className="w-full justify-start rounded-xl text-muted-foreground hover:bg-white/[0.06] hover:text-foreground"
          onClick={handleSignOut}
        >
          <LogOut className="mr-2 h-4 w-4" />
          Sair
        </Button>
      </div>
    </div>
  )
}
