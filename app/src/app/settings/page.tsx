import Link from "next/link"
import { ArrowRight, Settings, Shield, UserRound, Wallet } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const nextBlocks = [
  "Dados da conta e preferências do perfil",
  "Segurança e gestão de sessão",
  "Preferências de pagamentos e notificações",
]

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-[hsl(var(--sb-accent-soft))]">Módulo</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Configurações</h1>
        <p className="mt-2 text-muted-foreground">Conta, perfil, segurança e integrações.</p>
      </div>

      <Card surface="secondary">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[hsl(var(--sb-accent)/0.22)] bg-[hsl(var(--sb-accent)/0.10)] text-[hsl(var(--sb-accent))]">
              <Settings className="h-5 w-5" />
            </div>
            <div>
              <CardTitle>Em desenvolvimento</CardTitle>
              <CardDescription>Configurações avançadas serão adicionadas sem alterar os dados existentes. A autenticação e os dados da conta continuam geridos com segurança pelo Supabase.</CardDescription>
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
              <Link href="/artist-dna"><UserRound className="mr-2 h-4 w-4" />Perfil (Artist DNA)</Link>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <Link href="/bookings"><Wallet className="mr-2 h-4 w-4" />Bookings</Link>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard">Dashboard <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
          </div>
          <p className="text-xs text-muted-foreground inline-flex items-center gap-1.5">
            <Shield className="h-3.5 w-3.5" /> Sessão e autenticação geridas pelo Supabase.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
