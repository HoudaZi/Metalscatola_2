// src/components/Navbar.jsx
import { Link } from "react-router-dom";
import { useEffect, useState } from "react"
import axios from "axios"
export default function Topbar() {
  const [lastExcelCount, setLastExcelCount] = useState(0);
  // fetch data from Laravel backend
  useEffect(() => {
    axios.get("http://localhost:8000/api/excel-count")
      .then(res => setLastExcelCount(res.data.count))
      .catch(err => console.error(err));
  }, []);

  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-light bg-light">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">
            <img src="../assets/logo.png" alt="Metalscatola Afrique" height="40" />
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Navbar links */}
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/form">+ Ajouter</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/import_excel">Importer Excel</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/table_last">
                  Dernier Excel ({lastExcelCount})
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/historique">Historique</Link>
              </li>
              <Link className="btn btn-warning" to="/dashboard">Statistiques</Link>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}