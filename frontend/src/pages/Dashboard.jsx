import styles from '../style/Dashboard.module.css';
import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div className={`container mt-4 ${styles.dashboardContainer}`}>
      <div className={styles.welcomeHeader}>
        <h1>Bonjour, Administrateur</h1>
        <p>Bienvenue sur votre tableau de bord Metalscatola</p>
      </div>

      <div className="row mb-4 {`$styles.cardG`}">
        <div className="col-md-3">
          <div className={`${styles.statCard} ${styles.cardPF}`}>
            <h3>540</h3>
            <span>Stock PF</span>
          </div>
        </div>
        <div className="col-md-3">
          <div className={`${styles.statCard} ${styles.cardFB}`}>
            <h3>210</h3>
            <span>Stock FB</span>
          </div>
        </div>
        <div className="col-md-3">
          <div className={`${styles.statCard} ${styles.cardTotal}`}>
            <h3>1,250</h3>
            <span>Total Couverture</span>
          </div>
        </div>
        <div className="col-md-3">
          <div className={`${styles.statCard} ${styles.cardItaly}`}>
            <h3>15</h3>
            <span>Cde Italie 🇮🇹</span>
          </div>
        </div>
      </div>

      {/* أزرار الوصول السريع */}
      <div className="row mb-5 text-center">
        <div className="col-md-6">
          <Link to="/form" className={styles.btnMainRed}>
            <i class="fas fa-plus"></i>Ajouter un Produit
          </Link>
        </div>
        <div className="col-md-6">
          <Link to="/import_excel" className={styles.btnMainDark}>
            <i class="fas fa-cloud-upload-alt"></i> Importer un fichier Excel
          </Link>
        </div>
      </div>

      {/* جدول العمليات الأخيرة */}
      <div className="card shadow-sm">
        <div className="card-header bg-white">
          <h5 className="mb-0">Dernières Activités</h5>
        </div>
        <div className="card-body">
          <table className="table table-hover">
            <thead>
              <tr>
                <th>Date</th>
                <th>REF</th>
                <th>Client</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>2026-03-18</td>
                <td>REF-9920</td>
                <td>Client Alpha</td>
                <td><span className="badge bg-success">Enregistré</span></td>
              </tr>
            </tbody>
          </table>
        </div> 
      </div>
    </div>
  );
}