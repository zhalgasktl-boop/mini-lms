"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { Student } from "@/app/types"
import ProgressChart from "@/app/components/ProgressChart"
import StatusBadge from "@/app/components/StatusBadge"

function InfoRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
      <span className="text-xs text-gray-400 uppercase tracking-wide font-semibold">{label}</span>
      <span className="text-sm text-gray-700 font-medium">{value || "—"}</span>
    </div>
  )
}

function MiniStatCard({ label, value, color }: { label: string; value: string | number; color: string }) {
  return (
    <div className="bg-white rounded-lg border border-gray-100 shadow-sm p-4 text-center">
      <p className={`text-2xl font-bold ${color}`}>{value}</p>
      <p className="text-xs text-gray-400 mt-1">{label}</p>
    </div>
  )
}

export default function StudentPage() {
  const params = useParams()
  const rawName = params?.name as string
  const name = rawName ? decodeURIComponent(rawName) : ""

  const [student, setStudent] = useState<Student | null>(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    if (!name) return
    fetch("/api/students")
      .then((r) => r.json())
      .then((data) => {
        const found = (data.students as Student[])?.find(
          (s) => s.fullName.toLowerCase() === name.toLowerCase()
        )
        if (found) setStudent(found)
        else setNotFound(true)
      })
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false))
  }, [name])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-gray-400 text-sm">Загрузка профиля…</p>
        </div>
      </div>
    )
  }

  if (notFound || !student) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <p className="text-4xl font-bold text-gray-200 mb-2">404</p>
          <p className="text-gray-500 mb-4">Студент «{name}» не найден</p>
          <Link href="/" className="text-blue-600 text-sm hover:underline">
            ← Вернуться к дашборду
          </Link>
        </div>
      </div>
    )
  }

  const maxScore = Math.max(...student.weeks.map((w) => w.score), 0)
  const minScore = Math.min(...student.weeks.map((w) => w.score), 100)
  const trend =
    student.weeks.length >= 2
      ? student.weeks[student.weeks.length - 1].score -
        student.weeks[student.weeks.length - 2].score
      : null

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-8 py-4">
        <Link
          href="/"
          className="text-xs text-gray-400 hover:text-blue-600 transition-colors inline-flex items-center gap-1 mb-2"
        >
          ← Все студенты
        </Link>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">{student.fullName}</h1>
            <p className="text-sm text-gray-400 mt-0.5">
              {student.email && <span>{student.email} · </span>}
              {student.course && <span>{student.course}</span>}
            </p>
          </div>
          <StatusBadge status={student.latestStatus} />
        </div>
      </header>

      <main className="px-8 py-6 max-w-5xl mx-auto space-y-6">
        {/* Mini stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <MiniStatCard
            label="Средний балл"
            value={`${student.avgScore}%`}
            color="text-blue-600"
          />
          <MiniStatCard
            label="Лучший результат"
            value={`${maxScore}%`}
            color="text-green-600"
          />
          <MiniStatCard
            label="Минимум"
            value={`${minScore}%`}
            color="text-orange-500"
          />
          <MiniStatCard
            label="Недель пройдено"
            value={student.weeks.length}
            color="text-slate-700"
          />
        </div>

        {/* Chart */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-gray-700">
              Прогресс по неделям
            </h2>
            {trend !== null && (
              <span
                className={`text-xs font-semibold px-2 py-1 rounded-full ${
                  trend > 0
                    ? "bg-green-100 text-green-700"
                    : trend < 0
                    ? "bg-red-100 text-red-700"
                    : "bg-gray-100 text-gray-500"
                }`}
              >
                {trend > 0 ? `+${trend}` : trend} к предыдущей неделе
              </span>
            )}
          </div>
          <ProgressChart weeks={student.weeks} />
          <p className="text-xs text-gray-400 mt-3 text-center">
            Пунктирная линия — минимальный порог (70 баллов)
          </p>
        </div>

        {/* Info + week table */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Profile info */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <h2 className="text-sm font-semibold text-gray-700 mb-3">Профиль</h2>
            <InfoRow label="Имя" value={student.firstName} />
            <InfoRow label="Фамилия" value={student.lastName} />
            <InfoRow label="Email" value={student.email} />
            <InfoRow label="Курс" value={student.course} />
            <InfoRow label="Последняя неделя" value={student.latestWeek} />
            <InfoRow label="Статус" value={<StatusBadge status={student.latestStatus} />} />
          </div>

          {/* Week-by-week table */}
          <div className="md:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-3 border-b border-gray-100">
              <h2 className="text-sm font-semibold text-gray-700">Детализация по неделям</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="px-5 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Неделя</th>
                    <th className="px-5 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Балл</th>
                    <th className="px-5 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Статус</th>
                    <th className="px-5 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Δ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {student.weeks.map((w, i) => {
                    const prev = student.weeks[i - 1]
                    const delta = prev ? w.score - prev.score : null
                    return (
                      <tr key={i} className="hover:bg-gray-50">
                        <td className="px-5 py-2.5 font-medium text-gray-700">{w.week}</td>
                        <td className="px-5 py-2.5">
                          <span className="font-bold text-blue-600">{w.score}</span>
                        </td>
                        <td className="px-5 py-2.5">
                          <StatusBadge status={w.status} />
                        </td>
                        <td className="px-5 py-2.5 text-xs font-semibold">
                          {delta === null ? (
                            <span className="text-gray-300">—</span>
                          ) : delta > 0 ? (
                            <span className="text-green-600">+{delta}</span>
                          ) : delta < 0 ? (
                            <span className="text-red-500">{delta}</span>
                          ) : (
                            <span className="text-gray-400">0</span>
                          )}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
