// Пример минимально рабочего компонента
export default function StudentPage({ params }: { params: { name: string } }) {
  return (
    <div>
      <h1>Студент: {params.name}</h1>
    </div>
  );
}
