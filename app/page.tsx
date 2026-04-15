"use client"

import { useEffect, useState, useMemo } from "react"
import Link from "next/link"
import { Student, DashboardStats } from "@/app/types"
import StatCard from "@/app/components/StatCard"
import StatusBadge from "@/app/components/StatusBadge"

const STATUS_FILTERS = ["Все", "Активен", "Завершил", "Риск", "Отстает"]

function ScoreBar({ score }: { score: number }) {
  const pct = Math.min(100, Math.max(0, score))
  const color =
    pct >= 80
      ? "bg-green-500"
      : pct >= 60
      ? "bg-blue-500"
      : pct >= 40
      ? "bg-orange-400"
      : "bg-red-400"
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 rounded-full bg-gray-100">
        <div className={`h-1.5 rounded-full ${color}`} style={{ width: `${pct}%` }} />
      </div>
      <span className="text-sm font-semibold text-gray-700 w-8 text-right">{pct}</span>
    </div>
  )
}

export default function Dashboard() {
  const [students, setStudents] = useState<Student[]>([])
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("Все")
  const [sortBy, setSortBy] = useState<"name" | "score" | "week">("name")
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc")

  useEffect(() => {
    fetch("/api/students")
      .then((r) => r.json())
      .then((data) => {
        if (data.error) throw new Error(data.error)
        setStudents(data.students)
        setStats(data.stats)
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  const filtered = useMemo(() => {
    let list = students

    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(
        (s) =>
          s.fullName.toLowerCase().includes(q) ||
          s.email.toLowerCase().includes(q) ||
          s.course.toLowerCase().includes(q)
      )
    }

    if (statusFilter !== "Все") {
      list = list.filter((s) =>
        s.latestStatus.toLowerCase().includes(statusFilter.toLowerCase())
      )
    }

    list = [...list].sort((a, b) => {
      let cmp = 0
      if (sortBy === "name") cmp = a.fullName.localeCompare(b.fullName)
      if (sortBy === "score") cmp = a.avgScore - b.avgScore
      if (sortBy === "week") cmp = a.latestWeek.localeCompare(b.latestWeek)
      return sortDir === "asc" ? cmp : -cmp
    })

    return list
  }, [students, search, statusFilter, sortBy, sortDir])

  function toggleSort(col: "name" | "score" | "week") {
    if (sortBy === col) setSortDir((d) => (d === "asc" ? "desc" : "asc"))
    else { setSortBy(col); setSortDir("asc") }
  }

  function SortIcon({ col }: { col: "name" | "score" | "week" }) {
    if (sortBy !== col) return <span className="text-gray-300 ml-1">↕</span>
    return <span className="text-blue-500 ml-1">{sortDir === "asc" ? "↑" : "↓"}</span>
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-gray-500 text-sm">Загрузка из Google Sheets…</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md text-center">
          <p className="text-red-600 font-semibold">Ошибка загрузки</p>
          <p className="text-red-400 text-sm mt-1">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-800">LMS Dashboard</h1>
          <p className="text-xs text-gray-400 mt-0.5">Прогресс студентов · синхронизация: Google Sheets</p>
        </div>
        <div className="text-xs text-gray-400">
          Всего записей: <span className="font-semibold text-gray-600">{students.length}</span>
        </div>
      </header>

      <main className="px-8 py-6 max-w-7xl mx-auto space-y-6">
        {/* Stats */}
        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <StatCard label="Студентов" value={stats.total} accent="slate" />
            <StatCard label="Активных" value={stats.active} accent="blue" />
            <StatCard label="Завершили" value={stats.completed} accent="green" />
            <StatCard label="В зоне риска" value={stats.atRisk} accent="red" />
            <StatCard label="Средний балл" value={`${stats.avgScore}%`} accent="orange" sub="по всем неделям" />
          </div>
        )}

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="Поиск по имени, email, курсу…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white"
          />
          <div className="flex gap-1 flex-wrap">
            {STATUS_FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setStatusFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  statusFilter === f
                    ? "bg-blue-600 text-white"
                    : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-3 border-b border-gray-100 flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-700">
              Студенты{" "}
              <span className="font-normal text-gray-400">({filtered.length})</span>
            </span>
          </div>

          {filtered.length === 0 ? (
            <div className="py-16 text-center text-gray-400 text-sm">
              Ничего не найдено
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th
                      className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide cursor-pointer select-none"
                      onClick={() => toggleSort("name")}
                    >
                      Студент <SortIcon col="name" />
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">
                      Курс
                    </th>
                    <th
                      className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide cursor-pointer select-none"
                      onClick={() => toggleSort("week")}
                    >
                      Неделя <SortIcon col="week" />
                    </th>
                    <th
                      className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide cursor-pointer select-none w-48"
                      onClick={() => toggleSort("score")}
                    >
                      Средний балл <SortIcon col="score" />
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">
                      Статус
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filtered.map((s) => (
                    <tr
                      key={s.id}
                      className="hover:bg-blue-50 transition-colors"
                    >
                      <td className="px-6 py-3">
                        <Link
                          href={`/student/${encodeURIComponent(s.fullName)}`}
                          className="font-medium text-blue-600 hover:text-blue-800 hover:underline"
                        >
                          {s.fullName}
                        </Link>
                        {s.email && (
                          <p className="text-xs text-gray-400 mt-0.5">{s.email}</p>
                        )}
                      </td>
                      <td className="px-6 py-3 text-gray-600">
                        {s.course || <span className="text-gray-300">—</span>}
                      </td>
                      <td className="px-6 py-3 text-gray-600">{s.latestWeek || "—"}</td>
                      <td className="px-6 py-3 w-48">
                        <ScoreBar score={s.avgScore} />
                      </td>
                      <td className="px-6 py-3">
                        <StatusBadge status={s.latestStatus} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
