"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { createBrowserClient } from "@supabase/ssr"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Loader2, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { FormField } from "@/components/shared/form-field"
import { useToast } from "@/hooks/use-toast"

const signUpSchema = z.object({
  fullName: z.string().min(2, "Nome completo obrigatório"),
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "A palavra-passe deve ter pelo menos 6 caracteres"),
  artistName: z.string().min(2, "Nome artístico obrigatório"),
})

type SignUpFormData = z.infer<typeof signUpSchema>

export default function RegistoPage() {
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const { toast } = useToast()
  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)!
  )

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
  })

  const onSubmit = async (data: SignUpFormData) => {
    setLoading(true)
    const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
      options: {
        emailRedirectTo: `${window.location.origin}/dashboard`,
        data: {
          full_name: data.fullName,
          artist_name: data.artistName,
        },
      },
    })

    setLoading(false)
    if (signUpError) {
      toast.error(signUpError.message)
      return
    }

    if (signUpData.session) {
      router.push("/onboarding")
      return
    }

    toast.success("Conta criada. Verifique o seu email para confirmar o registo.")
    router.push("/login")
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden p-4 sm:p-6">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-[rgba(59,110,214,0.20)] blur-3xl" />
        <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-[rgba(227,181,92,0.16)] blur-3xl" />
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
              Comece a construir a sua
              <span className="sb-gold-text"> carreira artística</span>.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-muted-foreground">
              Crie a sua conta, configure o Artist DNA e transforme o seu talento num negócio profissional.
            </p>
          </div>
          <p className="text-xs text-muted-foreground">Plataforma 100% angolana • pt-AO • Kz (AOA)</p>
        </div>

        <div className="flex items-center justify-center p-6 sm:p-10">
          <div className="w-full max-w-md space-y-8">
            <div className="space-y-2 text-center lg:text-left">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[hsl(var(--sb-gold-soft))]">Criar conta</p>
              <h1 className="text-3xl font-semibold tracking-tight">Bem-vindo ao ShowBiz</h1>
              <p className="text-sm text-muted-foreground">Registe-se para começar a gerir a sua carreira artística.</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                <FormField id="fullName" label="Nome completo" error={errors.fullName?.message} required>
                  <Input id="fullName" autoComplete="name" placeholder="João Silva" {...register("fullName")} aria-invalid={!!errors.fullName} />
                </FormField>
                <FormField id="artistName" label="Nome artístico" error={errors.artistName?.message} required>
                  <Input id="artistName" placeholder="DJ Sol" {...register("artistName")} aria-invalid={!!errors.artistName} />
                </FormField>
                <FormField id="email" label="Email" error={errors.email?.message} required>
                  <Input id="email" type="email" autoComplete="email" placeholder="exemplo@artista.ao" {...register("email")} aria-invalid={!!errors.email} />
                </FormField>
                <FormField id="password" label="Palavra-passe" error={errors.password?.message} required hint="Mínimo 6 caracteres.">
                  <Input id="password" type="password" autoComplete="new-password" placeholder="••••••••" {...register("password")} aria-invalid={!!errors.password} />
                </FormField>
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                  {loading ? "A criar conta..." : "Criar conta"}
                </Button>
              </form>
            </div>

            <div className="text-center text-sm text-muted-foreground">
              Já tem conta?{" "}
              <Link href="/login" className="font-medium text-foreground underline-offset-4 hover:text-[hsl(var(--sb-gold-soft))] hover:underline">
                Entrar
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
