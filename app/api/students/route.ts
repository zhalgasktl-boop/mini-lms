export async function GET() {

const sheetId = "1QBggAlit_ZYMw0YLEiqRKIDkVQxbMIQFGLzgszZPV3Y"
const apiKey = "AIzaSyBcqvPJ3oWO9spbrdRYvZP24iaZOMIvxls"

const url =
`https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/API_DATA?key=${apiKey}`

const res = await fetch(url)

const data = await res.json()

return Response.json(data.values)

}
