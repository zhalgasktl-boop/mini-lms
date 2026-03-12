export async function GET() {
  const sheetId = "1QBggAlit_ZYMw0YLEiqRKIDkVQxbMIQFGLzgszZPV3Y"
  const apiKey = "AIzaSyBcqvPJ3oWO9spbrdRYvZP24iaZOMIvxls"
  const range = "API_DATA!A:G" // Название листа и диапазон

  const url = `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/${range}?key=${apiKey}`

  try {
    const res = await fetch(url)
    const data = await res.json()
    return Response.json(data.values || [])
  } catch (error) {
    return Response.json({ error: "Ошибка загрузки данных" }, { status: 500 })
  }
}
