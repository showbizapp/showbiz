"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { createBrowserClient } from "@supabase/ssr"
import { toast } from "sonner"
import { Upload, Trash2, Music2, Image as ImageIcon, Video, Link2, Images, Mic2, Film } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { getCurrentTenantId } from "@/hooks/use-dashboard"
import { EmptyState } from "@/components/shared/empty-state"
import { LoadingState } from "@/components/shared/loading-state"
import { ConfirmDialog } from "@/components/shared/confirm-dialog"

type AudioItem = { name: string; url: string; path: string }
type VideoItem = { title: string; url: string; path?: string }

type ArtistMedia = {
  id: string
  stage_name: string
  gallery_images: string[] | null
  audio_samples: unknown
  videos: unknown
}

function asAudio(v: unknown): AudioItem[] {
  if (!Array.isArray(v)) return []
  return v
    .filter((x): x is Record<string, unknown> => !!x && typeof x === "object" && typeof (x as Record<string, unknown>).url === "string")
    .map((x) => ({ name: typeof x.name === "string" ? x.name : "Áudio", url: String(x.url), path: typeof x.path === "string" ? x.path : "" }))
}
function asVideos(v: unknown): VideoItem[] {
  if (!Array.isArray(v)) return []
  return v
    .filter((x): x is Record<string, unknown> => !!x && typeof x === "object" && typeof (x as Record<string, unknown>).url === "string")
    .map((x) => ({ title: typeof x.title === "string" ? x.title : "Vídeo", url: String(x.url), path: typeof x.path === "string" ? x.path : undefined }))
}

