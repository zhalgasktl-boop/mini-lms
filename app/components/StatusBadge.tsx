import { StatusType } from "@/app/types"

interface Props {
  status: StatusType
}

function resolveVariant(status: string): string {
  const s = status.toLowerCase()
  if (/актив/.test(s)) return "bg-blue-100 text-blue-700"
  if (/завершил|complete/.test(s)) return "bg-green-100 text-green-700"
  if (/риск|risk/.test(s)) return "bg-red-100 text-red-700"
  if (/отстает|behind/.test(s)) return "bg-orange-100 text-orange-700"
  return "bg-gray-100 text-gray-600"
}

export default function StatusBadge({ status }: Props) {
  if (!status) return <span className="text-gray-300">—</span>
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${resolveVariant(status)}`}
    >
      {status}
    </span>
  )
}
