import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function BarChart({ jobs }) {
  const applied = jobs.filter((j) => j.status === "applied").length;
  const interviewed = jobs.filter((j) => j.status === "interviewed").length;
  const offered = jobs.filter((j) => j.status === "offered").length;

  const data = {
    labels: ["Applied", "Interviewed", "Offered"],
    datasets: [
      {
        label: "Job Applications",
        data: [applied, interviewed, offered],
        backgroundColor: [
          "rgba(13, 110, 253, 0.8)",   // Bootstrap primary
          "rgba(25, 135, 84, 0.8)",    // Bootstrap success
          "rgba(255, 193, 7, 0.8)",    // Bootstrap warning
        ],
        borderRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "bottom" },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { stepSize: 1 },
      },
    },
  };

  return (
    <div className="mb-4" style={{ width: "100%", height: 300 ,display:"flex",justifyContent:"center" }}>
      <h5 className="text-center">Bar Chart</h5>
      <Bar data={data} options={options} />
    </div>
  );
}
