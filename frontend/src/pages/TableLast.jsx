import { useEffect, useState } from "react"
import axios from "axios"

export default function TableLast(){

    const [data,setData]=useState([])

    useEffect(()=>{

    axios.get("http://127.0.0.1:8000/api/last-excel")
    .then(res=>setData(res.data))
    .catch(err=>console.log(err))

    },[])

return(

<div className="container mt-4">

<h2>Dernier Excel Importé</h2>

<table className="table table-bordered">

<thead>

<tr>
<th>REF</th>
<th>Description</th>
<th>Format</th>
<th>Stock</th>
</tr>

</thead>

<tbody>

{data.map((p)=>(
<tr key={p.id}>
<td>{p.ref}</td>
<td>{p.description}</td>
<td>{p.format}</td>
<td>{p.stock}</td>
</tr>
))}

</tbody>

</table>

</div>

)

}