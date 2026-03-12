export default function StudentPage({ params }: { params: { name: string } }) {
  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold">Личный кабинет: {decodeURIComponent(params.name)}</h1>
      <p className="mt-4 text-gray-600">Здесь будет детальный график прогресса через Recharts.</p>
      {/* Тут позже добавим фильтрацию данных из таблицы именно по этому студенту */}
    </div>
  )
}
