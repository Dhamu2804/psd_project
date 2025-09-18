"use client";

import { Line, Bar } from "react-chartjs-2";
import { useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import Image from "next/image";
import { useRouter } from "next/navigation";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function Overview() {
  const router = useRouter();
  const [showAll, setShowAll] = useState(false);

  // KPI Cards
  const kpis = [
    { title: "Credit Score", value: 680, color: "bg-blue-100", img: "/vercel.svg" },
    { title: "Total Applications", value: 1200, color: "bg-purple-100", img: "/vercel.svg" },
    { title: "Closed Applications", value: 800, color: "bg-green-100", img: "/vercel.svg" },
    { title: "Rejected / Approved", value: "300 / 500", color: "bg-red-100", img: "/vercel.svg" },
  ];

  // Chart data
  const monthlyData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Applications",
        data: [12, 19, 10, 17, 23, 14],
        borderColor: "#4f46e5",
        backgroundColor: "rgba(79,70,229,0.2)",
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const riskData = {
    labels: ["Low Risk", "Medium Risk", "High Risk"],
    datasets: [
      {
        label: "Applications",
        data: [40, 25, 10],
        backgroundColor: ["#10b981", "#facc15", "#ef4444"],
        borderRadius: 6,
      },
    ],
  };

  // Recent Applications
  const recentApplications = [
    { name: "Alice", type: "Home Loan", amount: 50000, score: 620, status: "Pending" },
    { name: "Bob", type: "Auto Loan", amount: 30000, score: 540, status: "Rejected" },
    { name: "Carol", type: "Personal Loan", amount: 70000, score: 680, status: "Approved" },
    { name: "David", type: "Home Loan", amount: 45000, score: 650, status: "Pending" },
    { name: "Eve", type: "Auto Loan", amount: 32000, score: 600, status: "Approved" },
    { name: "Frank", type: "Personal Loan", amount: 75000, score: 700, status: "Rejected" },
  ];

  const statusColor = (status) =>
    status === "Approved"
      ? "bg-green-100 text-green-800"
      : status === "Rejected"
      ? "bg-red-100 text-red-800"
      : "bg-yellow-100 text-yellow-800";

  const displayedApps = showAll ? recentApplications : recentApplications.slice(0, 5);

  return (
    <div className="p-6 md:p-10 bg-gray-50 min-h-screen font-sans">
      {/* Top Row: Title + New Application Button */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Loan Dashboard</h1>
        <button
          onClick={() => router.push("/new-application")}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
        >
          New Application ➕
        </button>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {kpis.map((kpi, idx) => (
          <div key={idx} className={`p-5 rounded-xl shadow-md flex items-center gap-4 ${kpi.color}`}>
            <Image src={kpi.img} width={40} height={40} alt={kpi.title} />
            <div>
              <p className="text-gray-700 font-medium">{kpi.title}</p>
              <p className="text-2xl font-bold text-gray-800">{kpi.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Side by Side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
        <div className="bg-white p-6 rounded-xl shadow-md flex flex-col items-start gap-3">
          <div className="flex items-center gap-2 mb-2">
            <Image src="/vercel.svg" width={30} height={30} alt="Trend" />
            <h2 className="text-lg font-semibold">Monthly Application Trends</h2>
          </div>
          <Line data={monthlyData} />
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md flex flex-col items-start gap-3">
          <div className="flex items-center gap-2 mb-2">
            <Image src="/vercel.svg" width={30} height={30} alt="Risk" />
            <h2 className="text-lg font-semibold">Portfolio Risk Distribution</h2>
          </div>
          <Bar data={riskData} />
        </div>
      </div>

      {/* Recent Applications Table */}
      <div className="bg-white p-6 rounded-xl shadow-md overflow-x-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Recent Applications</h2>
          {recentApplications.length > 5 && (
            <button
              onClick={() => setShowAll(!showAll)}
              className="text-indigo-600 hover:underline text-sm"
            >
              {showAll ? "Show Less" : "Show More"}
            </button>
          )}
        </div>
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase">Applicant</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase">Loan Type</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase">Amount</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase">Risk Score</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {displayedApps.map((app, idx) => (
              <tr key={idx} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-gray-800 flex items-center gap-2">
                  <Image
                    src="/vercel.svg"
                    width={30}
                    height={30}
                    alt="User"
                    className="rounded-full"
                  />
                  {app.name}
                </td>
                <td className="px-6 py-4 text-gray-800">{app.type}</td>
                <td className="px-6 py-4 text-gray-800">${app.amount}</td>
                <td className="px-6 py-4 text-gray-800">{app.score}</td>
                <td
                  className={`px-6 py-2 font-semibold rounded-full w-max ${statusColor(
                    app.status
                  )}`}
                >
                  {app.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
