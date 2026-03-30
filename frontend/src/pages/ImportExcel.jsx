import React, { useState } from "react";
import * as XLSX from "xlsx";
import styles from "../style/ExcelImporter.module.css"

export default function ExcelImporter() {
  const [file, setFile] = useState(null)
  const [data, setData] = useState([])
  const [mapping, setMapping] = useState({})
  const [preview, setPreview] = useState([])
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const dbColumns = [
    { key: "ref", label: "REF", required: true },
    { key: "description", label: "DESCRIPTION" },
    { key: "format", label: "FORMAT", required: true },
    { key: "client", label: "CLIENT" },
    { key: "stock_pf", label: "STOCK PF" },
    { key: "stock_fb", label: "STOCK FB" },
    { key: "stock", label: "STOCK" },
    { key: "arrivage", label: "ARRIVAGE" },
    { key: "cde_italie", label: "CDE Italie" },
    { key: "couverture", label: "COUVERTURE" },
  ]
    
  const handleFile = (e) => {
    const f = e.target.files[0]
    setFile(f)
    const reader = new FileReader()
        reader.onload = (evt) => {
        const bstr = evt.target.result
        const wb = XLSX.read(bstr, { type: "binary" })
        const ws = wb.Sheets[wb.SheetNames[0]]
        const jsonData = XLSX.utils.sheet_to_json(ws, { defval: "" })
        const headers = Object.keys(jsonData[0])

        // auto mapping
        const autoMap = {}

        dbColumns.forEach(col => {
          const found = headers.find(h => autoMatch(col.key, h))
          if (found) autoMap[col.key] = found
        })

        setMapping(autoMap)
        setData(jsonData)
        setPreview(jsonData.slice(0, 15))
        }
        reader.readAsBinaryString(f)
    }

    const handleMappingChange = (dbKey, excelCol) => setMapping(prev => ({ ...prev, [dbKey]: excelCol }));

    const startImport = async () => {
    const missingColumns = dbColumns.filter(c => c.required && !mapping[c.key]).map(c => c.label)

    if (missingColumns.length > 0) return alert("Mapper les colonnes obligatoires : " + missingColumns.join(", "))

    const mappedData = data.map(row => {
      const obj = {};
      dbColumns.forEach(col => obj[col.key] = mapping[col.key] ? row[mapping[col.key]] || "" : "")
      return obj;
    });


    const validRows = mappedData.filter(r => r.ref && r.ref.trim() !== "")

    setLoading(true);
    console.log("Envoi des données :", validRows)
    try {
      const res = await fetch("http://127.0.0.1:8000/api/import_excel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rows: validRows.slice(0, 20) }) // limiter à 1000 lignes pour test,
      });
      const resultJson = await res.json()
      setResult(resultJson)
    } catch (err) {
      console.error(err)
      setResult({ success: false, message: err.message })
    }
    setLoading(false)
  }
  const autoMatch = (dbKey, header) => {
    return header.toLowerCase().includes(dbKey.toLowerCase())
  }


  const handleDrop = (e) => {
    e.preventDefault()
    const f = e.dataTransfer.files[0]
    handleFile({ target: { files: [f] } })
  }

  const handleDragOver = (e) => {
    e.preventDefault()
  }

  return (
    <div className="container mt-4">
      <h2 className="text-center fw-bold"><i className="fas fa-cloud-upload-alt"></i> Importer un fichier Excel</h2>
      <p className="text-center text-muted mb-4">
        Chargez un fichier Excel (.xlsx, .xls, .csv) pour importer les données dans la base
      </p>
      <div className={`text-center p-5 mb-4 ${styles['upload-box']}`} onDrop={handleDrop} onDragOver={handleDragOver}>
        <input
          type="file"
          id="fileInput"
          onChange={handleFile}
          accept=".xlsx,.xls,.csv"
          hidden
        />
        <label htmlFor="fileInput" className={styles['upload-label']}>
          <div className={styles['upload-content']}>
            <div className={styles.icon}>
              📄
            </div>
            <p>
              Glissez votre fichier ici ou{" "}
              <span className={styles.link}>
                cliquez pour parcourir
              </span>
            </p>
            <small>
              Formats acceptés : .xlsx, .xls, .csv — Taille max : 10 Mo
            </small>
          </div>
        </label>
       </div>

      {file && (
        <div className="alert alert-primary">
          <div className="file-box d-flex justify-content-between align-items-center mb-4">
            <div>
              <strong>
                📊 {file.name}     
              </strong>
              <small>
                {(file.size / 1024).toFixed(1)} Ko
              </small>
            </div>
            <button className="remove-btn" onClick={() => setFile(null)}>
              ✖
            </button>
          </div>
        </div>
      )}


        {file && (        
          <div>
            {data.length > 0 && (
              <>
                <h4 className="fw-bold mt-5">
                  🔗 Mapping des colonnes
                </h4>
                <p className="text-muted mb-3">
                  Associez chaque colonne de la base de données à votre fichier Excel
                </p>
                <div className={styles.cards}>
                  {dbColumns.map(col => (
                    <div key={col.key} className={`${styles.card}`}>
                      <div className="mapping-card p-3">
                        <label className="form-label fw-semibold">
                          {col.label} {col.required && "*"}
                        </label>
                          <select
                            className={`form-select ${styles.select}`}
                            value={mapping[col.key] || ""}
                            onChange={(e) =>
                              handleMappingChange(col.key, e.target.value)
                            }
                          >
                            <option value="">Sélectionner</option>

                            {Object.keys(data[0]).map(header => (
                              <option key={header} value={header}>
                                {header}
                              </option>
                            ))}
                          </select>

                        
                      </div>
                    </div>
                  ))}
                </div>

                {loading && (
                  <div className="text-center mt-3">
                    <div className="spinner-border text-primary"></div>
                  </div>
                )}
              </>
            )}
            <div>
              <h3>Aperçu des données</h3>
              <table className="table table-striped table-bordered ">
                <thead className="table-dark">
                  <tr>
                    {dbColumns.map(col => <th key={col.key}>{col.label}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {preview.map((row, idx) => (
                    <tr key={idx}>
                      {dbColumns.map(col => (
                        <td
                          key={col.key}
                          style={{
                            backgroundColor:
                              (!row[mapping.ref] || !row[mapping.format])
                                ? "#ffe5e5"
                                : "transparent"
                          }}
                        >
                          {mapping[col.key] ? row[mapping[col.key]] : ""}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>

              <button onClick={startImport} className="btn btn-primary mt-4 px-4">
                Importer les données
              </button>

              {loading && <p>Import en cours...</p>}

              {result && (
                <div className="mt-3">
                  <h3>Résultat</h3>
                  <div className="alert alert-success mt-3">
                    ✅ {result.imported} lignes importées <br/>
                    ❌ {result.errors} erreurs
                  </div>
                </div>
              )}
            </div>


        </div>
          
      )}
    </div>
  );
}