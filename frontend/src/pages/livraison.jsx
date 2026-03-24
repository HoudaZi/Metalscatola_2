import { useEffect, useState } from "react";
import axios from "axios";

export default function LivraisonTable() {
    const [rows, setRows] = useState([]);

    useEffect(()=>{
        axios.get("http://127.0.0.1:8000/api/livraisons")
             .then(res=>setRows(res.data))
             .catch(console.error);
    },[]);

    const handleLivraison = (ref, value) => {
        axios.post("http://127.0.0.1:8000/api/livraison", {ref, livraison: parseInt(value)})
             .then(()=>alert("Livraison appliquée"))
             .catch(console.error);
    }

    return (
        <table className="table">
            <thead>
                <tr>
                    <th>REF</th>
                    <th>Description</th>
                    <th>Stock PF</th>
                    <th>Livraison</th>
                </tr>
            </thead>
            <tbody>
                {rows.map(r=>(
                    <tr key={r.ref}>
                        <td>{r.ref}</td>
                        <td>{r.description}</td>
                        <td>{r.stock_pf}</td>
                        <td>
                            <input type="number" min="0" max={r.stock_pf} id={`liv-${r.ref}`} />
                            <button onClick={()=>handleLivraison(r.ref, document.getElementById(`liv-${r.ref}`).value)}>OK</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}