import { useState } from "react"
import axios from "axios"

export default function Form() {

    const [form,setForm] = useState({
        ref:"",
        description:"",
        format:"",
        client:"",
        stock_pf:0,
        stock_fb:0,
        arrivage:0,
        cde_italie:0
    })

    const handleChange=(e)=>{
        setForm({...form,[e.target.name]:e.target.value})
    }

    const handleSubmit=async(e)=>{
    e.preventDefault()
        await axios.post("http://localhost:8000/api/products",form)
        alert("Produit enregistré")
    }

    const stock = Number(form.stock_pf) + Number(form.stock_fb)
    const couverture = stock + Number(form.arrivage) + Number(form.cde_italie)

    return(
        <div className="container">
            <h2>Ajouter produit</h2>
            <form onSubmit={handleSubmit}>

                <input name="ref" 
                    placeholder="REF"
                    value={form.ref}
                    onChange={handleChange}
                />

                <input name="client"
                    placeholder="Client"
                    value={form.client}
                    onChange={handleChange}
                />

                <input name="description"
                    placeholder="Description"
                    value={form.description}
                    onChange={handleChange}
                />

                <input name="format"
                    placeholder="Format"
                    value={form.format}
                    onChange={handleChange}
                />

                <input type="number"
                    name="stock_pf"
                    value={form.stock_pf}
                    onChange={handleChange}
                />

                <input type="number"
                    name="stock_fb"
                    value={form.stock_fb}
                    onChange={handleChange}
                />

                <input type="number"
                    name="arrivage"
                    value={form.arrivage}
                    onChange={handleChange}
                />

                <input type="number"
                    name="cde_italie"
                    value={form.cde_italie}
                    onChange={handleChange}
                />

                <p>Stock : {stock}</p>
                <p>Couverture : {couverture}</p>

                <button type="submit">Enregistrer</button>
            </form>

        </div>
    )
}