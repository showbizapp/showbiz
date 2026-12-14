import Link from "next/link"
import { ArrowRight, Sparkles, Shield, Calendar, BarChart3 } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-0 h-96 w-96 rounded-full bg-[rgba(59,110,214,0.20)] blur-3xl" />
        <div className="absolute right-0 top-10 h-[28rem] w-[28rem] rounded-full bg-[rgba(227,181,92,0.14)] blur-3xl" />
      </div>
      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 py-8 sm:px-8">
        <header className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[linear-gradient(135deg,rgba(227,181,92,0.95),rgba(168,122,38,0.95))] text-[#101522]">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xl font-semibold">Show<span className="sb-gold-text">Biz</span></p>
              <p className="text-xs text-muted-foreground">Sua Carreira. Seu Negócio.</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" asChild><Link href="/login">Entrar</Link></Button>
            <Button asChild><Link href="/registo">Criar conta</Link></Button>
          </div>
        </header>

        <section className="grid flex-1 items-center gap-10 py-14 lg:grid-cols-2 lg:py-20">
          <div>
            <p className="inline-flex items-center rounded-full border border-[rgba(227,181,92,0.25)] bg-[rgba(227,181,92,0.08)] px-3 py-1 text-xs font-medium text-[hsl(var(--sb-gold-soft))]">
              Plataforma 100% angolana
            </p>
            <h1 className="mt-6 max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              A carreira artística,
              <span className="sb-gold-text"> tratada como negócio.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
              O ShowBiz centraliza Artist DNA, conteúdos, oportunidades, agenda e pagamentos numa experiência premium feita para o mercado angolano.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button size="lg" asChild>
                <Link href="/registo">Começar agora <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/login">Já tenho conta</Link>
              </Button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: Shield, title: "Artist DNA", desc: "Perfil profissional, público e pronto para partilhar." },
              { icon: Calendar, title: "Agenda & Bookings", desc: "Pedidos, confirmações e controlo de pagamentos." },
              { icon: BarChart3, title: "Visão de negócio", desc: "Indicadores claros para decisões rápidas." },
              { icon: Sparkles, title: "Premium Glass", desc: "Experiência moderna, elegante e confiável." },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-white/10 bg-[rgba(18,24,40,0.52)] p-5 backdrop-blur-xl shadow-[0_10px_36px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.06)]">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[rgba(227,181,92,0.22)] bg-[rgba(227,181,92,0.10)] text-[hsl(var(--sb-gold))]">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
