import { useEffect, useState } from "react"
import axios from "axios"
import "../style/TableLast.css"

export default function TableLast() {

  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const fetchLastExcel = async () => {
    setLoading(true)
    setError("")
    try {
      const res = await axios.get("http://127.0.0.1:8000/last_excel")
      setData(res.data)
    } catch (err) {
      console.error(err)
      setError("Erreur lors du chargement")
      setData([])
    }
    setLoading(false)
  }
  useEffect(() => {
    fetchLastExcel()
  }, [])

  return (
    <div className="container mt-4">
      <div className="card shadow p-4">

        <h2 className="title"><i className="fas fa-cloud-upload-alt"></i> Dernier Excel Importé</h2>

        {error && <div className="alert alert-danger">{error}</div>}

        {loading ? (
          <div className="spinner-border text-primary"></div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover table-striped">

              <thead>
                <tr>
                  <th>REF</th>
                  <th>Description</th>
                  <th>Format</th>
                  <th>Stock</th>
                </tr>
              </thead>

              <tbody>
                {data.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="text-center">
                      Aucun fichier importé
                    </td>
                  </tr>
                ) : (
                  data.map((p) => (
                    <tr key={p.id}>
                      <td>{p.ref}</td>
                      <td>{p.description}</td>
                      <td>
                        <span className="badge bg-info">
                          {p.format}
                        </span>
                      </td>
                      <td>
                        <span className="badge bg-success">
                          {p.stock}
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