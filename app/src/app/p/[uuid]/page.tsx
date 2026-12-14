import { notFound } from "next/navigation"
import { createClient } from "@supabase/supabase-js"
import { MapPin, Music, Globe, Phone, Mail, BadgeCheck, Sparkles } from "lucide-react"
import { BookingForm } from "@/components/public/booking-form"

type PublicArtist = {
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
  profile_picture_url: string | null
  commercial_status: string | null
  show_contact_info: boolean | null
  allow_commercial_inquiries: boolean | null
  verification_status: string | null
  gallery_images: string[] | null
  audio_samples: unknown
  videos: unknown
}

type AudioItem = { name: string; url: string }
type VideoItem = { title: string; url: string }

function getInstagram(socialLinks: unknown): string | null {
  if (socialLinks && typeof socialLinks === "object" && "instagram" in socialLinks) {
    const v = (socialLinks as Record<string, unknown>).instagram
    return typeof v === "string" && v ? v : null
  }
  return null
}
function asAudio(v: unknown): AudioItem[] {
  if (!Array.isArray(v)) return []
  return v
    .filter((x): x is Record<string, unknown> => !!x && typeof x === "object" && typeof (x as Record<string, unknown>).url === "string")
    .map((x) => ({ name: typeof x.name === "string" ? x.name : "Áudio", url: String(x.url) }))
}
function asVideos(v: unknown): VideoItem[] {
  if (!Array.isArray(v)) return []
  return v
    .filter((x): x is Record<string, unknown> => !!x && typeof x === "object" && typeof (x as Record<string, unknown>).url === "string")
    .map((x) => ({ title: typeof x.title === "string" ? x.title : "Vídeo", url: String(x.url) }))
}

