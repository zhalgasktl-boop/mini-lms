export interface WeekProgress {
  week: string
  score: number
  status: string
}

export interface Student {
  id: string          // slugified "firstName_lastName"
  firstName: string
  lastName: string
  fullName: string
  email: string
  course: string
  weeks: WeekProgress[]
  latestScore: number
  latestWeek: string
  latestStatus: string
  avgScore: number
}

// Raw row from Google Sheets [A, B, C, D, E, F, G]
// [0] firstName, [1] lastName, [2] email, [3] week, [4] score, [5] status, [6] course
export type SheetRow = string[]

export type StatusType = "Активен" | "Завершил" | "Отстает" | "Риск" | string

export interface DashboardStats {
  total: number
  active: number
  completed: number
  atRisk: number
  avgScore: number
}
