// src/components/Navbar.jsx
import { Link } from "react-router-dom";
import { useEffect, useState } from "react"
import axios from "axios"
import logo from '../assets/logo.png';
import styles from '../style/Header.module.css';


export default function Topbar() {
  const [lastExcelCount, setLastExcelCount] = useState(0);
  // fetch data from Laravel backend
  useEffect(() => {
    axios.get("http://127.0.0.1:8000/excel-count")
      .then(res => setLastExcelCount(res.data.count))
      .catch(err => console.error(err))
  }, [])

  return (
    <header className={`container-fluid ${styles.header}`}>
      <nav className="navbar navbar-expand-lg navbar-dark">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">
            <img src={logo} alt="Metalscatola" height="40" />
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
                <Link className="nav-link" id="nav" to="/form">+ Ajouter</Link>
              </li>
              <li>
                <Link className="nav-link" id="nav" to="/livraison">Livraion</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" id="nav" to="/import_excel">Importer Excel</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" id="nav" to="/table_last">
                  Dernier Excel {lastExcelCount}
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" id="nav" to="/historique">Historique</Link>
              </li>
              <Link className="nav-link text-danger" to="/Statistiques">Statistiques</Link>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}