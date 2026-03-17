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
        const  {name , value} = e.target
        setForm({...form,[name]:value})
    }

    const handleSubmit = async () => {
        try {
            await axios.post("http://localhost:8000/api/products", form);
            alert("Produit enregistré !");
            setForm({ ref: "", description: "", format: "", client: "", stock_pf: 0, stock_fb: 0, arrivage: 0, cde_italie: 0 });
        } catch (err) {
            console.error(err)
            alert("Erreur lors de l'enregistrement du produit.")
        }
    };

    const stock = Number(form.stock_pf) + Number(form.stock_fb);
    const couverture = stock + Number(form.arrivage) + Number(form.cde_italie);

    return(
        <div className="container">
            <h2>Ajouter produit</h2>
            <form onSubmit={handleSubmit}>

                <input name="ref" 
                    placeholder="REF"
                    value={form.ref}
                    onChange={handleChange}
                    className="form-control mb-2"
                />

                <input name="client"
                    placeholder="Client"
                    value={form.client}
                    onChange={handleChange}
                    className="form-control mb-2"
                />

                <input name="description"
                    placeholder="Description"
                    value={form.description}
                    onChange={handleChange}
                    className="form-control mb-2"
                />

                <input name="format"
                    placeholder="Format"
                    value={form.format}
                    onChange={handleChange}
                    className="form-control mb-2"
                />

                <input type="number"
                    name="stock_pf"
                    value={form.stock_pf}
                    onChange={handleChange}
                    className="form-control mb-2"
                />

                <input type="number"
                    name="stock_fb"
                    min={0}
                    value={form.stock_fb}
                    onChange={handleChange}
                    className="form-control mb-2"
                />

                <input type="number"
                    name="arrivage"
                    min={0}
                    value={form.arrivage}
                    onChange={handleChange}
                    className="form-control mb-2"
                />

                <input type="number"
                    name="cde_italie"
                    min={0}
                    value={form.cde_italie}
                    onChange={handleChange}
                    className="form-control mb-2"
                />

                <p>Stock : {stock}</p>
                <p>Couverture : {couverture}</p>

                <button type="submit">Enregistrer</button>
            </form>
        </div>
    )
}