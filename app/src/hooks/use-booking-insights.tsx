"use client"

import { useEffect, useMemo, useState } from "react"
import { createBrowserClient } from "@supabase/ssr"
import type { Database } from "@/types/database"

const supabase = createBrowserClient<Database>(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)!
)

/**
 * F5.1-D — Read-only dashboard insights.
 *
 * Isolated from `use-dashboard` (which stays untouched). Reads the same
 * `bookings` rows already used by the dashboard, for presentation only:
 * - monthly confirmed vs expected value (event_date month, -2..+3 months)
 * - recent bookings for the bottom table
 * No writes, no schema changes, no business logic changes.
 */
export interface BookingInsightRow {
  id: string
  title: string
  event_date: string
  status: string
  payment_status: string
  amount_aoa: number | null
}

export interface MonthlyRevenuePoint {
  key: string
  label: string
  confirmado: number
  previsto: number
}

export function useBookingInsights(tenantId: string | null) {
  const [rows, setRows] = useState<BookingInsightRow[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!tenantId) return

    let cancelled = false
    ;(async () => {
      try {
        const { data, error: queryError } = await supabase
          .from("bookings")
          .select("id,title,event_date,status,payment_status,amount_aoa")
          .eq("tenant_id", tenantId)
          .order("event_date", { ascending: false })

        if (queryError && queryError.code !== "42P01") throw queryError
        if (cancelled) return

        setRows((data ?? []) as BookingInsightRow[])
        setError(null)
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : "Erro desconhecido")
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()

    return () => {
      cancelled = true
    }
  }, [tenantId])

  const monthly = useMemo<MonthlyRevenuePoint[]>(() => {
    const points: MonthlyRevenuePoint[] = []
    const now = new Date()

    // Window: two months back and three months ahead (career agenda view).
    for (let i = -2; i <= 3; i++) {
      const d = new Date(now.getFullYear(), now.getMonth() + i, 1)
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`
      const raw = d.toLocaleDateString("pt-PT", { month: "short" }).replace(".", "")
      const label = raw.charAt(0).toUpperCase() + raw.slice(1)
      points.push({ key, label, confirmado: 0, previsto: 0 })
    }

    const byKey = new Map(points.map((p) => [p.key, p]))
    for (const row of rows) {
      if (row.status === "cancelado") continue
      const point = byKey.get(row.event_date.slice(0, 7))
      if (!point) continue
      const amount = Number(row.amount_aoa || 0)
      if (row.payment_status === "pago") point.confirmado += amount
      else point.previsto += amount
    }

    return points
  }, [rows])

  const totalPago = useMemo(
    () => rows.filter((r) => r.payment_status === "pago").reduce((sum, r) => sum + Number(r.amount_aoa || 0), 0),
    [rows]
  )
  const totalPrevisto = useMemo(
    () =>
      rows
        .filter((r) => r.payment_status !== "pago" && r.status !== "cancelado")
        .reduce((sum, r) => sum + Number(r.amount_aoa || 0), 0),
    [rows]
  )
  const pagosCount = useMemo(() => rows.filter((r) => r.payment_status === "pago").length, [rows])
  const hasChartData = useMemo(
    () => monthly.some((p) => p.confirmado > 0 || p.previsto > 0),
    [monthly]
  )

  return {
    rows: tenantId ? rows : [],
    monthly,
    hasChartData,
    totalPago,
    totalPrevisto,
    pagosCount,
    loading: tenantId ? loading : false,
    error,
  }
}
