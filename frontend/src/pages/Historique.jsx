import { useEffect, useState } from "react";
import axios from "axios";

export default function Historique() {
  const [rows, setRows] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [FormatFilter , setFormatFilter] = useState("")

  useEffect(() => {
    const fetchHistorique = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`http://localhost:8000/api/historique?search=${search}`);
        setRows(res.data);
      } catch (err) {
        console.error(err);
        setRows([]);
      }
      setLoading(false);
    };

    fetchHistorique();
  }, [search]);

  return (
    <div className="container mt-4">
      <h2>Historique</h2>

      <input
        type="text"
        placeholder="Recherche par REF, description ou client"
        className="form-control mb-3"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />


        <select onChange={(e)=>setFormatFilter(e.target.value)}>
            <option value="">Tous</option>
            <option value="D109">D109</option>
            <option value="D180">D180</option>
            <option value="D305">D305</option>
        </select>

      {loading ? (
        <p>Chargement...</p>
      ) : (
        <table className="table table-striped table-bordered">
          <thead className="table-dark">
            <tr>
              <th>REF</th>
              <th>Description</th>
              <th>Client</th>
              <th>Stock</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center">
                  Aucun résultat trouvé
                </td>
              </tr>
            ) : (
              rows.map((r) => (
                <tr key={r.id}>
                  <td>{r.ref}</td>
                  <td>{r.description}</td>
                  <td>{r.client}</td>
                  <td>{r.stock}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}