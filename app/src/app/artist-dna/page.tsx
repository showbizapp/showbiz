"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { createBrowserClient } from "@supabase/ssr"
import { Pencil, User, MapPin, Music, Phone, Mail, Globe, BadgeCheck, Link2, Eye, EyeOff } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { getCurrentTenantId } from "@/hooks/use-dashboard"
import { EmptyState } from "@/components/shared/empty-state"
import { LoadingState } from "@/components/shared/loading-state"

type ArtistDna = {
  id: string
  uuid: string
  stage_name: string
  real_name: string | null
  primary_genre: string | null
  secondary_genres: string[] | null
  bio: string | null
  location: string | null
  website: string | null
  phone_number: string | null
  email: string | null
  social_links: Record<string, unknown> | null
  years_active: number | null
  experience_level: string | null
  career_goals: string[] | null
  target_markets: string[] | null
  profile_picture_url: string | null
  commercial_status: string | null
  hourly_rate: number | null
  verification_status: string | null
  is_public: boolean | null
}

function getInstagram(socialLinks: unknown): string | null {
  if (socialLinks && typeof socialLinks === "object" && "instagram" in socialLinks) {
    const v = (socialLinks as Record<string, unknown>).instagram
    return typeof v === "string" && v ? v : null
  }
  return null
}

