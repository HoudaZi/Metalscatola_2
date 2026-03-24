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
        { key: "cde_italie", label: "CDE ITALIE" },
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

    setLoading(true)
    try {
      const res = await fetch("http://127.0.0.1:8000/import-excel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rows: mappedData }),
      });
      const resultJson = await res.json()
      setResult(resultJson)
    } catch (err) {
      console.error(err)
      setResult({ success: false, message: err.message })
    }
    setLoading(false)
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
      <h2><i class="fas fa-cloud-upload-alt"></i> Importer un fichier Excel</h2>
      <p>
        Chargez un fichier Excel (.xlsx, .xls, .csv) pour importer les données dans la base
      </p>

      
      <div className={styles['upload-box']}>
        <input
          type="file"
          id="fileInput"
          onChange={handleFile}
          accept=".xlsx,.xls,.csv"
          hidden
        />
        <label htmlFor="fileInput" className={styles['upload-label']}>
          <div className={styles['upload-content']}>
            <div className={styles.icon}>📄</div>
              <p>
                Glissez votre fichier ici ou{" "}
                <span className={styles.link}>cliquez pour parcourir</span>
              </p>
              <small>
                Formats acceptés : .xlsx, .xls, .csv — Taille max : 10 Mo
              </small>
            </div>
        </label>
      </div>





      {file && <p>Fichier sélectionné: {file.name}</p>}

      {data.length > 0 && (
        <>
          <h3>Mapping des colonnes</h3>
          {dbColumns.map(col => (
            <div key={col.key} className="mb-2">
              <label>{col.label}</label>
              <select className="form-select" onChange={e => handleMappingChange(col.key, e.target.value)}>
                <option value="">— Ne pas importer —</option>
                {Object.keys(data[0]).map(header => <option key={header} value={header}>{header}</option>)}
              </select>
            </div>
          ))}

          <h3>Aperçu des données</h3>
          <table className="table table-striped table-bordered">
            <thead>
              <tr>{dbColumns.map(col => <th key={col.key}>{col.label}</th>)}</tr>
            </thead>
            <tbody>
              {preview.map((row, idx) => (
                <tr key={idx}>
                  {dbColumns.map(col => <td key={col.key}>{mapping[col.key] ? row[mapping[col.key]] : ""}</td>)}
                </tr>
              ))}
            </tbody>
          </table>

          <button onClick={startImport} className="btn btn-primary mt-2">Importer</button>
          {loading && <p>Import en cours...</p>}
        </>
      )}

      {result && (
        <div className="mt-3">
          <h3>Résultat</h3>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}

      
    </div>
  );
}