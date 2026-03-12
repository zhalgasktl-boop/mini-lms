"use client"
import { useEffect, useState } from "react"

export default function Home() {
  const [students, setStudents] = useState<any[][]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/students")
      .then(r => r.json())
      .then(data => {
        setStudents(data)
        setLoading(false)
      })
  }, [])

  if (loading) return <div className="p-10 text-center">Загрузка данных из Google Sheets...</div>

  return (
    <div className="p-10 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-slate-800">Общий прогресс студентов</h1>
      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-4 border-b">Имя</th>
              <th className="p-4 border-b">Фамилия</th>
              <th className="p-4 border-b">Неделя</th>
              <th className="p-4 border-b">Балл</th>
              <th className="p-4 border-b">Статус</th>
            </tr>
          </thead>
          <tbody>
            {students.slice(1).map((s, i) => (
              <tr key={i} className="hover:bg-gray-50">
                <td className="p-4 border-b">{s[0]}</td>
                <td className="p-4 border-b">{s[1]}</td>
                <td className="p-4 border-b">{s[3]}</td>
                <td className="p-4 border-b font-bold text-blue-600">{s[4]}</td>
                <td className="p-4 border-b">{s[5]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
