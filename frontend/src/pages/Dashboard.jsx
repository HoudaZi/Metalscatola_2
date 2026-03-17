import { Bar } from "react-chartjs-2"
import { useEffect,useState } from "react"
import axios from "axios"

export default function Dashboard(){
    const [stats,setStats]=useState([])

    useEffect(()=>{
        axios.get("http://localhost:8000/api/stats")
        .then(res=>setStats(res.data))
    },[])

    const data={
        labels:["D109","D180","D305"],
        datasets:[
            {
                label:"Stock total",
                data:[
                    stats.d109 || 0,
                    stats.d180 || 0,
                    stats.d305 || 0
                ]
            }
        ]
    }

    return(

        <div className="container mt-4">

        <h2>Statistiques Stock</h2>

        <Bar data={data}/>

        </div>

    )
}