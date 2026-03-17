// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Topbar from './components/Navbar'
import Form from './components/Form'
import Dashboard from './pages/Dashboard'

// pages
import Historique from "./pages/Historique"
import ExcelImporter from "./pages/ImportExcel"

// Pages placeholders
function TableLast() { return <h1>Dernier Excel</h1> }

function App() {

  return (
    <div>
        <Router>
          <Topbar />
          <div className="container mt-4">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/form" element={<Form />} />
              <Route path="/import_excel" element={<ExcelImporter />} />
              <Route path="/table_last" element={<TableLast />} />
              <Route path="/historique" element={<Historique />} />
            </Routes>
          </div>
        </Router>
    </div>

  )
}

export default App