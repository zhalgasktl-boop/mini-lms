export async function GET() {

const sheetId = "YOUR_SHEET_ID"
const apiKey = "YOUR_API_KEY"

const url =
`https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/API_DATA?key=${apiKey}`

const res = await fetch(url)

const data = await res.json()

return Response.json(data.values)

}