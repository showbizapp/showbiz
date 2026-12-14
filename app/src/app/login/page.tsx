import { LoginForm } from "@/components/auth/login-form"
import Link from "next/link"
import { Sparkles } from "lucide-react"

export default function LoginPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden p-4 sm:p-6">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-[rgba(59,110,214,0.20)] blur-3xl" />
        <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-[rgba(227,181,92,0.16)] blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-[rgba(88,170,255,0.10)] blur-3xl" />
      </div>

      <div className="relative grid w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-[rgba(12,17,29,0.62)] shadow-[0_20px_80px_rgba(0,0,0,0.45)] backdrop-blur-2xl lg:grid-cols-2">
        <div className="hidden flex-col justify-between border-r border-white/10 p-10 lg:flex">
          <div>
            <div className="inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[linear-gradient(135deg,rgba(227,181,92,0.95),rgba(168,122,38,0.95))] text-[#101522]">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xl font-semibold">Show<span className="sb-gold-text">Biz</span></p>
                <p className="text-xs text-muted-foreground">Sua Carreira. Seu Negócio.</p>
              </div>
            </div>
            <h2 className="mt-10 text-4xl font-semibold leading-tight tracking-tight">
              Gestão artística com
              <span className="sb-gold-text"> padrão premium</span>.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-muted-foreground">
              Centralize a sua carreira, conteúdos, oportunidades e bookings numa plataforma angolana pensada para crescer.
            </p>
          </div>
          <div className="grid gap-3 text-sm text-muted-foreground">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <p className="font-medium text-foreground">Artist DNA & EPK</p>
              <p className="mt-1 text-xs">Apresente o seu perfil profissional com clareza e impacto.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <p className="font-medium text-foreground">Leads, agenda e pagamentos</p>
              <p className="mt-1 text-xs">Acompanhe oportunidades e confirme bookings num só lugar.</p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center p-6 sm:p-10">
          <div className="w-full max-w-md space-y-8">
            <div className="space-y-2 text-center lg:text-left">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[hsl(var(--sb-gold-soft))]">Acesso seguro</p>
              <h1 className="text-3xl font-semibold tracking-tight">Bem-vindo de volta</h1>
              <p className="text-sm text-muted-foreground">
                Entre com a sua conta para aceder ao ShowBiz.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
              <LoginForm />
            </div>
            <div className="text-center text-sm text-muted-foreground">
              Ainda não tem conta?{" "}
              <Link href="/registo" className="font-medium text-foreground underline-offset-4 hover:text-[hsl(var(--sb-gold-soft))] hover:underline">
                Registe-se
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
