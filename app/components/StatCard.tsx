interface Props {
  label: string
  value: string | number
  sub?: string
  accent?: "blue" | "green" | "red" | "orange" | "slate"
}

const accentMap = {
  blue: "border-l-blue-500 bg-blue-50",
  green: "border-l-green-500 bg-green-50",
  red: "border-l-red-500 bg-red-50",
  orange: "border-l-orange-500 bg-orange-50",
  slate: "border-l-slate-400 bg-slate-50",
}

export default function StatCard({ label, value, sub, accent = "slate" }: Props) {
  return (
    <div
      className={`border-l-4 rounded-lg p-5 shadow-sm ${accentMap[accent]}`}
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1">
        {label}
      </p>
      <p className="text-3xl font-bold text-gray-800">{value}</p>
      {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
    </div>
  )
}