export default async function PublicArtistPage({ params }: { params: Promise<{ uuid: string }> }) {
  const { uuid } = await params
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)!
  )

  const { data } = await supabase
    .from("artist_dna")
    .select("uuid,stage_name,real_name,primary_genre,secondary_genres,bio,location,website,phone_number,email,social_links,years_active,experience_level,profile_picture_url,commercial_status,show_contact_info,allow_commercial_inquiries,verification_status,gallery_images,audio_samples,videos")
    .eq("uuid", uuid)
    .eq("is_public", true)
    .maybeSingle()

  const artist = data as PublicArtist | null
  if (!artist) notFound()

  const instagram = getInstagram(artist.social_links)
  const showContact = artist.show_contact_info !== false
  const gallery = artist.gallery_images || []
  const audios = asAudio(artist.audio_samples)
  const videos = asVideos(artist.videos)

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-[hsl(var(--sb-accent)/0.12)] blur-3xl" />
        <div className="absolute right-0 top-10 h-80 w-80 rounded-full bg-[hsl(var(--sb-accent-2)/0.10)] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-5xl space-y-6 px-4 py-10 sm:px-6">
        <div className="flex items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[hsl(var(--sb-surface-inner)/0.55)] px-3 py-1.5 text-xs text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-[hsl(var(--sb-accent))]" />
            Perfil público ShowBiz
          </div>
        </div>

        <section className="sb-surface sb-surface--primary p-6 sm:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-start">
            <div className="shrink-0">
              {artist.profile_picture_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={artist.profile_picture_url} alt={artist.stage_name} className="h-36 w-36 rounded-2xl border border-white/10 object-cover shadow-lg" />
              ) : (
                <div className="flex h-36 w-36 items-center justify-center rounded-2xl border border-white/10 bg-[hsl(var(--sb-surface-inner))] text-4xl font-semibold text-[hsl(var(--sb-accent-soft))]">
                  {artist.stage_name.slice(0, 1).toUpperCase()}
                </div>
              )}
            </div>
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{artist.stage_name}</h1>
                {artist.verification_status === "verified" && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-[hsl(var(--sb-accent)/0.28)] bg-[hsl(var(--sb-accent)/0.12)] px-2.5 py-1 text-xs text-[hsl(var(--sb-accent-soft))]">
                    <BadgeCheck className="h-3 w-3" /> Verificado
                  </span>
                )}
              </div>
              {artist.real_name && <p className="text-muted-foreground">{artist.real_name}</p>}
              <div className="flex flex-wrap gap-2 text-sm">
                {artist.primary_genre && <span className="rounded-full border border-[hsl(var(--sb-accent)/0.22)] bg-[hsl(var(--sb-accent)/0.10)] px-3 py-1 text-[hsl(var(--sb-accent-soft))]">{artist.primary_genre}</span>}
                {(artist.secondary_genres || []).map((g) => (
                  <span key={g} className="rounded-full border border-white/10 bg-[hsl(var(--sb-surface-inner)/0.55)] px-3 py-1 text-muted-foreground">{g}</span>
                ))}
              </div>
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                {artist.location && <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4 text-[hsl(var(--sb-accent))]" />{artist.location}</span>}
                {artist.experience_level && <span className="inline-flex items-center gap-1.5"><Music className="h-4 w-4 text-[hsl(var(--sb-accent))]" />{artist.experience_level}{artist.years_active != null ? ` · ${artist.years_active} anos` : ""}</span>}
              </div>
            </div>
          </div>
        </section>

        {artist.bio && (
          <section className="sb-surface sb-surface--secondary p-6 space-y-3">
            <h2 className="text-lg font-semibold">Biografia</h2>
            <p className="whitespace-pre-wrap text-sm leading-7 text-muted-foreground">{artist.bio}</p>
          </section>
        )}

        {gallery.length > 0 && (
          <section className="sb-surface sb-surface--secondary p-6 space-y-4">
            <h2 className="text-lg font-semibold">Galeria</h2>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {gallery.map((url) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={url} src={url} alt={artist.stage_name} className="h-36 w-full rounded-xl border border-white/10 object-cover" />
              ))}
            </div>
          </section>
        )}

        {audios.length > 0 && (
          <section className="sb-surface sb-surface--secondary p-6 space-y-4">
            <h2 className="text-lg font-semibold">Áudio</h2>
            <div className="space-y-3">
              {audios.map((a) => (
                <div key={a.url} className="rounded-xl border border-white/10 bg-[hsl(var(--sb-surface-inner)/0.45)] p-4">
                  <div className="mb-2 text-sm font-medium">{a.name}</div>
                  <audio controls src={a.url} className="h-9 w-full" />
                </div>
              ))}
            </div>
          </section>
        )}

        {videos.length > 0 && (
          <section className="sb-surface sb-surface--secondary p-6 space-y-4">
            <h2 className="text-lg font-semibold">Vídeos</h2>
            <div className="space-y-2">
              {videos.map((v) => (
                <a key={v.url} href={v.url} target="_blank" rel="noreferrer" className="block rounded-xl border border-white/10 bg-[hsl(var(--sb-surface-inner)/0.45)] p-4 transition hover:bg-[hsl(var(--sb-surface-inner)/0.70)]">
                  <div className="text-sm font-medium">{v.title}</div>
                  <div className="break-all text-xs text-muted-foreground">{v.url}</div>
                </a>
              ))}
            </div>
          </section>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          <section className="sb-surface sb-surface--secondary p-6 space-y-3">
            <h2 className="text-lg font-semibold">Contacto & links</h2>
            <div className="space-y-2 text-sm">
              {showContact && artist.email && <p className="flex items-center gap-2 text-muted-foreground"><Mail className="h-4 w-4 text-[hsl(var(--sb-accent))]" />{artist.email}</p>}
              {showContact && artist.phone_number && <p className="flex items-center gap-2 text-muted-foreground"><Phone className="h-4 w-4 text-[hsl(var(--sb-accent))]" />{artist.phone_number}</p>}
              {artist.website && <p className="flex items-center gap-2 text-muted-foreground"><Globe className="h-4 w-4 text-[hsl(var(--sb-accent))]" /><a className="underline underline-offset-4 hover:text-foreground" href={artist.website} target="_blank" rel="noreferrer">{artist.website}</a></p>}
              {instagram && <p className="flex items-center gap-2 text-muted-foreground"><Globe className="h-4 w-4 text-[hsl(var(--sb-accent))]" /><a className="underline underline-offset-4 hover:text-foreground" href={instagram} target="_blank" rel="noreferrer">Instagram</a></p>}
              {!showContact && !artist.website && !instagram && <p className="text-muted-foreground">Sem contactos públicos.</p>}
            </div>
          </section>

          <section className="sb-surface sb-surface--secondary p-6 space-y-3">
            <h2 className="text-lg font-semibold">Disponibilidade</h2>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p><span className="font-medium text-foreground">Estado comercial:</span> {artist.commercial_status || "-"}</p>
              <p><span className="font-medium text-foreground">Pedidos comerciais:</span> {artist.allow_commercial_inquiries ? "Disponível" : "Indisponível"}</p>
            </div>
          </section>
        </div>

        {artist.allow_commercial_inquiries && (
          <BookingForm artistUuid={artist.uuid} artistName={artist.stage_name} />
        )}

        <p className="pt-4 text-center text-xs text-muted-foreground">Perfil público gerado pelo ShowBiz.</p>
      </div>
    </main>
  )
}
