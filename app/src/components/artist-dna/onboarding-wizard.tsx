"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { createBrowserClient } from "@supabase/ssr"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Loader2, ArrowLeft, ArrowRight, CheckCircle2, Save, Upload } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { getCurrentTenantId } from "@/hooks/use-dashboard"
import { LoadingState } from "@/components/shared/loading-state"

type FormData = {
  stage_name: string
  real_name: string
  primary_genre: string
  secondary_genres: string
  bio: string
  location: string
  website: string
  instagram: string
  years_active: string
  experience_level: "" | "iniciante" | "intermedio" | "avancado" | "profissional"
  career_goals: string
  target_markets: string
  phone_number: string
  email: string
  rider_notes: string
  profile_picture_url: string
  commercial_status: "" | "desconsiderado" | "considerado" | "profissional"
  hourly_rate: string
  allow_commercial_inquiries: boolean
}

const initial: FormData = {
  stage_name: "",
  real_name: "",
  primary_genre: "",
  secondary_genres: "",
  bio: "",
  location: "",
  website: "",
  instagram: "",
  years_active: "",
  experience_level: "",
  career_goals: "",
  target_markets: "",
  phone_number: "+244 ",
  email: "",
  rider_notes: "",
  profile_picture_url: "",
  commercial_status: "",
  hourly_rate: "",
  allow_commercial_inquiries: true,
}

const steps = [
  { title: "Identidade", description: "Quem é você como artista?" },
  { title: "Música", description: "O seu som e posicionamento." },
  { title: "História", description: "A sua biografia e origem." },
  { title: "Experiência", description: "Percurso e nível profissional." },
  { title: "Objectivos", description: "Onde quer chegar." },
  { title: "Contacto", description: "Como o mercado fala consigo." },
  { title: "Rider", description: "Necessidades técnicas básicas." },
  { title: "Media", description: "Foto de perfil e links." },
  { title: "Comercial", description: "Disponibilidade para negócios." },
  { title: "Revisão", description: "Confirme e guarde o seu Artist DNA." },
]

function getSocialInstagram(socialLinks: unknown): string {
  if (socialLinks && typeof socialLinks === "object" && "instagram" in socialLinks) {
    const v = (socialLinks as Record<string, unknown>).instagram
    return typeof v === "string" ? v : ""
  }
  return ""
}
function getRiderNotes(rider: unknown): string {
  if (rider && typeof rider === "object" && "notes" in rider) {
    const v = (rider as Record<string, unknown>).notes
    return typeof v === "string" ? v : ""
  }
  return ""
}
function isValidAngolaPhone(v: string) {
  const digits = v.replace(/\D/g, "")
  // Accept +244 followed by 9 digits (total 12) or local 9 digits
  return digits.length === 0 || digits.length === 3 || digits.length === 12 || digits.length === 9
}
function normalizeAngolaPhone(v: string) {
  const digits = v.replace(/\D/g, "")
  if (!digits || digits === "244") return ""
  if (digits.startsWith("244")) return "+244 " + digits.slice(3).replace(/(\d{3})(\d{3})(\d{3})/, "$1 $2 $3").trim()
  if (digits.length === 9) return "+244 " + digits.replace(/(\d{3})(\d{3})(\d{3})/, "$1 $2 $3").trim()
  return v
}
function isValidUrl(v: string) {
  if (!v) return true
  try { new URL(v); return true } catch { return false }
}

