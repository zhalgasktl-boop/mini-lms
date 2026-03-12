"use client"

import { useEffect, useState } from "react"

export default function Home() {

const [students,setStudents] = useState([])

useEffect(()=>{

fetch("/api/students")
.then(r=>r.json())
.then(d=>setStudents(d))

},[])

return (

<div className="p-10">

<h1 className="text-3xl font-bold mb-6">
Student Progress
</h1>

<table className="table-auto border">

<thead>
<tr>
<th>Name</th>
<th>Surname</th>
<th>Week</th>
<th>Score</th>
<th>Status</th>
</tr>
</thead>

<tbody>

{students.slice(1).map((s,i)=>(
<tr key={i}>

<td>{s[0]}</td>
<td>{s[1]}</td>
<td>{s[3]}</td>
<td>{s[4]}</td>
<td>{s[5]}</td>

</tr>
))}

</tbody>

</table>

</div>

)

}