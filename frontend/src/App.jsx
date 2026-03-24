// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Topbar from './components/Navbar'
import Form from './components/Form'
import Footer from './components/Footer'

// pages
import Historique from "./pages/Historique"
import Dashboard from './pages/Dashboard'
import ExcelImporter from "./pages/ImportExcel"
import TableLast from './pages/TableLast'
import Statistiques from './pages/Statistiques'
import LivraisonTable from './pages/livraison'


function App() {

  return (
    <div>
        <Router>
          <Topbar />
          <div className="container mt-4">
            <Routes>
              <Route path="/" element={<Dashboard/>}/>
              <Route path="/form" element={<Form />} />
              <Route path="/import_excel" element={<ExcelImporter />} />
              <Route path="/table_last" element={<TableLast />} />
              <Route path="/historique" element={<Historique />} />
              <Route path="/livraison" element={<LivraisonTable/>} />
              <Route path="/Statistiques" element={<Statistiques />} />
            </Routes>
          </div>
             <Footer/>
        </Router>
        <div>

        </div>
     
    </div>

  )
}

export default App