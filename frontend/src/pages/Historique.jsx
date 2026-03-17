import {useEffect,useState} from "react"
import axios from "axios"

export default function Historique(){

    const [rows,setRows] = useState([])
    const [search,setSearch] = useState("")

    useEffect(()=>{
        axios.get("http://localhost:8000/api/historique?search="+search)
        .then(res=>setRows(res.data))
    },[search])

    return(
        <div>
            <h2>Historique</h2>

            <input placeholder="Search" onChange={(e)=>setSearch(e.target.value)}/>

            <table>

                <thead>
                    <tr>
                        <th>REF</th>
                        <th>Description</th>
                        <th>Client</th>
                        <th>Stock</th>
                    </tr>
                </thead>

                <tbody>
                    {rows.map(r=>(
                        <tr key={r.id}>
                            <td>{r.ref}</td>
                            <td>{r.description}</td>
                            <td>{r.client}</td>
                            <td>{r.stock}</td>
                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    )
}