export function ArtistDNAOnboarding() {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const [bootLoading, setBootLoading] = useState(true)
  const [tenantId, setTenantId] = useState<string | null>(null)
  const [userId, setUserId] = useState<string | null>(null)
  const [existingId, setExistingId] = useState<string | null>(null)
  const [form, setForm] = useState<FormData>(initial)
  const [uploading, setUploading] = useState(false)
  const fileRef = useRef<HTMLInputElement | null>(null)

  const supabase = useMemo(
    () => createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)!),
    []
  )

  const draftKey = (tid: string) => `showbiz.artist_dna.draft.${tid}`

  useEffect(() => {
    const boot = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser()
        setUserId(user?.id ?? null)
        const tid = await getCurrentTenantId()
        setTenantId(tid)
        if (!tid) return

        // Load draft first (local autosave)
        const local = typeof window !== "undefined" ? localStorage.getItem(draftKey(tid)) : null
        if (local) {
          try {
            const parsed = JSON.parse(local) as { form?: Partial<FormData>; step?: number }
            if (parsed.form) setForm((p) => ({ ...p, ...parsed.form }))
            if (typeof parsed.step === "number") setStep(Math.min(Math.max(parsed.step, 0), steps.length - 1))
          } catch { /* ignore */ }
        }

        const { data } = await supabase
          .from("artist_dna")
          .select("*")
          .eq("tenant_id", tid)
          .order("created_at", { ascending: false })
          .limit(1)
          .maybeSingle()
        if (data) {
          setExistingId(data.id)
          // DB is source of truth; keep local draft only for unsaved fields not in DB
          setForm((prev) => ({
            ...prev,
            stage_name: data.stage_name ?? prev.stage_name,
            real_name: data.real_name ?? prev.real_name,
            primary_genre: data.primary_genre ?? prev.primary_genre,
            secondary_genres: (data.secondary_genres ?? []).join(", ") || prev.secondary_genres,
            bio: data.bio ?? prev.bio,
            location: data.location ?? prev.location,
            website: data.website ?? prev.website,
            instagram: getSocialInstagram(data.social_links) || prev.instagram,
            years_active: data.years_active?.toString() ?? prev.years_active,
            experience_level: (data.experience_level as FormData["experience_level"]) ?? prev.experience_level,
            career_goals: (data.career_goals ?? []).join(", ") || prev.career_goals,
            target_markets: (data.target_markets ?? []).join(", ") || prev.target_markets,
            phone_number: data.phone_number ?? prev.phone_number,
            email: data.email ?? user?.email ?? prev.email,
            rider_notes: getRiderNotes(data.rider_requirements) || prev.rider_notes,
            profile_picture_url: data.profile_picture_url ?? prev.profile_picture_url,
            commercial_status: (data.commercial_status as FormData["commercial_status"]) ?? prev.commercial_status,
            hourly_rate: data.hourly_rate?.toString() ?? prev.hourly_rate,
            allow_commercial_inquiries: data.allow_commercial_inquiries ?? prev.allow_commercial_inquiries,
          }))
        } else if (user?.email) {
          setForm((p) => ({ ...p, email: p.email || user.email || "" }))
        }
      } finally {
        setBootLoading(false)
      }
    }
    boot()
  }, [supabase])

  // autosave draft
  useEffect(() => {
    if (!tenantId || bootLoading) return
    localStorage.setItem(draftKey(tenantId), JSON.stringify({ form, step, savedAt: new Date().toISOString() }))
  }, [form, step, tenantId, bootLoading])

  const set = <K extends keyof FormData>(key: K, value: FormData[K]) =>
    setForm((p) => ({ ...p, [key]: value }))

  const progress = ((step + 1) / steps.length) * 100
  const toArray = (v: string) => v.split(",").map((s) => s.trim()).filter(Boolean)

  const validateStep = (): string | null => {
    if (step === 0 && form.stage_name.trim().length < 2) return "Indique o nome artístico (mínimo 2 caracteres)."
    if (step === 1 && form.primary_genre.trim().length < 2) return "Indique o género musical principal."
    if (step === 2) {
      if (!isValidUrl(form.website)) return "O website deve ser um URL válido (https://...)."
    }
    if (step === 5) {
      if (form.phone_number.trim() && !isValidAngolaPhone(form.phone_number)) return "Telefone inválido. Use formato +244 9XXXXXXXX."
      if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return "Email inválido."
      if (!isValidUrl(form.instagram)) return "O link do Instagram deve ser um URL válido."
    }
    if (step === 7 && form.profile_picture_url && !isValidUrl(form.profile_picture_url)) return "URL da foto inválido."
    return null
  }

  const goNext = () => {
    const err = validateStep()
    if (err) { toast.error(err); return }
    if (step === 5 && form.phone_number.trim()) set("phone_number", normalizeAngolaPhone(form.phone_number))
    setStep((s) => Math.min(steps.length - 1, s + 1))
  }

  const saveDraftManual = () => {
    if (!tenantId) return
    localStorage.setItem(draftKey(tenantId), JSON.stringify({ form, step, savedAt: new Date().toISOString() }))
    toast.success("Rascunho guardado localmente.")
  }

  const handleUploadPhoto = async (file: File) => {
    if (!tenantId) { toast.error("Sem tenant associado."); return }
    const allowed = ["image/jpeg", "image/png", "image/webp"]
    if (!allowed.includes(file.type)) { toast.error("Formato inválido. Use JPG, PNG ou WEBP."); return }
    if (file.size > 2 * 1024 * 1024) { toast.error("A imagem deve ter no máximo 2MB."); return }
    setUploading(true)
    try {
      const ext = file.name.split(".").pop()?.toLowerCase() || "jpg"
      const path = `${tenantId}/profile-${Date.now()}.${ext}`
      const { error: upErr } = await supabase.storage.from("artist-avatars").upload(path, file, { upsert: true, contentType: file.type })
      if (upErr) throw upErr
      const { data: pub } = supabase.storage.from("artist-avatars").getPublicUrl(path)
      set("profile_picture_url", pub.publicUrl)

      // best-effort tracking row (ignore if table/policies not ready)
      const { error: trackErr } = await supabase.from("media_uploads").insert({
        tenant_id: tenantId,
        bucket_name: "artist-avatars",
        file_path: path,
        file_size: file.size,
        content_type: file.type,
        upload_status: "completed",
        uploaded_by: userId,
        artist_dna_id: existingId,
      })
      if (trackErr) console.warn("media_uploads tracking skipped:", trackErr.message)
      toast.success("Foto carregada com sucesso.")
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Erro no upload."
      toast.error(`Não foi possível carregar a foto. ${msg}`)
    } finally {
      setUploading(false)
      if (fileRef.current) fileRef.current.value = ""
    }
  }

  const handleSave = async () => {
    const err = validateStep()
    if (err) { toast.error(err); return }
    if (!tenantId) { toast.error("Não foi possível identificar o seu espaço de trabalho. Faça login novamente."); return }
    if (!form.stage_name.trim() || !form.primary_genre.trim()) {
      toast.error("Nome artístico e género principal são obrigatórios."); setStep(0); return
    }
    setLoading(true)
    try {
      const { data: { user } } = await supabase.auth.getUser()
      const payload = {
        tenant_id: tenantId,
        stage_name: form.stage_name.trim(),
        real_name: form.real_name.trim() || null,
        primary_genre: form.primary_genre.trim(),
        secondary_genres: toArray(form.secondary_genres),
        bio: form.bio.trim() || null,
        location: form.location.trim() || null,
        website: form.website.trim() || null,
        social_links: { instagram: form.instagram.trim() || null },
        years_active: form.years_active ? Number(form.years_active) : null,
        experience_level: form.experience_level || null,
        career_goals: toArray(form.career_goals),
        target_markets: toArray(form.target_markets),
        phone_number: normalizeAngolaPhone(form.phone_number.trim()) || null,
        email: form.email.trim() || user?.email || null,
        rider_requirements: form.rider_notes.trim() ? { notes: form.rider_notes.trim() } : null,
        profile_picture_url: form.profile_picture_url.trim() || null,
        commercial_status: form.commercial_status || null,
        hourly_rate: form.hourly_rate ? Number(form.hourly_rate) : null,
        allow_commercial_inquiries: form.allow_commercial_inquiries,
        updated_at: new Date().toISOString(),
      }

      const query = existingId
        ? supabase.from("artist_dna").update(payload).eq("id", existingId)
        : supabase.from("artist_dna").insert(payload)

      const { error } = await query
      if (error) throw error

      localStorage.removeItem(draftKey(tenantId))
      toast.success("Artist DNA guardado com sucesso.")
      router.push("/artist-dna")
      router.refresh()
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : "Erro ao guardar o Artist DNA."
      toast.error(message)
    } finally {
      setLoading(false)
    }
  }

  if (bootLoading) {
    return <LoadingState lines={6} className="max-w-3xl" />
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="sb-surface sb-surface--secondary rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[hsl(var(--sb-accent-soft))]">Artist DNA</p>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Configuração do perfil artístico</h2>
            <p className="text-sm text-muted-foreground">Etapa {step + 1} de {steps.length} - {steps[step].description}</p>
          </div>
          <Button variant="outline" size="sm" onClick={saveDraftManual} disabled={!tenantId} className="w-full sm:w-auto">
            <Save className="mr-2 h-4 w-4" /> Guardar rascunho
          </Button>
        </div>
        <div className="mt-5 space-y-3">
          <div className="flex items-center justify-between gap-3 text-xs text-muted-foreground">
            <span>{steps[step].title}</span>
            <span>{progress}%</span>
          </div>
          <Progress value={progress} className="h-2" />
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
            {steps.map((s, i) => (
              <div key={s.title} className={`h-1.5 rounded-full transition-colors ${i <= step ? "bg-[linear-gradient(90deg,hsl(var(--sb-accent)),hsl(var(--sb-accent-soft)))]" : "bg-white/10"}`} aria-hidden="true" />
            ))}
          </div>
        </div>
      </div>

      {!tenantId && (
        <Card className="border-amber-400/20 bg-amber-400/[0.06]">
          <CardContent className="pt-6 text-sm">
            Não encontrámos um espaço de trabalho associado. Termine o registo/início de sessão e tente novamente.
          </CardContent>
        </Card>
      )}

      <Card surface="secondary">
        <CardHeader>
          <CardTitle>{steps[step].title}</CardTitle>
          <CardDescription>{steps[step].description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {step === 0 && (
            <>
              <div className="space-y-2">
                <Label htmlFor="stage_name">Nome artístico *</Label>
                <Input id="stage_name" value={form.stage_name} onChange={(e) => set("stage_name", e.target.value)} placeholder="Ex.: Anselmo Ralph" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="real_name">Nome real</Label>
                <Input id="real_name" value={form.real_name} onChange={(e) => set("real_name", e.target.value)} placeholder="Nome completo" />
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <div className="space-y-2">
                <Label htmlFor="primary_genre">Género principal *</Label>
                <Input id="primary_genre" value={form.primary_genre} onChange={(e) => set("primary_genre", e.target.value)} placeholder="Ex.: Kizomba, Semba, Kuduro, Afro-house" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="secondary_genres">Outros géneros (separados por vírgula)</Label>
                <Input id="secondary_genres" value={form.secondary_genres} onChange={(e) => set("secondary_genres", e.target.value)} placeholder="Ex.: R&B, Afrobeat" />
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="space-y-2">
                <Label htmlFor="bio">Biografia</Label>
                <Textarea id="bio" value={form.bio} onChange={(e) => set("bio", e.target.value)} placeholder="Conte a sua história artística em português..." rows={5} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Localização</Label>
                <Input id="location" value={form.location} onChange={(e) => set("location", e.target.value)} placeholder="Ex.: Luanda, Angola" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="website">Website</Label>
                <Input id="website" value={form.website} onChange={(e) => set("website", e.target.value)} placeholder="https://..." />
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <div className="space-y-2">
                <Label htmlFor="years_active">Anos de actividade</Label>
                <Input id="years_active" type="number" min="0" value={form.years_active} onChange={(e) => set("years_active", e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="experience_level">Nível de experiência</Label>
                <select id="experience_level" className="sb-select w-full" value={form.experience_level} onChange={(e) => set("experience_level", e.target.value as FormData["experience_level"])}>
                  <option value="">Seleccionar...</option>
                  <option value="iniciante">Iniciante</option>
                  <option value="intermedio">Intermédio</option>
                  <option value="avancado">Avançado</option>
                  <option value="profissional">Profissional</option>
                </select>
              </div>
            </>
          )}

          {step === 4 && (
            <>
              <div className="space-y-2">
                <Label htmlFor="career_goals">Objectivos de carreira (separados por vírgula)</Label>
                <Textarea id="career_goals" value={form.career_goals} onChange={(e) => set("career_goals", e.target.value)} placeholder="Ex.: Aumentar presença digital, fechar mais shows, lançar EP" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="target_markets">Mercados-alvo (separados por vírgula)</Label>
                <Input id="target_markets" value={form.target_markets} onChange={(e) => set("target_markets", e.target.value)} placeholder="Ex.: Angola, PALOP, Portugal" />
              </div>
            </>
          )}

          {step === 5 && (
            <>
              <div className="space-y-2">
                <Label htmlFor="phone_number">Telefone / WhatsApp (Angola)</Label>
                <Input id="phone_number" value={form.phone_number} onChange={(e) => set("phone_number", e.target.value)} placeholder="+244 9XX XXX XXX" />
                <p className="text-xs text-muted-foreground">Formato: +244 seguido de 9 dígitos.</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email de contacto</Label>
                <Input id="email" type="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="artista@exemplo.ao" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="instagram">Instagram</Label>
                <Input id="instagram" value={form.instagram} onChange={(e) => set("instagram", e.target.value)} placeholder="https://instagram.com/..." />
              </div>
            </>
          )}

          {step === 6 && (
            <div className="space-y-2">
              <Label htmlFor="rider_notes">Rider / necessidades técnicas</Label>
              <Textarea id="rider_notes" value={form.rider_notes} onChange={(e) => set("rider_notes", e.target.value)} placeholder="Som, backline, camarim, hospitalidade..." rows={6} />
            </div>
          )}

          {step === 7 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Foto de perfil</Label>
                <div className="flex items-center gap-3">
                  <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) void handleUploadPhoto(f) }} />
                  <Button type="button" variant="outline" onClick={() => fileRef.current?.click()} disabled={uploading || !tenantId}>
                    {uploading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Upload className="mr-2 h-4 w-4" />}
                    Carregar foto
                  </Button>
                  {form.profile_picture_url && <span className="text-xs text-muted-foreground truncate max-w-[260px]">Foto carregada</span>}
                </div>
                <p className="text-xs text-muted-foreground">JPG/PNG/WEBP, máximo 2MB. Guardado no Supabase Storage.</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="profile_picture_url">URL da foto (opcional/manual)</Label>
                <Input id="profile_picture_url" value={form.profile_picture_url} onChange={(e) => set("profile_picture_url", e.target.value)} placeholder="https://..." />
              </div>
            </div>
          )}

          {step === 8 && (
            <>
              <div className="space-y-2">
                <Label htmlFor="commercial_status">Estado comercial</Label>
                <select id="commercial_status" className="sb-select w-full" value={form.commercial_status} onChange={(e) => set("commercial_status", e.target.value as FormData["commercial_status"])}>
                  <option value="">Seleccionar...</option>
                  <option value="desconsiderado">Ainda não disponível</option>
                  <option value="considerado">Disponível sob consulta</option>
                  <option value="profissional">Profissional / disponível</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="hourly_rate">Cachê base (AOA)</Label>
                <Input id="hourly_rate" type="number" min="0" value={form.hourly_rate} onChange={(e) => set("hourly_rate", e.target.value)} placeholder="Ex.: 150000" />
              </div>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={form.allow_commercial_inquiries} onChange={(e) => set("allow_commercial_inquiries", e.target.checked)} />
                Permitir pedidos comerciais
              </label>
            </>
          )}

          {step === 9 && (
            <div className="space-y-3 text-sm">
              <p><span className="font-medium">Nome artístico:</span> {form.stage_name || "-"}</p>
              <p><span className="font-medium">Género principal:</span> {form.primary_genre || "-"}</p>
              <p><span className="font-medium">Localização:</span> {form.location || "-"}</p>
              <p><span className="font-medium">Contacto:</span> {form.phone_number || form.email || "-"}</p>
              <p><span className="font-medium">Objectivos:</span> {form.career_goals || "-"}</p>
              <p><span className="font-medium">Foto:</span> {form.profile_picture_url ? "Carregada" : "-"}</p>
              <div className="rounded-md border border-white/10 bg-[hsl(var(--sb-surface-inner)/0.55)] p-3 text-muted-foreground">
                Ao guardar, o perfil Artist DNA fica associado ao seu espaço de trabalho (tenant) e protegido por RLS.
              </div>
            </div>
          )}

          <div className="flex justify-between pt-4">
            <Button variant="outline" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0 || loading}>
              <ArrowLeft className="mr-2 h-4 w-4" /> Anterior
            </Button>
            {step < steps.length - 1 ? (
              <Button onClick={goNext} disabled={loading || uploading}>
                Próximo <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button onClick={handleSave} disabled={loading || uploading || !tenantId}>
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <CheckCircle2 className="mr-2 h-4 w-4" />}
                Guardar Artist DNA
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