export default function ArtistDnaPage() {
  const supabase = useMemo(
    () => createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)!),
    []
  )
  const [loading, setLoading] = useState(true)
  const [artist, setArtist] = useState<ArtistDna | null>(null)
  const [noTenant, setNoTenant] = useState(false)
  const [savingPublic, setSavingPublic] = useState(false)

  useEffect(() => {
    const load = async () => {
      try {
        const tenantId = await getCurrentTenantId()
        if (!tenantId) { setNoTenant(true); return }
        const { data } = await supabase
          .from("artist_dna")
          .select("id,uuid,stage_name,real_name,primary_genre,secondary_genres,bio,location,website,phone_number,email,social_links,years_active,experience_level,career_goals,target_markets,profile_picture_url,commercial_status,hourly_rate,verification_status,is_public")
          .eq("tenant_id", tenantId)
          .order("created_at", { ascending: false })
          .limit(1)
          .maybeSingle()
        setArtist((data as ArtistDna | null) ?? null)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [supabase])

  const origin = typeof window !== 'undefined' ? window.location.origin : ''
  const publicUrl = artist ? `${origin}/p/${artist.uuid}` : ''

  const togglePublic = async () => {
    if (!artist) return
    setSavingPublic(true)
    const next = !artist.is_public
    const { error } = await supabase.from("artist_dna").update({ is_public: next }).eq("id", artist.id)
    setSavingPublic(false)
    if (error) { toast.error("Não foi possível actualizar a visibilidade."); return }
    setArtist({ ...artist, is_public: next })
    toast.success(next ? "Perfil público activado." : "Perfil público desactivado.")
  }

  const copyLink = async () => {
    if (!artist) return
    await navigator.clipboard.writeText(publicUrl)
    toast.success("Link público copiado.")
  }

  if (loading) {
    return <LoadingState lines={6} className="max-w-4xl" />
  }

  if (noTenant) {
    return (
      <Card surface="secondary" className="border-amber-400/20 bg-amber-400/[0.06]">
        <CardContent className="pt-6 text-sm">Espaço de trabalho não encontrado. Termine o registo/início de sessão.</CardContent>
      </Card>
    )
  }

  if (!artist) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Artist DNA</h1>
          <p className="text-muted-foreground">Ainda não criou o seu perfil artístico.</p>
        </div>
        <EmptyState
          title="Ainda não criou o seu Artist DNA"
          description="Complete o onboarding para criar o seu perfil artístico e desbloquear o perfil público."
          action={<Button asChild><Link href="/onboarding">Criar Artist DNA</Link></Button>}
        />
      </div>
    )
  }

  const instagram = getInstagram(artist.social_links)

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Artist DNA</h1>
          <p className="text-muted-foreground">O seu perfil artístico no ShowBiz.</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button variant="outline" onClick={togglePublic} disabled={savingPublic}>
            {artist.is_public ? <EyeOff className="mr-2 h-4 w-4" /> : <Eye className="mr-2 h-4 w-4" />}
            {artist.is_public ? "Tornar privado" : "Tornar público"}
          </Button>
          {artist.is_public && (
            <Button variant="outline" onClick={copyLink}>
              <Link2 className="mr-2 h-4 w-4" />Copiar link
            </Button>
          )}
          <Button asChild>
            <Link href="/onboarding"><Pencil className="mr-2 h-4 w-4" />Editar perfil</Link>
          </Button>
        </div>
      </div>

      {artist.is_public && (
        <Card surface="secondary" className="border-[hsl(var(--sb-accent)/0.22)] bg-[hsl(var(--sb-accent)/0.08)]">
          <CardContent className="pt-6 text-sm flex items-center justify-between gap-4 flex-wrap">
            <span>Perfil público activo: <a className="underline underline-offset-4" href={publicUrl} target="_blank" rel="noreferrer">{publicUrl}</a></span>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 md:grid-cols-3">
        <Card surface="secondary" className="md:col-span-1">
          <CardContent className="pt-6 flex flex-col items-center text-center gap-3">
            {artist.profile_picture_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={artist.profile_picture_url} alt={artist.stage_name} className="h-28 w-28 rounded-full object-cover border border-white/10" />
            ) : (
              <div className="h-28 w-28 rounded-full bg-[hsl(var(--sb-surface-inner))] flex items-center justify-center border border-white/10">
                <User className="h-10 w-10 text-muted-foreground" />
              </div>
            )}
            <div>
              <div className="text-xl font-semibold">{artist.stage_name}</div>
              {artist.real_name && <div className="text-sm text-muted-foreground">{artist.real_name}</div>}
            </div>
            <div className="flex flex-wrap justify-center gap-2 text-xs">
              {artist.primary_genre && <span className="rounded-full bg-[hsl(var(--sb-accent)/0.12)] text-[hsl(var(--sb-accent))] px-2 py-1">{artist.primary_genre}</span>}
              {artist.verification_status && (
                <span className="rounded-full bg-[hsl(var(--sb-surface-inner))] border border-white/10 px-2 py-1 inline-flex items-center gap-1">
                  <BadgeCheck className="h-3 w-3" />{artist.verification_status}
                </span>
              )}
            </div>
          </CardContent>
        </Card>

        <Card surface="secondary" className="md:col-span-2">
          <CardHeader>
            <CardTitle>Visão geral</CardTitle>
            <CardDescription>Informação principal do seu perfil.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <p><span className="font-medium">Bio:</span> {artist.bio || "—"}</p>
            <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-muted-foreground" /> {artist.location || "—"}</p>
            <p className="flex items-center gap-2"><Music className="h-4 w-4 text-muted-foreground" /> {(artist.secondary_genres || []).join(", ") || "—"}</p>
            <p><span className="font-medium">Experiência:</span> {artist.experience_level || "—"}{artist.years_active != null ? ` · ${artist.years_active} anos` : ""}</p>
            <p><span className="font-medium">Objectivos:</span> {(artist.career_goals || []).join(", ") || "—"}</p>
            <p><span className="font-medium">Mercados-alvo:</span> {(artist.target_markets || []).join(", ") || "—"}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card surface="secondary">
          <CardHeader><CardTitle>Contacto</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-muted-foreground" /> {artist.phone_number || "—"}</p>
            <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-muted-foreground" /> {artist.email || "—"}</p>
            <p className="flex items-center gap-2"><Globe className="h-4 w-4 text-muted-foreground" /> {artist.website || "—"}</p>
            <p><span className="font-medium">Instagram:</span> {instagram || "—"}</p>
          </CardContent>
        </Card>
        <Card surface="secondary">
          <CardHeader><CardTitle>Comercial</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p><span className="font-medium">Estado:</span> {artist.commercial_status || "—"}</p>
            <p><span className="font-medium">Cachê base:</span> {artist.hourly_rate != null ? `${Number(artist.hourly_rate).toLocaleString("pt-AO")} Kz` : "—"}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
