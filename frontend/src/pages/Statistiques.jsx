import { useEffect, useState } from "react"
import { Bar } from "react-chartjs-2"
import axios from "axios"
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function Statistiques() {
  const [stats, setStats] = useState({ d109: 0, d180: 0, d305: 0 })
  useEffect(() => {
        axios.get("http://localhost:8000/api/stats")
        .then(res => setStats(res.data))
        .catch(err => console.error(err))
    }, [])
    const data = {
        labels: ["D109", "D180", "D305"],
        datasets: [
            {
                label: "Stock total",
                data: [stats.d109, stats.d180, stats.d305],
                backgroundColor: ['#007bff', '#28a745', '#ffc107']
            }
        ]
    }
  const options = {
        responsive: true,
        plugins: {
        legend: { position: 'top' },
        title: { display: true, text: 'Stock total par table' }
        }
    }
  return (
    <div className="container mt-4">
      <h2>Statistiques Stock</h2>
      <Bar data={data} options={options} />
    </div>
  )
}