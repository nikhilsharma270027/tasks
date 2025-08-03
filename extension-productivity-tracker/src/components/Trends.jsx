import React, { useState, useEffect } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const Trends = () => {
  const [trends, setTrends] = useState([]);

  useEffect(() => {
    chrome.storage.local.get(['timeData'], (result) => {
      if (result.timeData) {
        const trendData = Object.entries(result.timeData).map(([url, time]) => ({
          url,
          time,
        }));
        setTrends(trendData);
      }
    });
  }, []);

  const chartData = {
    labels: trends.map((data) => data.url),
    datasets: [
      {
        label: 'Time Spent (minutes)',
        data: trends.map((data) => Math.floor(data.time / 60)),
        backgroundColor: 'rgba(54, 162, 235, 0.5)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Productivity Trends',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Time (minutes)',
        },
      },
    },
  };

  return (
    <div className="trends-container">
      <h2>Productivity Trends</h2>
      <div className="chart-container">
        <Bar data={chartData} options={options} />
      </div>
    </div>
  );
};

export default Trends;