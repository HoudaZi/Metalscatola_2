import { useEffect, useState } from "react"
import { Bar, Doughnut,Line } from "react-chartjs-2"
import axios from "axios";
import styles from "../style/Statistiques.module.css"

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  LineElement
} from "chart.js"

import jsPDF from "jspdf"
import html2canvas from "html2canvas"

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  LineElement,
)

export default function Statistiques() {
    const [stats, setStats] = useState({
        d109: 0,
        d180: 0,
        d305: 0,
        total_pf: 0,
        total_fb: 0,
        total_references: 0,
    })

    useEffect(() => {
        axios
        .get("http://127.0.0.1:8000/stats") 
        .then((res) => setStats(res.data))
        .catch((err) => console.error("API ERROR:", err))
    }, [])



  const barData = {
    labels: ["D109", "D180", "D305"],
    datasets: [
      {
        label: "Stock total par Format",
        data: [stats.d109, stats.d180, stats.d305],
        backgroundColor: ["#ed1c24", "#2d2d2d", "#6c757d"],
      },
    ],
  };

  const doughnutData = {
    labels: ["Stock PF", "Stock FB"],
    datasets: [
      {
        data: [stats.total_pf, stats.total_fb],
        backgroundColor: ["#ed1c24", "#2d2d2d"],
        hoverOffset: 4,
      },
    ],
  };

  const lineData = {
  labels: ["Jan", "Fev", "Mar", "Avr"],
  datasets: [
        {
        label: "Evolution Stock",
        data: [10, 20, 15, 30],
        borderColor: "#ed1c24",
        backgroundColor: "#ed1c24",
        tension: 0.4
        }
    ]
    };



const exportPDF = () => {
  const input = document.getElementById("dashboard");
  html2canvas(input).then((canvas) => {
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF();
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("dashboard.pdf");
  });
};

  return (
    <div className={`container-fluid ${styles.statsContainer}`}>
      <h2 className="mb-4">Analyse des Stocks en Temps Réel</h2>
      <div className={styles.topWidgets}>
        <div className={styles.widgetCard}>
          <small>Total Références</small>
          <h3>{stats.total_references}</h3>
        </div>

        <div className={styles.widgetCard}>
          <small>Stock Total (PF+FB)</small>
          <h3>{stats.total_pf + stats.total_fb}</h3>
        </div>

        <div className={styles.widgetCard}>
          <small>Dernier Import</small>
          <h3>Aujourd'hui</h3>
        </div>
      </div>

      <div className={`container-md row m-2 ${styles.chartsGrid}`}>
        <div className={`col-7 ${styles.chartWrapper}`}>
          <h5>Répartition par Format</h5>
          <Bar data={barData} />
        </div>

        <div className={`col-4 ms-3 ${styles.chartWrapper}`}>
          <h5>Proportion PF vs FB</h5>
          <Doughnut data={doughnutData} />
        </div>

      </div>



      <div className={styles.chartWrapper}>
        <h5>Evolution du Stock</h5>
        <Line data={lineData} />
      </div>
      <h4>
        {isNaN((stats.total_pf / (stats.total_pf + stats.total_fb)) * 100) 
          ? "0.0" 
          : ((stats.total_pf / (stats.total_pf + stats.total_fb)) * 100).toFixed(1)
        }%
      </h4>
      <small>PF Ratio</small>

      <button onClick={exportPDF} className="btn btn-primary mb-3">
        Export PDF
      </button>
    </div>
  )
}