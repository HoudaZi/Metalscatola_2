import React, { useState } from "react";
import * as XLSX from "xlsx";

export default function ExcelImporter() {
  const [file, setFile] = useState(null);
  const [data, setData] = useState([]);
  const [mapping, setMapping] = useState({});
  const [preview, setPreview] = useState([]);
//   const [progress, setProgress] = useState(0);
  const [result, setResult] = useState(null);

  const dbColumns = [
    { key: "ref", label: "REF (Référence)", required: true },
    { key: "description", label: "DESCRIPTION" },
    { key: "format", label: "FORMAT", required: true },
    { key: "client", label: "CLIENT" },
    { key: "stock_pf", label: "STOCK PF" },
    { key: "stock_fb", label: "STOCK FB" },
    { key: "stock", label: "STOCK" },
    { key: "arrivage", label: "ARRIVAGE" },
    { key: "cde_italie", label: "CDE ITALIE" },
    { key: "couverture", label: "COUVERTURE" },
  ];

  const handleFile = (e) => {
    const f = e.target.files[0];
    setFile(f);
    const reader = new FileReader();
    reader.onload = (evt) => {
      const bstr = evt.target.result;
      const wb = XLSX.read(bstr, { type: "binary" });
      const wsname = wb.SheetNames[0];
      const ws = wb.Sheets[wsname];
      const jsonData = XLSX.utils.sheet_to_json(ws, { defval: "" });
      setData(jsonData);
      setPreview(jsonData.slice(0, 15));
    };
    reader.readAsBinaryString(f);
  };

  const handleMappingChange = (dbKey, excelCol) => {
    setMapping((prev) => ({ ...prev, [dbKey]: excelCol }));
  };

  const startImport = async () => {
    const mappedData = data.map((row) => {
      const obj = {};
      dbColumns.forEach((col) => {
        obj[col.key] = mapping[col.key] ? row[mapping[col.key]] || "" : "";
      });
      return obj;
    });

    try {
      const res = await fetch("http://localhost:8000/api/import-excel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rows: mappedData }),
      });
      const resultJson = await res.json();
      setResult(resultJson);
    } catch (err) {
      console.error(err);
      setResult({ success: false, message: err.message });
    }
  };

  return (
    <div>
      <h2>Importer un fichier Excel</h2>
      <input type="file" onChange={handleFile} accept=".xlsx,.xls,.csv" />
      {file && <p>Fichier sélectionné: {file.name}</p>}

      {data.length > 0 && (
        <div>
          <h3>Mapping des colonnes</h3>
          {dbColumns.map((col) => (
            <div key={col.key}>
              <label>{col.label}</label>
              <select
                onChange={(e) => handleMappingChange(col.key, e.target.value)}
              >
                <option value="">— Ne pas importer —</option>
                {Object.keys(data[0]).map((header) => (
                  <option key={header} value={header}>
                    {header}
                  </option>
                ))}
              </select>
            </div>
          ))}

          <h3>Aperçu des données</h3>
          <table border={1}>
            <thead>
              <tr>
                {dbColumns.map((col) => (
                  <th key={col.key}>{col.label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {preview.map((row, idx) => (
                <tr key={idx}>
                  {dbColumns.map((col) => (
                    <td key={col.key}>{mapping[col.key] ? row[mapping[col.key]] : ""}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          <button onClick={startImport}>Importer</button>
        </div>
      )}

      {result && (
        <div>
          <h3>Résultat</h3>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}