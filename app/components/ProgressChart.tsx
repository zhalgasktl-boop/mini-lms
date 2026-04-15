"use client"

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  Cell,
} from "recharts"
import { WeekProgress } from "@/app/types"

interface Props {
  weeks: WeekProgress[]
}

const BAR_COLOR_MAP: Record<string, string> = {
  default: "#3b82f6",
  риск: "#ef4444",
  отстает: "#f97316",
  завершил: "#22c55e",
  complete: "#22c55e",
  актив: "#3b82f6",
}

function barColor(status: string): string {
  const key = Object.keys(BAR_COLOR_MAP).find((k) =>
    status.toLowerCase().includes(k)
  )
  return key ? BAR_COLOR_MAP[key] : BAR_COLOR_MAP.default
}

export default function ProgressChart({ weeks }: Props) {
  if (!weeks.length) {
    return (
      <div className="flex items-center justify-center h-48 text-gray-400">
        Нет данных для отображения
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart
        data={weeks}
        margin={{ top: 8, right: 16, left: -8, bottom: 4 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis
          dataKey="week"
          tick={{ fontSize: 12, fill: "#64748b" }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          domain={[0, 100]}
          tick={{ fontSize: 12, fill: "#64748b" }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip
          contentStyle={{
            borderRadius: 8,
            border: "1px solid #e2e8f0",
            boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
          }}
          formatter={(value, _name, props: any) => [
            `${value ?? 0} баллов`,
            props.payload?.status ?? "Балл",
          ]}
          labelFormatter={(label) => `Неделя: ${label}`}
        />
        <ReferenceLine y={70} stroke="#94a3b8" strokeDasharray="4 4" />
        <Bar dataKey="score" radius={[4, 4, 0, 0]} maxBarSize={48}>
          {weeks.map((entry, i) => (
            <Cell key={i} fill={barColor(entry.status)} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
