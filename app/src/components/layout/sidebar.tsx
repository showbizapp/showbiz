import Link from "next/link"
import { LayoutDashboard, Users, FileText, Settings, BarChart3, BotMessageSquare } from "lucide-react"

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Artist DNA", href: "/dna", icon: Users },
  { name: "Content Studio", href: "/content", icon: BotMessageSquare },
  { name: "EPK Studio", href: "/epk", icon: FileText },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Configurações", href: "/settings", icon: Settings },
]

export function Sidebar() {
  return (
    <div className="flex h-screen w-64 flex-col border-r bg-background tahoe-surface">
      <div className="flex h-16 items-center border-b px-6">
        <Link href="/" className="font-bold text-xl text-primary">ShowBiz</Link>
      </div>
      <nav className="flex-1 space-y-1 p-4">
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:bg-accent hover:text-accent-foreground"
          >
            <item.icon className="h-4 w-4" />
            {item.name}
          </Link>
        ))}
      </nav>
    </div>
  )
}