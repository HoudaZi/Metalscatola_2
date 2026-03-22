import { useEffect, useState } from "react"
import axios from "axios"
import "../style/Historique.css"

export default function Historique() {
    const [rows, setRows] = useState([])
    const [search, setSearch] = useState("")
    const [formatFilter, setFormatFilter] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

  // Fetch data
  const fetchHistorique = async () => {
    setLoading(true)
    setError("")
    try {
      const res = await axios.get(
        `http://127.0.0.1:8000/historique?search=${search}&format=${formatFilter}`
      );
      setRows(res.data)
    } catch (err) {
      console.error(err)
      setError("Erreur serveur")
      setRows([])
    }

    setLoading(false)
  };

  // Debounce search
  useEffect(() => {
    const delay = setTimeout(() => {
      fetchHistorique();
    }, 500);

    return () => clearTimeout(delay)
  }, [search, formatFilter])

  return (
    <div className="container mt-4">
      <div className="card shadow p-4">

        <h2 className="title">📊 Historique des imports</h2>

        {/* Search */}
        <input
          type="text"
          placeholder="🔍 Rechercher REF, description ou client..."
          className="form-control mb-3"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Filter */}
        <select
          className="form-select mb-3"
          value={formatFilter}
          onChange={(e) => setFormatFilter(e.target.value)}
        >
          <option value="">Tous les formats</option>
          <option value="D109">D109</option>
          <option value="D180">D180</option>
          <option value="D305">D305</option>
        </select>

        {/* Error */}
        {error && <div className="alert alert-danger">{error}</div>}

        {/* Loading */}
        {loading ? (
          <div className="spinner-border text-primary"></div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover table-striped">
              <thead>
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
                      <td>
                        <span className="badge bg-success">
                          {r.stock}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  )
}