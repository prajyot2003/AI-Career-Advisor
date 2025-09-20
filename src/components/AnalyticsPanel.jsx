import React, { useState, useEffect } from "react";
import { getAnalyticsData } from "../googleai/bigQueryApi";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale } from 'chart.js';

ChartJS.register(BarElement, CategoryScale, LinearScale);

export default function AnalyticsPanel() {
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const data = await getAnalyticsData();
      const labels = data.map(d => d.metric);
      const values = data.map(d => d.value);
      setChartData({
        labels,
        datasets: [{
          label: 'Analytics Metrics',
           values,
          backgroundColor: 'rgba(42, 106, 226, 0.5)'
        }]
      });
    }
    fetchData();
  }, []);

  return (
    <div>
      <h2>Analytics & Insights</h2>
      {chartData ? (
        <Bar data={chartData} />
      ) : (
        <p>Loading analytics...</p>
      )}
    </div>
  );
}
