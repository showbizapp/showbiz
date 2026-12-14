"use client"

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  type TooltipContentProps,
} from "recharts"

import type { MonthlyRevenuePoint } from "@/hooks/use-booking-insights"

function formatKz(value: number) {
  return `${Math.round(value).toLocaleString("pt-AO")} Kz`
}

function compactKz(value: number) {
  if (value >= 1_000_000) return `${(value / 1_000_000).toLocaleString("pt-AO", { maximumFractionDigits: 1 })}M`
  if (value >= 1_000) return `${Math.round(value / 1_000)}k`
  return String(value)
}

type ChartTooltipProps = Partial<TooltipContentProps<number, string>>

function RevenueTooltip({ active, payload, label }: ChartTooltipProps) {
  if (!active || !payload?.length) return null

  return (
    <div className="rounded-xl border border-emerald-300/20 bg-[#04150f]/95 px-3 py-2 text-xs shadow-[0_16px_40px_rgba(0,0,0,0.45)] backdrop-blur-md">
      <p className="mb-1.5 font-medium text-[#e8f7ef]">{label}</p>
      <div className="space-y-1">
        {payload.map((entry) => (
          <p key={String(entry.dataKey)} className="flex items-center justify-between gap-5 text-[#9db8ab]">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: entry.color }} aria-hidden="true" />
              {entry.name}
            </span>
            <span className="font-medium text-[#eefaf3]">{formatKz(Number(entry.value ?? 0))}</span>
          </p>
        ))}
      </div>
    </div>
  )
}

export function RevenueChart({ data }: { data: MonthlyRevenuePoint[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 10, right: 4, left: -14, bottom: 0 }} barGap={5} barCategoryGap="20%">
        <defs>
          <linearGradient id="sbRevenueConfirmado" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6ee7b7" stopOpacity={0.95} />
            <stop offset="100%" stopColor="#059669" stopOpacity={0.55} />
          </linearGradient>
          <linearGradient id="sbRevenuePrevisto" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#67e8f9" stopOpacity={0.75} />
            <stop offset="100%" stopColor="#0e7490" stopOpacity={0.35} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.06)" strokeDasharray="3 6" />
        <XAxis
          dataKey="label"
          tickLine={false}
          axisLine={false}
          dy={8}
          tick={{ fill: "#8fa89c", fontSize: 11 }}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          width={58}
          tick={{ fill: "#8fa89c", fontSize: 11 }}
          tickFormatter={compactKz}
        />
        <Tooltip cursor={{ fill: "rgba(255,255,255,0.04)" }} content={<RevenueTooltip />} />
        <Bar dataKey="confirmado" name="Confirmado" fill="url(#sbRevenueConfirmado)" radius={[6, 6, 2, 2]} maxBarSize={44} />
        <Bar dataKey="previsto" name="Previsto" fill="url(#sbRevenuePrevisto)" radius={[6, 6, 2, 2]} maxBarSize={44} />
      </BarChart>
    </ResponsiveContainer>
  )
}
