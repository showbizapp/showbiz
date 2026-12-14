"use client"

import { useEffect, useState } from "react"
import { createBrowserClient } from "@supabase/ssr"
import type { Database } from "@/types/database"

const supabase = createBrowserClient<Database>(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)!
)

export interface DashboardStats {
  artistas: number
  conteudos: number
  oportunidades: number
  receitaAoa: number
  bookingsTotal: number
  bookingsPagos: number
}

export interface RecentActivity {
  id: string
  type: string
  description: string
  created_at: string
}

export interface UpcomingBooking {
  id: string
  title: string
  event_date: string
  status: string
  payment_status: string
}

export interface ProfileSummary {
  stage_name: string
  completeness: number
  missing: string[]
}

const emptyStats: DashboardStats = { artistas: 0, conteudos: 0, oportunidades: 0, receitaAoa: 0, bookingsTotal: 0, bookingsPagos: 0 }

function calcCompleteness(row: Record<string, unknown> | null): { completeness: number; missing: string[] } {
  if (!row) return { completeness: 0, missing: ["Criar perfil Artist DNA"] }
  const checks: Array<[string, boolean]> = [
    ["Nome artístico", !!row.stage_name],
    ["Género principal", !!row.primary_genre],
    ["Bio", !!row.bio],
    ["Localização", !!row.location],
    ["Contacto", !!(row.phone_number || row.email)],
    ["Foto de perfil", !!row.profile_picture_url],
    ["Objectivos", Array.isArray(row.career_goals) && row.career_goals.length > 0],
    ["Estado comercial", !!row.commercial_status],
  ]
  const done = checks.filter(([, ok]) => ok).length
  const missing = checks.filter(([, ok]) => !ok).map(([label]) => label)
  return { completeness: Math.round((done / checks.length) * 100), missing }
}

export function useDashboard(tenantId: string | null) {
  const [stats, setStats] = useState<DashboardStats>(emptyStats)
  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([])
  const [upcomingBookings, setUpcomingBookings] = useState<UpcomingBooking[]>([])
  const [profile, setProfile] = useState<ProfileSummary | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!tenantId) return

    let cancelled = false
    ;(async () => {
      try {
        const { data: dnaRows, error: artistasError } = await supabase
          .from("artist_dna")
          .select("id, stage_name, created_at, primary_genre, bio, location, phone_number, email, profile_picture_url, career_goals, commercial_status")
          .eq("tenant_id", tenantId)
          .order("created_at", { ascending: false })
        if (artistasError) throw artistasError

        const { count: conteudosCount, error: conteudosError } = await supabase
          .from("media_uploads")
          .select("*", { count: "exact", head: true })
          .eq("tenant_id", tenantId)
          .eq("upload_status", "completed")
        if (conteudosError && conteudosError.code !== "42P01") throw conteudosError

        const { count: leadsCount, error: leadsError } = await supabase
          .from("leads")
          .select("*", { count: "exact", head: true })
          .eq("tenant_id", tenantId)
        if (leadsError && leadsError.code !== "42P01") throw leadsError

        const { data: bookingRows, error: bookingsError } = await supabase
          .from("bookings")
          .select("id,title,event_date,status,payment_status,amount_aoa")
          .eq("tenant_id", tenantId)
          .order("event_date", { ascending: true })
        if (bookingsError && bookingsError.code !== "42P01") throw bookingsError
        const bookingList = ((bookingRows || []) as Array<{ id: string; title: string; event_date: string; status: string; payment_status: string; amount_aoa: number | null }>)
        const receitaAoa = bookingList.filter((b) => b.payment_status === "pago").reduce((sum, b) => sum + Number(b.amount_aoa || 0), 0)
        const today = new Date().toISOString().slice(0, 10)
        const upcoming = bookingList.filter((b) => b.event_date >= today && b.status !== "cancelado").slice(0, 4)

        if (cancelled) return
        const first = (dnaRows?.[0] as Record<string, unknown> | undefined) ?? null
        const { completeness, missing } = calcCompleteness(first)
        setProfile(first ? { stage_name: String(first.stage_name || "Artista"), completeness, missing } : { stage_name: "Artista", completeness: 0, missing: ["Criar perfil Artist DNA"] })
        setStats({
          artistas: dnaRows?.length || 0,
          conteudos: conteudosCount || 0,
          oportunidades: leadsCount || 0,
          receitaAoa,
          bookingsTotal: bookingList.length,
          bookingsPagos: bookingList.filter((b) => b.payment_status === "pago").length,
        })
        setUpcomingBookings(upcoming.map((b) => ({ id: b.id, title: b.title, event_date: b.event_date, status: b.status, payment_status: b.payment_status })))
        setRecentActivity(
          (dnaRows || []).slice(0, 5).map((a) => ({
            id: a.id,
            type: "artista",
            description: `Perfil Artist DNA: ${a.stage_name}`,
            created_at: a.created_at,
          }))
        )
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : "Erro desconhecido")
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => { cancelled = true }
  }, [tenantId])

  const noTenant = !tenantId
  return { stats: noTenant ? emptyStats : stats, recentActivity: noTenant ? [] : recentActivity, upcomingBookings: noTenant ? [] : upcomingBookings, profile: noTenant ? null : profile, loading: noTenant ? false : loading, error }
}

export async function getCurrentTenantId(): Promise<string | null> {
  const { data: { session } } = await supabase.auth.getSession()
  if (!session?.user) return null

  const { data, error } = await supabase
    .from("tenant_members")
    .select("tenant_id")
    .eq("profile_id", session.user.id)
    .limit(1)
    .maybeSingle()

  if (error) return null
  return data?.tenant_id ?? null
}





