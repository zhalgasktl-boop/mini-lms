import { SheetRow, Student, DashboardStats } from "@/app/types"

const SHEET_ID = "1QBggAlit_ZYMw0YLEiqRKIDkVQxbMIQFGLzgszZPV3Y"
const API_KEY = "AIzaSyBcqvPJ3oWO9spbrdRYvZP24iaZOMIvxls"
const RANGE = "API_DATA!A:G"

function slugify(first: string, last: string): string {
  return `${first}_${last}`.toLowerCase().replace(/\s+/g, "_")
}

function parseRows(rows: SheetRow[]): Student[] {
  // Skip header row
  const data = rows.slice(1).filter((r) => r[0] && r[1])

  // Group rows by student identity (firstName + lastName)
  const map = new Map<string, Student>()

  for (const row of data) {
    const firstName = (row[0] ?? "").trim()
    const lastName = (row[1] ?? "").trim()
    const email = (row[2] ?? "").trim()
    const week = (row[3] ?? "").trim()
    const score = parseFloat(row[4] ?? "0") || 0
    const status = (row[5] ?? "").trim()
    const course = (row[6] ?? "").trim()

    const id = slugify(firstName, lastName)

    if (!map.has(id)) {
      map.set(id, {
        id,
        firstName,
        lastName,
        fullName: `${firstName} ${lastName}`,
        email,
        course,
        weeks: [],
        latestScore: 0,
        latestWeek: "",
        latestStatus: "",
        avgScore: 0,
      })
    }

    const student = map.get(id)!
    student.weeks.push({ week, score, status })

    // Keep email/course from latest row if initially empty
    if (!student.email && email) student.email = email
    if (!student.course && course) student.course = course
  }

  // Compute derived fields
  for (const student of map.values()) {
    const last = student.weeks[student.weeks.length - 1]
    student.latestScore = last?.score ?? 0
    student.latestWeek = last?.week ?? ""
    student.latestStatus = last?.status ?? ""
    student.avgScore =
      student.weeks.length > 0
        ? Math.round(
            student.weeks.reduce((sum, w) => sum + w.score, 0) /
              student.weeks.length
          )
        : 0
  }

  return Array.from(map.values())
}

function computeStats(students: Student[]): DashboardStats {
  const total = students.length
  const active = students.filter((s) =>
    /актив/i.test(s.latestStatus)
  ).length
  const completed = students.filter((s) =>
    /завершил|complete/i.test(s.latestStatus)
  ).length
  const atRisk = students.filter((s) =>
    /риск|отстает|risk|behind/i.test(s.latestStatus)
  ).length
  const avgScore =
    total > 0
      ? Math.round(students.reduce((sum, s) => sum + s.avgScore, 0) / total)
      : 0
  return { total, active, completed, atRisk, avgScore }
}

export async function GET() {
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${RANGE}?key=${API_KEY}`

  try {
    const res = await fetch(url, { next: { revalidate: 60 } })
    if (!res.ok) throw new Error(`Sheets API error: ${res.status}`)
    const data = await res.json()
    const rows: SheetRow[] = data.values ?? []
    const students = parseRows(rows)
    const stats = computeStats(students)
    return Response.json({ students, stats })
  } catch (error) {
    console.error(error)
    return Response.json(
      { error: "Ошибка загрузки данных из Google Sheets" },
      { status: 500 }
    )
  }
}
