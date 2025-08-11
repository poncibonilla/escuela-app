// src/components/charts/BarChart.js
import React from 'react';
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

const BarChart = ({ labels, dataValues }) => {
  const data = {
    labels,
    datasets: [
      {
        label: 'Cantidad',
        data: dataValues,
        backgroundColor: ['#1976d2', '#388e3c', '#fbc02d', '#d32f2f'],
        borderColor: ['#115293', '#2c6f2c', '#b28900', '#9a0007'],
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Estadísticas generales',
      },
    },
  };

  return <Bar data={data} options={options} />;
};

export default BarChart;