export default function ContentPage() {
  const supabase = useMemo(
    () => createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)!),
    []
  )
  const [loading, setLoading] = useState(true)
  const [tenantId, setTenantId] = useState<string | null>(null)
  const [artist, setArtist] = useState<ArtistMedia | null>(null)
  const [busy, setBusy] = useState<string | null>(null)
  const [videoTitle, setVideoTitle] = useState("")
  const [videoUrl, setVideoUrl] = useState("")
  const [confirmDelete, setConfirmDelete] = useState<{ kind: "image" | "audio" | "video"; payload: string | AudioItem | VideoItem } | null>(null)
  const imgRef = useRef<HTMLInputElement>(null)
  const audioRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const tid = await getCurrentTenantId()
        if (cancelled) return
        setTenantId(tid)
        if (!tid) { setLoading(false); return }
        const { data } = await supabase
          .from("artist_dna")
          .select("id,stage_name,gallery_images,audio_samples,videos")
          .eq("tenant_id", tid)
          .order("created_at", { ascending: false })
          .limit(1)
          .maybeSingle()
        if (!cancelled) setArtist((data as ArtistMedia | null) ?? null)
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => { cancelled = true }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const savePatch = async (patch: Record<string, unknown>) => {
    if (!artist) return false
    const { error } = await supabase.from("artist_dna").update(patch).eq("id", artist.id)
    if (error) { toast.error(error.message); return false }
    setArtist({ ...artist, ...(patch as Partial<ArtistMedia>) })
    return true
  }

  const uploadFile = async (file: File, bucket: string, folder: string) => {
    if (!tenantId || !artist) throw new Error("Sem perfil/tenant.")
    const ext = (file.name.split(".").pop() || "bin").toLowerCase()
    const path = `${tenantId}/${folder}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`
    const { error } = await supabase.storage.from(bucket).upload(path, file, { upsert: false, contentType: file.type })
    if (error) throw error
    const { data } = supabase.storage.from(bucket).getPublicUrl(path)
    await supabase.from("media_uploads").insert({ tenant_id: tenantId, bucket_name: bucket, file_path: path, file_size: file.size, content_type: file.type, upload_status: "completed", artist_dna_id: artist.id })
    return { url: data.publicUrl, path }
  }

  const onUploadImage = async (file: File) => {
    if (!file.type.startsWith("image/")) { toast.error("Selecciona uma imagem."); return }
    if (file.size > 5 * 1024 * 1024) { toast.error("Imagem máx. 5MB."); return }
    setBusy("image")
    try {
      const up = await uploadFile(file, "artist-gallery", "gallery")
      const next = [...(artist?.gallery_images || []), up.url]
      if (await savePatch({ gallery_images: next })) toast.success("Imagem adicionada.")
    } catch (e: unknown) { toast.error(e instanceof Error ? e.message : "Falha no upload.") }
    finally { setBusy(null); if (imgRef.current) imgRef.current.value = "" }
  }

  const removeImage = async (url: string) => {
    if (!artist) return
    setBusy("image")
    const next = (artist.gallery_images || []).filter((x) => x !== url)
    if (await savePatch({ gallery_images: next })) toast.success("Imagem removida.")
    setBusy(null)
  }

  const onUploadAudio = async (file: File) => {
    if (!file.type.startsWith("audio/")) { toast.error("Selecciona um ficheiro de áudio."); return }
    if (file.size > 15 * 1024 * 1024) { toast.error("Áudio máx. 15MB."); return }
    setBusy("audio")
    try {
      const up = await uploadFile(file, "audio-samples", "audio")
      const next = [...asAudio(artist?.audio_samples), { name: file.name.replace(/\.[^.]+$/, ""), url: up.url, path: up.path }]
      if (await savePatch({ audio_samples: next })) toast.success("Áudio adicionado.")
    } catch (e: unknown) { toast.error(e instanceof Error ? e.message : "Falha no upload.") }
    finally { setBusy(null); if (audioRef.current) audioRef.current.value = "" }
  }

  const removeAudio = async (item: AudioItem) => {
    if (!artist) return
    setBusy("audio")
    const next = asAudio(artist.audio_samples).filter((x) => x.url !== item.url)
    if (await savePatch({ audio_samples: next })) toast.success("Áudio removido.")
    setBusy(null)
  }

  const addVideoLink = async () => {
    if (!artist) return
    const url = videoUrl.trim()
    if (!url) { toast.error("Indica o link do vídeo."); return }
    try { new URL(url) } catch { toast.error("URL inválido."); return }
    setBusy("video")
    const next = [...asVideos(artist.videos), { title: videoTitle.trim() || "Vídeo", url }]
    if (await savePatch({ videos: next })) { setVideoTitle(""); setVideoUrl(""); toast.success("Vídeo adicionado."); }
    setBusy(null)
  }

  const removeVideo = async (item: VideoItem) => {
    if (!artist) return
    setBusy("video")
    const next = asVideos(artist.videos).filter((x) => x.url !== item.url)
    if (await savePatch({ videos: next })) toast.success("Vídeo removido.")
    setBusy(null)
  }

  if (loading) return <LoadingState lines={6} className="max-w-4xl" />

  if (!tenantId || !artist) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Conteúdos</h1>
          <p className="text-muted-foreground">Gere os teus conteúdos e media.</p>
        </div>
        <EmptyState title="Sem perfil Artist DNA" description="Crie primeiro o seu Artist DNA para associar conteúdos e media." />
      </div>
    )
  }

  const gallery = artist.gallery_images || []
  const audios = asAudio(artist.audio_samples)
  const videos = asVideos(artist.videos)

  const summary = [
    { label: "Imagens", value: String(gallery.length), icon: Images },
    { label: "Áudios", value: String(audios.length), icon: Mic2 },
    { label: "Vídeos", value: String(videos.length), icon: Film },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Conteúdos</h1>
        <p className="text-muted-foreground">Galeria, áudio e vídeos de {artist.stage_name}.</p>
      </div>

      <section aria-label="Resumo de conteúdos" className="grid gap-3 sm:grid-cols-3">
        {summary.map((item) => {
          const Icon = item.icon
          return (
            <Card key={item.label} surface="secondary">
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{item.label}</p>
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[hsl(var(--sb-accent)/0.18)] bg-[hsl(var(--sb-accent)/0.10)] text-[hsl(var(--sb-accent))]">
                    <Icon className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-2 text-2xl font-semibold tracking-tight text-foreground">{item.value}</p>
              </CardContent>
            </Card>
          )
        })}
      </section>

      <Card surface="secondary">
        <CardHeader>
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div>
              <CardTitle className="flex items-center gap-2"><ImageIcon className="h-5 w-5" /> Galeria</CardTitle>
              <CardDescription>Imagens públicas do artista (máx. 5MB cada).</CardDescription>
            </div>
            <div>
              <input ref={imgRef} type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) void onUploadImage(f) }} />
              <Button variant="outline" onClick={() => imgRef.current?.click()} disabled={busy === "image"}>
                <Upload className="mr-2 h-4 w-4" />{busy === "image" ? "A enviar..." : "Carregar imagem"}
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {gallery.length === 0 ? (
            <EmptyState variant="inline" title="Sem imagens ainda" description="Carrega imagens para a galeria do teu perfil." />
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {gallery.map((url) => (
                <div key={url} className="group relative rounded-lg border border-white/10 overflow-hidden bg-[hsl(var(--sb-surface-inner))]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={url} alt="Galeria" className="h-36 w-full object-cover" />
                  <button className="absolute top-2 right-2 rounded-md bg-[hsl(var(--sb-surface-floating)/0.92)] p-1.5 border border-white/10 opacity-0 group-hover:opacity-100 transition" onClick={() => setConfirmDelete({ kind: "image", payload: url })} title="Remover">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card surface="secondary">
        <CardHeader>
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div>
              <CardTitle className="flex items-center gap-2"><Music2 className="h-5 w-5" /> Áudio</CardTitle>
              <CardDescription>Amostras de áudio (máx. 15MB cada).</CardDescription>
            </div>
            <div>
              <input ref={audioRef} type="file" accept="audio/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) void onUploadAudio(f) }} />
              <Button variant="outline" onClick={() => audioRef.current?.click()} disabled={busy === "audio"}>
                <Upload className="mr-2 h-4 w-4" />{busy === "audio" ? "A enviar..." : "Carregar áudio"}
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {audios.length === 0 ? (
            <EmptyState variant="inline" title="Sem áudios ainda" description="Adiciona amostras de áudio para mostrar o teu trabalho." />
          ) : audios.map((a) => (
            <div key={a.url} className="flex items-center gap-3 rounded-lg border border-white/10 bg-[hsl(var(--sb-surface-inner)/0.35)] p-3">
              <div className="min-w-0 flex-1">
                <div className="text-sm font-medium truncate">{a.name}</div>
                <audio controls src={a.url} className="w-full mt-2 h-8" />
              </div>
              <Button variant="ghost" size="icon" onClick={() => setConfirmDelete({ kind: "audio", payload: a })} disabled={busy === "audio"} aria-label={`Remover áudio ${a.name}`}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card surface="secondary">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Video className="h-5 w-5" /> Vídeos</CardTitle>
          <CardDescription>Links de vídeos (YouTube, Vimeo, etc.).</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 md:grid-cols-[1fr_2fr_auto] items-end">
            <div className="space-y-1">
              <Label htmlFor="videoTitle">Título</Label>
              <Input id="videoTitle" value={videoTitle} onChange={(e) => setVideoTitle(e.target.value)} placeholder="Ex.: Videoclipe" />
            </div>
            <div className="space-y-1">
              <Label htmlFor="videoUrl">URL</Label>
              <Input id="videoUrl" value={videoUrl} onChange={(e) => setVideoUrl(e.target.value)} placeholder="https://..." />
            </div>
            <Button onClick={() => void addVideoLink()} disabled={busy === "video"}>
              <Link2 className="mr-2 h-4 w-4" />Adicionar
            </Button>
          </div>
          {videos.length === 0 ? (
            <EmptyState variant="inline" title="Sem vídeos ainda" description="Adiciona links de YouTube, Vimeo ou outras plataformas." />
          ) : (
            <div className="space-y-2">
              {videos.map((v) => (
                <div key={v.url} className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-[hsl(var(--sb-surface-inner)/0.35)] p-3">
                  <div className="min-w-0">
                    <div className="text-sm font-medium">{v.title}</div>
                    <a className="text-xs text-muted-foreground underline underline-offset-4 break-all" href={v.url} target="_blank" rel="noreferrer">{v.url}</a>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => setConfirmDelete({ kind: "video", payload: v })} disabled={busy === "video"} aria-label={`Remover vídeo ${v.title}`}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <ConfirmDialog
        open={!!confirmDelete}
        onOpenChange={(open) => { if (!open) setConfirmDelete(null) }}
        title="Remover conteúdo"
        description="Esta acção remove o item do seu perfil. Quer continuar?"
        confirmLabel="Remover"
        cancelLabel="Cancelar"
        destructive
        loading={!!busy}
        onConfirm={async () => {
          if (!confirmDelete) return
          if (confirmDelete.kind === "image") await removeImage(confirmDelete.payload as string)
          if (confirmDelete.kind === "audio") await removeAudio(confirmDelete.payload as AudioItem)
          if (confirmDelete.kind === "video") await removeVideo(confirmDelete.payload as VideoItem)
          setConfirmDelete(null)
        }}
      />
    </div>
  )
}
