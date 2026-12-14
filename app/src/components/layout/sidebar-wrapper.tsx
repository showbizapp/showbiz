"use client"

import { Suspense, useState } from "react"
import { usePathname } from "next/navigation"
import { Menu } from "lucide-react"
import { Sidebar } from "@/components/layout/sidebar"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import { isAuthRoute, isPublicProfileRoute, isVisualLabRoute, resolveModule } from "@/lib/module-theme"

const PAGE_TITLES: Array<{ match: (p: string) => boolean; title: string; subtitle: string }> = [
  { match: (p) => p === "/dashboard", title: "Dashboard", subtitle: "Visão geral da sua carreira" },
  { match: (p) => p === "/artist-dna" || p.startsWith("/artist-dna/"), title: "Artist DNA", subtitle: "Identidade artística e perfil profissional" },
  { match: (p) => p === "/content" || p.startsWith("/content/"), title: "Conteúdos", subtitle: "Media e materiais do artista" },
  { match: (p) => p === "/leads" || p.startsWith("/leads/"), title: "Oportunidades", subtitle: "Leads e contactos comerciais" },
  { match: (p) => p === "/bookings" || p.startsWith("/bookings/"), title: "Agenda", subtitle: "Bookings, eventos e pagamentos" },
  { match: (p) => p === "/epk" || p.startsWith("/epk/"), title: "EPK Studio", subtitle: "Press kit e materiais de divulgação" },
  { match: (p) => p === "/analytics" || p.startsWith("/analytics/"), title: "Analytics", subtitle: "Métricas e desempenho" },
  { match: (p) => p === "/settings" || p.startsWith("/settings/"), title: "Configurações", subtitle: "Conta e preferências" },
  { match: (p) => p === "/onboarding" || p.startsWith("/onboarding/"), title: "Onboarding", subtitle: "Configuração inicial do perfil" },
]

function getPageMeta(pathname: string) {
  return PAGE_TITLES.find((x) => x.match(pathname)) ?? { title: "ShowBiz", subtitle: "Sua Carreira. Seu Negócio." }
}

function SidebarWrapperInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  if (isAuthRoute(pathname) || isPublicProfileRoute(pathname) || isVisualLabRoute(pathname)) {
    return <>{children}</>
  }

  const meta = getPageMeta(pathname)
  const activeModule = resolveModule(pathname)

  return (
    <div
      className={cn("min-h-screen bg-background", activeModule === "dashboard" && "sb-dash-shell")}
      data-module={activeModule ?? undefined}
    >
      {/* Desktop sidebar */}
      <aside
        className={cn(
          "hidden lg:fixed lg:inset-y-0 lg:z-30 lg:flex lg:w-72 lg:flex-col lg:border-r lg:backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]",
          "border-[var(--sb-chrome-border)] bg-[var(--sb-chrome-bg)]"
        )}
      >
        <Sidebar />
      </aside>

      {/* Mobile drawer */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          id="mobile-nav"
          side="left"
          className={cn(
            "w-[86%] max-w-sm border p-0 backdrop-blur-xl",
            "border-[var(--sb-chrome-border)] bg-[var(--sb-chrome-bg-drawer)]"
          )}
        >
          <SheetTitle className="sr-only">Menu de navegação</SheetTitle>
          <Sidebar onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>

      <div className="flex min-h-screen flex-1 flex-col lg:pl-72">
        {/* Mobile header */}
        <header
          className={cn(
            "sticky top-0 z-20 flex h-16 items-center gap-3 border-b px-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-xl lg:hidden",
            "border-[var(--sb-chrome-border)] bg-[var(--sb-chrome-bg-mobile)]"
          )}
        >
          <Button
            variant="ghost"
            size="icon"
            className="rounded-xl border border-white/10 bg-white/[0.03]"
            onClick={() => setOpen(true)}
            aria-label="Abrir menu de navegação"
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            <Menu className="h-5 w-5" />
          </Button>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-foreground">{meta.title}</p>
            <p className="truncate text-[11px] text-muted-foreground">{meta.subtitle}</p>
          </div>
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[linear-gradient(135deg,rgba(227,181,92,0.95),rgba(168,122,38,0.95))] text-[#101522] shadow-[0_8px_20px_rgba(227,181,92,0.18)]" aria-hidden="true">
            <span className="text-xs font-bold">SB</span>
          </div>
        </header>

        {/* Desktop header */}
        <header
          className={cn(
            "sticky top-0 z-20 hidden h-16 items-center justify-between gap-4 border-b px-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-xl lg:flex xl:px-8",
            "border-[var(--sb-chrome-border)] bg-[var(--sb-chrome-bg-header)]"
          )}
        >
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-foreground">{meta.title}</p>
            <p className="truncate text-xs text-muted-foreground">{meta.subtitle}</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden items-center rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] text-muted-foreground md:flex">
              <span className="mr-2 h-1.5 w-1.5 rounded-full" style={{ background: "hsl(var(--sb-accent))", boxShadow: "0 0 0 3px rgb(var(--sb-accent-rgb) / 0.12)" }} aria-hidden="true" />
              Ambiente activo
            </div>
          </div>
        </header>

        <main className={cn("flex-1 px-4 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-8")}>
          <div className="mx-auto w-full max-w-7xl">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

export function SidebarWrapper({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <SidebarWrapperInner>{children}</SidebarWrapperInner>
    </Suspense>
  )
}
